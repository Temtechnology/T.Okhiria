import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE_META,
  SERVICES,
  PROJECTS,
  CAPABILITIES,
  PROCESS_STEPS,
  FAQS,
  AI_ECOSYSTEM,
  ENGAGEMENT_JOURNEY
} from '../src/data/portfolio-data.mjs';
import { getOfficialBrandLogos } from './brand-logos.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const BRAND_LOGOS = getOfficialBrandLogos();

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const ARROW_RIGHT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const EXTERNAL_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;
const CHEVRON_DOWN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;
const SUN_SVG = `<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></svg>`;
const MOON_SVG = `<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const ARROW_UP_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`;

function renderHead({
  title,
  description,
  canonicalPath,
  ogImage = `${SITE_META.siteUrl}/images/Temperate-img.png`,
  noindex = false
}) {
  const canonicalUrl = `${SITE_META.siteUrl}${canonicalPath}`;
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="${esc(SITE_META.fullName)}">
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
  <meta name="theme-color" content="#050a18">
  <script>
    (function () {
      try {
        var theme = localStorage.getItem('tokhiria-theme') === 'light' ? 'light' : 'dark';
        var lang = localStorage.getItem('tokhiria-lang') === 'fr' ? 'fr' : 'en';
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('lang', lang);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'light' ? '#ffffff' : '#050a18');
      } catch (e) {}
    })();
  </script>
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23050a18'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='-apple-system,sans-serif' font-weight='700' font-size='26' fill='%23ffffff'%3ETO%3C/text%3E%3C/svg%3E">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(SITE_META.brand)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <link rel="stylesheet" href="/css/style.css">
</head>`;
}

function renderLangSwitch(extraClass = '') {
  return `<div class="lang-switch${extraClass ? ` ${extraClass}` : ''}" role="group" aria-label="Switch language" data-i18n-aria="lang.switchLabel">
          <button type="button" class="lang-btn active" data-lang-btn="en" aria-pressed="true">EN</button>
          <button type="button" class="lang-btn" data-lang-btn="fr" aria-pressed="false">FR</button>
        </div>`;
}

function renderThemeToggleButton(idAttr = '', showLabel = false) {
  return `<button type="button" class="theme-toggle-btn${showLabel ? ' with-label' : ''}"${idAttr ? ` id="${idAttr}"` : ''} aria-label="Switch to light mode" aria-pressed="false">
          <span class="theme-toggle-icons" aria-hidden="true">${SUN_SVG}${MOON_SVG}</span>
          ${showLabel ? '<span class="theme-toggle-text" data-theme-label>Dark</span>' : ''}
        </button>`;
}

function renderHeader(activeKey) {
  const featuredDropdownProjects = PROJECTS.filter((p) => p.featuredOnHome).slice(0, 6);

  return `<body id="top">
  <a href="#main-content" class="skip-link" data-i18n="skip.link">Skip to main content</a>
  <div class="scroll-progress" aria-hidden="true">
    <div class="scroll-progress-bar" id="scrollProgressBar"></div>
  </div>

  <header class="site-header" id="mainNav">
    <div class="nav-inner">
      <a href="/index.html" class="nav-logo">${esc(SITE_META.brand)}</a>

      <nav class="nav-links" aria-label="Primary navigation">
        <a href="/index.html" class="nav-link${activeKey === 'home' ? ' active' : ''}" data-i18n="nav.home">Home</a>
        <a href="/about.html" class="nav-link${activeKey === 'about' ? ' active' : ''}" data-i18n="nav.about">About</a>

        <div class="nav-dropdown" data-nav-dropdown="services">
          <div class="nav-dropdown-trigger">
            <a href="/services.html" class="nav-link${activeKey === 'services' ? ' active' : ''}" data-i18n="nav.services">Services</a>
            <button type="button" class="nav-caret-btn" aria-expanded="false" aria-controls="navDropServices" aria-label="Services menu">
              ${CHEVRON_DOWN_SVG}
            </button>
          </div>
          <div class="nav-dropdown-panel" id="navDropServices" role="region" aria-label="Services submenu">
            <div class="nav-drop-header">
              <span class="nav-drop-heading" data-i18n="nav.dropdown.servicesHeading">Specialized Engineering Services</span>
              <span class="nav-drop-count tabular">06</span>
            </div>
            <div class="nav-drop-grid">
              ${SERVICES.map(
                (srv) => `<a href="/services/${srv.slug}.html" class="nav-drop-item">
                <span class="nav-drop-index tabular">${esc(srv.index)}</span>
                <span class="nav-drop-copy">
                  <span class="nav-drop-title" data-i18n="srv.${esc(srv.slug)}">${esc(srv.shortTitle)}</span>
                  <span class="nav-drop-sub">${esc(srv.tagline)}</span>
                </span>
              </a>`
              ).join('\n              ')}
            </div>
            <div class="nav-drop-footer">
              <a href="/services.html" class="nav-drop-all">
                <span data-i18n="nav.dropdown.servicesAll">Compare all 6 services &amp; tiers</span>
                ${ARROW_RIGHT_SVG}
              </a>
            </div>
          </div>
        </div>

        <div class="nav-dropdown" data-nav-dropdown="projects">
          <div class="nav-dropdown-trigger">
            <a href="/projects.html" class="nav-link${activeKey === 'projects' ? ' active' : ''}" data-i18n="nav.projects">Projects</a>
            <button type="button" class="nav-caret-btn" aria-expanded="false" aria-controls="navDropProjects" aria-label="Projects menu">
              ${CHEVRON_DOWN_SVG}
            </button>
          </div>
          <div class="nav-dropdown-panel" id="navDropProjects" role="region" aria-label="Projects submenu">
            <div class="nav-drop-header">
              <span class="nav-drop-heading" data-i18n="nav.dropdown.projectsHeading">Selected Live Builds &amp; Case Studies</span>
              <span class="nav-drop-count tabular">0${PROJECTS.length}</span>
            </div>
            <div class="nav-drop-grid">
              ${featuredDropdownProjects
                .map(
                  (proj, idx) => `<a href="/projects/${proj.slug}.html" class="nav-drop-item">
                <span class="nav-drop-index tabular">0${idx + 1}</span>
                <span class="nav-drop-copy">
                  <span class="nav-drop-title">${esc(proj.title)}</span>
                  <span class="nav-drop-sub">${esc(proj.typeLabel)} · ${esc(proj.year)}</span>
                </span>
              </a>`
                )
                .join('\n              ')}
            </div>
            <div class="nav-drop-footer">
              <a href="/projects.html" class="nav-drop-all">
                <span data-i18n="nav.dropdown.projectsAll">Explore all ${PROJECTS.length} case studies</span>
                ${ARROW_RIGHT_SVG}
              </a>
            </div>
          </div>
        </div>

        <a href="/contact.html" class="nav-link${activeKey === 'contact' ? ' active' : ''}" data-i18n="nav.contact">Contact</a>
      </nav>

      <div class="nav-action">
        ${renderLangSwitch()}
        ${renderThemeToggleButton('themeToggle', false)}
        <a href="/contact.html" class="nav-cta" data-i18n="nav.cta">Start a Project</a>
      </div>

      <div class="nav-mobile-controls">
        ${renderLangSwitch('compact')}
        ${renderThemeToggleButton('mobileThemeToggle', false)}
        <button class="nav-hamburger" id="hamburger" type="button" aria-label="Toggle navigation menu" data-i18n-aria="nav.menuToggle" aria-expanded="false" aria-controls="mobileNav">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-nav-backdrop" id="mobileNavBackdrop" aria-hidden="true"></div>
  <nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation">
    <a href="/index.html" class="mobile-nav-link${activeKey === 'home' ? ' active' : ''}" data-i18n="nav.home">Home</a>
    <a href="/about.html" class="mobile-nav-link${activeKey === 'about' ? ' active' : ''}" data-i18n="nav.about">About</a>

    <div class="mobile-nav-group">
      <div class="mobile-nav-group-row">
        <a href="/services.html" class="mobile-nav-link${activeKey === 'services' ? ' active' : ''}" data-i18n="nav.services">Services</a>
        <button type="button" class="mobile-sub-toggle" aria-expanded="false" aria-controls="mobileSubServices" aria-label="Expand Services submenu">
          ${CHEVRON_DOWN_SVG}
        </button>
      </div>
      <div class="mobile-sub-list" id="mobileSubServices" hidden>
        ${SERVICES.map(
          (srv) => `<a href="/services/${srv.slug}.html" class="mobile-sub-link"><span class="tabular">${esc(srv.index)}</span> · <span data-i18n="srv.${esc(srv.slug)}">${esc(srv.shortTitle)}</span></a>`
        ).join('\n        ')}
      </div>
    </div>

    <div class="mobile-nav-group">
      <div class="mobile-nav-group-row">
        <a href="/projects.html" class="mobile-nav-link${activeKey === 'projects' ? ' active' : ''}" data-i18n="nav.projects">Projects</a>
        <button type="button" class="mobile-sub-toggle" aria-expanded="false" aria-controls="mobileSubProjects" aria-label="Expand Projects submenu">
          ${CHEVRON_DOWN_SVG}
        </button>
      </div>
      <div class="mobile-sub-list" id="mobileSubProjects" hidden>
        ${featuredDropdownProjects
          .map(
            (proj) => `<a href="/projects/${proj.slug}.html" class="mobile-sub-link">${esc(proj.title)} · <span>${esc(proj.typeLabel)}</span></a>`
          )
          .join('\n        ')}
      </div>
    </div>

    <a href="/contact.html" class="mobile-nav-link${activeKey === 'contact' ? ' active' : ''}" data-i18n="nav.contact">Contact</a>
    <a href="/contact.html" class="mobile-nav-cta" data-i18n="nav.cta">Start a Project</a>
  </nav>`;
}

function renderClosingCta() {
  return `<section class="cta-band">
    <div class="wrap">
      <div class="cta-band-inner reveal">
        <div>
          <p class="eyebrow" style="color: var(--accent-on-dark);" data-i18n="cta.eyebrow">Start a Conversation</p>
          <h2 class="section-title" data-i18n="cta.title">Ready to build or upgrade your website?</h2>
          <p class="section-lead" style="margin-top: 12px; color: var(--ink-on-dark-muted);" data-i18n="cta.lead">
            Whether you need a custom WordPress build, an e-commerce storefront, front-end engineering, or workflow automation support, let’s discuss your requirements.
          </p>
        </div>
        <div class="cta-banner-actions">
          <a href="/contact.html" class="btn-primary"><span data-i18n="cta.primary">Start a Project</span> ${ARROW_RIGHT_SVG}</a>
          <a href="${SITE_META.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn-ghost-dark" data-i18n="cta.whatsapp">Message on WhatsApp</a>
        </div>
      </div>
    </div>
  </section>`;
}

function renderFooter() {
  return `<footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand-col">
          <a href="/index.html" class="nav-logo">${esc(SITE_META.brand)}</a>
          <p class="footer-bio" data-i18n="footer.bio">
            WordPress Designer &amp; Front-End Developer in Lagos engineering custom themes, WooCommerce storefronts, LMS academies, and AI-assisted web solutions.
          </p>
          <p class="footer-availability" data-i18n="footer.availability">Available for Projects &amp; Roles · WAT (UTC+1)</p>
        </div>

        <div class="footer-col">
          <h3 class="footer-col-title" data-i18n="footer.colNav">Navigation</h3>
          <ul class="footer-col-list">
            <li><a href="/index.html" class="footer-link" data-i18n="nav.home">Home</a></li>
            <li><a href="/about.html" class="footer-link" data-i18n="nav.about">About</a></li>
            <li><a href="/services.html" class="footer-link" data-i18n="nav.services">Services</a></li>
            <li><a href="/projects.html" class="footer-link" data-i18n="nav.projects">Projects</a></li>
            <li><a href="/contact.html" class="footer-link" data-i18n="nav.contact">Contact</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-col-title" data-i18n="footer.colServices">Core Services</h3>
          <ul class="footer-col-list">
            ${SERVICES.map(
              (srv) => `<li><a href="/services/${srv.slug}.html" class="footer-link" data-i18n="srv.${esc(srv.slug)}">${esc(srv.shortTitle)}</a></li>`
            ).join('\n            ')}
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-col-title" data-i18n="footer.colConnect">Direct Connect &amp; Preferences</h3>
          <ul class="footer-col-list">
            <li><a href="${SITE_META.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="footer-link">WhatsApp · ${esc(SITE_META.whatsappDisplay)}</a></li>
            <li><a href="mailto:${esc(SITE_META.email)}" class="footer-link">${esc(SITE_META.email)}</a></li>
            <li><a href="${SITE_META.githubUrl}" target="_blank" rel="noopener noreferrer" class="footer-link">GitHub · TemTechnology</a></li>
            <li><a href="${SITE_META.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="footer-link">LinkedIn</a></li>
          </ul>

          <div class="footer-prefs">
            <div class="footer-pref-item">
              <span class="footer-pref-label" data-i18n="footer.themeHeading">Theme</span>
              ${renderThemeToggleButton('footerThemeToggle', true)}
            </div>
            <div class="footer-pref-item">
              <span class="footer-pref-label" data-i18n="footer.langHeading">Language</span>
              ${renderLangSwitch()}
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copy" data-i18n="footer.copyright">© 2026 ${esc(SITE_META.fullName)} · Built in Lagos, Nigeria</p>
        <a href="#top" class="footer-back-top">
          <span data-i18n="footer.backToTop">Back to top</span>
          ${ARROW_UP_SVG}
        </a>
      </div>
    </div>
  </footer>
  <script type="module" src="/js/main.js"></script>
</body>
</html>`;
}

function renderAiEcosystemSection() {
  const defaultTool = AI_ECOSYSTEM.tools[0];
  const groupDefs = [
    { id: 'development', label: 'AI Development & Coding', i18nKey: 'ai.group.development' },
    { id: 'design', label: 'AI-Powered Design & Prototyping', i18nKey: 'ai.group.design' },
    { id: 'automation', label: 'Automation & Workflow Intelligence', i18nKey: 'ai.group.automation' }
  ];

  let nodeCounter = 0;

  return `<section class="section-block section-navy" id="ai-automation" aria-labelledby="ai-ecosystem-heading">
      <div class="wrap">
        <div class="ai-ecosystem-head reveal">
          <p class="eyebrow" data-i18n="ai.eyebrow">Modern Development Stack</p>
          <h2 class="section-title" id="ai-ecosystem-heading" data-i18n="ai.heading">${esc(AI_ECOSYSTEM.heading)}</h2>
          <p class="section-lead" style="margin-top: 16px;" data-i18n="ai.supporting">${esc(AI_ECOSYSTEM.supportingStatement)}</p>
        </div>

        <div class="ai-ecosystem-stage">
          <div class="ecosystem-canvas reveal">
            <div class="ecosystem-hub-core">
              <div class="ecosystem-hub-visual">
                <img src="${SITE_META.generatedAssets.automationHub}" alt="3D isometric illustration of an intelligent development and automation pipeline hub" width="960" height="540" referrerpolicy="no-referrer">
              </div>
              <div class="ecosystem-hub-summary">
                <h3 data-i18n="ai.hubTitle">Human-led engineering, amplified by modern AI workflows</h3>
                <p data-i18n="ai.hubDesc">
                  Select or hover any platform below to inspect how it fits into my research, architecture, prototyping, and automation workflow.
                </p>
              </div>
            </div>

            <div class="ecosystem-clusters">
              ${groupDefs
                .map((grp) => {
                  const tools = AI_ECOSYSTEM.tools.filter((t) => t.group === grp.id);
                  return `
              <div class="ecosystem-cluster-row">
                <div class="ecosystem-cluster-label" data-i18n="${esc(grp.i18nKey)}">${esc(grp.label)}</div>
                <div class="ecosystem-nodes-row" role="group" aria-label="${esc(grp.label)} tools">
                  ${tools
                    .map((tool) => {
                      const idx = nodeCounter++;
                      const isFirst = tool.id === defaultTool.id;
                      const svgMarkup = BRAND_LOGOS[tool.id] || '';
                      return `
                  <button type="button"
                    class="eco-node${isFirst ? ' active' : ''}"
                    style="--float-order: ${idx}; --node-accent: ${esc(tool.accent)};"
                    aria-pressed="${isFirst}"
                    data-tool-id="${esc(tool.id)}"
                    data-tool-name="${esc(tool.name)}"
                    data-tool-vendor="${esc(tool.vendor)}"
                    data-tool-group="${esc(tool.groupLabel)}"
                    data-tool-used="${esc(tool.usedFor)}"
                    data-tool-workflow="${esc(tool.workflowFit)}"
                    data-tool-problem="${esc(tool.problemSolved)}">
                    <span class="eco-node-icon">${svgMarkup}</span>
                    <span>${esc(tool.name)}</span>
                  </button>`;
                    })
                    .join('')}
                </div>
              </div>`;
                })
                .join('')}
            </div>
          </div>

          <aside class="ecosystem-inspector reveal" aria-live="polite" aria-label="Selected platform workflow details">
            <div>
              <div class="inspector-head">
                <div class="inspector-logo-slot" id="inspectorLogo">
                  ${BRAND_LOGOS[defaultTool.id] || ''}
                </div>
                <div>
                  <h3 class="inspector-tool-name" id="inspectorToolName">${esc(defaultTool.name)}</h3>
                  <p class="inspector-tool-meta" id="inspectorToolMeta">${esc(defaultTool.vendor)} · ${esc(defaultTool.groupLabel)}</p>
                </div>
              </div>

              <div class="inspector-specs" style="margin-top: 22px;">
                <div class="inspector-spec-row">
                  <div class="inspector-spec-label" data-i18n="ai.inspector.usedFor">What it is used for</div>
                  <p class="inspector-spec-text" id="inspectorUsedFor">${esc(defaultTool.usedFor)}</p>
                </div>
                <div class="inspector-spec-row">
                  <div class="inspector-spec-label" data-i18n="ai.inspector.workflowFit">How it fits into my workflow</div>
                  <p class="inspector-spec-text" id="inspectorWorkflow">${esc(defaultTool.workflowFit)}</p>
                </div>
                <div class="inspector-spec-row">
                  <div class="inspector-spec-label" data-i18n="ai.inspector.problemSolved">Problem it helps solve</div>
                  <p class="inspector-spec-text" id="inspectorProblem">${esc(defaultTool.problemSolved)}</p>
                </div>
              </div>
            </div>

            <p class="inspector-hint" data-i18n="ai.inspector.hint">
              Hover, focus, or tap any logo on the left to inspect its specific role in production work.
            </p>
          </aside>
        </div>

        <div class="ai-capability-columns reveal">
          ${AI_ECOSYSTEM.groups
            .map(
              (group, idx) => `
          <div class="ai-cap-col">
            <span class="ai-cap-index tabular">${esc(group.index)}.</span>
            <h3 class="ai-cap-title" data-i18n="ai.cap${idx + 1}.title">${esc(group.title)}</h3>
            <p class="ai-cap-sub" data-i18n="ai.cap${idx + 1}.sub">${esc(group.subtitle)}</p>
            <ul class="ai-cap-list">
              ${group.capabilities.map((cap) => `<li>${esc(cap)}</li>`).join('')}
            </ul>
          </div>`
            )
            .join('')}
        </div>

        <p class="ai-closing-quote reveal" data-i18n="ai.closing">“${esc(AI_ECOSYSTEM.closingStatement)}”</p>
      </div>
    </section>`;
}

function renderWorkWithMeSection() {
  const firstStep = ENGAGEMENT_JOURNEY[0];
  return `<section class="section-block section-mist" id="work-with-me" aria-labelledby="work-with-me-heading">
      <div class="wrap">
        <div class="section-head-split reveal">
          <div>
            <p class="eyebrow" data-i18n="journey.eyebrow">How to Work With Me</p>
            <h2 class="section-title" id="work-with-me-heading" data-i18n="journey.title">Five clear steps from exploring work to starting your build.</h2>
          </div>
          <a href="/contact.html" class="btn-primary"><span data-i18n="nav.cta">Start a Project</span> ${ARROW_RIGHT_SVG}</a>
        </div>

        <div class="journey-layout">
          <div class="journey-steps reveal" role="group" aria-label="Client engagement sequence">
            ${ENGAGEMENT_JOURNEY.map(
              (step, idx) => `
            <button type="button"
              class="journey-step-btn${idx === 0 ? ' active' : ''}"
              aria-pressed="${idx === 0}"
              data-step-index="${idx}"
              data-step-num="${esc(step.index)}"
              data-preview-heading="${esc(step.previewHeading)}"
              data-preview-url="${esc(step.previewUrl)}"
              data-preview-items="${esc(step.previewItems.join('||'))}"
              data-cta-label="${esc(step.ctaLabel)}"
              data-cta-href="${esc(step.ctaHref)}">
              <span class="journey-step-num tabular">${esc(step.index)}</span>
              <span>
                <span class="journey-step-title">${esc(step.title)}</span>
                <span class="journey-step-desc">${esc(step.description)}</span>
              </span>
            </button>`
            ).join('')}
          </div>

          <div class="journey-stage reveal">
            <div class="browser-chrome">
              <div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <div class="browser-url" id="journeyStageUrl">${esc(firstStep.previewUrl)}</div>
              <div class="browser-chrome-spacer" style="width: 32px;" aria-hidden="true"></div>
            </div>
            <div class="journey-progress-rail" aria-hidden="true">
              ${ENGAGEMENT_JOURNEY.map(
                (_, idx) => `<span class="journey-rail-bar${idx === 0 ? ' done' : ''}"></span>`
              ).join('')}
            </div>

            <div class="journey-stage-body" id="journeyStageBody">
              <div>
                <p class="journey-preview-kicker tabular" id="journeyStageKicker">Step 01 of 0${ENGAGEMENT_JOURNEY.length}</p>
                <h3 class="journey-preview-heading" id="journeyStageHeading">${esc(firstStep.previewHeading)}</h3>
                <ul class="journey-preview-list" id="journeyStageList">
                  ${firstStep.previewItems.map((item) => `<li>${esc(item)}</li>`).join('')}
                </ul>
              </div>

              <div class="journey-stage-footer">
                <div style="display: flex; gap: 8px;">
                  <button type="button" id="journeyPrevBtn" class="btn-ghost-dark" style="min-height: 38px; padding: 6px 14px; font-size: 0.84rem;" aria-label="Previous step" data-i18n="journey.prev">Previous</button>
                  <button type="button" id="journeyNextBtn" class="btn-ghost-dark" style="min-height: 38px; padding: 6px 14px; font-size: 0.84rem;" aria-label="Next step" data-i18n="journey.next">Next Step</button>
                </div>
                <a href="${esc(firstStep.ctaHref)}" id="journeyStageCta" class="btn-link" style="color: var(--accent-on-dark);">
                  <span data-cta-text>${esc(firstStep.ctaLabel)}</span> ${ARROW_RIGHT_SVG}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function renderHomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featuredOnHome);

  return `${renderHead({
    title: 'T. Okhiria — WordPress & Front-End Developer',
    description:
      'Temperate Okhiria is a WordPress & Front-End Developer in Lagos engineering custom WordPress themes, Elementor Pro systems, WooCommerce stores, LMS academies, and AI-assisted workflows.',
    canonicalPath: '/'
  })}
${renderHeader('home')}
  <main id="main-content">
    <!-- 1. HERO -->
    <section class="hero-section" aria-labelledby="hero-heading">
      <div class="wrap">
        <div class="hero-split">
          <div class="hero-copy">
            <p class="eyebrow" data-i18n="hero.eyebrow">WordPress &amp; Front-End Developer · Lagos, Nigeria</p>
            <h1 class="hero-title" id="hero-heading" data-i18n="hero.title">Websites engineered for clarity, speed, and real business utility.</h1>
            <p class="hero-desc" data-i18n="hero.desc">
              I'm Temperate Okhiria. I design and engineer custom WordPress themes, Elementor Pro systems, WooCommerce storefronts, LMS platforms, and React web applications—combining hand-written code with modern AI-assisted development and automation workflows.
            </p>
            <div class="hero-actions">
              <a href="/contact.html" class="btn-primary"><span data-i18n="hero.ctaPrimary">Start a Project</span> ${ARROW_RIGHT_SVG}</a>
              <a href="/projects.html" class="btn-secondary" data-i18n="hero.ctaSecondary">Explore Case Studies</a>
            </div>
            <p class="hero-audience-note" data-i18n="hero.audience">
              Built for business owners launching credible web platforms, recruiters evaluating practical front-end &amp; WordPress code, and creative agencies seeking a dependable build partner.
            </p>
          </div>

          <div class="hero-stage-wrap">
            <div class="hero-stage" id="heroStage">
              <div class="browser-window">
                <div class="browser-chrome">
                  <div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                  <div class="browser-url" id="heroBrowserUrl">tokhiria.studio/architecture/wordpress-php</div>
                  <div class="browser-chrome-spacer" style="width: 32px;" aria-hidden="true"></div>
                </div>
                <div class="hero-stage-visual">
                  <img id="heroPreviewImg"
                    src="${SITE_META.generatedAssets.serviceArchitecture}"
                    alt="Isometric 3D technical cutaway illustrating modular WordPress, code, and responsive screen architecture"
                    width="800" height="600" referrerpolicy="no-referrer">
                </div>

                <div class="hero-focus-switcher" role="group" aria-label="Interactive engineering focus selector">
                  <button type="button" class="studio-token active" aria-pressed="true"
                    data-token-url="tokhiria.studio/architecture/wordpress-php"
                    data-token-img="${SITE_META.generatedAssets.serviceArchitecture}"
                    data-token-alt="Isometric 3D technical cutaway illustrating modular WordPress, code, and responsive screen architecture"
                    data-token-detail="Custom PHP templates, Custom Post Types (CPT), and ACF workflows without plugin bloat."
                    data-token-href="/services/custom-themes.html">
                    <span class="studio-token-code" data-i18n="hero.token1.code">01 · WordPress</span>
                    <span class="studio-token-label" data-i18n="hero.token1.label">Custom Themes</span>
                  </button>
                  <button type="button" class="studio-token" aria-pressed="false"
                    data-token-url="tokhiria.studio/workflows/ai-automation"
                    data-token-img="${SITE_META.generatedAssets.automationHub}"
                    data-token-alt="3D isometric hardware and pipeline hub representing AI-assisted engineering and workflow automation"
                    data-token-detail="AI-assisted debugging, rapid UI prototyping, and workflow automation with n8n, Make, and Zapier."
                    data-token-href="#ai-automation">
                    <span class="studio-token-code" data-i18n="hero.token2.code">02 · AI &amp; Automation</span>
                    <span class="studio-token-label" data-i18n="hero.token2.label">Smart Workflows</span>
                  </button>
                  <button type="button" class="studio-token" aria-pressed="false"
                    data-token-url="tokhiria.studio/products/shoziq-connect"
                    data-token-img="${SITE_META.generatedAssets.heroCharacter}"
                    data-token-alt="3D illustration of developer Temperate Okhiria working on responsive front-end layouts"
                    data-token-detail="Semantic HTML5, modern CSS3, ES6+ JavaScript, React &amp; Vite interfaces deployed cleanly."
                    data-token-href="/projects/shoziq-connect.html">
                    <span class="studio-token-code" data-i18n="hero.token3.code">03 · Front-End</span>
                    <span class="studio-token-label" data-i18n="hero.token3.label">React &amp; UI</span>
                  </button>
                </div>

                <div class="studio-token-caption">
                  <span id="studioTokenCaption">Custom PHP templates, Custom Post Types (CPT), and ACF workflows without plugin bloat.</span>
                  <a id="studioTokenLink" href="/services/custom-themes.html" class="btn-link" style="color: var(--accent-on-dark);"><span data-i18n="hero.tokenExplore">Explore</span> ${ARROW_RIGHT_SVG}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-fact-strip">
        <div class="wrap">
          <div class="fact-grid">
            <div class="fact-item">
              <div class="fact-label" data-i18n="hero.fact1.label">Core Engineering</div>
              <div class="fact-value">WordPress, PHP &amp; ACF</div>
            </div>
            <div class="fact-item">
              <div class="fact-label" data-i18n="hero.fact2.label">Front-End &amp; Product</div>
              <div class="fact-value">HTML5 · CSS3 · JS · React</div>
            </div>
            <div class="fact-item">
              <div class="fact-label" data-i18n="hero.fact3.label">Location &amp; Timezone</div>
              <div class="fact-value">${esc(SITE_META.location)}</div>
            </div>
            <div class="fact-item">
              <div class="fact-label" data-i18n="hero.fact4.label">Availability</div>
              <div class="fact-value meta-live" data-i18n="hero.fact4.value">Available for Hire &amp; Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. SELECTED PROJECTS — OPEN EDITORIAL BROWSER SHOWCASES -->
    <section class="section-block" aria-labelledby="selected-work-heading">
      <div class="wrap">
        <div class="section-head-split reveal">
          <div>
            <p class="eyebrow" data-i18n="work.eyebrow">Selected Case Studies</p>
            <h2 class="section-title" id="selected-work-heading" data-i18n="work.title">Digital products and client platforms built for real use.</h2>
          </div>
          <a href="/projects.html" class="btn-link"><span data-i18n="work.viewAll">View all ${PROJECTS.length} case studies</span> ${ARROW_RIGHT_SVG}</a>
        </div>

        <div class="editorial-projects-list">
          ${featuredProjects
            .map(
              (project, idx) => `
          <article class="editorial-project-row${idx % 2 === 1 ? ' reversed' : ''} reveal">
            <div class="editorial-project-media">
              <a href="/projects/${project.slug}.html" class="browser-preview-frame" aria-label="Open case study for ${esc(project.title)}">
                <div class="browser-chrome">
                  <div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                  <div class="browser-url">${esc(project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '') : `case-study/${project.slug}`)}</div>
                  <div class="browser-chrome-spacer" style="width: 28px;" aria-hidden="true"></div>
                </div>
                <div class="browser-preview-screen">
                  <img src="${esc(project.coverImage)}" alt="${esc(project.coverAlt)}" referrerpolicy="no-referrer">
                </div>
              </a>
            </div>

            <div class="editorial-project-info">
              <div class="meta-line">
                <span class="${project.category === 'client' ? 'meta-accent' : ''}">${esc(project.categoryLabel)}</span>
                <span aria-hidden="true">·</span>
                <span>${esc(project.typeLabel)}</span>
                <span aria-hidden="true">·</span>
                <span class="tabular">${esc(project.year)}</span>
              </div>
              <h3 class="editorial-project-title">
                <a href="/projects/${project.slug}.html">${esc(project.title)}</a>
              </h3>
              <p class="editorial-project-summary">${esc(project.summary)}</p>
              <p class="tech-inline">${esc(project.technologies.join(' · '))}</p>
              <div class="editorial-project-actions">
                <a href="/projects/${project.slug}.html" class="btn-link"><span data-i18n="work.readCase">Read Case Study</span> ${ARROW_RIGHT_SVG}</a>
                ${
                  project.liveUrl
                    ? `<a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="meta-line"><span data-i18n="work.visitLive">Visit live site</span> ${EXTERNAL_SVG}</a>`
                    : `<span class="meta-line">Role: ${esc(project.role)}</span>`
                }
              </div>
            </div>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 3. AI-ASSISTED DEVELOPMENT & INTELLIGENT AUTOMATION ECOSYSTEM -->
    ${renderAiEcosystemSection()}

    <!-- 4. SERVICES LEDGER -->
    <section class="section-block" aria-labelledby="services-preview-heading">
      <div class="wrap">
        <div class="services-stage-grid">
          <div class="services-visual-sticky reveal">
            <p class="eyebrow" data-i18n="services.eyebrow">Services</p>
            <h2 class="section-title" id="services-preview-heading" data-i18n="services.title">Six focused ways I build for businesses and teams.</h2>
            <p class="section-lead" data-i18n="services.lead">
              Every service opens a dedicated specification page covering the problems solved, deliverables, technology stack, and relevant real-world builds.
            </p>
            <div class="studio-illustration-frame">
              <img src="${SITE_META.generatedAssets.craftProcess}" alt="3D illustration depicting wireframe blueprint evolving into a finished responsive website" referrerpolicy="no-referrer">
            </div>
            <div>
              <a href="/services.html" class="btn-secondary"><span data-i18n="services.compareCta">Compare All Services &amp; Tiers</span> ${ARROW_RIGHT_SVG}</a>
            </div>
          </div>

          <div class="services-index-list">
            ${SERVICES.map(
              (srv) => `
            <a href="/services/${srv.slug}.html" class="service-row-link reveal">
              <span class="service-row-num tabular">${esc(srv.index)}</span>
              <div>
                <h3 class="service-row-title">${esc(srv.title)}</h3>
                <p class="service-row-desc">${esc(srv.tagline)}</p>
              </div>
              <span class="service-row-arrow">${ARROW_RIGHT_SVG}</span>
            </a>`
            ).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- 5. HOW TO REACH AND WORK WITH ME (ANIMATED 5-STEP SEQUENCE) -->
    ${renderWorkWithMeSection()}

    <!-- 6. WHO I WORK WITH (OPEN EDITORIAL STRIP) -->
    <section class="section-block" aria-labelledby="audiences-heading">
      <div class="wrap">
        <div class="section-head-split reveal">
          <div>
            <p class="eyebrow" data-i18n="collab.eyebrow">Collaboration</p>
            <h2 class="section-title" id="audiences-heading" data-i18n="collab.title">Built for business owners, hiring teams, and agency partners.</h2>
          </div>
          <a href="/about.html" class="btn-link"><span data-i18n="collab.moreLink">More about my background</span> ${ARROW_RIGHT_SVG}</a>
        </div>

        <div class="audiences-strip reveal">
          <div class="audience-column">
            <span class="audience-index tabular" data-i18n="collab.col1.eyebrow">01 · Business Owners</span>
            <h3 class="audience-title" data-i18n="collab.col1.title">End-to-end delivery without guesswork</h3>
            <p class="audience-desc" data-i18n="collab.col1.desc">
              From structuring your pages to local XAMPP staging, WooCommerce payments, SSL setup, business email configuration, and team handover.
            </p>
          </div>

          <div class="audience-column">
            <span class="audience-index tabular" data-i18n="collab.col2.eyebrow">02 · Recruiters &amp; Employers</span>
            <h3 class="audience-title" data-i18n="collab.col2.title">Production habits proven in live code</h3>
            <p class="audience-desc" data-i18n="collab.col2.desc">
              Practical experience spanning custom WordPress PHP themes, ACF, CPT, semantic HTML5, modern CSS3, JavaScript, React, and AI-assisted workflows.
            </p>
          </div>

          <div class="audience-column">
            <span class="audience-index tabular" data-i18n="collab.col3.eyebrow">03 · Creative &amp; Tech Agencies</span>
            <h3 class="audience-title" data-i18n="collab.col3.title">Dependable execution on schedule</h3>
            <p class="audience-desc" data-i18n="collab.col3.desc">
              Clean translation of Figma designs into responsive Elementor Pro design systems, bespoke PHP templates, or modular front-end builds.
            </p>
          </div>
        </div>
      </div>
    </section>

    ${renderClosingCta()}
  </main>
${renderFooter()}`;
}

function renderAboutPage() {
  return `${renderHead({
    title: 'About Temperate Okhiria — WordPress & Front-End Developer',
    description:
      'Background, technical capabilities, AI-assisted development workflow, and production launch process of Temperate E. Okhiria in Lagos, Nigeria.',
    canonicalPath: '/about.html'
  })}
${renderHeader('about')}
  <main id="main-content">
    <section class="page-hero">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/index.html" data-i18n="nav.home">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.about">About</span>
        </nav>
        <p class="eyebrow" data-i18n="about.eyebrow">About Temperate</p>
        <h1 class="page-hero-title" data-i18n="about.heroTitle">Practical web engineering grounded in real production delivery.</h1>
        <p class="page-hero-lead">
          I'm Temperate E. Okhiria, a WordPress Designer and Front-End Developer based in Lagos, Nigeria—building purposeful websites and web platforms for businesses, agencies, and teams.
        </p>
      </div>
    </section>

    <!-- STORY & PORTRAIT -->
    <section class="section-block">
      <div class="wrap">
        <div class="about-story-grid">
          <div class="reveal">
            <div class="portrait-frame">
              <img src="${SITE_META.portraitImage}" alt="Portrait of Temperate Okhiria, WordPress and Front-End Developer" width="520" height="580">
            </div>
            <div class="portrait-caption">
              <strong style="font-size: 1.05rem;">${esc(SITE_META.fullName)}</strong>
              <span class="meta-line">${esc(SITE_META.role)} · Lagos, Nigeria</span>
            </div>
          </div>

          <div class="reveal">
            <p class="eyebrow">Background &amp; Approach</p>
            <h2 class="section-title" style="margin-bottom: 20px;">From local XAMPP builds to custom PHP themes, React products, and modern automation.</h2>
            <div class="about-prose">
              <p>
                My work centers on helping businesses, nonprofits, founders, and agencies launch websites that look authoritative, perform cleanly on mobile networks, and stay simple for non-technical teams to manage.
              </p>
              <p>
                On WordPress engagements, I cover both structured visual design systems (using Elementor Pro and disciplined CSS) and deeper engineering—writing custom PHP theme templates, Custom Post Types (CPT), Advanced Custom Fields (ACF), WooCommerce storefronts, and WordPress LMS platforms.
              </p>
              <p>
                Outside WordPress, I build front-end interfaces with semantic HTML5, modern CSS3, ES6+ JavaScript, React, Vite, and Supabase—demonstrated in projects like Shoziq Connect and TEMZI—while handling hosting migration, DNS, SSL security, and business email setup.
              </p>
            </div>
            <div class="hero-actions">
              <a href="/projects.html" class="btn-primary">Explore My Projects ${ARROW_RIGHT_SVG}</a>
              <a href="${SITE_META.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">GitHub Profile</a>
              <a href="${SITE_META.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- INTERACTIVE CAPABILITIES MATRIX -->
    <section class="section-block section-navy" aria-labelledby="capabilities-heading">
      <div class="wrap">
        <div class="section-head-split reveal">
          <div>
            <p class="eyebrow">Capabilities Matrix</p>
            <h2 class="section-title" id="capabilities-heading">Core skills mapped directly to real builds.</h2>
          </div>
        </div>

        <div class="capabilities-explorer">
          <div class="studio-illustration-frame dark reveal">
            <img src="${SITE_META.generatedAssets.aboutStudio}" alt="3D isometric workstation showcasing modular interface code and design architecture" loading="lazy" referrerpolicy="no-referrer">
          </div>

          <div class="reveal">
            <div class="cap-tabs" role="tablist" aria-label="Capability categories">
              ${CAPABILITIES.map(
                (cap, i) =>
                  `<button type="button" class="cap-tab-btn${i === 0 ? ' active' : ''}" role="tab" aria-selected="${i === 0}" data-cap-tab="${cap.id}">${esc(cap.title)}</button>`
              ).join('')}
            </div>

            ${CAPABILITIES.map((cap, i) => {
              const related = cap.relatedSlugs
                .map((slug) => PROJECTS.find((p) => p.slug === slug))
                .filter(Boolean);
              return `
            <div class="cap-panel${i === 0 ? ' active' : ''}" role="tabpanel" data-cap-panel="${cap.id}">
              <h3 style="font-size: 1.45rem; color: #ffffff;">${esc(cap.title)}</h3>
              <p style="margin-top: 8px; color: var(--ink-on-dark-muted);">${esc(cap.summary)}</p>
              <ul class="cap-items-list">
                ${cap.items.map((item) => `<li>${esc(item)}</li>`).join('')}
              </ul>
              <div class="cap-related-row">
                <span class="meta-line">Applied in:</span>
                ${related
                  .map(
                    (proj) =>
                      `<a href="/projects/${proj.slug}.html" class="btn-link" style="font-size: 0.9rem;">${esc(proj.title)}</a>`
                  )
                  .join('<span aria-hidden="true" style="color: var(--ink-on-dark-muted);">·</span>')}
              </div>
            </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- INTERACTIVE 4-STEP PROCESS -->
    <section class="section-block section-mist" id="process-heading" aria-labelledby="process-heading-title">
      <div class="wrap">
        <div class="section-head-split reveal">
          <div>
            <p class="eyebrow">Development Workflow</p>
            <h2 class="section-title" id="process-heading-title">A transparent process from discovery to live launch.</h2>
          </div>
        </div>

        <div class="process-interactive">
          <div class="process-steps-nav reveal">
            ${PROCESS_STEPS.map(
              (step, idx) => `
            <button type="button" class="process-step-btn${idx === 0 ? ' active' : ''}" aria-pressed="${idx === 0}" data-step-deliverable="${esc(step.deliverable)}">
              <div class="process-step-head">
                <span class="tech-code" style="color: var(--accent);">${esc(step.index)}.</span>
                <span>${esc(step.title)}</span>
              </div>
              <p class="process-step-body">${esc(step.summary)}</p>
            </button>`
            ).join('')}
          </div>

          <div class="reveal">
            <div class="studio-illustration-frame">
              <img src="${SITE_META.generatedAssets.serviceArchitecture}" alt="3D technical illustration showing responsive multi-screen website engineering" loading="lazy" referrerpolicy="no-referrer">
            </div>
            <div class="process-deliverable-bar">
              <div class="fact-label">Stage Deliverable</div>
              <div class="fact-value" id="processDeliverable">${esc(PROCESS_STEPS[0].deliverable)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section-block" aria-labelledby="faq-heading">
      <div class="wrap">
        <div class="faq-layout">
          <div class="reveal">
            <p class="eyebrow">Frequently Asked Questions</p>
            <h2 class="section-title" id="faq-heading">Clear answers on scoping, timelines, and handover.</h2>
            <p class="section-lead" style="margin-top: 14px;">
              How projects are quoted, engineered, and handed over to your team.
            </p>
            <div style="margin-top: 24px;">
              <a href="/contact.html" class="btn-secondary">Ask a Specific Question ${ARROW_RIGHT_SVG}</a>
            </div>
          </div>

          <div class="faq-list reveal" id="faqAccordion">
            ${FAQS.map(
              (faq, idx) => `
            <div class="faq-item${idx === 0 ? ' open' : ''}">
              <h3>
                <button type="button" class="faq-trigger" id="faq-t-${faq.num}" aria-expanded="${idx === 0}" aria-controls="faq-p-${faq.num}">
                  <span class="faq-trigger-left">
                    <span class="faq-num tabular">${esc(faq.num)}</span>
                    <span class="faq-question">${esc(faq.question)}</span>
                  </span>
                  <span class="faq-plus" aria-hidden="true"></span>
                </button>
              </h3>
              <div class="faq-panel" id="faq-p-${faq.num}" role="region" aria-labelledby="faq-t-${faq.num}" aria-hidden="${idx !== 0}">
                <div class="faq-panel-inner">
                  <p class="faq-answer">${esc(faq.answer)}</p>
                </div>
              </div>
            </div>`
            ).join('')}
          </div>
        </div>
      </div>
    </section>

    ${renderClosingCta()}
  </main>
${renderFooter()}`;
}

function renderServicesOverviewPage() {
  return `${renderHead({
    title: 'Services — WordPress, Custom Themes, WooCommerce & LMS | T. Okhiria',
    description:
      'Explore dedicated WordPress development services by Temperate Okhiria: Business Websites, Custom PHP Themes, Elementor Pro, WooCommerce E-Commerce, Website Redesigns, and LMS Academies.',
    canonicalPath: '/services.html'
  })}
${renderHeader('services')}
  <main id="main-content">
    <section class="page-hero">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/index.html" data-i18n="nav.home">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.services">Services</span>
        </nav>
        <div class="page-hero-grid">
          <div>
            <p class="eyebrow" data-i18n="servicesPage.eyebrow">Services</p>
            <h1 class="page-hero-title" data-i18n="servicesPage.heroTitle">WordPress &amp; front-end engineering tailored to your scope.</h1>
            <p class="page-hero-lead">
              Select any service below to review the specific problems it solves, included deliverables, technical stack, and related builds.
            </p>
          </div>
          <div class="studio-illustration-frame">
            <img src="${SITE_META.generatedAssets.serviceArchitecture}" alt="3D illustration of modular website architecture across desktop and mobile screens" referrerpolicy="no-referrer">
          </div>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="wrap">
        <div class="services-editorial-ledger">
          ${SERVICES.map(
            (srv) => `
          <article class="service-ledger-entry reveal">
            <div class="service-ledger-num tabular">${esc(srv.index)}.</div>
            <div>
              <h2 style="font-size: 1.55rem;">
                <a href="/services/${srv.slug}.html">${esc(srv.title)}</a>
              </h2>
              <p style="margin-top: 10px; color: var(--ink-secondary); max-width: 48ch;">${esc(srv.tagline)}</p>
              <p class="tech-inline" style="margin-top: 14px;">${esc(srv.technologies.slice(0, 5).join(' · '))}</p>
            </div>
            <div>
              <ul class="service-overview-list">
                ${srv.offerings.slice(0, 3).map((item) => `<li>${esc(item)}</li>`).join('')}
              </ul>
              <div style="margin-top: 18px; display: flex; flex-wrap: wrap; gap: 20px; align-items: center;">
                <a href="/services/${srv.slug}.html" class="btn-link">View Service Details ${ARROW_RIGHT_SVG}</a>
                <a href="/contact.html?service=${encodeURIComponent(srv.selectValue)}" class="meta-line">Enquire</a>
              </div>
            </div>
          </article>`
          ).join('')}
        </div>
      </div>
    </section>

    <!-- TIER COMPARISON TABLE -->
    <section class="section-block section-mist" id="compare-heading" aria-labelledby="compare-heading-title">
      <div class="wrap">
        <p class="eyebrow">Scope Comparison</p>
        <h2 class="section-title" id="compare-heading-title">Compare deliverables across core WordPress tiers.</h2>
        <div class="comparison-table-wrap reveal">
          <table class="comparison-table">
            <thead>
              <tr>
                <th scope="col">Deliverable / Feature</th>
                <th scope="col">Business &amp; Elementor Pro</th>
                <th scope="col">Custom Theme &amp; PHP</th>
                <th scope="col">E-Commerce &amp; LMS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Ideal For</th>
                <td>SMEs, agencies &amp; service businesses</td>
                <td>Organizations needing custom data models</td>
                <td>Online stores &amp; training academies</td>
              </tr>
              <tr>
                <th scope="row">Typical Timeline</th>
                <td class="tabular">2 – 3 weeks</td>
                <td class="tabular">3 – 5 weeks</td>
                <td class="tabular">3 – 6 weeks</td>
              </tr>
              <tr>
                <th scope="row">Responsive Mobile &amp; Tablet UI</th>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
              <tr>
                <th scope="row">Custom PHP, CPT &amp; ACF Workflows</th>
                <td>Standard pages</td>
                <td>Bespoke theme templates</td>
                <td>Store / LMS extensions</td>
              </tr>
              <tr>
                <th scope="row">Payments (Paystack / Global)</th>
                <td>Lead &amp; WhatsApp forms</td>
                <td>Custom form / lookup flows</td>
                <td>Tested live checkout</td>
              </tr>
              <tr>
                <th scope="row">Hosting, SSL &amp; Business Email</th>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    ${renderClosingCta()}
  </main>
${renderFooter()}`;
}

function renderServiceDetailPage(service) {
  const relatedProjects = service.relatedProjectSlugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter(Boolean);

  return `${renderHead({
    title: `${service.title} — Services | T. Okhiria`,
    description: service.tagline,
    canonicalPath: `/services/${service.slug}.html`
  })}
${renderHeader('services')}
  <main id="main-content">
    <section class="page-hero">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/index.html">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/services.html">Services</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${esc(service.shortTitle)}</span>
        </nav>

        <div class="page-hero-grid">
          <div>
            <p class="eyebrow">Service ${esc(service.index)}</p>
            <h1 class="page-hero-title">${esc(service.title)}</h1>
            <p class="page-hero-lead">${esc(service.introduction)}</p>
            <div class="hero-actions">
              <a href="/contact.html?service=${encodeURIComponent(service.selectValue)}" class="btn-primary">Enquire About This Service ${ARROW_RIGHT_SVG}</a>
              <a href="/services.html" class="btn-secondary">All Services</a>
            </div>
          </div>

          <div class="studio-illustration-frame">
            <img src="${esc(service.heroVisual)}" alt="${esc(service.heroAlt)}" referrerpolicy="no-referrer">
          </div>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="wrap">
        <div class="detail-two-col">
          <div class="detail-column reveal">
            <p class="eyebrow">Problems It Solves</p>
            <h2 style="font-size: 1.55rem;">Challenges this engagement addresses</h2>
            <ul class="detail-list">
              ${service.problemsSolved.map((p) => `<li>${esc(p)}</li>`).join('')}
            </ul>
          </div>

          <div class="detail-column reveal">
            <p class="eyebrow">What I Offer</p>
            <h2 style="font-size: 1.55rem;">Included engineering &amp; deliverables</h2>
            <ul class="detail-list">
              ${service.offerings.map((o) => `<li>${esc(o)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="detail-tech-strip reveal">
          <p class="eyebrow" style="margin-bottom: 6px;">Relevant Technologies</p>
          <p class="tech-inline" style="font-size: 0.96rem; color: var(--ink);">${esc(service.technologies.join(' · '))}</p>
        </div>
      </div>
    </section>

    <section class="section-block section-mist" aria-labelledby="related-proj-heading">
      <div class="wrap">
        <div class="section-head-split reveal">
          <div>
            <p class="eyebrow">Related Builds</p>
            <h2 class="section-title" id="related-proj-heading">Projects demonstrating this capability.</h2>
          </div>
          <a href="/projects.html" class="btn-link">Browse all projects ${ARROW_RIGHT_SVG}</a>
        </div>

        <div class="projects-archive-grid">
          ${relatedProjects
            .map(
              (project) => `
          <article class="archive-card reveal">
            <a href="/projects/${project.slug}.html" class="browser-preview-frame">
              <div class="browser-chrome">
                <div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                <div class="browser-url">${esc(project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '') : `case-study/${project.slug}`)}</div>
                <div class="browser-chrome-spacer" style="width: 24px;" aria-hidden="true"></div>
              </div>
              <div class="browser-preview-screen">
                <img src="${esc(project.coverImage)}" alt="${esc(project.coverAlt)}" loading="lazy" referrerpolicy="no-referrer">
              </div>
            </a>
            <div class="archive-card-body">
              <div>
                <div class="meta-line">
                  <span class="meta-accent">${esc(project.categoryLabel)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${esc(project.typeLabel)}</span>
                </div>
                <h3 class="project-card-title">
                  <a href="/projects/${project.slug}.html">${esc(project.title)}</a>
                </h3>
                <p class="project-card-desc">${esc(project.summary)}</p>
              </div>
              <div class="project-card-footer">
                <a href="/projects/${project.slug}.html" class="btn-link">Read Case Study ${ARROW_RIGHT_SVG}</a>
              </div>
            </div>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    ${renderClosingCta()}
  </main>
${renderFooter()}`;
}

function renderProjectsArchivePage() {
  return `${renderHead({
    title: 'Projects & Case Studies — T. Okhiria',
    description:
      'Explore authentic client builds, personal products, and active WordPress and React projects by Temperate Okhiria. Open any project for its full case study.',
    canonicalPath: '/projects.html'
  })}
${renderHeader('projects')}
  <main id="main-content">
    <section class="page-hero">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/index.html" data-i18n="nav.home">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.projects">Projects</span>
        </nav>
        <p class="eyebrow" data-i18n="projectsPage.eyebrow">Portfolio Archive</p>
        <h1 class="page-hero-title" data-i18n="projectsPage.heroTitle">Client builds, personal products, and active engineering work.</h1>
        <p class="page-hero-lead">
          Every entry opens its own dedicated case study detailing the background, problem solved, my role, technologies, build process, visuals, and real outcome.
        </p>
      </div>
    </section>

    <section class="section-block">
      <div class="wrap">
        <div class="portfolio-toolbar">
          <div class="toolbar-top">
            <div class="segmented-group" role="group" aria-label="Filter projects by status">
              <button type="button" class="filter-btn active" data-filter="all" aria-pressed="true">
                <span data-i18n="projectsPage.filterAll">All Work</span>
                <span class="tabular" data-filter-count="all">${PROJECTS.length}</span>
              </button>
              <button type="button" class="filter-btn" data-filter="client" aria-pressed="false">
                <span data-i18n="projectsPage.filterClient">Client Work</span>
                <span class="tabular" data-filter-count="client">${PROJECTS.filter((p) => p.category === 'client').length}</span>
              </button>
              <button type="button" class="filter-btn" data-filter="product" aria-pressed="false">
                <span data-i18n="projectsPage.filterProduct">Personal Products</span>
                <span class="tabular" data-filter-count="product">${PROJECTS.filter((p) => p.category === 'product').length}</span>
              </button>
              <button type="button" class="filter-btn" data-filter="development" aria-pressed="false">
                <span data-i18n="projectsPage.filterDev">In Development</span>
                <span class="tabular" data-filter-count="development">${PROJECTS.filter((p) => p.category === 'development').length}</span>
              </button>
            </div>

            <div class="search-box-wrap">
              <input type="search" id="projectSearch" class="search-input" placeholder="Search projects or stack..." data-i18n-placeholder="projectsPage.searchPlaceholder" aria-label="Search projects by title or technology">
              <button type="button" id="clearProjectSearch" class="search-clear-btn" aria-label="Clear search query" hidden>×</button>
            </div>
          </div>

          <div class="toolbar-top">
            <div class="stack-bar" role="group" aria-label="Filter projects by technology">
              <button type="button" class="stack-btn active" data-stack-filter="all" aria-pressed="true" data-i18n="projectsPage.allStacks">All Stacks</button>
              <button type="button" class="stack-btn" data-stack-filter="wordpress" aria-pressed="false">WordPress</button>
              <button type="button" class="stack-btn" data-stack-filter="ecommerce" aria-pressed="false">WooCommerce</button>
              <button type="button" class="stack-btn" data-stack-filter="custom-php" aria-pressed="false">Custom PHP / ACF</button>
              <button type="button" class="stack-btn" data-stack-filter="lms" aria-pressed="false">LMS</button>
              <button type="button" class="stack-btn" data-stack-filter="react" aria-pressed="false">React &amp; Full-Stack</button>
            </div>

            <div style="display: flex; align-items: center; gap: 14px;">
              <p class="meta-line tabular" id="filterResultsText" aria-live="polite">Showing ${PROJECTS.length} of ${PROJECTS.length} projects</p>
              <button type="button" id="resetProjectFilters" class="btn-link" style="font-size: 0.85rem; background: none; border: none; cursor: pointer;" data-i18n="projectsPage.reset" hidden>Reset filters</button>
            </div>
          </div>
        </div>

        <div class="projects-archive-grid">
          ${PROJECTS.map(
            (project) => `
          <article class="archive-card reveal"
            data-slug="${esc(project.slug)}"
            data-category="${esc(project.category)}"
            data-stack="${esc(project.stackKeys.join(' '))}"
            data-type="${esc(project.typeLabel)}"
            data-status="${esc(project.categoryLabel)}"
            data-role="${esc(project.role)}"
            data-tech="${esc(project.technologies.join('|'))}"
            data-keywords="${esc(project.keywords.join(' '))}">
            <a href="/projects/${project.slug}.html" class="browser-preview-frame" aria-label="Read case study: ${esc(project.title)}">
              <div class="browser-chrome">
                <div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                <div class="browser-url">${esc(project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '') : `case-study/${project.slug}`)}</div>
                <div class="browser-chrome-spacer" style="width: 22px;" aria-hidden="true"></div>
              </div>
              <div class="browser-preview-screen">
                <img src="${esc(project.coverImage)}" alt="${esc(project.coverAlt)}" loading="lazy" referrerpolicy="no-referrer">
              </div>
            </a>
            <div class="archive-card-body">
              <div>
                <div class="meta-line">
                  <span class="${project.category === 'client' ? 'meta-accent' : ''}">${esc(project.categoryLabel)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${esc(project.typeLabel)}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">${esc(project.year)}</span>
                </div>
                <h2 class="project-card-title">
                  <a href="/projects/${project.slug}.html">${esc(project.title)}</a>
                </h2>
                <p class="project-card-desc">${esc(project.summary)}</p>
              </div>
              <div>
                <p class="tech-inline" style="margin-bottom: 12px;">${esc(project.technologies.join(' · '))}</p>
                <div class="project-card-footer">
                  <a href="/projects/${project.slug}.html" class="btn-link">Case Study ${ARROW_RIGHT_SVG}</a>
                  ${
                    project.liveUrl
                      ? `<a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="meta-line">Live ${EXTERNAL_SVG}</a>`
                      : `<span class="meta-line">${esc(project.role)}</span>`
                  }
                </div>
              </div>
            </div>
          </article>`
          ).join('')}
        </div>

        <div id="projectsEmpty" hidden style="padding: 48px 24px; text-align: center; background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-md); margin-top: 24px;">
          <h2 style="font-size: 1.4rem;">No matching projects found</h2>
          <p class="section-lead" style="margin: 10px auto 20px;">Try clearing your search or switching back to all categories and stacks.</p>
          <button type="button" id="emptyResetFilters" class="btn-secondary">Reset All Filters</button>
        </div>
      </div>
    </section>

    ${renderClosingCta()}
  </main>
${renderFooter()}`;
}

function renderProjectCaseStudyPage(project, index) {
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return `${renderHead({
    title: `${project.title} — Case Study | T. Okhiria`,
    description: project.summary,
    canonicalPath: `/projects/${project.slug}.html`,
    ogImage: project.coverImage.startsWith('/') ? `${SITE_META.siteUrl}${project.coverImage}` : project.coverImage
  })}
${renderHeader('projects')}
  <main id="main-content">
    <section class="page-hero">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/index.html">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/projects.html">Projects</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${esc(project.title)}</span>
        </nav>

        <p class="eyebrow">${esc(project.categoryLabel)} · ${esc(project.typeLabel)}</p>
        <h1 class="page-hero-title">${esc(project.title)}</h1>
        <p class="page-hero-lead">${esc(project.overview)}</p>

        <div class="hero-actions">
          ${
            project.liveUrl
              ? `<a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">${esc(project.liveLabel || 'Visit Live Site')} ${EXTERNAL_SVG}</a>`
              : ''
          }
          <a href="/contact.html" class="btn-secondary">Discuss a Similar Project</a>
        </div>

        <div class="case-meta-strip">
          <div class="case-meta-cell">
            <div class="fact-label">Project Status</div>
            <div class="fact-value">${esc(project.categoryLabel)}</div>
          </div>
          <div class="case-meta-cell">
            <div class="fact-label">My Role</div>
            <div class="fact-value">${esc(project.role)}</div>
          </div>
          <div class="case-meta-cell">
            <div class="fact-label">Category</div>
            <div class="fact-value">${esc(project.typeLabel)}</div>
          </div>
          <div class="case-meta-cell">
            <div class="fact-label">Timeline / Year</div>
            <div class="fact-value tabular">${esc(project.year)}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- BACKGROUND, PROBLEM & PROCESS -->
    <section class="section-block">
      <div class="wrap">
        <div class="case-story-grid">
          <div style="display: flex; flex-direction: column; gap: 32px;" class="reveal">
            <div class="detail-column" style="border-top-color: var(--border);">
              <p class="eyebrow">01 · Client / Project Background</p>
              <h2 style="font-size: 1.55rem; margin-bottom: 10px;">Context</h2>
              <p style="color: var(--ink-secondary);">${esc(project.background)}</p>
            </div>

            <div class="detail-column" style="border-top-color: var(--border);">
              <p class="eyebrow">02 · Problem &amp; Objective</p>
              <h2 style="font-size: 1.55rem; margin-bottom: 10px;">What needed to be solved</h2>
              <p style="color: var(--ink-secondary);">${esc(project.problem)}</p>
            </div>

            <div class="detail-column" style="border-top-color: var(--border);">
              <p class="eyebrow">03 · Outcome &amp; Results</p>
              <h2 style="font-size: 1.55rem; margin-bottom: 10px;">What was delivered</h2>
              <p style="color: var(--ink-secondary);">${esc(project.outcome)}</p>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 32px;" class="reveal">
            <div class="detail-column">
              <p class="eyebrow">Design &amp; Development Process</p>
              <h2 style="font-size: 1.45rem;">How it was engineered</h2>
              <ol class="detail-list">
                ${project.process
                  .map(
                    (step, i) =>
                      `<li><strong class="tech-code" style="color: var(--accent); margin-right: 8px;">0${i + 1}.</strong>${esc(step)}</li>`
                  )
                  .join('')}
              </ol>
            </div>

            <div class="detail-column" style="border-top-color: var(--border);">
              <p class="eyebrow" style="margin-bottom: 8px;">Technologies Used</p>
              <p class="tech-inline" style="font-size: 0.96rem; color: var(--ink);">${esc(project.technologies.join(' · '))}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SCREENSHOTS & VISUALS -->
    <section class="section-block section-mist" aria-labelledby="visuals-heading">
      <div class="wrap">
        <p class="eyebrow">Screenshots &amp; Visuals</p>
        <h2 class="section-title" id="visuals-heading" style="margin-bottom: 32px;">Project Visual Documentation</h2>

        <div class="case-screenshots-grid${project.screenshots.length === 1 ? ' single' : ''}">
          ${project.screenshots
            .map(
              (shot) => `
          <figure class="screenshot-figure reveal">
            <div class="browser-preview-frame">
              <div class="browser-chrome">
                <div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                <div class="browser-url">${esc(project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '') : `preview/${project.slug}`)}</div>
                <div class="browser-chrome-spacer" style="width: 24px;" aria-hidden="true"></div>
              </div>
              <div class="browser-preview-screen">
                <img src="${esc(shot.src)}" alt="${esc(shot.caption)}" loading="lazy" referrerpolicy="no-referrer">
              </div>
            </div>
            <figcaption class="screenshot-figure-caption">${esc(shot.caption)}</figcaption>
          </figure>`
            )
            .join('')}
        </div>

        <div class="case-pager" style="margin-top: 48px;">
          <a href="/projects/${prevProject.slug}.html" class="btn-secondary">← Previous: ${esc(prevProject.title)}</a>
          <a href="/projects.html" class="btn-link">All Projects</a>
          <a href="/projects/${nextProject.slug}.html" class="btn-secondary">Next: ${esc(nextProject.title)} →</a>
        </div>
      </div>
    </section>

    ${renderClosingCta()}
  </main>
${renderFooter()}`;
}

function renderContactPage() {
  return `${renderHead({
    title: 'Contact T. Okhiria — WordPress & Front-End Developer',
    description:
      'Start a website project, discuss an agency partnership, or reach out about front-end and WordPress developer opportunities via form, WhatsApp, email, or LinkedIn.',
    canonicalPath: '/contact.html'
  })}
${renderHeader('contact')}
  <main id="main-content">
    <section class="page-hero">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/index.html" data-i18n="nav.home">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.contact">Contact</span>
        </nav>
        <p class="eyebrow" data-i18n="contactPage.eyebrow">Start a Conversation</p>
        <h1 class="page-hero-title" data-i18n="contactPage.heroTitle">Discuss a website build, agency partnership, or role.</h1>
        <p class="page-hero-lead">
          Based in Lagos, Nigeria (WAT · UTC+1). Available for Nigerian and international clients, recruitment teams, and creative agency collaborations.
        </p>
      </div>
    </section>

    <section class="section-block">
      <div class="wrap">
        <div class="contact-layout">
          <div class="reveal">
            <p class="eyebrow" data-i18n="contactPage.directEyebrow">Direct Channels</p>
            <h2 class="section-title" style="font-size: clamp(1.55rem, 2.5vw, 2.1rem);" data-i18n="contactPage.directTitle">Reach me directly</h2>
            <p class="section-lead" style="margin-top: 10px;">
              Prefer a quick chat or sending a brief straight to my inbox? Use any channel below.
            </p>

            <div class="contact-channels">
              <a href="${SITE_META.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="contact-channel-row">
                <div>
                  <div class="fact-label">WhatsApp (Fastest Reply)</div>
                  <div class="fact-value tabular">${esc(SITE_META.whatsappDisplay)}</div>
                </div>
                <span class="btn-link">Open ${ARROW_RIGHT_SVG}</span>
              </a>

              <a href="mailto:${esc(SITE_META.email)}" class="contact-channel-row">
                <div>
                  <div class="fact-label">Email</div>
                  <div class="fact-value">${esc(SITE_META.email)}</div>
                </div>
                <span class="btn-link">Send Email ${ARROW_RIGHT_SVG}</span>
              </a>

              <a href="${SITE_META.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="contact-channel-row">
                <div>
                  <div class="fact-label">LinkedIn</div>
                  <div class="fact-value">Temperate Okhiria</div>
                </div>
                <span class="btn-link">Profile ${ARROW_RIGHT_SVG}</span>
              </a>

              <a href="${SITE_META.githubUrl}" target="_blank" rel="noopener noreferrer" class="contact-channel-row">
                <div>
                  <div class="fact-label">GitHub</div>
                  <div class="fact-value">TemTechnology</div>
                </div>
                <span class="btn-link">Repositories ${ARROW_RIGHT_SVG}</span>
              </a>
            </div>
          </div>

          <div class="form-card reveal">
            <div id="formContent">
              <h2 style="font-size: 1.55rem;" data-i18n="contactPage.formTitle">Send a Project Inquiry</h2>
              <p style="margin-top: 6px; color: var(--ink-secondary); font-size: 0.95rem;">
                Share what you are building, your timeline, and I will respond with clear next steps.
              </p>

              <form id="contactForm" class="form-stack" novalidate>
                <div class="hp-field" aria-hidden="true">
                  <label for="fwebsite">Leave this field empty</label>
                  <input id="fwebsite" name="website" type="text" tabindex="-1" autocomplete="off">
                </div>

                <div class="form-grid-2">
                  <div class="form-group">
                    <label class="form-label" for="fname">First Name *</label>
                    <input class="form-input" id="fname" name="firstName" type="text" placeholder="Ada" autocomplete="given-name" aria-describedby="fname-error" required>
                    <p class="field-error" id="fname-error" role="alert"></p>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="lname">Last Name (Optional)</label>
                    <input class="form-input" id="lname" name="lastName" type="text" placeholder="Okafor" autocomplete="family-name" aria-describedby="lname-error">
                    <p class="field-error" id="lname-error" role="alert"></p>
                  </div>
                </div>

                <div class="form-grid-2">
                  <div class="form-group">
                    <label class="form-label" for="femail">Email Address *</label>
                    <input class="form-input" id="femail" name="email" type="email" placeholder="you@company.com" autocomplete="email" aria-describedby="femail-error" required>
                    <p class="field-error" id="femail-error" role="alert"></p>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="fphone">Phone / WhatsApp (Optional)</label>
                    <input class="form-input" id="fphone" name="phone" type="tel" placeholder="+234 803 000 0000" autocomplete="tel" aria-describedby="fphone-error">
                    <p class="field-error" id="fphone-error" role="alert"></p>
                  </div>
                </div>

                <div class="form-grid-2">
                  <div class="form-group">
                    <label class="form-label" for="fservice">Service / Inquiry Type *</label>
                    <select class="form-input" id="fservice" name="service" aria-describedby="fservice-error" required>
                      <option value="" disabled selected>Select a service...</option>
                      ${SERVICES.map((s) => `<option value="${esc(s.selectValue)}">${esc(s.title)}</option>`).join('\n                      ')}
                      <option value="Hiring / Agency Partnership">Hiring / Agency Partnership</option>
                      <option value="Other">Other Web / Front-End Project</option>
                    </select>
                    <p class="field-error" id="fservice-error" role="alert"></p>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="ftimeline">Target Timeline (Optional)</label>
                    <select class="form-input" id="ftimeline" name="timeline">
                      <option value="" selected>Flexible / Exploring</option>
                      <option value="ASAP (1-2 weeks)">ASAP (1–2 weeks)</option>
                      <option value="This month (2-4 weeks)">This month (2–4 weeks)</option>
                      <option value="Next 1-2 months">Next 1–2 months</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <div class="form-label-row">
                    <label class="form-label" for="fmsg">Project Details *</label>
                    <span class="meta-line tabular" id="fmsgCount">0 / 1500 · Min 20</span>
                  </div>
                  <textarea class="form-textarea" id="fmsg" name="message" maxlength="1500" placeholder="Tell me about your organization, goals, and timeline..." aria-describedby="fmsgCount fmsg-error" required></textarea>
                  <p class="field-error" id="fmsg-error" role="alert"></p>
                </div>

                <div id="formFeedback" class="form-feedback" role="alert" aria-live="polite"></div>

                <div id="formFallbackActions" hidden style="display: flex; flex-wrap: wrap; gap: 10px;">
                  <a id="fallbackWhatsApp" href="${SITE_META.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">Send via WhatsApp</a>
                  <a id="fallbackEmail" href="mailto:${esc(SITE_META.email)}" class="btn-secondary">Open in Email App</a>
                </div>

                <button type="submit" class="btn-primary" id="submitBtn"><span data-i18n="contactPage.submit">Send Inquiry</span> ${ARROW_RIGHT_SVG}</button>
              </form>
            </div>

            <div class="form-success" id="formSuccess" aria-live="polite">
              <p class="eyebrow">Inquiry Sent</p>
              <h2 style="font-size: 1.65rem;">Thank you for reaching out.</h2>
              <p style="margin-top: 8px; color: var(--ink-secondary);">
                Your message has been received. I will review your details and reply within 24 hours.
              </p>
              <div class="form-summary-list" id="formSummary"></div>
              <button type="button" class="btn-secondary" id="resetFormBtn">Send Another Message</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
${renderFooter()}`;
}

function render404Page() {
  return `${renderHead({
    title: '404 — Page Not Found | T. Okhiria',
    description: 'The requested page could not be found. Return to T. Okhiria’s portfolio.',
    canonicalPath: '/404.html',
    noindex: true
  })}
${renderHeader('')}
  <main id="main-content">
    <section class="section-block">
      <div class="wrap" style="max-width: 720px;">
        <p class="eyebrow">Error 404</p>
        <h1 class="page-hero-title">This page could not be found.</h1>
        <p class="page-hero-lead">
          The URL may be outdated or mistyped. You can return home, explore all case studies, review services, or start a conversation.
        </p>
        <div class="hero-actions" style="margin-top: 28px;">
          <a href="/index.html" class="btn-primary">Back to Home ${ARROW_RIGHT_SVG}</a>
          <a href="/projects.html" class="btn-secondary">Explore Projects</a>
          <a href="/services.html" class="btn-secondary">View Services</a>
        </div>
      </div>
    </section>
  </main>
${renderFooter()}`;
}

function writePage(relPath, html) {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html, 'utf8');
}

function generateAll() {
  const urls = [
    { loc: '/', priority: '1.0', freq: 'weekly' },
    { loc: '/about.html', priority: '0.8', freq: 'monthly' },
    { loc: '/services.html', priority: '0.9', freq: 'monthly' },
    { loc: '/projects.html', priority: '0.9', freq: 'weekly' },
    { loc: '/contact.html', priority: '0.8', freq: 'monthly' }
  ];

  writePage('index.html', renderHomePage());
  writePage('about.html', renderAboutPage());
  writePage('services.html', renderServicesOverviewPage());
  writePage('projects.html', renderProjectsArchivePage());
  writePage('contact.html', renderContactPage());
  writePage('404.html', render404Page());

  for (const service of SERVICES) {
    const rel = `services/${service.slug}.html`;
    writePage(rel, renderServiceDetailPage(service));
    urls.push({ loc: `/${rel}`, priority: '0.8', freq: 'monthly' });
  }

  PROJECTS.forEach((project, idx) => {
    const rel = `projects/${project.slug}.html`;
    writePage(rel, renderProjectCaseStudyPage(project, idx));
    urls.push({ loc: `/${rel}`, priority: '0.8', freq: 'monthly' });
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE_META.siteUrl}${u.loc}</loc>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  writePage('sitemap.xml', sitemap);
  console.log(`Generated ${urls.length} pages + 404.html + sitemap.xml`);
}

generateAll();
