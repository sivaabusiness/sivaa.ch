# Tests A/B de sivaa.ch

## 2. couleurs-pro (arrêté sans résultat)
- **Début et arrêt** : 29.12.2026, à la demande du propriétaire, pour améliorer tout le site sans attendre.
- **Décision** : version B (ivoire, vert forêt, boutons terre cuite) pour tout le monde. C'est un choix, pas une victoire mesurée.
- **Mis en ligne en même temps** : haut de l'accueil raccourci avec prix, avis retirés en attendant de vrais avis vérifiables, commande sans pièce jointe, produits à 0 repliés, formulaire de contact raccourci.
- **Revenir à la version sombre** : ETAT à `'retirer'` dans `_build/ab-couleurs.mjs`, puis `cd _build && node build-pages.mjs`.

## 1. couleurs (arrêté sans résultat)
- **Début** : 29.12.2026. **Arrêt** : 29.12.2026, à la demande du propriétaire, pour remplacer la version B (jaune et orange vifs) par une version plus professionnelle.
- **Résultat** : aucun, test trop court. Ne pas additionner ses chiffres à ceux du test 2. Masqué dans les statistiques (`TESTS_MASQUES` dans stats-vue.js).
- **Mis en ligne en même temps, identique sur A et B** : panier prérempli à 15 CHF, téléphone obligatoire, commandes enregistrées dans /demandes, article « Siwak : quels résultats et en combien de temps ? ».
