/* ════════════════════════════════════════════════════════════════
   Test A/B « couleurs-pro » : A = version sombre d'origine, B = version claire et colorée.
   Une seule idée testée : la palette. Textes, photos, boutons et mise en page sont identiques.

   Dernière étape de build-pages.mjs. Dans chaque page publique, écrit un bloc <!-- AB:couleurs -->
   juste avant </head> : la balise du test, le tirage au sort 50/50 et les couleurs de B, calculées
   à partir des couleurs de la page (rien n'est écrit deux fois à la main).

   Fin du test : changer ETAT puis relancer « node build-pages.mjs ».
     'test'     → les deux versions, tirage au sort
     'garder-b' → tout le monde voit B (B a gagné)
     'retirer'  → tout le monde voit A (A a gagné ou pas de différence)
   Pour regarder sans être compté : /?moi=1&ab=B  (ou ab=A)
════════════════════════════════════════════════════════════════ */
import fs from 'node:fs';
import path from 'node:path';
const ETAT = 'garder-b';
const TEST = 'couleurs-pro';
const ROOT = path.resolve(import.meta.dirname, '..');
const V = 'html[data-variante="B"]';
const CTA = '#b5461b', CTA_HOVER = '#943712';

const VARS = { '--bg': '#faf8f3', '--surface-lowest': '#eef2e9', '--surface-low': '#ffffff', '--surface-mid': '#f5f3ec', '--surface-high': '#eef2e9', '--surface-highest': '#e2eadb',
    '--primary': '#1f5a3c', '--primary-fixed': '#17462e', '--primary-dim': '#dce7d5', '--secondary': '#3f6f55', '--secondary-container': '#e8efe3',
    '--text': '#18241c', '--text-variant': '#4c584f', '--outline': '#6f7a68', '--outline-variant': '#dfe3d8', '--dark-green': '#ffffff', '--danger': '#b3261e', '--danger-dim': '#fde4df' };
const TEXTE = { '#9dd75a': '#1f5a3c', '#b5e87a': '#17462e', '#8db87a': '#3f6f55', '#a3d480': '#17462e', '#d7e7d4': '#18241c', '#c2c9b4': '#4c584f', '#c2d1bf': '#4c584f', '#8c9380': '#4c584f', '#8c9e89': '#4c584f',
    '#858f7c': '#5c675f', '#9ca3af': '#5c675f', '#424939': '#a3aca0', '#1e3700': '#ffffff', '#0a1f0c': '#ffffff', '#09160b': '#ffffff', '#ef8180': '#b3261e', '#f4a5a5': '#8c1d18', '#e05a5a': '#b3261e' };
const FOND = { '#9dd75a': CTA, '#b7f473': CTA_HOVER, '#b5e87a': CTA_HOVER, '#09160b': '#faf8f3', '#051107': '#eef2e9', '#0b1a0d': '#f5f3ec', '#0d1c0f': '#eef2e9', '#111f13': '#ffffff', '#152317': '#f5f3ec', '#162518': '#f5f3ec',
    '#1c2e1e': '#eef2e9', '#202d21': '#eef2e9', '#223525': '#e2eadb', '#2a382b': '#eef2e9', '#182d12': '#e8efe3', '#27500a': '#dce7d5', '#2a3d1a': '#dce7d5', '#424939': '#c9d0c2', '#3d1a1a': '#fde4df' };
const BORD = { '#9dd75a': '#1f5a3c', '#424939': '#dfe3d8', '#2e3a2c': '#dfe3d8', '#111f13': '#ffffff', '#09160b': '#faf8f3' };
/* rgba : « r,g,b » → couleur de B, l'opacité est gardée */
const RGBA = {
    fond: { '5,17,7': '250,248,243', '32,45,33': '238,242,233', '42,56,43': '220,231,213', '9,22,11': '250,248,243', '5,12,6': '20,36,27', '17,31,19': '23,63,44', '157,215,90': '31,90,60', '39,80,10': '220,231,213', '24,45,18': '232,239,227', '127,153,90': '31,90,60' },
    bord: { '66,73,57': '150,163,145', '46,58,44': '150,163,145', '157,215,90': '31,90,60', '10,31,12': '255,255,255' },
    ombre: { '0,0,0': '24,46,33', '9,22,11': '24,46,33', '157,215,90': '24,46,33' },
};
const role = (p) => /shadow|filter/.test(p) ? 'ombre' : /^(border|outline)/.test(p) ? 'bord' : /^background/.test(p) ? 'fond' : /^(color|fill|stroke|accent-color|caret-color)$/.test(p) ? 'texte' : null;
function valeur(p, v) {
    const r = role(p); if (!r) return v;
    const map = r === 'texte' ? TEXTE : r === 'fond' ? FOND : r === 'bord' ? BORD : {};
    let out = v.replace(/#[0-9a-f]{8}\b|#[0-9a-f]{6}\b/gi, (h) => { const b = h.slice(0, 7).toLowerCase(); return (map[b] ?? b) + h.slice(7); });
    out = out.replace(/rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)/g, (m, a, b, c, o) => {
        const t = (RGBA[r] || {})[`${a},${b},${c}`]; if (!t) return m;
        const al = r === 'ombre' ? Math.min(+o, 0.18) : (r === 'fond' && (`${a},${b},${c}` === '9,22,11' || `${a},${b},${c}` === '17,31,19')) ? 0.94 : +o;
        return `rgba(${t},${al})`;
    });
    if (r === 'fond' && !/gradient/.test(out)) out = out.replace(/var\(--primary\)/g, CTA).replace(/var\(--primary-fixed\)/g, CTA_HOVER);
    return out;
}
/* Découpe des déclarations sans casser les url(data:…;…) */
const declarations = (s) => (s.match(/(?:[^;(]|\([^)]*\))+/g) || []).map((d) => { const i = d.indexOf(':'); return i < 0 ? null : [d.slice(0, i).trim(), d.slice(i + 1).trim()]; }).filter(Boolean);
const decoupeSel = (s) => s.split(/,(?![^(]*\))/).map((x) => x.trim()).filter(Boolean);
const prefixe = (s) => decoupeSel(s).map((x) => /^(:root|html)$/.test(x) ? V : /^html\b/.test(x) ? x.replace(/^html/, V) : V + ' ' + x).join(',');

function regles(css) {
    css = css.replace(/\/\*[\s\S]*?\*\//g, '');
    let out = '', i = 0;
    while (i < css.length) {
        const o = css.indexOf('{', i); if (o < 0) break;
        const sel = css.slice(i, o).trim();
        let n = 1, j = o + 1; while (n && j < css.length) { if (css[j] === '{') n++; else if (css[j] === '}') n--; j++; }
        const corps = css.slice(o + 1, j - 1); i = j;
        if (/^@(media|supports)/.test(sel)) { const r = regles(corps); if (r) out += `${sel}{${r}}`; continue; }
        if (sel.startsWith('@')) continue;
        const ds = declarations(corps).map(([p, v]) => p in VARS ? `${p}:${VARS[p]}` : p === 'color-scheme' ? 'color-scheme:light' : role(p) ? `${p}:${valeur(p, v)}` : null).filter(Boolean);
        if (ds.length) out += `${prefixe(sel)}{${ds.join(';')}}`;
    }
    return out;
}
function enLigne(html) {
    const vus = new Set(); let out = '';
    for (const m of html.matchAll(/\sstyle="([^"]*)"/g)) {
        if (vus.has(m[1])) continue; vus.add(m[1]);
        const ds = declarations(m[1]).filter(([p, v]) => role(p) && valeur(p, v) !== v).map(([p, v]) => `${p}:${valeur(p, v)}!important`);
        if (ds.length) out += `${V} [style="${m[1].replace(/&amp;/g, '&').replace(/\\/g, '\\\\').replace(/\n/g, '\\a ')}"]{${ds.join(';')}}`;
    }
    return out;
}
/* Touches de couleur propres à B */
const PLUS = `
${V} [style*="rgb(215, 231, 212)"]{color:#18241c!important}${V} [style*="rgb(194, 201, 180)"]{color:#4c584f!important}
${V} body{background:#faf8f3}
${V} section[style*="#051107,#09160b"]{background:linear-gradient(120deg,#faf8f3 20%,#e4ecdd)!important}
${V} :is(section[style*="90deg,#27500a"],.article-cta){background:#173f2c!important}
${V} :is(section[style*="90deg,#27500a"],.article-cta) :is(h2,p,span,em,[style]):not(.btn-primary){color:#f4f1e8!important}
${V} .article-cta .article-cta-inner em.accent{color:#c9dfae!important}
${V} footer{background:#173f2c!important;border-color:#173f2c!important}
${V} footer :is(a,p,h3,h4,li,span,[style]){color:#d5dfd4!important;border-color:rgba(255,255,255,.16)!important}
${V} footer :is(h3,h4,a:hover){color:#fff!important}
${V} [style*="rgba(17, 31, 19"],${V} [style*="rgba(17, 31, 19"] :is(span,strong,p,div,[style]){color:#f4f1e8!important}
${V} [style*="rgba(17, 31, 19"] [style*="background"]{background:rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.3)!important}
${V} .products-grid>article,${V} #dentifrice-girofle,${V} #dentifrice-charbon{background:#fff;box-shadow:0 1px 2px rgba(24,46,33,.06),0 10px 28px rgba(24,46,33,.07)}
${V} .product-img-wrap{background:#fff!important}
${V} .order-summary{box-shadow:0 1px 2px rgba(24,46,33,.06),0 10px 28px rgba(24,46,33,.08)}
${V} .btn-confirm:disabled{color:#5c675f}
${V} .sivaa-blang-btn:not(.active){background:#eef2e9;color:#18241c}
`.replace(/\n/g, '');

const TIRAGE = `(function(){var v;try{var q=/[?&]ab=([AB])(?:&|$)/.exec(location.search);v=q?q[1]:localStorage.getItem('ab-${TEST}');if(v!=='A'&&v!=='B')v=Math.random()<.5?'A':'B';localStorage.setItem('ab-${TEST}',v);sessionStorage.setItem('ab',JSON.stringify({t:'${TEST}',v:v}))}catch(e){v=v||'A'}document.documentElement.setAttribute('data-variante',v)})()`;
/* Menu, sélecteur de langue… : styles injectés par i18n.js */
const I18N = fs.readFileSync(path.join(ROOT, 'i18n.js'), 'utf8');
const MENU = [...I18N.matchAll(/style\.textContent = `([\s\S]*?)`/g)].map((m) => regles(m[1])).join('');
const BLOC = /\n?<!-- AB:couleurs -->[\s\S]*?<!-- \/AB:couleurs -->/g;

const pages = ['.', 'de', 'de/journal'].flatMap((d) => fs.readdirSync(path.join(ROOT, d)).filter((f) => f.endsWith('.html') && f !== 'demandes.html').map((f) => path.join(ROOT, d, f)));
for (const f of pages) {
    const avant = fs.readFileSync(f, 'utf8');
    let html = avant.replace(BLOC, '');
    if (ETAT !== 'retirer') {
        const css = [...html.matchAll(/<style([^>]*)>([\s\S]*?)<\/style>/g)].filter((m) => !/id="(fonts|tailwind)"/.test(m[1])).map((m) => regles(m[2])).join('') + MENU + enLigne(html) + PLUS;
        const tete = ETAT === 'test' ? `<meta name="ab-test" content="${TEST}"><script>${TIRAGE}</script>` : `<script>document.documentElement.setAttribute('data-variante','B')</script>`;
        html = html.replace('</head>', () => `\n<!-- AB:couleurs -->${tete}<style id="ab-couleurs">${css}</style><!-- /AB:couleurs --></head>`);
    }
    if (html !== avant) fs.writeFileSync(f, html);
}
console.log(`Test A/B « ${TEST} » : ${ETAT} (${pages.length} pages)`);
