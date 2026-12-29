/* ════════════════════════════════════════════════════════════════
   Test A/B « couleurs » : A = version sombre d'origine, B = version claire et colorée.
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
const ETAT = 'test';
const TEST = 'couleurs';
const ROOT = path.resolve(import.meta.dirname, '..');
const V = 'html[data-variante="B"]';
const CTA = '#c8410b', CTA_HOVER = '#a83405';

const VARS = { '--bg': '#fff9ec', '--surface-lowest': '#ffe9b0', '--surface-low': '#ffffff', '--surface-mid': '#fff4d9', '--surface-high': '#e9f6dd', '--surface-highest': '#dcefcb',
    '--primary': '#14713a', '--primary-fixed': '#0f5a2d', '--primary-dim': '#cde8b9', '--secondary': '#2e7d4f', '--secondary-container': '#e3f4d3',
    '--text': '#1d2b1a', '--text-variant': '#4a5845', '--outline': '#6f7a68', '--outline-variant': '#e6d9b5', '--dark-green': '#ffffff', '--danger': '#b3261e', '--danger-dim': '#fde4df' };
const TEXTE = { '#9dd75a': '#14713a', '#b5e87a': '#0f5a2d', '#8db87a': '#2e7d4f', '#a3d480': '#14522b', '#d7e7d4': '#1d2b1a', '#c2c9b4': '#4a5845', '#c2d1bf': '#4a5845', '#8c9380': '#4a5845', '#8c9e89': '#4a5845',
    '#858f7c': '#59664f', '#9ca3af': '#59664f', '#424939': '#8a9080', '#1e3700': '#ffffff', '#0a1f0c': '#ffffff', '#09160b': '#ffffff', '#ef8180': '#b3261e', '#f4a5a5': '#8c1d18', '#e05a5a': '#b3261e' };
const FOND = { '#9dd75a': CTA, '#b7f473': CTA_HOVER, '#b5e87a': CTA_HOVER, '#09160b': '#fff9ec', '#051107': '#ffe9b0', '#0b1a0d': '#fff4d9', '#0d1c0f': '#ffe9b0', '#111f13': '#ffffff', '#152317': '#fff4d9', '#162518': '#fff4d9',
    '#1c2e1e': '#e9f6dd', '#202d21': '#e9f6dd', '#223525': '#dcefcb', '#2a382b': '#e9f6dd', '#182d12': '#e3f4d3', '#27500a': '#cde8b9', '#2a3d1a': '#cde8b9', '#424939': '#d8c892', '#3d1a1a': '#fde4df' };
const BORD = { '#9dd75a': '#14713a', '#424939': '#e6d9b5', '#2e3a2c': '#e6d9b5', '#111f13': '#ffffff', '#09160b': '#fff9ec' };
/* rgba : « r,g,b » → couleur de B, l'opacité est gardée */
const RGBA = {
    fond: { '5,17,7': '255,249,236', '32,45,33': '233,246,221', '42,56,43': '205,232,185', '9,22,11': '255,249,236', '5,12,6': '60,42,8', '17,31,19': '255,214,102', '157,215,90': '20,113,58', '39,80,10': '205,232,185', '24,45,18': '227,244,211', '127,153,90': '20,113,58' },
    bord: { '66,73,57': '196,170,96', '46,58,44': '196,170,96', '157,215,90': '20,113,58', '10,31,12': '255,255,255' },
    ombre: { '0,0,0': '110,78,10', '9,22,11': '110,78,10', '157,215,90': '200,65,11' },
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
${V} [style*="rgb(215, 231, 212)"]{color:#1d2b1a!important}${V} [style*="rgb(194, 201, 180)"]{color:#4a5845!important}
${V} body{background:#fff9ec}
${V} section[style*="#051107,#09160b"]{background:linear-gradient(135deg,#ffd666,#fff1c9 45%,#ffc9ad)!important}
${V} section[style*="90deg,#27500a"]{background:linear-gradient(90deg,#ffc53d,#ff9d6b)!important}
${V} section[style*="90deg,#27500a"] .btn-primary{background:#14522b;color:#fff}
${V} section[style*="90deg,#27500a"] *:not(.btn-primary){color:#1d2b1a!important}
${V} .article-cta{background:linear-gradient(90deg,#ffc53d,#ff9d6b)}
${V} .article-cta .btn-primary{background:#14522b;color:#fff}
${V} .article-cta .label-sm,${V} .article-cta em.accent{color:#14522b!important}
${V} .products-grid>article:nth-of-type(1){background:#e6f6d5}${V} .products-grid>article:nth-of-type(2){background:#ffefbd}${V} .products-grid>article:nth-of-type(3){background:#d9f1ee}
${V} #dentifrice-girofle{background:#ffe0d1}${V} #dentifrice-charbon{background:#e9e4fb}
${V} .product-img-wrap{background:#fff!important}
${V} .order-summary{box-shadow:0 6px 24px rgba(110,78,10,.12)}
${V} [style*="rgba(17, 31, 19"] span{color:#14522b!important}
${V} .sivaa-blang-btn:not(.active){background:#e9f6dd;color:#1d2b1a}
${V} .btn-confirm:disabled{color:#59664f}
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
