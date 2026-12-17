// Builds the static site for extensions.flowmarshal.ai. Run: node build.mjs. No dependencies, no network.
// Output: index.html, chat-ribbon/index.html, claude-status-strip/index.html (committed; GitHub Pages serves them as they are).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://extensions.flowmarshal.ai';
const PUB = 'thapliyalatul19';

const items = [
  {
    slug: 'chat-ribbon', id: `${PUB}.chat-ribbon`, name: 'Chat Ribbon for Claude Code',
    head: 'Find your prompts. See what needs your answer.',
    lead: 'A searchable timeline of your Claude Code chat, with the questions waiting on you and the details of each turn, in VS Code or Cursor.',
    trust: ['Local only', 'No network requests', 'Open source'],
    points: [
      ['Search conversations', 'Find any prompt or reply in a long chat.'],
      ['Navigate your prompts', 'Step through prompts by click or keyboard.'],
      ['See questions waiting', 'Questions for you stay pinned at the top.'],
      ['Inspect turn details', 'Time taken, tools used and files changed.']
    ],
    needs: ['VS Code 1.85 or later, or Cursor, on Windows, macOS or Linux.', 'The Claude Code extension, in VS Code or Cursor.']
  },
  {
    slug: 'claude-status-strip', id: `${PUB}.claude-status-strip`, name: 'Status Strip for Claude Code',
    head: 'See your Claude Code usage and remaining context.',
    lead: 'Keep track of your 5-hour and weekly usage limits, the time to each reset and the estimated context left, in VS Code or Cursor.',
    trust: ['Local processing', 'No login token access', 'Open source'],
    points: [
      ['Usage and reset times', '5-hour and weekly use, with countdowns.'],
      ['Remaining context', 'The context left in the chat you are in.'],
      ['Clear warnings', 'Bars turn amber, then red, as you run ahead.'],
      ['Flexible placement', 'Below or above the chat, or in the side bar.']
    ],
    needs: ['VS Code 1.90 or later, or Cursor, on Windows, macOS or Linux.', 'Claude Code in a terminal, for the usage numbers.', 'Claude Pro or Max, for the 5-hour and weekly numbers.', 'Node.js with node on your PATH, for the status-line script.']
  }
];
const link = {
  ovsx: (s) => `https://open-vsx.org/extension/${PUB}/${s}`,
  mkt: (id) => `https://marketplace.visualstudio.com/items?itemName=${id}`,
  gh: (s) => `https://github.com/${PUB}/${s}`
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const css = `
:root { --ground:#0b1424; --panel:#101c31; --edge:#22344f; --text:#e8eef8; --body:#a9b8cf; --soft:#8496b0; --accent:#4a9dff; }
* { box-sizing: border-box; }
html { color-scheme: dark; }
body { margin: 0; background: var(--ground); color: var(--text); font: 17px/1.6 "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif; }
a { color: var(--accent); text-underline-offset: 3px; }
a:focus-visible, .btn:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.wrap { max-width: 1040px; margin: 0 auto; padding: 0 24px; }
header.top { border-bottom: 1px solid var(--edge); }
header.top .wrap { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-top: 18px; padding-bottom: 18px; }
header.top a.home { color: var(--text); text-decoration: none; font-weight: 600; }
header.top nav a { margin-left: 22px; color: var(--body); text-decoration: none; }
header.top nav a:hover { color: var(--text); }
main { padding: 56px 0 72px; }
h1 { font-size: clamp(30px, 5vw, 46px); line-height: 1.15; margin: 0 0 18px; letter-spacing: -0.01em; }
h2 { font-size: 24px; margin: 48px 0 14px; }
h3 { font-size: 19px; margin: 0 0 6px; }
p.lead { font-size: 20px; color: var(--body); max-width: 46em; margin: 0 0 26px; }
p, li { color: var(--body); }
.eyebrow { color: var(--soft); font-size: 15px; margin: 0 0 10px; }
.btns { display: flex; flex-wrap: wrap; gap: 12px; margin: 0 0 22px; }
.btn { display: inline-block; padding: 12px 20px; border-radius: 10px; border: 2px solid var(--edge); background: var(--panel); color: var(--text); text-decoration: none; font-weight: 600; }
.btn.primary { background: var(--accent); border-color: var(--accent); color: #06101f; }
.btn:hover { filter: brightness(1.1); }
.trust { color: var(--soft); font-size: 16px; margin: 0 0 34px; }
.trust span + span::before { content: "|"; margin: 0 14px; color: var(--edge); }
img.shot { display: block; width: 100%; height: auto; border-radius: 16px; border: 1px solid var(--edge); }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 18px; margin-top: 8px; }
.card { background: var(--panel); border: 1px solid var(--edge); border-radius: 14px; padding: 20px; }
.card p { margin: 0; }
.card.big { padding: 26px; }
.card.big h2 { margin: 0 0 10px; font-size: 26px; }
.card.big h2 a { color: var(--text); text-decoration: none; }
.card.big h2 a:hover { color: var(--accent); }
.two { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 22px; }
ol.steps, ul.plain { padding-left: 22px; margin: 0; }
ol.steps li, ul.plain li { margin: 6px 0; }
code { background: #0e1930; border: 1px solid var(--edge); border-radius: 6px; padding: 2px 7px; font: 15px/1.4 Consolas, "SF Mono", Menlo, monospace; color: var(--text); overflow-wrap: anywhere; }
table.where { border-collapse: collapse; width: 100%; margin-top: 6px; }
table.where th, table.where td { text-align: left; padding: 11px 14px; border-bottom: 1px solid var(--edge); vertical-align: top; }
table.where th { color: var(--soft); font-weight: 600; font-size: 15px; }
footer { border-top: 1px solid var(--edge); padding: 26px 0 40px; color: var(--soft); font-size: 15px; }
footer p { color: var(--soft); margin: 4px 0; }
@media (max-width: 700px) {
  table.where, table.where tbody, table.where tr, table.where td { display: block; width: 100%; }
  table.where tr:first-child { display: none; }
  table.where td { border: 0; padding: 3px 0; }
  table.where tr { border-bottom: 1px solid var(--edge); padding: 12px 0; }
  table.where td:first-child { color: var(--text); font-weight: 600; }
}
@media (max-width: 560px) { header.top nav a { margin-left: 14px; } main { padding-top: 36px; } }
`;

const shell = (title, desc, canonical, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<style>${css}</style>
</head>
<body>
<header class="top"><div class="wrap">
  <a class="home" href="/">Extensions for Claude Code</a>
  <nav aria-label="Extensions"><a href="/chat-ribbon/">Chat Ribbon</a><a href="/claude-status-strip/">Status Strip</a></nav>
</div></header>
<main><div class="wrap">
${body}
</div></main>
<footer><div class="wrap">
  <p>Published by Atul Thapliyal (publisher id <code>${PUB}</code> on the VS Code Marketplace and the Open VSX Registry).</p>
  <p>Unofficial. Not affiliated with Anthropic, Microsoft, Cursor or the Eclipse Foundation. Claude Code is a product of Anthropic.</p>
</div></footer>
</body>
</html>
`;

function page(x) {
  const body = `
<p class="eyebrow">Free extension for VS Code and Cursor</p>
<h1>${esc(x.name)}</h1>
<p class="lead"><strong>${esc(x.head)}</strong> ${esc(x.lead)}</p>
<div class="btns">
  <a class="btn primary" href="${link.mkt(x.id)}">VS Code Marketplace</a>
  <a class="btn" href="${link.ovsx(x.slug)}">Cursor (Open VSX)</a>
  <a class="btn" href="${link.gh(x.slug)}">GitHub</a>
</div>
<p class="trust">${x.trust.map((t) => `<span>${esc(t)}</span>`).join('')}</p>
<img class="shot" src="/img/${x.slug}-banner.png" width="1600" height="900" alt="${esc(x.name)}: ${esc(x.head)}">

<h2>What it does</h2>
<div class="grid">
${x.points.map(([t, b]) => `  <div class="card"><h3>${esc(t)}</h3><p>${esc(b)}</p></div>`).join('\n')}
</div>

<h2 id="install">Installation</h2>
<table class="where">
  <tr><th scope="col">Editor</th><th scope="col">Where it comes from</th><th scope="col">How</th></tr>
  <tr><td>Cursor</td><td><a href="${link.ovsx(x.slug)}">Open VSX Registry: ${esc(x.id)}</a></td><td>Open the Extensions view and search for <strong>${esc(x.name)}</strong>, or run <code>cursor --install-extension ${esc(x.id)}</code></td></tr>
  <tr><td>VS Code</td><td><a href="${link.mkt(x.id)}">VS Code Marketplace: ${esc(x.id)}</a></td><td>Open the Extensions view and search for <strong>${esc(x.name)}</strong>, or run <code>code --install-extension ${esc(x.id)}</code></td></tr>
  <tr><td>Other editors that use Open VSX</td><td><a href="${link.ovsx(x.slug)}">${link.ovsx(x.slug)}</a></td><td>Install from the registry page, or download the <code>.vsix</code> there.</td></tr>
</table>
<p>The extension id is the same in every store: <code>${esc(x.id)}</code>.</p>

<h2>What you need</h2>
<ul class="plain">
${x.needs.map((n) => `  <li>${esc(n)}</li>`).join('\n')}
</ul>

<h2>Source, issues and full guide</h2>
<p>The code, the full guide and the issue tracker are on GitHub: <a href="${link.gh(x.slug)}">${link.gh(x.slug).replace('https://', '')}</a>. Licence: Apache 2.0.</p>
`;
  return shell(`${x.name} - for VS Code and Cursor`, `${x.head} ${x.lead}`, `${SITE}/${x.slug}/`, body);
}

const home = shell('Extensions for Claude Code - Chat Ribbon and Status Strip', 'Two free, open-source extensions for Claude Code in VS Code and Cursor: Chat Ribbon and Status Strip.', `${SITE}/`, `
<p class="eyebrow">Free and open source, for VS Code and Cursor</p>
<h1>Two extensions for Claude Code</h1>
<p class="lead">Both run on your computer, work in VS Code and in Cursor, and install from the VS Code Marketplace or the Open VSX Registry.</p>
<div class="two">
${items.map((x) => `  <div class="card big">
    <h2><a href="/${x.slug}/">${esc(x.name)}</a></h2>
    <p>${esc(x.head)} ${esc(x.lead)}</p>
    <div class="btns" style="margin:18px 0 0">
      <a class="btn primary" href="/${x.slug}/">Details and install</a>
      <a class="btn" href="${link.ovsx(x.slug)}">Open VSX</a>
    </div>
  </div>`).join('\n')}
</div>
<h2 id="install">Installation</h2>
<table class="where">
  <tr><th scope="col">Extension</th><th scope="col">Cursor (Open VSX Registry)</th><th scope="col">VS Code Marketplace</th><th scope="col">Source</th></tr>
${items.map((x) => `  <tr><td>${esc(x.name)}</td><td><a href="${link.ovsx(x.slug)}">${esc(x.id)}</a></td><td><a href="${link.mkt(x.id)}">${esc(x.id)}</a></td><td><a href="${link.gh(x.slug)}">GitHub</a></td></tr>`).join('\n')}
</table>
`);

fs.writeFileSync(path.join(here, 'index.html'), home);
for (const x of items) { fs.mkdirSync(path.join(here, x.slug), { recursive: true }); fs.writeFileSync(path.join(here, x.slug, 'index.html'), page(x)); }
fs.writeFileSync(path.join(here, 'CNAME'), 'extensions.flowmarshal.ai\n');
fs.writeFileSync(path.join(here, '.nojekyll'), '');
console.log('built 3 pages');
