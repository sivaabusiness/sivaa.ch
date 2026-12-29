# Tests A/B de sivaa.ch

## 1. couleurs (en cours)
- **Début** : 29.12.2026
- **Question** : une version claire et colorée amène-t-elle plus de commandes que la version sombre ?
- **A** : version sombre d'origine. **B** : mêmes textes, photos, boutons et mise en page, seules les couleurs changent.
- **Où** : toutes les pages publiques (français, anglais, allemand). Tirage 50/50, le visiteur garde sa version.
- **Mesure** : contacts (commandes envoyées + clics sur le numéro) ÷ visites, dans /demandes, onglet statistiques.
- **Arrêt** : au moins 7 jours, 50 visites par version et 95 % de confiance. Au plus tard le 09.02.2027 : sans gagnant net, on garde A.
- **Limite connue** : environ 70 visites par mois au départ, donc à peu près 50 par version en 42 jours. Seul un très gros écart sera démontrable.
- **Regarder sans être compté** : https://sivaa.ch/?moi=1&ab=A et https://sivaa.ch/?moi=1&ab=B
- **Mis en ligne en même temps, identique sur A et B** : panier prérempli à 15 CHF, téléphone obligatoire, commandes enregistrées dans /demandes, article « Siwak : quels résultats et en combien de temps ? ».

### Pour terminer
Dans `_build/ab-couleurs.mjs`, mettre ETAT à `'garder-b'` (B gagne) ou `'retirer'` (on garde A), lancer
`cd _build && node build-pages.mjs`, remettre « Aucun. » dans CLAUDE.md et noter le résultat ici.

### Corrections pendant le test
Aucune.
