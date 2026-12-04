import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {
  filterProjects,
  validateContactField,
  validateContactForm,
  computeTiltTransform,
  selectEcosystemTool,
  getEngagementStep
} from '../js/portfolio-logic.mjs';
import {
  PROJECTS,
  SERVICES,
  CAPABILITIES,
  SITE_META,
  AI_ECOSYSTEM,
  ENGAGEMENT_JOURNEY
} from '../src/data/portfolio-data.mjs';
import {
  DEFAULT_THEME,
  DEFAULT_LANG,
  normalizeTheme,
  normalizeLang,
  TRANSLATIONS,
  translateKey
} from '../js/i18n.mjs';

test('filterProjects filters by category, stack, and search query accurately', () => {
  const all = filterProjects(PROJECTS, {});
  assert.equal(all.visible.length, PROJECTS.length);
  assert.equal(all.counts.client, 5);
  assert.equal(all.counts.product, 3);
  assert.equal(all.counts.development, 1);
  assert.equal(all.isFiltered, false);

  const clientWoo = filterProjects(PROJECTS, { category: 'client', stack: 'ecommerce' });
  assert.equal(clientWoo.visible.length, 2);
  assert.deepEqual(
    clientWoo.visible.map((p) => p.slug).sort(),
    ['abeytrust-marketplace', 'kids-edutab']
  );
  assert.equal(clientWoo.isFiltered, true);

  const searchRes = filterProjects(PROJECTS, { query: 'certificate' });
  assert.equal(searchRes.visible.length, 1);
  assert.equal(searchRes.visible[0].slug, 'ghsei');
});

test('validateContactField catches invalid inputs and passes valid inputs', () => {
  assert.notEqual(validateContactField('fname', ''), '');
  assert.notEqual(validateContactField('fname', 'A'), '');
  assert.equal(validateContactField('fname', 'Temperate'), '');

  assert.notEqual(validateContactField('femail', 'bad-email'), '');
  assert.notEqual(validateContactField('femail', 'user@bad..domain.com'), '');
  assert.equal(validateContactField('femail', 'client@company.com'), '');

  assert.equal(validateContactField('fphone', ''), '');
  assert.notEqual(validateContactField('fphone', '123'), '');
  assert.equal(validateContactField('fphone', '+234 803 549 8494'), '');

  assert.notEqual(validateContactField('fservice', ''), '');
  assert.equal(validateContactField('fservice', 'E-Commerce Development'), '');

  assert.notEqual(validateContactField('fmsg', 'Too short'), '');
  assert.equal(
    validateContactField('fmsg', 'We need a custom WordPress business website with ACF.'),
    ''
  );
});

test('validateContactForm returns complete validation state', () => {
  const invalid = validateContactForm({ fname: '', femail: 'x', fservice: '', fmsg: 'hi' });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errorCount, 4);

  const valid = validateContactForm({
    fname: 'Ada',
    lname: 'Okafor',
    femail: 'ada@example.com',
    fphone: '+2348035498494',
    fservice: 'Custom WordPress Theme Development',
    fmsg: 'Looking to rebuild our corporate WordPress website with custom templates.'
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.errorCount, 0);
});

test('computeTiltTransform bounds angles and respects reduced motion', () => {
  assert.deepEqual(computeTiltTransform(0.4, -0.4, 5, true), { rotateX: 0, rotateY: 0 });
  const tilted = computeTiltTransform(1.5, -1.5, 5, false);
  assert.equal(tilted.rotateX, 5);
  assert.equal(tilted.rotateY, 5);
});

test('portfolio data integrity: all service & capability project slugs resolve cleanly', () => {
  const projectSlugs = new Set(PROJECTS.map((p) => p.slug));
  assert.equal(projectSlugs.size, PROJECTS.length);

  for (const service of SERVICES) {
    assert.ok(service.relatedProjectSlugs.length > 0);
    for (const slug of service.relatedProjectSlugs) {
      assert.ok(projectSlugs.has(slug), `Missing project slug "${slug}" on service "${service.slug}"`);
    }
  }

  for (const cap of CAPABILITIES) {
    for (const slug of cap.relatedSlugs) {
      assert.ok(projectSlugs.has(slug), `Missing project slug "${slug}" on capability "${cap.id}"`);
    }
  }

  assert.equal(SITE_META.email, 'otemperate@gmail.com');
  assert.equal(SITE_META.whatsappUrl, 'https://wa.me/2348035498494');

  for (const assetPath of Object.values(SITE_META.generatedAssets)) {
    const resolved = path.join(process.cwd(), assetPath.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(resolved), `Missing generated asset file: ${assetPath}`);
  }
});

test('AI ecosystem & engagement journey integrity and selection helpers work cleanly', () => {
  assert.equal(AI_ECOSYSTEM.groups.length, 3);
  assert.equal(AI_ECOSYSTEM.tools.length, 10);
  const groupIds = new Set(AI_ECOSYSTEM.groups.map((g) => g.id));

  for (const tool of AI_ECOSYSTEM.tools) {
    assert.ok(groupIds.has(tool.group));
    assert.ok(tool.usedFor.length > 10);
    assert.ok(tool.workflowFit.length > 10);
    assert.ok(tool.problemSolved.length > 10);
  }

  assert.equal(selectEcosystemTool(AI_ECOSYSTEM.tools, 'n8n')?.name, 'n8n');
  assert.equal(selectEcosystemTool(AI_ECOSYSTEM.tools, 'unknown')?.id, 'claude');

  assert.equal(ENGAGEMENT_JOURNEY.length, 5);
  assert.equal(getEngagementStep(ENGAGEMENT_JOURNEY, 2)?.step.index, '03');
  assert.equal(getEngagementStep(ENGAGEMENT_JOURNEY, 99)?.index, 4);
  assert.equal(getEngagementStep(ENGAGEMENT_JOURNEY, -3)?.index, 0);
});

test('theme & EN/FR i18n helpers default to dark mode + English and preserve full key parity', () => {
  assert.equal(DEFAULT_THEME, 'dark');
  assert.equal(DEFAULT_LANG, 'en');
  assert.equal(normalizeTheme(null), 'dark');
  assert.equal(normalizeTheme('unknown'), 'dark');
  assert.equal(normalizeTheme('light'), 'light');

  assert.equal(normalizeLang(undefined), 'en');
  assert.equal(normalizeLang('fr'), 'fr');

  const enKeys = Object.keys(TRANSLATIONS.en);
  const frKeys = Object.keys(TRANSLATIONS.fr);
  assert.deepEqual(frKeys.sort(), enKeys.sort());

  assert.equal(translateKey('fr', 'nav.home'), 'Accueil');
  assert.equal(translateKey('en', 'nav.home'), 'Home');
});


