# Règles de ce site (B2Boomers)
- Le moteur (api/, lib/, demandes.html) ne se modifie qu'avec un prompt du kit B2Boomers.
- AVANT TOUTE MODIFICATION d'une page, lis la section « Test A/B en cours » ci-dessous.
  Si un test est en cours : refuse toute modification qui change ce que voient les
  visiteurs (textes, photos, boutons, formulaires, mise en page, nouvelle page),
  sur N'IMPORTE QUELLE page du site, et ne remets pas le site en ligne. Explique
  pourquoi (un changement pendant le test fausse le résultat) et propose d'attendre
  la fin du test ou de le trancher avec le prompt M4. Seule exception : un bug qui
  empêche d'envoyer une demande. Corrige-le en touchant le moins possible, sur A
  ET sur B, et note-le dans TESTS-AB.md.
- Un seul test A/B à la fois, et une seule idée par test.
- Jamais de pop-up, de bandeau de cookies, d'outil de mesure externe (Clarity,
  Hotjar, Google Analytics) : le moteur mesure tout sans cookie.
- Ce site n'est PAS rattaché à un espace B2Boomers : la variable B2B_CODE_MEMBRE
  ne doit jamais être ajoutée sur Vercel, et le bouton d'envoi de rapport reste
  désactivé dans demandes.html. Les stats restent strictement locales à ce site.

## Test A/B en cours
**EN COURS depuis le 29.12.2026 : test « couleurs-pro »** (détails dans TESTS-AB.md).
A = version sombre d'origine, B = version claire et sobre (ivoire, vert forêt, boutons terre cuite), sur toutes les pages publiques.
Fin au plus tôt le 05.01.2027 avec 50 visites par version, au plus tard le 09.02.2027 (sinon on garde A).
Les pages contiennent un bloc `<!-- AB:couleurs -->` généré par `_build/ab-couleurs.mjs` : ne pas le
modifier à la main. Pour terminer : changer ETAT dans ce fichier, puis `cd _build && node build-pages.mjs`.
