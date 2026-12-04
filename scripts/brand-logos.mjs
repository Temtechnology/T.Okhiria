import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);
const { siZapier } = require('simple-icons');

const LOBE_DIR = path.join(ROOT, 'node_modules', '@lobehub', 'icons-static-svg', 'icons');

function scopeSvgIds(svg, prefix) {
  let out = svg
    .replace(/\s+height="1em"/g, '')
    .replace(/\s+width="1em"/g, '')
    .replace(/\s+style="[^"]*"/g, '');

  const idMatches = [...out.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  for (const oldId of idMatches) {
    const newId = `${prefix}-${oldId}`;
    out = out.split(`id="${oldId}"`).join(`id="${newId}"`);
    out = out.split(`url(#${oldId})`).join(`url(#${newId})`);
  }

  out = out.replace(
    '<svg ',
    '<svg class="tool-brand-svg" aria-hidden="true" focusable="false" '
  );
  return out;
}

function readLobeSvg(filename, idPrefix, colorOverride = null) {
  const filePath = path.join(LOBE_DIR, filename);
  let raw = fs.readFileSync(filePath, 'utf8');
  if (colorOverride) {
    raw = raw.replace('fill="currentColor"', `fill="${colorOverride}"`);
  }
  return scopeSvgIds(raw, idPrefix);
}

export function getOfficialBrandLogos() {
  const zapierSvg = `<svg class="tool-brand-svg" role="img" viewBox="0 0 24 24" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><path d="${siZapier.path}" fill="#${siZapier.hex}"/></svg>`;

  return {
    claude: readLobeSvg('claude-color.svg', 'brand-claude'),
    chatgpt: readLobeSvg('openai.svg', 'brand-openai', '#10A37F'),
    gemini: readLobeSvg('gemini-color.svg', 'brand-gemini'),
    'github-copilot': readLobeSvg('githubcopilot.svg', 'brand-copilot', '#E2E8F0'),
    lovable: readLobeSvg('lovable-color.svg', 'brand-lovable'),
    'google-ai-studio': readLobeSvg('aistudio.svg', 'brand-aistudio', '#4285F4'),
    'figma-ai': readLobeSvg('figma-color.svg', 'brand-figma'),
    n8n: readLobeSvg('n8n-color.svg', 'brand-n8n'),
    make: readLobeSvg('make-color.svg', 'brand-make'),
    zapier: zapierSvg
  };
}
