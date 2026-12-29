/* ════════════════════════════════════════════════════════════════
   SIVÀA Geneva — Système multilingue (FR / EN / DE)
   ────────────────────────────────────────────────────────────────
   Usage :
     1. Inclure ce fichier sur chaque page : <script src="i18n.js"></script>
     2. Ajouter data-i18n="clé" sur toute balise textuelle à traduire.
     3. Pour les attributs : data-i18n-alt, data-i18n-placeholder, data-i18n-title.
     4. Le sélecteur de langue + burger mobile sont injectés automatiquement dans <nav>.
     5. La langue est sauvegardée dans localStorage (clé : sivaa_lang).
════════════════════════════════════════════════════════════════ */

const translations = {
    fr: {
        /* ── NAV ── */
        "nav.home": "Accueil",
        "nav.products": "Produits",
        "nav.journal": "Journal",
        "nav.contact": "Contact",
        "nav.order": "Commander",
        "nav.buy": "Acheter",
        /* ── BANDEAU OFFRE ── */
        "offer.label": "Offre :",
        "offer.p1": "1 pce = 6 CHF",
        "offer.p2": "2 pces = 11 CHF",
        "offer.p3": "3 pces = 15 CHF",
        "offer.hand": "🤝 Retrait gratuit dès CHF 15",

        /* ── INDEX : HERO ── */
        "hero.badge": "Racine de Salvadora persica · Genève",
        "hero.title.part1": "L'Art du",
        "hero.title.part2": "Siwak",
        "hero.title.part3": "à",
        "hero.title.part4": "Genève",
        "hero.subtitle": "Le siwak (ou miswak) est une brosse à dents naturelle : un bâton de bois à mâcher, pour une bouche fraîche et nette.",
        "hero.price": "Dès CHF 6 · retrait gratuit à Genève",
        "hero.cta.order": "Commander maintenant →",
        "hero.cta.discover": "Voir les produits",
        "hero.trust.shipping": "🚚 Livraison partout en Suisse",
        "hero.trust.natural": "🌿 100 % Naturel",
        "hero.trust.ssl": "🔒 Paiement Twint ou Revolut",
        "hero.badge.float": "🌿 Un usage traditionnel depuis des siècles",
        "hero.image.alt": "Bâtons de siwak bruts éparpillés sur une planche en bois clair",

        /* ── INDEX : PRODUITS ── */
        "pack.eyebrow": "Nos packs",
        "pack.title1": "Le plus simple pour",
        "pack.title2": "commencer",
        "pack.d.name": "Découverte",
        "pack.d.desc": "3 bâtons de Siwak Premium",
        "pack.r.name": "Rituel complet",
        "pack.r.desc": "3 bâtons de siwak + 1 dentifrice au choix + 1 étui de protection",
        "pack.tag": "Recommandé",
        "pack.delivered": "livré en Suisse",
        "pack.d.pickup": "ou CHF 15 en retrait gratuit à Genève",
        "pack.r.pickup": "ou CHF 31 en retrait gratuit à Genève",
        "pack.cta": "Choisir ce pack",
        "products.eyebrow": "La Sélection Botanique",
        "products.title.part1": "Ma",
        "products.title.part2": "Collection",
        "products.seeAll": "Voir tout →",

        "product1.badge": "Récolté à la main · Pakistan",
        "product1.name": "Bâton de Siwak Premium",
        "product1.desc": "Racine de Salvadora persica, récoltée à la main. S'utilise sans eau ni dentifrice.",
        "product1.price": "CHF 6.00 par pièce",
        "product1.discover": "Découvrir",
        "product1.image.alt": "Cinq bâtons de siwak premium SIVÀA en sachets individuels, disposés en éventail",

        "product2.badge": "L'Alternative Fraîcheur · Importé du Togo",
        "product2.name": "Allo Togo",
        "product2.desc": "Bâton à mâcher issu de l'arbre fagara, venu du Togo.",
        "product2.price": "CHF 6.00 pour 5 pièces",
        "product2.image.alt": "Bâtonnets à mâcher Allo Togo attachés en petits fagots de bois clair",

       "product3.badge": "Accessoire Indispensable",
        "product3.name": "Étui de Protection Siwak",
        "product3.desc": "Protège votre siwak de la poussière et de l'humidité, partout.",
        "product3.price": "CHF 6.00 l'unité",
        "product3.image.alt": "Étui siwak vert mat de 21 cm, avec ses dimensions indiquées",
        
        "modal3.desc": "Un étui pour transporter votre siwak à l'abri de la poussière et de l'humidité. Pratique dans un sac, une poche ou une trousse de voyage.",
        "modal3.shipping": "🤝 Retrait gratuit aux Acacias, Genève · 🚚 Livraison CHF 6.90, offerte dès CHF 40",
        "modal3.priceLabel": "Prix",
        "modal3.buy": "🛍 Acheter maintenant",
        "modal3.image.alt": "Étui de transport vert pour bâton de siwak, facile à ouvrir et fermer",

        "product4.badge": "Siwak · Clou de girofle",
        "product4.name": "Dentifrice Siwak — Clou de Girofle",
        "product4.desc": "Extraits de siwak et clou de girofle, au goût chaud et épicé.",
        "product4.price": "CHF 10.00 par pièce",
        "product4.image.alt": "Tube et boîte de dentifrice au siwak et au clou de girofle",

        "modal4.desc": "Dentifrice aux extraits de siwak et de clou de girofle, au goût chaud et épicé. Il s'utilise matin et soir avec votre brosse à dents habituelle.",
        "modal4.shipping": "🤝 Retrait gratuit aux Acacias, Genève · 🚚 Livraison CHF 6.90, offerte dès CHF 40",
        "modal4.priceLabel": "Prix",
        "modal4.buy": "🛍 Acheter maintenant",

        "product5.badge": "Siwak · Charbon actif",
        "product5.name": "Dentifrice Siwak — Charbon Actif",
        "product5.desc": "Charbon actif et extraits de siwak, pour une sensation de bouche nette.",
        "product5.price": "CHF 10.00 par pièce",
        "product5.image.alt": "Tube et boîte de dentifrice noir au siwak et au charbon actif",

        "modal5.desc": "Dentifrice noir au charbon actif et aux extraits de siwak. Une alternative originale, pour un brossage qui laisse une sensation de bouche nette.",
        "modal5.shipping": "🤝 Retrait gratuit aux Acacias, Genève · 🚚 Livraison CHF 6.90, offerte dès CHF 40",
        "modal5.priceLabel": "Prix",
        "modal5.buy": "🛍 Acheter maintenant",

        /* ── INDEX : POPUP PRODUIT 1 ── */
        "modal1.desc": "Bâton de siwak (ou miswak) taillé dans la racine de Salvadora persica, récolté à la main au Pakistan. Il s'utilise sans eau ni dentifrice, où que vous soyez.",
        "modal1.shipping": "🤝 Retrait gratuit aux Acacias, Genève · 🚚 Livraison CHF 6.90, offerte dès CHF 40",
        "modal1.priceLabel": "Prix",
        "modal1.buy": "🛍 Acheter maintenant",

        "modal1.thickness.label": "Épaisseur du bâton",
        "thickness.sizes": "Fin ≈ 1–1,5 cm · Épais ≈ 2–2,5 cm de diamètre",
        "modal1.thickness.thin": "Fin",
        "modal1.thickness.thick": "Épais",
        "modal1.thickness.any": "Peu importe",
        "modal1.thickness.intro": "Pas sûr de quoi choisir ? Voici comment décider selon votre usage :",
        "modal1.thickness.guide.thin": "≈ 1 à 1,5 cm de diamètre, plus flexible et souple, idéal pour les gencives sensibles et un nettoyage précis entre les dents.",
        "modal1.thickness.guide.thick": "≈ 2 à 2,5 cm de diamètre, plus robuste et durable, recommandé pour un usage quotidien intensif et une prise en main plus ferme.",
        "modal1.thickness.guide.any": "laissez-nous sélectionner l'épaisseur selon nos meilleures récoltes du moment.",

        /* ── INDEX : POPUP PRODUIT 2 ── */
        "modal2.desc": "Bâton à mâcher issu de l'arbre fagara, venu du Togo. Son goût vif, avec un léger picotement, change agréablement du siwak.",

        /* ── INDEX : TÉMOIGNAGES ── */
        "reviews.eyebrow": "Témoignages",
        "reviews.title.part1": "Ce que disent mes",
        "reviews.title.part2": "clients",
        "reviews.subtitle": "Des avis depuis Genève et toute la Suisse",
        "review1.text": "\"Une découverte exceptionnelle ! Les notes mentholées de l'Allo procurent une fraîcheur intense et durable. Son léger effet anesthésiant naturel a soulagé mes gencives sensibles instantanément. Un vrai bonheur.\"",
        "review1.name": "Sophie",
        "review1.location": "Genève · Mars 2026",
        "review1.tag": "Allo Togo",
        "review2.text": "\"Qualité exceptionnelle. Le bâton est frais, flexible, avec cet arôme poivré caractéristique d'un Siwak de première qualité. J'en commande pour toute ma famille.\"",
        "review2.name": "Mark",
        "review2.location": "Lausanne · Février 2026",
        "review2.tag": "Siwak Premium",
        "review3.text": "\"Je n'utilise plus que ça ! J'ai combiné le Siwak et le bâton Allo Togo dans ma routine quotidienne et j'ai adoré le résultat. Leurs bienfaits purifiants sont incroyables, ma bouche n'a jamais été aussi saine et propre.\"",
        "review3.name": "Inès",
        "review3.location": "Zürich · Avril 2026",
        "review3.tag": "Kit Hygiène",
        "stats.reviews": "Années d'usage ancestral",
        "stats.delivery": "Expédition",

        /* ── INDEX : FAQ ── */
        "faq.eyebrow": "Questions fréquentes",
        "faq.title.part1": "Tout savoir sur le",
        "faq.title.part2": "Siwak",
        "faq.q1": "Comment utiliser le siwak pour la première fois ?",
        "faq.a1": "Retirez l'écorce sur environ 1 cm, mâchonnez la pointe jusqu'à ce que les fibres s'écartent, puis frottez doucement les dents. Le mode d'emploi détaillé figure sur la fiche de chaque bâton.",
        "faq.q2": "Combien de temps dure un bâton ?",
        "faq.a2": "Un bâton tient au moins un mois, souvent davantage selon l'usage : à chaque nouvelle pointe, il raccourcit d'environ 1 cm.",
        "faq.q3": "Le siwak blanchit-il les dents ?",
        "faq.a3": "Le siwak est utilisé traditionnellement pour nettoyer les dents et laisse une sensation de propreté. Ce n'est pas un traitement blanchissant : pour toute question sur la couleur de vos dents, demandez conseil à votre dentiste.",
        "faq.q4": "Le siwak est-il utile pour l'hygiène bucco-dentaire ?",
        "faq.a4": "Le siwak est utilisé depuis des siècles pour le soin des dents. Il s'utilise de préférence en complément d'une bonne routine : brossage avec un dentifrice et contrôles réguliers chez le dentiste.",
        "faq.q5": "Dois-je utiliser du dentifrice en plus du siwak ?",
        "faq.a5": "Oui, je vous conseille de garder votre brossage habituel avec un dentifrice, matin et soir, et d'utiliser le siwak en complément dans la journée.",
        "faq.q6": "Où trouver du siwak de qualité en Suisse (Migros, Coop, Manor) ?",
        "faq.a6": "Il est souvent difficile de trouver du siwak frais en grande distribution ou en pharmacie. Chez SIVÀA Geneva, vous le commandez en ligne : livraison Swiss Post dans toute la Suisse (expédition sous 48h + 2–3 jours) ou retrait gratuit aux Acacias, à Genève (paiement Twint ou Revolut).",
        "faq.q7": "Je souhaite choisir si mon bâton sera fin ou épais, comment faire ?",
        "faq.a7": "Choisissez l'épaisseur au moment de la commande, ou ajoutez un message : je sélectionnerai le bâton le plus adapté à vos envies.",
        "faq.payment.q": "Quels modes de paiement acceptez-vous ?",
        "faq.payment.a": "J'accepte Twint et Revolut. Minimum CHF 15.00 d'articles.",
        "faq.noQuestion": "Votre question n'est pas listée ?",
        "faq.contactBtn": "💬 Me contacter",

        /* ── ATELIER GENÈVE ── */
        "loc.eyebrow": "Localisation & Prestige",
        "loc.title.part1": "Votre siwak à",
        "loc.title.part2": "Genève",
        "loc.subtitle": "Retrait aux <strong style=\"color:#d7e7d4;\">Acacias, Genève</strong>, à deux pas de Plainpalais, sur rendez-vous pour une remise en main propre.",
        "loc.country": "Suisse",
        "loc.district": "Quartier des Acacias",
        "loc.appointment.title": "Retrait sur rendez-vous",
        "loc.appointment.desc": "Disponible 7j/7, Contactez-moi pour convenir d'un horaire adapté à vos disponibilités.",
        "loc.payment.title": "Paiement Twint Genève & Revolut",
        "loc.payment.desc": "Règlement sécurisé à réception.  Minimum CHF 15.00 pour échange en main propre.",
        "loc.cta": "📞 Prendre rendez-vous à Genève",

        /* ── INDEX : CTA FINAL ── */
        "cta.eyebrow": "Livraison Swiss Post · expédition sous 48h + 2–3 jours",
        "cta.title.part1": "Commencez votre rituel",
        "cta.title.part2": "aujourd'hui",
        "cta.subtitle": "Retrait gratuit à Genève ou livraison partout en Suisse. Commande simple, confirmée sur WhatsApp.",
        "cta.button": "Commander mon Siwak →",

        /* ── FOOTER (commun à toutes les pages) ── */
        "footer.tagline": "L'excellence suisse au service d'un rituel millénaire.",
        "footer.col.products": "Produits",
        "footer.product.siwak": "Bâton de Siwak Premium",
        "footer.product.togo": "Allo Togo",
        "footer.product.etui": "Étui de Protection Siwak",
        "footer.col.info": "Informations",
        "footer.info.journal": "Journal",
        "footer.info.contact": "Contact",
        "prestige.eyebrow": "Excellence & Confiance",
        "prestige.title": "Garanties Prestige",
        "prestige.pay.title": "Paiement Twint ou Revolut",
        "prestige.pay.text": "Paiement simple par <strong>Twint ou Revolut</strong>. Je valide chaque commande personnellement.",
        "prestige.min.title": "Livraison possible dès 15 CHF",
        "prestige.min.text": "Commande possible dès <strong>CHF 15.00 d'articles</strong>, en livraison comme en retrait.",
        "prestige.pickup.title": "Remise en Main Propre — Acacias, Genève",
        "prestige.pickup.text": "Retrait gratuit aux Acacias (Quai des Vernets 11, Genève). <a href=\"/contact.html\" style=\"color:#9dd75a;\">Contactez-moi</a> pour coordonner votre retrait.",
        "prestige.post.title": "Livraison Swiss Post",
        "prestige.post.text": "Expédition sous 48h dès réception du paiement. Livraison dans <strong>toute la Suisse</strong> en 2–3 jours ouvrés. <a href=\"/livraison-retrait.html\" style=\"color:#9dd75a;\">Tous les détails</a>",
        "toothpaste.eyebrow": "Le Rituel Complet",
        "toothpaste.title.part1": "Nos",
        "toothpaste.title.part2": "Dentifrices",
        "toothpaste.title.part3": "Siwak",
        "footer.address": "📍 Quai des Vernets 11, 1227 Genève (Acacias)",
        "btn.more": "En savoir plus",
        "pp.tree.p1.alt": "Arbre Salvadora persica aux branches emmêlées, dont les racines donnent le siwak",
        "pp.tree.p1.caption": "<em>Salvadora persica</em>, l'arbre dont les racines donnent le bâton de siwak.",
        "pp.tree.p2.alt": "Tronc épineux du fagara, l'arbuste d'Afrique de l'Ouest d'où vient l'Allo Togo",
        "pp.tree.p2.caption": "L'arbuste dont les racines et les branches donnent le bâton Allo, reconnaissable aux épines de son tronc.",
        "pp.map.title": "Retrait aux Acacias (Genève)",
        "pp.map.address": "Quai des Vernets 11, 1227 Genève",
        "pp.map.directions": "Itinéraire →",
        "cmp.row.taste": "Goût",
        "cmp.row.texture": "Texture",
        "cmp.row.use": "Usage",
        "cmp.row.format": "Format",
        "cmp.col.siwak": "Siwak",
        "cmp.col.allo": "Allo Togo",
        "cmp.siwak.taste": "Boisé, légèrement poivré",
        "cmp.allo.taste": "Vif, avec un léger picotement",
        "cmp.siwak.texture": "Fibres souples qui s'ouvrent en pinceau",
        "cmp.allo.texture": "Bois plus ferme, fibres plus dures",
        "cmp.siwak.use": "Routine de tous les jours, matin et soir",
        "cmp.allo.use": "En complément dans la journée, pour un goût plus vif",
        "cmp.siwak.format": "À l'unité, fin ou épais",
        "cmp.allo.format": "Lot de 5 bâtonnets",
        "cmp.link": "Comparatif complet : Siwak ou Allo Togo →",
        "pp.p1.intro": "Le siwak, aussi appelé miswak, est un bâton à mâcher taillé dans la racine d'un arbuste du désert. Il nettoie les dents sans eau, sans dentifrice et sans plastique : il suffit de préparer la pointe pour qu'elle forme une petite brosse naturelle.",
        "pp.p1.k1": "🌿 Riche en composés naturels : la sève contient des minéraux, dont de la silice et du fluor naturel, utilisés depuis des siècles pour le soin des dents",
        "pp.p1.k2": "🌿 Fibres qui s'ouvrent en pinceau et vont nettoyer entre les dents et le long des gencives",
        "pp.p1.k3": "🌿 Sensation de propreté immédiate et haleine fraîche, même sans dentifrice",
        "pp.p1.k4": "🌿 Un rituel transmis depuis des siècles, d'une génération à l'autre",
        "pp.p1.origin.title": "D'où vient votre bâton",
        "pp.p1.origin.1": "Salvadora persica est un arbuste des régions arides, d'Afrique de l'Est jusqu'au sous-continent indien, que l'on surnomme « l'arbre à brosse à dents ». Ce sont ses racines, souples et fibreuses, qui donnent le bâton.",
        "pp.p1.origin.2": "Nos bâtons sont récoltés à la main au Pakistan, puis coupés à la bonne longueur. Leur usage pour l'hygiène bucco-dentaire est très ancien et se transmet encore aujourd'hui dans de nombreux pays.",
        "pp.p1.use.title": "Comment l'utiliser",
        "pp.p1.use.1": "<strong>Préparer :</strong> retirez l'écorce sur environ 1 cm à une extrémité.",
        "pp.p1.use.2": "<strong>Mâcher :</strong> mâchonnez doucement cette extrémité avec les molaires, jusqu'à ce que les fibres s'écartent en petits poils.",
        "pp.p1.use.3": "<strong>Frotter :</strong> brossez les dents par petits mouvements, de la gencive vers le bord de la dent, côté extérieur puis côté intérieur.",
        "pp.p1.use.4": "<strong>Couper :</strong> quand les fibres sont usées ou ont perdu leur goût, coupez environ 1 cm et reprenez à l'étape 1.",
        "pp.p1.use.5": "<strong>Ranger :</strong> rincez la pointe, secouez-la et rangez le bâton au sec, idéalement dans un étui.",
        "pp.p1.life.title": "Durée de vie et conservation",
        "pp.p1.life.1": "Un bâton tient au moins un mois, souvent davantage selon l'usage : à chaque nouvelle pointe, il raccourcit d'environ 1 cm.",
        "pp.p1.life.2": "Gardez-le dans un endroit sec et aéré, à l'abri de la poussière. S'il a séché et que la pointe est devenue dure, laissez tremper l'extrémité quelques minutes dans de l'eau pour l'assouplir.",
        "pp.p1.cmp.title": "Siwak ou Allo ?",
        "pp.p1.faq.1.q": "Le siwak remplace-t-il ma brosse à dents ?",
        "pp.p1.faq.1.a": "Beaucoup l'utilisent en complément : brosse et dentifrice matin et soir, siwak dans la journée ou en déplacement. Pour toute question sur votre santé bucco-dentaire, demandez conseil à votre dentiste.",
        "pp.p1.faq.2.q": "Faut-il de l'eau ou du dentifrice ?",
        "pp.p1.faq.2.a": "Non. Le siwak s'utilise à sec, n'importe où. Vous pouvez simplement rincer la pointe avant et après usage.",
        "pp.p1.faq.3.q": "Quel goût a-t-il ?",
        "pp.p1.faq.3.a": "Un goût boisé et légèrement poivré, plus doux que celui de l'Allo Togo.",
        "pp.p1.faq.4.q": "Combien de bâtons commander ?",
        "pp.p1.faq.4.a": "Un bâton tient au moins un mois, souvent davantage selon l'usage : à chaque nouvelle pointe, il raccourcit d'environ 1 cm. Le prix baisse avec la quantité : 1 pièce CHF 6, 2 pièces CHF 11, 3 pièces CHF 15. Le retrait à Genève est gratuit, dès CHF 15 d'articles.",
        "pp.p1.faq.5.q": "Peut-on l'emporter en voyage ?",
        "pp.p1.faq.5.a": "Oui. Il est léger et n'a besoin ni d'eau ni de dentifrice. Un étui le protège dans le sac ou la trousse de toilette.",
        "pp.p2.intro": "L'Allo Togo est un frotte-dents traditionnel d'Afrique de l'Ouest, importé directement du Togo. Plus vif que le siwak en bouche, il s'utilise de la même façon : on mâche la pointe jusqu'à ce qu'elle forme une brosse.",
        "pp.p2.k1": "🌿 Goût vif et légèrement piquant, avec un picotement qui réveille la bouche",
        "pp.p2.k2": "🌿 Bois plus ferme que le siwak, pour un frottement énergique le long des dents",
        "pp.p2.k3": "🌿 Sensation de fraîcheur immédiate, idéale entre deux repas ou après un café",
        "pp.p2.k4": "🌿 Frotte-dents traditionnel d'Afrique de l'Ouest, importé directement du Togo",
        "pp.p2.origin.title": "D'où vient l'Allo Togo",
        "pp.p2.origin.1": "Le fagara (Zanthoxylum zanthoxyloides) est un arbuste épineux d'Afrique de l'Ouest, reconnaissable aux aiguillons qui couvrent son tronc. Ses racines et ses branches servent depuis des générations de frotte-dents dans la région.",
        "pp.p2.origin.2": "Les bâtonnets Allo de SIVÀA sont importés directement du Togo et vendus par lots de 5. Leur bois contient des composés naturels qui donnent ce léger picotement pendant la mastication.",
        "pp.p2.use.title": "Comment l'utiliser",
        "pp.p2.use.1": "<strong>Choisir :</strong> prenez un bâtonnet du lot et gardez les autres au sec.",
        "pp.p2.use.2": "<strong>Assouplir :</strong> mâchonnez une extrémité avec les molaires. Ce bois est plus ferme que le siwak : comptez un peu plus de temps pour que les fibres s'ouvrent.",
        "pp.p2.use.3": "<strong>Nettoyer :</strong> frottez doucement chaque dent, le long de la gencive, sans appuyer.",
        "pp.p2.use.4": "<strong>Renouveler :</strong> quand la pointe est usée, coupez environ 1 cm et mâchez la nouvelle extrémité.",
        "pp.p2.use.5": "<strong>Sécher :</strong> rincez le bâtonnet et laissez-le sécher à l'air avant de le ranger.",
        "pp.p2.life.title": "Durée de vie et conservation",
        "pp.p2.life.1": "Chaque bâtonnet tient au moins un mois, souvent davantage selon l'usage : à chaque nouvelle pointe, il raccourcit d'environ 1 cm. Avec un lot de 5, vous avez de quoi tenir plusieurs mois.",
        "pp.p2.life.2": "Rangez les bâtonnets non entamés dans un endroit sec. Celui que vous utilisez se garde rincé et séché à l'air ; s'il durcit trop, quelques minutes dans l'eau suffisent à ramollir la pointe.",
        "pp.p2.cmp.title": "Allo ou siwak ?",
        "pp.p2.cmp.intro": "Vous hésitez avec le siwak ? Voici ce qui les distingue.",
        "pp.p2.faq.1.q": "Pourquoi l'Allo Togo pique-t-il un peu ?",
        "pp.p2.faq.1.a": "Le bois de l'Allo Togo contient des composés naturels qui provoquent un léger picotement pendant la mastication. C'est normal, et c'est ce qui lui donne son goût caractéristique.",
        "pp.p2.faq.2.q": "Peut-on alterner Allo Togo et siwak ?",
        "pp.p2.faq.2.a": "Oui. Beaucoup gardent le siwak pour la routine du matin et prennent un bâtonnet Allo dans la journée, quand ils ont envie d'un goût plus vif.",
        "pp.p2.faq.3.q": "Le lot peut-il se partager ?",
        "pp.p2.faq.3.a": "Oui : les 5 bâtonnets sont indépendants. Chaque personne garde le sien, rincé et séché après usage.",
        "pp.p2.faq.4.q": "Le goût est-il fort la première fois ?",
        "pp.p2.faq.4.a": "Le picotement peut surprendre au début. Commencez par de courtes séances de mastication, le temps de vous habituer au goût.",
        "pp.p2.faq.5.q": "Faut-il de l'eau ou du dentifrice avec l'Allo ?",
        "pp.p2.faq.5.a": "Non, l'Allo s'utilise à sec, comme le siwak. Un rinçage rapide de la pointe avant et après suffit.",
        "pp.p3.intro": "Un étui solide pour garder votre siwak propre quand il quitte la salle de bain : dans le sac, la poche ou la valise.",
        "pp.p3.k1": "🌿 Matériau épais et solide qui protège votre siwak des chocs et de la poussière",
        "pp.p3.k2": "🌿 Garde le bâton à l'abri de l'humidité dans le sac, la poche ou la valise",
        "pp.p3.k3": "🌿 S'ouvre et se ferme en un geste, même d'une seule main",
        "pp.p3.k4": "🌿 Format compact de 21 cm, pensé pour le bâton de siwak",
        "pp.p3.why.title": "À quoi sert l'étui",
        "pp.p3.why.1": "Un siwak se garde au sec et à l'air, mais il a besoin d'une protection quand vous le transportez. L'étui évite qu'il se salisse au contact des clés, de la monnaie ou du fond du sac.",
        "pp.p3.why.2": "Il permet aussi de l'avoir toujours sur soi : après un café, au bureau ou en voyage, votre siwak est prêt à l'emploi.",
        "pp.p3.use.title": "Bien l'utiliser",
        "pp.p3.use.1": "<strong>Rincer :</strong> passez la pointe de votre siwak sous l'eau et secouez-la.",
        "pp.p3.use.2": "<strong>Sécher :</strong> laissez la pointe sécher quelques instants à l'air.",
        "pp.p3.use.3": "<strong>Ranger :</strong> glissez le bâton dans l'étui et refermez-le.",
        "pp.p3.use.4": "<strong>Aérer :</strong> à la maison, sortez le siwak de l'étui pour qu'il continue de sécher à l'air.",
        "pp.p3.care.title": "Entretien",
        "pp.p3.care.1": "Rincez l'étui à l'eau claire de temps en temps et laissez-le sécher ouvert avant d'y ranger à nouveau votre siwak.",
        "pp.p3.faq.1.q": "Le siwak est-il fourni avec l'étui ?",
        "pp.p3.faq.1.a": "Non, l'étui est vendu seul (CHF 6.00). Vous pouvez l'ajouter à votre commande de siwak, directement depuis la page de paiement.",
        "pp.p3.faq.2.q": "Quelle taille de bâton accepte-t-il ?",
        "pp.p3.faq.2.a": "Il est prévu pour le bâton de siwak SIVÀA. Si vous avez un doute sur la taille, écrivez-moi sur WhatsApp avant de commander.",
        "pp.p3.faq.3.q": "Peut-on y ranger un bâtonnet Allo Togo ?",
        "pp.p3.faq.3.a": "Écrivez-moi sur WhatsApp en précisant l'épaisseur choisie : je vous dirai si le bâtonnet y entre.",
        "pp.p3.faq.4.q": "L'étui garde-t-il le siwak humide ?",
        "pp.p3.faq.4.a": "Il le protège de la poussière. Pour éviter l'humidité, rangez le bâton une fois sa pointe séchée et sortez-le de l'étui à la maison.",
        "pp.p3.faq.5.q": "Combien d'étuis prévoir ?",
        "pp.p3.faq.5.a": "Un par siwak en cours d'utilisation suffit. Si vous gardez un bâton à la maison et un autre au bureau, prévoyez-en deux.",
        "pp.p4.intro": "Un dentifrice qui réunit le siwak et le clou de girofle, une épice au parfum chaud. Il s'utilise comme un dentifrice ordinaire, avec votre brosse à dents habituelle.",
        "pp.p4.k1": "🌿 Extraits de siwak associés au clou de girofle, une épice utilisée traditionnellement pour l'hygiène de la bouche",
        "pp.p4.k2": "🌿 Goût chaud et épicé qui change des dentifrices à la menthe",
        "pp.p4.k3": "🌿 Sensation de bouche propre et haleine fraîche après le brossage",
        "pp.p4.k4": "🌿 S'utilise matin et soir, avec une brosse manuelle ou électrique",
        "pp.p4.inside.title": "Ce qu'il contient",
        "pp.p4.inside.1": "Sa formule associe des extraits de siwak et de clou de girofle. La liste complète des ingrédients figure sur l'emballage : consultez-la si vous êtes sensible à certains composants.",
        "pp.p4.use.title": "Comment l'utiliser",
        "pp.p4.use.1": "Déposez une petite quantité de dentifrice sur votre brosse à dents.",
        "pp.p4.use.2": "Brossez toutes les faces des dents pendant deux minutes.",
        "pp.p4.use.3": "Recrachez, puis rincez-vous la bouche.",
        "pp.p4.use.4": "Répétez matin et soir.",
        "pp.p4.pair.title": "Avec un siwak",
        "pp.p4.pair.1": "Le dentifrice et le bâton se complètent : brossage avec le dentifrice matin et soir, siwak dans la journée, par exemple après un repas ou un café.",
        "pp.p4.faq.1.q": "Le goût est-il fort ?",
        "pp.p4.faq.1.a": "Le clou de girofle donne un goût chaud et épicé, plus marqué qu'un dentifrice à la menthe.",
        "pp.p4.faq.2.q": "Pour qui est-il fait ?",
        "pp.p4.faq.2.a": "Pour celles et ceux qui aiment le goût du clou de girofle et veulent un dentifrice aux extraits de siwak. En cas de doute (enfants, grossesse, allergie), demandez conseil à votre dentiste ou à votre pharmacien.",
        "pp.p4.faq.3.q": "Peut-on l'utiliser avec une brosse à dents électrique ?",
        "pp.p4.faq.3.a": "Oui, il s'utilise avec une brosse manuelle comme avec une brosse électrique.",
        "pp.p4.faq.4.q": "Quelle différence avec le dentifrice au charbon actif ?",
        "pp.p4.faq.4.a": "Celui-ci mise sur le goût chaud et épicé du clou de girofle. Le dentifrice au charbon actif, de couleur noire, laisse une sensation de bouche nette. Les deux contiennent des extraits de siwak.",
        "pp.p4.faq.5.q": "Comment le conserver ?",
        "pp.p4.faq.5.a": "Refermez bien le tube après usage et gardez-le à température ambiante.",
        "pp.p5.intro": "Un dentifrice noir qui associe le charbon actif aux extraits de siwak. Une façon originale de prolonger votre routine naturelle, avec une sensation de bouche nette après le brossage.",
        "pp.p5.k1": "🌿 Charbon actif et extraits de siwak réunis dans une pâte noire originale",
        "pp.p5.k2": "🌿 Sensation de bouche nette et haleine fraîche après chaque brossage",
        "pp.p5.k3": "🌿 Une couleur noire étonnante, qui disparaît au rinçage",
        "pp.p5.k4": "🌿 S'utilise matin et soir avec votre brosse à dents habituelle",
        "pp.p5.inside.title": "Ce qu'il contient",
        "pp.p5.inside.1": "Il réunit du charbon actif, qui lui donne sa couleur noire, et des extraits de siwak. Retrouvez la composition détaillée sur l'emballage avant la première utilisation.",
        "pp.p5.use.title": "Comment l'utiliser",
        "pp.p5.use.1": "Prenez l'équivalent d'un petit pois de dentifrice.",
        "pp.p5.use.2": "Brossez doucement, sans appuyer, pendant deux minutes.",
        "pp.p5.use.3": "Rincez soigneusement la bouche et la brosse à l'eau claire.",
        "pp.p5.use.4": "Utilisez-le chaque jour ou en alternance, selon vos habitudes.",
        "pp.p5.pair.title": "Avec un siwak",
        "pp.p5.pair.1": "Gardez ce dentifrice pour les brossages du matin et du soir, et le siwak pour la journée : ensemble, ils forment une routine simple.",
        "pp.p5.faq.1.q": "Pourquoi est-il noir ?",
        "pp.p5.faq.1.a": "Sa couleur vient du charbon actif qu'il contient.",
        "pp.p5.faq.2.q": "Pour qui est-il fait ?",
        "pp.p5.faq.2.a": "Pour celles et ceux qui veulent un dentifrice au charbon actif et aux extraits de siwak. Si vos dents ou vos gencives sont sensibles, demandez conseil à votre dentiste avant de l'utiliser au quotidien.",
        "pp.p5.faq.3.q": "Convient-il à une brosse à dents électrique ?",
        "pp.p5.faq.3.a": "Oui. Pensez simplement à bien rincer la tête de la brosse après usage.",
        "pp.p5.faq.4.q": "Quelle différence avec le dentifrice au clou de girofle ?",
        "pp.p5.faq.4.a": "Celui-ci, au charbon actif, laisse une sensation de bouche nette. Le dentifrice au clou de girofle se distingue par son goût chaud et épicé. Les deux contiennent des extraits de siwak.",
        "pp.p5.faq.5.q": "Comment conserver le tube ?",
        "pp.p5.faq.5.a": "Bouchez-le après chaque utilisation et rangez-le à l'abri de la chaleur.",
        "pp.faq.title": "Questions fréquentes",
        "blog.thickness.image.alt": "Deux bâtons de siwak côte à côte, un épais et un fin, aux fibres apparentes",
        "blog.togo.image.alt": "Un bâton de siwak à côté de bâtonnets Allo Togo attachés en fagots",
        "modal1.image.alt": "Bâtons de siwak en racine de Salvadora persica, emballés un par un",
        "modal2.image.alt": "Lot de bâtonnets à mâcher Allo Togo en bois clair, importés du Togo",
        "modal4.image.alt": "Dentifrice au siwak parfum clou de girofle, présenté avec son emballage brun",
        "modal5.image.alt": "Dentifrice au siwak et charbon actif dans son emballage noir et or",
        "blog.xylitol.image.alt": "Bol de xylitol en poudre avec une cuillère en bois, entouré de feuilles",
        "blog.xyxy.image.alt": "Brosse à dents en bambou à côté d'un pot de xylitol et de menthe",
        "blog.vs.image.alt": "Bâton de siwak face à une brosse à dents classique et son dentifrice",
        "checkout.img.p1.alt": "Bâton de siwak premium SIVÀA en sachet, article de votre commande",
        "checkout.img.p2.alt": "Bâtonnets à mâcher Allo Togo, article de votre commande",
        "checkout.img.p4.alt": "Dentifrice au siwak et clou de girofle, article de votre commande",
        "checkout.img.p5.alt": "Dentifrice noir au siwak et charbon actif, article de votre commande",
        "pp.p1.k5": "🌿 Zéro plastique, 100 % biodégradable, s'emporte partout",
        "pp.p2.k5": "🌿 Lot de 5 bâtonnets sans plastique, à garder à la maison, au bureau ou dans le sac",
        "pp.p3.k5": "🌿 Prolonge la vie de votre siwak en le gardant propre entre deux usages",
        "pp.p4.k5": "🌿 Complète parfaitement le bâton de siwak dans la journée",
        "pp.p5.k5": "🌿 Se combine avec le bâton de siwak pour une routine 100 % siwak",
        "pp.p1.subtitle": "Bâton à mâcher issu de la racine de Salvadora persica, récolté à la main au Pakistan.",
        "pp.p2.subtitle": "Bâton à mâcher issu de l'arbre fagara, venu du Togo.",
        "pp.p3.subtitle": "Étui de protection pour emporter votre siwak partout, à l'abri de la poussière.",
        "pp.p4.subtitle": "Dentifrice au siwak et au clou de girofle, pour un brossage aux notes épicées.",
        "pp.p5.subtitle": "Dentifrice noir au charbon actif et au siwak, pour une routine originale.",
        "nav.close": "Fermer",
        "modal2.priceLabel": "Prix",
        "blog.vs.date": "02 Nov 2026",
        "blog.vs.title": "Faut-il remplacer sa brosse à dents par le Siwak ?",
        "blog.vs.excerpt": "Analyse neutre et sourcée : efficacité sur la plaque dentaire, teneur réelle en fluor, risque de récession gingivale et avis des autorités de santé.",
        "footer.info.shipping": "Livraison & retrait",
        "pp.crumb.home": "Accueil",
        "pp.crumb.products": "Produits",
        "pp.bundle.title": "Prix dégressif",
        "pp.whatsapp": "Une question ? WhatsApp",
        "pp.delivery.title": "Livraison & retrait",
        "pp.delivery.text": "Retrait gratuit aux Acacias, à deux pas de Plainpalais, sur rendez-vous. Partout ailleurs en Suisse, Swiss Post livre à Lausanne, Berne, Bâle ou Zurich en 2 à 3 jours ouvrés, après une expédition sous 48 h (CHF 6.90, offerte dès CHF 40 d'articles).",
        "pp.delivery.link": "Voir le lieu de retrait →",
        "pp.related.title": "Vous aimerez aussi",
        "pp.related.see": "Voir le produit →",
        "pp.read.title": "À lire aussi",
        "ship.eyebrow": "Commander depuis toute la Suisse",
        "ship.title": "Livraison & retrait",
        "ship.intro": "Vos produits SIVÀA sont expédiés par Swiss Post partout en Suisse, ou vous les récupérez gratuitement en main propre à Genève. Voici tout ce qu'il faut savoir avant de commander.",
        "ship.post.title": "Livraison Swiss Post dans toute la Suisse",
        "ship.post.text": "Frais de port : <strong>CHF 6.90, offerts dès CHF 40 d'articles</strong> (CHF 3.90 avec le Rituel complet). Votre colis est expédié <strong>sous 48h</strong> après réception du paiement, puis livré en <strong>2 à 3 jours ouvrés</strong>. Le tarif et les délais sont les mêmes partout en Suisse : Genève, Carouge, Lancy, Nyon, Lausanne, Fribourg, Berne, Bâle, Zurich ou ailleurs.",
        "ship.pickup.title": "Retrait gratuit aux Acacias (Genève)",
        "ship.pickup.text": "Vous êtes à Genève ? Choisissez le <strong>retrait en main propre, gratuit</strong>, aux Acacias (Quai des Vernets 11, 1227 Genève), à deux pas de Plainpalais et de Carouge. Après votre commande, je vous contacte sur WhatsApp pour fixer l'heure et le lieu exact du retrait.",
        "ship.min.title": "Minimum de commande",
        "ship.min.text": "Les commandes sont possibles dès <strong>CHF 15.00 d'articles</strong> (hors frais de port), en livraison comme en retrait. Par exemple : 3 bâtons de Siwak, ou un dentifrice et un Allo Togo.",
        "ship.pay.title": "Paiement",
        "ship.pay.text": "Paiement par <strong>Twint</strong> ou <strong>Revolut</strong>. Pour une livraison, le paiement se fait avant l'expédition et la capture est à envoyer sur WhatsApp. Pour un retrait, vous pouvez aussi payer sur place en Twint.",
        "ship.abroad.title": "Livraison hors de Suisse",
        "ship.abroad.text": "Pour le moment, les commandes sont livrées <strong>uniquement en Suisse</strong>.",
        "ship.returns.title": "Retours",
        "ship.returns.text": "Vous disposez de 14 jours après réception pour exercer votre droit de rétractation. Les conditions complètes figurent dans les <a href=\"/mentions-legales.html\" style=\"color:#9dd75a;\">mentions légales</a>.",
        "ship.cta": "Commander maintenant →",
        "ship.contact": "Une question sur votre livraison ? Écrivez-moi sur WhatsApp",
        "footer.col.legal": "Légal",
        "footer.legal.cgv": "CGV",
        "footer.legal.privacy": "Confidentialité",
        "footer.legal.returns": "Retours",
        "footer.copyright": "© 2026 SIVÀA Geneva · Genève, Suisse.",
        "footer.single": "© 2026 SIVÀA Geneva · L'excellence du rituel ancestral, sublimée par l'expertise botanique suisse.",

        /* ── BLOG ── */
        "blog.hero.eyebrow": "Journal & Savoir-faire",
        "blog.hero.title.part1": "Le",
        "blog.hero.title.part2": "Journal",
        "blog.hero.title.part3": "SIVÀA Geneva",
        "blog.hero.subtitle": "Tradition, science dentaire naturelle, rituels millénaires. Tout ce qu'il faut savoir sur le Siwak et l'hygiène naturelle.",
        "blog.featured.badge": "Article vedette",
        "blog.featured.cat": "Tradition & Sunna",
        "blog.featured.title": "Qu'est-ce que le Siwak ? Bienfaits, utilisation et Sunna",
        "blog.featured.excerpt": "Le Siwak n'est pas qu'une alternative naturelle à la brosse à dents. C'est un héritage botanique vieux de plusieurs millénaires, au cœur des civilisations islamique, africaine et asiatique. Découvrez pourquoi des millions de personnes l'utilisent encore aujourd'hui.",
        "blog.featured.date": "12 Mai 2026",
        "blog.featured.readTime": "8 min de lecture",
        "blog.featured.link": "Lire l'article complet",
        "blog.filter.all": "Tous les articles",
        "blog.filter.tradition": "Tradition",
        "blog.filter.science": "Science & Santé",
        "blog.filter.guide": "Guide Pratique",
        "blog.filter.local": "Guide Local",
        "blog.readArticle": "Lire l'article",
        "blog.cat.science": "Science & Santé",
        "blog.cat.guide": "Guide Pratique",
        "blog.cat.tradition": "Tradition",
        "blog.cat.local": "Guide Local",
        "blog.art1.title": "Siwak vs Brosse à dents : lequel est meilleur ?",
        "blog.art1.excerpt": "Face aux technologies soniques et aux poils en nylon, le bois de brossage naturel tient-il la route ?",
        "blog.art1.date": "08 Mai 2026",
        "blog.art2.title": "Acheter du vrai Siwak à Genève : notre guide complet",
        "blog.art2.excerpt": "De Genève aux meilleures adresses locales, comment reconnaître un siwak frais et de qualité.",
        "blog.art2.date": "02 Mai 2026",
        "blog.art3.title": "Xylitol + Siwak : la combinaison idéale pour vos dents",
        "blog.art3.excerpt": "La synergie méconnue entre le sucre de bouleau et la racine de Salvadora persica — inspiré des protocoles de la Dr. Ellie Phillips.",
        "blog.art3.date": "20 Mai 2026",
        "blog.art3.image.alt": "Xylitol et Siwak combinés pour une hygiène dentaire naturelle complète",
        "blog.thickness.title": "Siwak épais ou fin : lequel choisir ?",
        "blog.thickness.excerpt": "Tableau comparatif, profils recommandés et astuces pratiques pour choisir la bonne épaisseur selon vos gencives et votre usage.",
        "blog.togo.date": "21 Nov 2026",
        "blog.results.image.alt": "Bâton de siwak aux fibres ouvertes, posé sur une pierre couverte de mousse",
        "blog.results.date": "29 Déc 2026",
        "blog.results.title": "Siwak : quels résultats et en combien de temps ?",
        "blog.results.excerpt": "Fraîcheur dès les premiers jours, habitude en quelques semaines : ce que vous pouvez attendre, semaine par semaine.",
        "blog.togo.title": "Siwak ou Allo Togo : différences et lequel utiliser selon le moment",
        "blog.togo.excerpt": "Tableau comparatif, puis nos conseils pour le matin, après les repas et en voyage.",
        "blog.thickness.date": "12 Sept 2026",
        "blog.art4.title": "Les 70 composés actifs du Salvadora persica expliqués",
        "blog.art4.excerpt": "Silice, tanins, fluor naturel, alcaloïdes. Décryptage scientifique de ce que contient vraiment votre bâton.",
        "blog.art4.date": "20 Avr 2024",
        "blog.art5.title": "L'histoire du Siwak à travers les civilisations",
        "blog.art5.excerpt": "D'Arabie en Égypte ancienne, du Pakistan à l'Afrique de l'Est — le voyage millénaire d'une plante sacrée.",
        "blog.art5.date": "14 Avr 2024",
        "blog.art6.title": "Comment conserver son siwak frais plus longtemps ?",
        "blog.art6.excerpt": "Conseils d'expert pour préserver la fraîcheur, les arômes et l'efficacité de votre bâton de Siwak.",
        "blog.art6.date": "06 Avr 2024",
        "blog.art7.title": "Siwak pendant le Ramadan : ce que dit la tradition",
        "blog.art7.excerpt": "Le Siwak peut-il être utilisé pendant le jeûne ? Les avis des savants et la pratique des compagnons.",
        "blog.art7.date": "29 Mar 2024",
        "blog.art8.title": "Coulisses de ma sélection SIVÀA à Genève",
        "blog.art8.excerpt": "Comment je choisis, teste et conditionne chaque bâton avant de vous le livrer à Genève.",
        "blog.art8.date": "18 Mar 2024",
        "blog.art9.title": "Blancheur naturelle : la silice du Siwak vs les blanchissants chimiques",
        "blog.art9.excerpt": "Comparatif scientifique entre la silice naturelle du Salvadora persica et les agents blanchissants industriels.",
        "blog.art9.date": "10 Mar 2024",
        "blog.loadMore": "Voir plus d'articles",
        "blog.newsletter.eyebrow": "Journal & Rituels",
        "blog.newsletter.title": "Restez informé des nouveaux articles",
        "blog.newsletter.subtitle": "Recevez chaque mois les meilleurs articles du Journal SIVÀA — tradition, science, et savoir-faire botanique.",
        "blog.newsletter.placeholder": "votre@email.ch",
        "blog.newsletter.subscribe": "S'abonner",
        "blog.newsletter.nospam": "Pas de spam. Désinscription en un clic.",
        "blog.featured.image.alt": "Bâton de siwak naturel posé sur une pierre couverte de mousse",
        "blog.art1.image.alt": "Comparatif Siwak contre brosse à dents électrique moderne",
        "blog.art2.image.alt": "Acheter du siwak authentique à Genève, SIVÀA Geneva",
        "blog.art3.image.alt": "Guide d'utilisation du Siwak pour débutants, étape par étape",
        "blog.art4.image.alt": "Composés actifs du Salvadora persica et silice naturelle",
        "blog.art5.image.alt": "Histoire millénaire du Siwak à travers les civilisations",
        "blog.art6.image.alt": "Conservation et fraîcheur d'un bâton de Siwak",
        "blog.art7.image.alt": "Utilisation du Siwak pendant le mois du Ramadan",
        "blog.art8.image.alt": "Sélection des bâtons de siwak SIVÀA Geneva",
        "blog.art9.image.alt": "Blancheur naturelle du Siwak et silice active",
        "article.breadcrumb": "Siwak : Bienfaits & Sunna",
        "article.hero.title": "Qu'est-ce que le Siwak ? <em class=\"accent\">Bienfaits</em>, utilisation et <em class=\"accent\">Sunna</em>",
        "article.hero.intro": "Depuis plus de quatorze siècles, une racine humble préserve l'architecture buccale des humains avec une efficacité que la science moderne ne cesse de confirmer. Le Siwak — ou Miswak — n'est pas simplement une brosse à dents naturelle. C'est un héritage botanique, un acte de dévotion, et une pharmacopée vivante.",
        "article.meta.readTime": "Lecture · 8 min",
        "article.meta.date": "6 Avril 2026",
        "article.toc.title": "Sommaire",
        "article.toc.1": "I. L'Héritage Botanique",
        "article.toc.2": "II. La Dimension Spirituelle",
        "article.toc.3": "III. Analyse Scientifique",
        "article.toc.4": "IV. Art d'Emploi",
        "article.sidebar.cta.title": "Siwak Premium SIVÀA",
        "article.sidebar.cta.desc": "Récolté à la main au Pakistan, choisi avec soin à Genève. La quintessence du bâton de Siwak.",
        "article.sidebar.cta.btn": "Commander · CHF 6.00 →",
        "article.sidebar.delivery": "Livraison Swiss Post · expédition sous 48h + 2–3 jours",
        "article.sidebar.langs.title": "Cet article en d'autres langues",
        "article.cta.title": "Commencez votre rituel <em class=\"accent\">aujourd'hui</em>",
        "article.cta.subtitle": "Quatorze siècles de sagesse botanique, sélectionnés avec la précision genevoise. Votre Siwak Premium vous attend.",
        "article.cta.btn": "Commander mon Siwak →",

        /* ── CONTACT ── */
        "contact.header.eyebrow": "Siwak à Genève",
        "contact.header.title.part1": "Me",
        "contact.header.title.part2": "contacter",
        "contact.header.subtitle": "Je réponds en général dans les 2–4 heures en journée.",
        "contact.form.subjectLabel": "Sujet de votre message",
        "contact.pill.order": "📦 Commande / Livraison",
        "contact.pill.product": "🌿 Question produit",
        "contact.pill.return": "↩️ Retour / Échange",
        "contact.pill.partner": "🤝 Partenariat",
        "contact.pill.other": "💬 Autre",
        "contact.field.firstname": "Prénom *",
        "contact.field.lastname": "Nom *",
        "contact.field.email": "Email *",
        "contact.field.subject": "Sujet",
        "contact.field.order": "N° de commande (si applicable)",
        "contact.field.message": "Votre message *",
        "contact.placeholder.firstname": "Ahmad",
        "contact.placeholder.lastname": "Al-Rashid",
        "contact.placeholder.email": "votre@email.ch",
        "contact.placeholder.order": "SIVAA-2026-XXXXX",
        "contact.placeholder.message": "Décrivez votre question ou situation…",
        "contact.send": "Envoyer sur WhatsApp",
        "contact.required": "* champs obligatoires",
        "contact.success.title": "WhatsApp s'est ouvert !",
        "contact.success.subtitle": "Envoyez le message pré-rempli dans WhatsApp, je vous réponds dans les 2–4 heures en journée.",
        "contact.success.again": "Envoyer un autre message",
        "contact.wa.title": "WhatsApp",
        "contact.wa.desc": "La façon la plus rapide. Réponse en quelques minutes.",
        "contact.wa.cta": "Ouvrir la conversation →",
        "contact.email.title": "Email",
        "contact.email.cta": "Envoyer un email →",
        "contact.info.title": "Informations pratiques",
        "contact.info.hours.label": "Horaires",
        "contact.info.hours.value": "Disponible 7j/7, sur rendez-vous",
        "contact.info.atelier.label": "Lieu de retrait",
        "contact.info.atelier.value": "Quai des Vernets 11, 1227 Genève, Suisse",
        "contact.info.delivery.label": "Livraison",
        "contact.info.delivery.value": "Swiss Post · 2–3 jours ouvrés, CHF 6.90, offerte dès CHF 40 · toute la Suisse",
        "contact.info.returns.label": "Retours",
        "contact.info.returns.value": "14 jours sans justification, échange ou remboursement",
        "contact.order.note": "Vous avez passé commande ?",
        "contact.order.desc": "Pour toute question sur votre commande, munissez-vous de votre numéro (SIVAA-XXXX-XXXXX) et contactez-moi par WhatsApp pour un traitement prioritaire.",

        /* ── MERCI ── */
        "merci.banner": "Votre colis est en cours de préparation à Genève 🌿",
        "merci.title": "Merci !",
        "merci.sub": "Ta commande a bien été enregistrée.",
        "merci.orderNum": "Numéro :",
        "merci.recap": "Récapitulatif",
        "merci.delivery": "Livraison Swiss Post",
        "merci.total": "Total payé",
        "merci.emailSent": "Confirmation envoyée à",
        "merci.payLabel": "Finalise ton paiement",
        "merci.twint.title": "Twint",
        "merci.twint.sub": "App bancaire suisse · Instantané",
        "merci.twint.badge": "🇨🇭 Recommandé",
        "merci.twint.hint": "Envoie",
        "merci.twint.hint2": "à ce numéro depuis ton app Twint",
        "merci.twint.ref": "Référence :",
        "merci.revolut.title": "Payer avec Revolut",
        "merci.revolut.sub": "Lien de paiement direct ·",
        "merci.reassurance.q": "Une question ?",
        "merci.reassurance.link": "Contactez-moi directement sur WhatsApp",
        "merci.reassurance.end": ", je prépare votre colis personnellement à Genève. 🌿",
        "merci.afterPay": "Après paiement :",
        "merci.afterPay.desc": "ta commande est expédiée sous 24–48h via Swiss Post. Tu recevras ton numéro de suivi par email.",
        "merci.confirmWa": "Confirmer par WhatsApp",
        "merci.confirmEmail": "Confirmer par email",
        "merci.bottomImg": "Chaque bâton, sélectionné à la main. Chaque colis, préparé avec soin.",
        "merci.back": "← Retour à l'accueil"
    },

    en: {
        /* ── NAV ── */
        "nav.home": "Home",
        "nav.products": "Products",
        "nav.journal": "Journal",
        "nav.contact": "Contact",
        "nav.order": "Order",
        "nav.buy": "Buy",
        /* ── BANDEAU OFFRE ── */
        "offer.label": "Offer:",
        "offer.p1": "1 pc = 6 CHF",
        "offer.p2": "2 pcs = 11 CHF",
        "offer.p3": "3 pcs = 15 CHF",
        "offer.hand": "🤝 Free pickup from CHF 15",

        /* ── INDEX : HERO ── */
        "hero.badge": "Salvadora persica root · Geneva",
        "hero.title.part1": "The Art of",
        "hero.title.part2": "Siwak",
        "hero.title.part3": "in",
        "hero.title.part4": "Geneva",
        "hero.subtitle": "Siwak (or miswak) is a natural toothbrush: a wooden stick you chew, for a fresh, clean-feeling mouth.",
        "hero.price": "From CHF 6 · free pickup in Geneva",
        "hero.cta.order": "Order now →",
        "hero.cta.discover": "See the products",
        "hero.trust.shipping": "🚚 Delivery across Switzerland",
        "hero.trust.natural": "🌿 100% Natural",
        "hero.trust.ssl": "🔒 Twint or Revolut payment",
        "hero.badge.float": "🌿 A traditional practice for centuries",
        "hero.image.alt": "Raw siwak sticks scattered across a light wooden board",

        /* ── INDEX : PRODUCTS ── */
        "pack.eyebrow": "Our packs",
        "pack.title1": "The easiest way to",
        "pack.title2": "get started",
        "pack.d.name": "Discovery",
        "pack.d.desc": "3 Premium Siwak sticks",
        "pack.r.name": "Complete Ritual",
        "pack.r.desc": "3 siwak sticks + 1 toothpaste of your choice + 1 protective case",
        "pack.tag": "Recommended",
        "pack.delivered": "delivered in Switzerland",
        "pack.d.pickup": "or CHF 15 with free pickup in Geneva",
        "pack.r.pickup": "or CHF 31 with free pickup in Geneva",
        "pack.cta": "Choose this pack",
        "products.eyebrow": "The Botanical Selection",
        "products.title.part1": "My",
        "products.title.part2": "Collection",
        "products.seeAll": "See all →",

        "product1.badge": "Hand-harvested · Pakistan",
        "product1.name": "Premium Siwak Stick",
        "product1.desc": "Salvadora persica root, hand-harvested. Used without water or toothpaste.",
        "product1.price": "CHF 6.00 per piece",
        "product1.discover": "Discover",
        "product1.image.alt": "Five SIVÀA premium siwak sticks in individual sachets, arranged in a fan",

        "product2.badge": "The Fresh Alternative · Imported from Togo",
        "product2.name": "Allo Togo",
        "product2.desc": "Chewing stick from the fagara tree, from Togo.",
        "product2.price": "CHF 6.00 per 5 piece",
        "product2.image.alt": "Allo Togo chewing sticks tied into small bundles of light-coloured wood",

       "product3.badge": "Essential Accessory",
        "product3.name": "Siwak Protective Case",
        "product3.desc": "Protects your siwak from dust and moisture, wherever you go.",
        "product3.price": "CHF 6.00 per unit",
        "product3.image.alt": "Matte green 21 cm siwak case, shown with its dimensions marked",

        "product4.badge": "Siwak · Clove",
        "product4.name": "Siwak Toothpaste — Clove",
        "product4.desc": "Siwak and clove extracts, with a warm, spicy taste.",
        "product4.price": "CHF 10.00 per piece",
        "product4.image.alt": "Tube and box of siwak toothpaste with clove extract",

        "modal4.desc": "Toothpaste with siwak and clove extracts, with a warm, spicy taste. Use it morning and evening with your usual toothbrush.",
        "modal4.shipping": "🤝 Free pickup at Acacias, Geneva · 🚚 Delivery CHF 6.90, free from CHF 40",
        "modal4.priceLabel": "Price",
        "modal4.buy": "🛍 Buy now",

        "product5.badge": "Siwak · Activated charcoal",
        "product5.name": "Siwak Toothpaste — Activated Charcoal",
        "product5.desc": "Activated charcoal and siwak extracts, for a clean-mouth feeling.",
        "product5.price": "CHF 10.00 per piece",
        "product5.image.alt": "Tube and box of black siwak toothpaste with activated charcoal",

        "modal5.desc": "Black toothpaste with activated charcoal and siwak extracts. An original alternative, for brushing that leaves a clean-mouth feeling.",
        "modal5.shipping": "🤝 Free pickup at Acacias, Geneva · 🚚 Delivery CHF 6.90, free from CHF 40",
        "modal5.priceLabel": "Price",
        "modal5.buy": "🛍 Buy now",

        "modal3.desc": "A case to carry your siwak protected from dust and moisture. Handy in a bag, a pocket or a travel kit.",
        "modal3.shipping": "🤝 Free pickup at Acacias, Geneva · 🚚 Delivery CHF 6.90, free from CHF 40",
        "modal3.priceLabel": "Price",
        "modal3.buy": "🛍 Buy now",
        "modal3.image.alt": "Green travel case for a siwak stick, easy to open and close",

        /* ── INDEX : POPUP 1 ── */
        "modal1.desc": "A siwak (or miswak) stick cut from the root of Salvadora persica, hand-harvested in Pakistan. It is used without water or toothpaste, wherever you are.",
        "modal1.shipping": "🤝 Free pickup at Acacias, Geneva · 🚚 Delivery CHF 6.90, free from CHF 40",
        "modal1.priceLabel": "Price",
        "modal1.buy": "🛍 Buy now",

        "modal1.thickness.label": "Stick thickness",
        "thickness.sizes": "Thin ≈ 1–1.5 cm · Thick ≈ 2–2.5 cm in diameter",
        "modal1.thickness.thin": "Thin",
        "modal1.thickness.thick": "Thick",
        "modal1.thickness.any": "No preference",
        "modal1.thickness.intro": "Not sure what to choose? Here's how to decide based on your use:",
        "modal1.thickness.guide.thin": "≈ 1 to 1.5 cm in diameter, more flexible and supple, ideal for sensitive gums and precise cleaning between teeth.",
        "modal1.thickness.guide.thick": "≈ 2 to 2.5 cm in diameter, more robust and durable, recommended for intensive daily use and a firmer grip.",
        "modal1.thickness.guide.any": "let us select the thickness from our best current harvest.",

        /* ── INDEX : POPUP 2 ── */
        "modal2.desc": "Chewing stick from the fagara tree, from Togo. Its sharp taste, with a light tingle, makes a pleasant change from siwak.",

        /* ── INDEX : REVIEWS ── */
        "reviews.eyebrow": "Testimonials",
        "reviews.title.part1": "What my",
        "reviews.title.part2": "customers",
        "reviews.title.suffix": "say",
        "reviews.subtitle": "Reviews from Geneva and across Switzerland",
        "review1.text": "\"An amazing discovery! The minty notes in Allo provide intense, long-lasting freshness. Its mild, natural numbing effect instantly soothed my sensitive gums. It’s pure bliss.\"",
        "review1.name": "Sophie",
        "review1.location": "Geneva · March 2026",
        "review1.tag": "Allo Togo",
        "review2.text": "\"Exceptional quality. The stick is fresh, flexible, with that characteristic peppery aroma of top-quality Siwak. I order for my whole family.\"",
        "review2.name": "Mark",
        "review2.location": "Lausanne · February 2026",
        "review2.tag": "Premium Siwak",
        "review3.text": "\"I only use this now! I combined the Siwak and the Allo Togo stick in my daily routine and I loved the result. Their purifying benefits are incredible, my mouth has never been so healthy and clean.\"",
        "review3.name": "Inès",
        "review3.location": "Zurich · April 2026",
        "review3.tag": "Hygiene Kit ",
        "stats.reviews": "Years of traditional use",
        "stats.delivery": "Shipping",

        /* ── INDEX : FAQ ── */
        "faq.eyebrow": "Frequently asked questions",
        "faq.title.part1": "Everything about",
        "faq.title.part2": "Siwak",
        "faq.q1": "How do I use siwak for the first time?",
        "faq.a1": "Peel the bark back about 1 cm, chew the tip until the fibres separate, then gently rub your teeth. Detailed instructions are on each stick's product page.",
        "faq.q2": "How long does a stick last?",
        "faq.a2": "A stick lasts at least a month, often longer depending on use: each new tip shortens it by about 1 cm.",
        "faq.q3": "Does siwak whiten teeth?",
        "faq.a3": "Siwak is used traditionally to clean teeth and leaves a feeling of cleanliness. It is not a whitening treatment: for any question about the colour of your teeth, ask your dentist.",
        "faq.q4": "Is siwak useful for oral hygiene?",
        "faq.a4": "Siwak has been used for centuries to care for teeth. It is best used alongside a good routine: brushing with toothpaste and regular dental check-ups.",
        "faq.q5": "Should I use toothpaste as well as siwak?",
        "faq.a5": "Yes, I recommend keeping your usual brushing with toothpaste, morning and evening, and using siwak during the day as well.",
        "faq.q6": "Where can I find quality siwak in Switzerland (Migros, Coop, Manor)?",
        "faq.a6": "Fresh siwak is often hard to find in supermarkets or pharmacies. At SIVÀA Geneva you order online: Swiss Post delivery across Switzerland (dispatched within 48h + 2–3 days) or free pickup at Acacias, Geneva (payment by Twint or Revolut).",
        "faq.q7": "I'd like to choose whether my stick is thin or thick, how?",
        "faq.a7": "Choose the thickness when ordering, or add a message: I will select the stick that best suits you.",
        "faq.payment.q": "What payment methods do you accept?",
        "faq.payment.a": "I accept Twint and Revolut. Minimum CHF 15.00 of items.",
        "faq.noQuestion": "Your question isn't listed?",
        "faq.contactBtn": "💬 Contact me",

        /* ── INDEX : LOCATION SECTION ── */
        "loc.eyebrow": "Location & Prestige",
        "loc.title.part1": "Your siwak in",
        "loc.title.part2": "Geneva",
        "loc.subtitle": "Pickup at <strong style=\"color:#d7e7d4;\">Acacias, Geneva</strong>, a short walk from Plainpalais, by appointment for an in-person handover.",
        "loc.country": "Switzerland",
        "loc.district": "Acacias district",
        "loc.appointment.title": "Pickup by appointment",
        "loc.appointment.desc": "Available 7 days a week, Contact me to arrange a time that suits your schedule.",
        "loc.payment.title": "Twint Geneva & Revolut Payment",
        "loc.payment.desc": "Secure payment on reception. Minimum of CHF 15.00 for in-person exchanges.",
        "loc.cta": "📞 Book an appointment in Geneva",

        /* ── INDEX : CTA FINAL ── */
        "cta.eyebrow": "Swiss Post delivery · shipped within 48h + 2–3 days",
        "cta.title.part1": "Start your ritual",
        "cta.title.part2": "today",
        "cta.subtitle": "Free pickup in Geneva or delivery across Switzerland. Simple ordering, confirmed on WhatsApp.",
        "cta.button": "Order my Siwak →",

        /* ── FOOTER ── */
        "footer.tagline": "Swiss excellence serving a millennial ritual.",
        "footer.col.products": "Products",
        "footer.product.siwak": "Premium Siwak Stick",
        "footer.product.togo": "Allo Togo",
        "footer.product.etui": "Siwak Protective Case",
        "footer.col.info": "Information",
        "footer.info.journal": "Journal",
        "footer.info.contact": "Contact",
        "prestige.eyebrow": "Excellence & Trust",
        "prestige.title": "Our Guarantees",
        "prestige.pay.title": "Payment by Twint or Revolut",
        "prestige.pay.text": "Simple payment by <strong>Twint or Revolut</strong>. I personally confirm every order.",
        "prestige.min.title": "Delivery from CHF 15",
        "prestige.min.text": "Orders possible from <strong>CHF 15.00 of items</strong>, for both delivery and pickup.",
        "prestige.pickup.title": "In-person pickup — Acacias, Geneva",
        "prestige.pickup.text": "Free pickup at Acacias (Quai des Vernets 11, Geneva). <a href=\"/contact.html\" style=\"color:#9dd75a;\">Contact me</a> to arrange your pickup.",
        "prestige.post.title": "Swiss Post delivery",
        "prestige.post.text": "Dispatched within 48h of receiving payment. Delivered <strong>anywhere in Switzerland</strong> in 2–3 business days. <a href=\"/livraison-retrait.html\" style=\"color:#9dd75a;\">All the details</a>",
        "toothpaste.eyebrow": "The Complete Ritual",
        "toothpaste.title.part1": "Our",
        "toothpaste.title.part2": "Siwak",
        "toothpaste.title.part3": "Toothpastes",
        "footer.address": "📍 Quai des Vernets 11, 1227 Geneva (Acacias)",
        "btn.more": "Learn more",
        "pp.tree.p1.alt": "Salvadora persica tree with tangled branches, whose roots give the siwak stick",
        "pp.tree.p1.caption": "<em>Salvadora persica</em>, the tree whose roots give the siwak stick.",
        "pp.tree.p2.alt": "Thorny trunk of the fagara, the West African shrub that Allo Togo comes from",
        "pp.tree.p2.caption": "The shrub whose roots and branches give the Allo stick, recognisable by the thorns on its trunk.",
        "pp.map.title": "Pickup at Acacias (Geneva)",
        "pp.map.address": "Quai des Vernets 11, 1227 Geneva",
        "pp.map.directions": "Directions →",
        "cmp.row.taste": "Taste",
        "cmp.row.texture": "Texture",
        "cmp.row.use": "Use",
        "cmp.row.format": "Format",
        "cmp.col.siwak": "Siwak",
        "cmp.col.allo": "Allo Togo",
        "cmp.siwak.taste": "Woody, slightly peppery",
        "cmp.allo.taste": "Sharp, with a light tingle",
        "cmp.siwak.texture": "Soft fibres that open into a brush",
        "cmp.allo.texture": "Firmer wood, harder fibres",
        "cmp.siwak.use": "Everyday routine, morning and evening",
        "cmp.allo.use": "During the day as a complement, for a sharper taste",
        "cmp.siwak.format": "Single stick, thin or thick",
        "cmp.allo.format": "Pack of 5 sticks",
        "cmp.link": "Full comparison: Siwak or Allo Togo (in French) →",
        "pp.p1.intro": "Siwak, also known as miswak, is a chewing stick cut from the root of a desert shrub. It cleans teeth without water, toothpaste or plastic: you simply prepare the tip so that it forms a small natural brush.",
        "pp.p1.k1": "🌿 Rich in natural compounds: the sap contains minerals, including silica and natural fluoride, used for centuries to care for teeth",
        "pp.p1.k2": "🌿 Fibres that open into a brush and clean between the teeth and along the gums",
        "pp.p1.k3": "🌿 An instant feeling of cleanliness and fresh breath, even without toothpaste",
        "pp.p1.k4": "🌿 A ritual handed down for centuries, from one generation to the next",
        "pp.p1.origin.title": "Where your stick comes from",
        "pp.p1.origin.1": "Salvadora persica is a shrub of arid regions, from East Africa to the Indian subcontinent, nicknamed \"the toothbrush tree\". Its supple, fibrous roots are what the stick is made from.",
        "pp.p1.origin.2": "Our sticks are hand-harvested in Pakistan, then cut to length. Their use for oral hygiene is very old and is still handed down today in many countries.",
        "pp.p1.use.title": "How to use it",
        "pp.p1.use.1": "<strong>Prepare:</strong> peel the bark back about 1 cm at one end.",
        "pp.p1.use.2": "<strong>Chew:</strong> gently chew that end with your molars until the fibres spread into small bristles.",
        "pp.p1.use.3": "<strong>Rub:</strong> brush your teeth with small movements, from the gum towards the edge of the tooth, outside then inside.",
        "pp.p1.use.4": "<strong>Cut:</strong> when the fibres are worn or have lost their taste, cut off about 1 cm and start again from step 1.",
        "pp.p1.use.5": "<strong>Store:</strong> rinse the tip, shake it and store the stick somewhere dry, ideally in a case.",
        "pp.p1.life.title": "Lifespan and storage",
        "pp.p1.life.1": "A stick lasts at least a month, often longer depending on use: each new tip shortens it by about 1 cm.",
        "pp.p1.life.2": "Keep it in a dry, airy place, away from dust. If it has dried out and the tip has become hard, soak the end in water for a few minutes to soften it.",
        "pp.p1.cmp.title": "Siwak or Allo?",
        "pp.p1.faq.1.q": "Does siwak replace my toothbrush?",
        "pp.p1.faq.1.a": "Many people use it alongside: toothbrush and toothpaste morning and evening, siwak during the day or on the go. For any question about your oral health, ask your dentist.",
        "pp.p1.faq.2.q": "Do I need water or toothpaste?",
        "pp.p1.faq.2.a": "No. Siwak is used dry, anywhere. You can simply rinse the tip before and after use.",
        "pp.p1.faq.3.q": "What does it taste like?",
        "pp.p1.faq.3.a": "A woody, slightly peppery taste, milder than Allo Togo.",
        "pp.p1.faq.4.q": "How many sticks should I order?",
        "pp.p1.faq.4.a": "A stick lasts at least a month, often longer depending on use: each new tip shortens it by about 1 cm. The price drops with quantity: 1 stick CHF 6, 2 sticks CHF 11, 3 sticks CHF 15. Pickup in Geneva is free, from CHF 15 of items.",
        "pp.p1.faq.5.q": "Can I take it when travelling?",
        "pp.p1.faq.5.a": "Yes. It is light and needs neither water nor toothpaste. A case protects it in your bag or toiletry kit.",
        "pp.p2.intro": "Allo Togo is a traditional West African chewing stick, imported directly from Togo. Sharper than siwak in the mouth, it is used the same way: chew the tip until it forms a brush.",
        "pp.p2.k1": "🌿 A sharp, slightly spicy taste, with a tingle that wakes up your mouth",
        "pp.p2.k2": "🌿 Firmer wood than siwak, for an energetic rub along the teeth",
        "pp.p2.k3": "🌿 An instant feeling of freshness, ideal between meals or after a coffee",
        "pp.p2.k4": "🌿 A traditional West African chewing stick, imported directly from Togo",
        "pp.p2.origin.title": "Where Allo Togo comes from",
        "pp.p2.origin.1": "Fagara (Zanthoxylum zanthoxyloides) is a thorny West African shrub, recognisable by the prickles covering its trunk. Its roots and branches have served as chewing sticks in the region for generations.",
        "pp.p2.origin.2": "SIVÀA Allo sticks are imported directly from Togo and sold in packs of 5. Their wood contains natural compounds that create the light tingle while chewing.",
        "pp.p2.use.title": "How to use it",
        "pp.p2.use.1": "<strong>Pick:</strong> take one stick from the pack and keep the others dry.",
        "pp.p2.use.2": "<strong>Soften:</strong> chew one end with your molars. This wood is firmer than siwak, so allow a little more time for the fibres to open.",
        "pp.p2.use.3": "<strong>Clean:</strong> gently rub each tooth along the gum line, without pressing.",
        "pp.p2.use.4": "<strong>Renew:</strong> when the tip is worn, cut off about 1 cm and chew the new end.",
        "pp.p2.use.5": "<strong>Dry:</strong> rinse the stick and let it air-dry before putting it away.",
        "pp.p2.life.title": "Lifespan and storage",
        "pp.p2.life.1": "Each stick lasts at least a month, often longer depending on use: each new tip shortens it by about 1 cm. A pack of 5 will last you several months.",
        "pp.p2.life.2": "Store unused sticks somewhere dry. Keep the one in use rinsed and air-dried; if it gets too hard, a few minutes in water will soften the tip.",
        "pp.p2.cmp.title": "Allo or siwak?",
        "pp.p2.cmp.intro": "Torn between Allo and siwak? Here is how they differ.",
        "pp.p2.faq.1.q": "Why does Allo Togo tingle a little?",
        "pp.p2.faq.1.a": "Allo Togo wood contains natural compounds that cause a light tingle while chewing. This is normal, and it is what gives it its characteristic taste.",
        "pp.p2.faq.2.q": "Can I alternate Allo Togo and siwak?",
        "pp.p2.faq.2.a": "Yes. Many keep siwak for the morning routine and take an Allo stick during the day when they want a sharper taste.",
        "pp.p2.faq.3.q": "Can the pack be shared?",
        "pp.p2.faq.3.a": "Yes: the 5 sticks are separate. Each person keeps their own, rinsed and dried after use.",
        "pp.p2.faq.4.q": "Is the taste strong the first time?",
        "pp.p2.faq.4.a": "The tingle can be surprising at first. Start with short chewing sessions while you get used to the taste.",
        "pp.p2.faq.5.q": "Do I need water or toothpaste with Allo?",
        "pp.p2.faq.5.a": "No, Allo is used dry, like siwak. A quick rinse of the tip before and after is enough.",
        "pp.p3.intro": "A sturdy case to keep your siwak clean once it leaves the bathroom: in your bag, pocket or suitcase.",
        "pp.p3.k1": "🌿 Thick, sturdy material that protects your siwak from knocks and dust",
        "pp.p3.k2": "🌿 Keeps the stick away from moisture in your bag, pocket or suitcase",
        "pp.p3.k3": "🌿 Opens and closes in one move, even with one hand",
        "pp.p3.k4": "🌿 Compact 21 cm format, designed for the siwak stick",
        "pp.p3.why.title": "What the case is for",
        "pp.p3.why.1": "A siwak is kept dry and aired, but it needs protection when you carry it. The case stops it getting dirty against keys, coins or the bottom of your bag.",
        "pp.p3.why.2": "It also lets you keep it with you at all times: after a coffee, at the office or on a trip, your siwak is ready to use.",
        "pp.p3.use.title": "Using it well",
        "pp.p3.use.1": "<strong>Rinse:</strong> run the tip of your siwak under water and shake it.",
        "pp.p3.use.2": "<strong>Dry:</strong> let the tip air-dry for a few moments.",
        "pp.p3.use.3": "<strong>Store:</strong> slide the stick into the case and close it.",
        "pp.p3.use.4": "<strong>Air:</strong> at home, take the siwak out of the case so it keeps drying in the air.",
        "pp.p3.care.title": "Care",
        "pp.p3.care.1": "Rinse the case with clean water from time to time and let it dry open before putting your siwak back in.",
        "pp.p3.faq.1.q": "Does the case come with a siwak?",
        "pp.p3.faq.1.a": "No, the case is sold on its own (CHF 6.00). You can add it to your siwak order directly from the checkout page.",
        "pp.p3.faq.2.q": "What size of stick does it fit?",
        "pp.p3.faq.2.a": "It is designed for the SIVÀA siwak stick. If you are unsure about the size, message me on WhatsApp before ordering.",
        "pp.p3.faq.3.q": "Can an Allo Togo stick go in it?",
        "pp.p3.faq.3.a": "Message me on WhatsApp with the thickness you chose: I will tell you whether the stick fits.",
        "pp.p3.faq.4.q": "Does the case keep the siwak damp?",
        "pp.p3.faq.4.a": "It protects it from dust. To avoid moisture, put the stick away once its tip is dry and take it out of the case at home.",
        "pp.p3.faq.5.q": "How many cases do I need?",
        "pp.p3.faq.5.a": "One per siwak in use is enough. If you keep one stick at home and another at the office, get two.",
        "pp.p4.intro": "A toothpaste that brings together siwak and clove, a warmly fragrant spice. Use it like ordinary toothpaste, with your usual toothbrush.",
        "pp.p4.k1": "🌿 Siwak extracts combined with clove, a spice traditionally used for oral hygiene",
        "pp.p4.k2": "🌿 A warm, spicy taste that makes a change from mint toothpastes",
        "pp.p4.k3": "🌿 A clean-mouth feeling and fresh breath after brushing",
        "pp.p4.k4": "🌿 Use morning and evening, with a manual or electric toothbrush",
        "pp.p4.inside.title": "What's inside",
        "pp.p4.inside.1": "Its formula combines siwak and clove extracts. The full ingredient list is on the packaging: check it if you are sensitive to certain ingredients.",
        "pp.p4.use.title": "How to use it",
        "pp.p4.use.1": "Put a small amount of toothpaste on your toothbrush.",
        "pp.p4.use.2": "Brush all surfaces of your teeth for two minutes.",
        "pp.p4.use.3": "Spit, then rinse your mouth.",
        "pp.p4.use.4": "Repeat morning and evening.",
        "pp.p4.pair.title": "With a siwak",
        "pp.p4.pair.1": "The toothpaste and the stick complement each other: brushing with the toothpaste morning and evening, siwak during the day, for example after a meal or a coffee.",
        "pp.p4.faq.1.q": "Is the taste strong?",
        "pp.p4.faq.1.a": "Clove gives a warm, spicy taste, stronger than a mint toothpaste.",
        "pp.p4.faq.2.q": "Who is it for?",
        "pp.p4.faq.2.a": "For anyone who likes the taste of clove and wants a toothpaste with siwak extracts. If in doubt (children, pregnancy, allergy), ask your dentist or pharmacist.",
        "pp.p4.faq.3.q": "Can I use it with an electric toothbrush?",
        "pp.p4.faq.3.a": "Yes, it works with a manual or an electric toothbrush.",
        "pp.p4.faq.4.q": "How is it different from the charcoal toothpaste?",
        "pp.p4.faq.4.a": "This one focuses on the warm, spicy taste of clove. The activated charcoal toothpaste, which is black, leaves a clean-mouth feeling. Both contain siwak extracts.",
        "pp.p4.faq.5.q": "How should I store it?",
        "pp.p4.faq.5.a": "Close the tube properly after use and keep it at room temperature.",
        "pp.p5.intro": "A black toothpaste combining activated charcoal with siwak extracts. An original way to extend your natural routine, with a clean-mouth feeling after brushing.",
        "pp.p5.k1": "🌿 Activated charcoal and siwak extracts in an original black paste",
        "pp.p5.k2": "🌿 A clean-mouth feeling and fresh breath after every brushing",
        "pp.p5.k3": "🌿 A striking black colour that disappears when you rinse",
        "pp.p5.k4": "🌿 Use morning and evening with your usual toothbrush",
        "pp.p5.inside.title": "What's inside",
        "pp.p5.inside.1": "It combines activated charcoal, which gives it its black colour, and siwak extracts. See the detailed composition on the packaging before first use.",
        "pp.p5.use.title": "How to use it",
        "pp.p5.use.1": "Take a pea-sized amount of toothpaste.",
        "pp.p5.use.2": "Brush gently, without pressing, for two minutes.",
        "pp.p5.use.3": "Rinse your mouth and the brush thoroughly with clean water.",
        "pp.p5.use.4": "Use it every day or in rotation, as you prefer.",
        "pp.p5.pair.title": "With a siwak",
        "pp.p5.pair.1": "Keep this toothpaste for morning and evening brushing, and siwak for the day: together they make a simple routine.",
        "pp.p5.faq.1.q": "Why is it black?",
        "pp.p5.faq.1.a": "Its colour comes from the activated charcoal it contains.",
        "pp.p5.faq.2.q": "Who is it for?",
        "pp.p5.faq.2.a": "For anyone who wants a toothpaste with activated charcoal and siwak extracts. If your teeth or gums are sensitive, ask your dentist before using it every day.",
        "pp.p5.faq.3.q": "Is it suitable for an electric toothbrush?",
        "pp.p5.faq.3.a": "Yes. Just remember to rinse the brush head well after use.",
        "pp.p5.faq.4.q": "How is it different from the clove toothpaste?",
        "pp.p5.faq.4.a": "This one, with activated charcoal, leaves a clean-mouth feeling. The clove toothpaste stands out for its warm, spicy taste. Both contain siwak extracts.",
        "pp.p5.faq.5.q": "How should I store the tube?",
        "pp.p5.faq.5.a": "Cap it after each use and keep it away from heat.",
        "pp.faq.title": "Frequently asked questions",
        "blog.thickness.image.alt": "Two siwak sticks side by side, one thick and one thin, with visible fibres",
        "blog.togo.image.alt": "A siwak stick next to bundled Allo Togo chewing sticks on a table",
        "modal1.image.alt": "Siwak sticks made from Salvadora persica root, individually wrapped one by one",
        "modal2.image.alt": "A pack of light-wood Allo Togo chewing sticks imported from Togo",
        "modal4.image.alt": "Clove-flavoured siwak toothpaste shown with its brown packaging",
        "modal5.image.alt": "Siwak and activated charcoal toothpaste in its black and gold packaging",
        "blog.xylitol.image.alt": "Bowl of powdered xylitol with a wooden spoon, surrounded by leaves",
        "blog.xyxy.image.alt": "Bamboo toothbrush next to a jar of xylitol and fresh mint",
        "blog.vs.image.alt": "Siwak stick facing a classic toothbrush and its toothpaste",
        "checkout.img.p1.alt": "SIVÀA premium siwak stick in its sachet, an item in your order",
        "checkout.img.p2.alt": "Allo Togo chewing sticks, an item in your order",
        "checkout.img.p4.alt": "Siwak and clove toothpaste, an item in your order",
        "checkout.img.p5.alt": "Black siwak and activated charcoal toothpaste, an item in your order",
        "pp.p1.k5": "🌿 Zero plastic, 100% biodegradable, goes anywhere with you",
        "pp.p2.k5": "🌿 A plastic-free pack of 5 sticks to keep at home, at the office or in your bag",
        "pp.p3.k5": "🌿 Extends the life of your siwak by keeping it clean between uses",
        "pp.p4.k5": "🌿 The perfect partner for the siwak stick during the day",
        "pp.p5.k5": "🌿 Pairs with the siwak stick for a 100% siwak routine",
        "pp.p1.subtitle": "Chewing stick from the root of Salvadora persica, hand-harvested in Pakistan.",
        "pp.p2.subtitle": "Chewing stick from the fagara tree, from Togo.",
        "pp.p3.subtitle": "Protective case to take your siwak anywhere, safe from dust.",
        "pp.p4.subtitle": "Siwak and clove toothpaste, for brushing with spicy notes.",
        "pp.p5.subtitle": "Black toothpaste with activated charcoal and siwak, for an original routine.",
        "nav.close": "Close",
        "modal2.priceLabel": "Price",
        "blog.vs.date": "Nov 2, 2026",
        "blog.vs.title": "Should you replace your toothbrush with siwak?",
        "blog.vs.excerpt": "A neutral, sourced look at plaque, the real fluoride content, the risk of gum recession and what health authorities say.",
        "footer.info.shipping": "Delivery & pickup",
        "pp.crumb.home": "Home",
        "pp.crumb.products": "Products",
        "pp.bundle.title": "Volume pricing",
        "pp.whatsapp": "Questions? WhatsApp",
        "pp.delivery.title": "Delivery & pickup",
        "pp.delivery.text": "Free pickup at Acacias, a short walk from Plainpalais, by appointment. Everywhere else in Switzerland, Swiss Post delivers to Lausanne, Bern, Basel or Zurich in 2 to 3 business days, after dispatch within 48h (CHF 6.90, free from CHF 40 of items).",
        "pp.delivery.link": "See the pickup point →",
        "pp.related.title": "You may also like",
        "pp.related.see": "View product →",
        "pp.read.title": "Further reading",
        "ship.eyebrow": "Order from anywhere in Switzerland",
        "ship.title": "Delivery & pickup",
        "ship.intro": "Your SIVÀA products are shipped by Swiss Post anywhere in Switzerland, or you can collect them for free in person in Geneva. Here is everything you need to know before ordering.",
        "ship.post.title": "Swiss Post delivery across Switzerland",
        "ship.post.text": "Shipping fee: <strong>CHF 6.90, free from CHF 40 of items</strong> (CHF 3.90 with the Complete Ritual). Your parcel is dispatched <strong>within 48h</strong> of receiving payment, then delivered in <strong>2 to 3 business days</strong>. The price and delivery times are the same everywhere in Switzerland: Geneva, Carouge, Lancy, Nyon, Lausanne, Fribourg, Bern, Basel, Zurich and beyond.",
        "ship.pickup.title": "Free pickup at Acacias (Geneva)",
        "ship.pickup.text": "In Geneva? Choose <strong>free in-person pickup</strong> at Acacias (Quai des Vernets 11, 1227 Geneva), a short walk from Plainpalais and Carouge. After you order, I'll contact you on WhatsApp to set the time and exact place of pickup.",
        "ship.min.title": "Minimum order",
        "ship.min.text": "Orders are possible from <strong>CHF 15.00 of items</strong> (excluding shipping), for both delivery and pickup. For example: 3 Siwak sticks, or a toothpaste and an Allo Togo.",
        "ship.pay.title": "Payment",
        "ship.pay.text": "Payment by <strong>Twint</strong> or <strong>Revolut</strong>. For delivery, payment is made before dispatch and the screenshot is sent on WhatsApp. For pickup, you can also pay on the spot with Twint.",
        "ship.abroad.title": "Delivery outside Switzerland",
        "ship.abroad.text": "For now, orders are delivered <strong>within Switzerland only</strong>.",
        "ship.returns.title": "Returns",
        "ship.returns.text": "You have 14 days after receipt to exercise your right of withdrawal. Full terms are in the <a href=\"/mentions-legales.html\" style=\"color:#9dd75a;\">legal notice</a>.",
        "ship.cta": "Order now →",
        "ship.contact": "A question about your delivery? Message me on WhatsApp",
        "footer.col.legal": "Legal",
        "footer.legal.cgv": "T&C",
        "footer.legal.privacy": "Privacy",
        "footer.legal.returns": "Returns",
        "footer.copyright": "© 2026 SIVÀA Geneva · Geneva, Switzerland.",
        "footer.single": "© 2026 SIVÀA Geneva · Swiss excellence serving a millennial ritual.",

        /* ── BLOG ── */
        "blog.hero.eyebrow": "Journal & Craftsmanship",
        "blog.hero.title.part1": "The",
        "blog.hero.title.part2": "Journal",
        "blog.hero.title.part3": "SIVÀA Geneva",
        "blog.hero.subtitle": "Tradition, natural dental science, millennial rituals. Everything you need to know about Siwak and natural hygiene.",
        "blog.featured.badge": "Featured article",
        "blog.featured.cat": "Tradition & Sunnah",
        "blog.featured.title": "What is Siwak? Benefits, use and Sunnah",
        "blog.featured.excerpt": "Siwak is not just a natural alternative to the toothbrush. It is a botanical heritage several millennia old, at the heart of Islamic, African and Asian civilizations. Discover why millions of people still use it today.",
        "blog.featured.date": "May 12, 2026",
        "blog.featured.readTime": "8 min read",
        "blog.featured.link": "Read the full article",
        "blog.filter.all": "All articles",
        "blog.filter.tradition": "Tradition",
        "blog.filter.science": "Science & Health",
        "blog.filter.guide": "Practical Guide",
        "blog.filter.local": "Local Guide",
        "blog.readArticle": "Read article",
        "blog.cat.science": "Science & Health",
        "blog.cat.guide": "Practical Guide",
        "blog.cat.tradition": "Tradition",
        "blog.cat.local": "Local Guide",
        "blog.art1.title": "Siwak vs Toothbrush: which is better?",
        "blog.art1.excerpt": "Against sonic technologies and nylon bristles, does the natural brushing wood hold up?",
        "blog.art1.date": "May 08, 2026",
        "blog.art2.title": "Buying real Siwak in Geneva: our complete guide",
        "blog.art2.excerpt": "From Geneva to the best local addresses, how to recognise a fresh, quality siwak.",
        "blog.art2.date": "May 02, 2026",
        "blog.art3.title": "Xylitol + Siwak: the ideal combination for your teeth",
        "blog.art3.excerpt": "The little-known synergy between birch sugar and Salvadora persica root — inspired by Dr. Ellie Phillips' protocols.",
        "blog.art3.date": "May 20, 2026",
        "blog.art3.image.alt": "Xylitol and Siwak combined for complete natural dental hygiene",
        "blog.thickness.title": "Thick or thin Siwak: which one should you choose?",
        "blog.thickness.excerpt": "Comparison table, recommended profiles and practical tips to choose the right thickness for your gums and routine.",
        "blog.togo.date": "21 Nov 2026",
        "blog.results.image.alt": "Siwak stick with open fibres on a moss-covered stone",
        "blog.results.date": "Dec 29, 2026",
        "blog.results.title": "Siwak: what results, and how soon? (in French)",
        "blog.results.excerpt": "Freshness from the first days, a habit within a few weeks: what you can expect, week by week.",
        "blog.togo.title": "Siwak or Allo Togo: differences and which to use when",
        "blog.togo.excerpt": "Comparison table, then our tips for the morning, after meals and when travelling.",
        "blog.thickness.date": "Sep 12, 2026",
        "blog.art4.title": "The 70 active compounds of Salvadora persica explained",
        "blog.art4.excerpt": "Silica, tannins, natural fluoride, alkaloids, scientific breakdown of what your stick really contains.",
        "blog.art4.date": "Apr 20, 2024",
        "blog.art5.title": "The history of Siwak across civilizations",
        "blog.art5.excerpt": "From Arabia to ancient Egypt, Pakistan to East Africa, the millennial journey of a sacred plant.",
        "blog.art5.date": "Apr 14, 2024",
        "blog.art6.title": "How to keep your siwak fresh for longer?",
        "blog.art6.excerpt": "Expert tips to preserve the freshness, aromas and effectiveness of your Siwak stick.",
        "blog.art6.date": "Apr 06, 2026",
        "blog.art7.title": "Siwak during Ramadan: what tradition says",
        "blog.art7.excerpt": "Can Siwak be used during fasting? The opinions of scholars and the practice of the companions.",
        "blog.art7.date": "Mar 29, 2026",
        "blog.art8.title": "Behind the scenes of my SIVÀA selection in Geneva",
        "blog.art8.excerpt": "How I choose, test and package each stick before delivering it to you in Geneva.",
        "blog.art8.date": "Mar 18, 2026",
        "blog.art9.title": "Natural whiteness: Siwak silica vs chemical whiteners",
        "blog.art9.excerpt": "Scientific comparison between the natural silica of Salvadora persica and industrial whitening agents.",
        "blog.art9.date": "Mar 10, 2026",
        "blog.loadMore": "See more articles",
        "blog.newsletter.eyebrow": "Journal & Rituals",
        "blog.newsletter.title": "Stay informed about new articles",
        "blog.newsletter.subtitle": "Receive the best SIVÀA Journal articles each month, tradition, science, and botanical craftsmanship.",
        "blog.newsletter.placeholder": "your@email.com",
        "blog.newsletter.subscribe": "Subscribe",
        "blog.newsletter.nospam": "No spam. Unsubscribe in one click.",
        "blog.featured.image.alt": "Natural siwak stick resting on a moss-covered stone",
        "blog.art1.image.alt": "Siwak versus modern electric toothbrush comparison",
        "blog.art2.image.alt": "Buying authentic siwak in Geneva, SIVÀA Geneva",
        "blog.art3.image.alt": "Step-by-step Siwak usage guide for beginners",
        "blog.art4.image.alt": "Active compounds of Salvadora persica and natural silica",
        "blog.art5.image.alt": "Thousand-year history of Siwak across civilizations",
        "blog.art6.image.alt": "Freshness preservation of a Siwak stick",
        "blog.art7.image.alt": "Siwak use during the month of Ramadan",
        "blog.art8.image.alt": "Selection of SIVÀA Geneva siwak sticks",
        "blog.art9.image.alt": "Natural whitening of Siwak and active silica",

        /* ── CONTACT ── */
        "contact.header.eyebrow": "Siwak in Geneva",
        "contact.header.title.part1": "Contact",
        "contact.header.title.part2": "me",
        "contact.header.subtitle": "I usually reply within 2–4 hours during the day.",
        "contact.form.subjectLabel": "Subject of your message",
        "contact.pill.order": "📦 Order / Delivery",
        "contact.pill.product": "🌿 Product question",
        "contact.pill.return": "↩️ Return / Exchange",
        "contact.pill.partner": "🤝 Partnership",
        "contact.pill.other": "💬 Other",
        "contact.field.firstname": "First name *",
        "contact.field.lastname": "Last name *",
        "contact.field.email": "Email *",
        "contact.field.subject": "Subject",
        "contact.field.order": "Order number (if applicable)",
        "contact.field.message": "Your message *",
        "contact.placeholder.firstname": "Ahmad",
        "contact.placeholder.lastname": "Al-Rashid",
        "contact.placeholder.email": "your@email.com",
        "contact.placeholder.order": "SIVAA-2026-XXXXX",
        "contact.placeholder.message": "Describe your question or situation…",
        "contact.send": "Send via WhatsApp",
        "contact.required": "* required fields",
        "contact.success.title": "WhatsApp has opened!",
        "contact.success.subtitle": "Send the pre-filled message in WhatsApp, I reply within 2–4 hours during the day.",
        "contact.success.again": "Send another message",
        "contact.wa.title": "WhatsApp",
        "contact.wa.desc": "The fastest way. Reply in a few minutes.",
        "contact.wa.cta": "Open conversation →",
        "contact.email.title": "Email",
        "contact.email.cta": "Send an email →",
        "contact.info.title": "Practical information",
        "contact.info.hours.label": "Hours",
        "contact.info.hours.value": "Available 7 days a week, by appointment",
        "contact.info.atelier.label": "Pickup point",
        "contact.info.atelier.value": "Quai des Vernets 11, 1227 Geneva, Switzerland",
        "contact.info.delivery.label": "Delivery",
        "contact.info.delivery.value": "Swiss Post · 2–3 business days, CHF 6.90, free from CHF 40 · all of Switzerland",
        "contact.info.returns.label": "Returns",
        "contact.info.returns.value": "14 days no-questions-asked, exchange or refund",
        "contact.order.note": "Already placed an order?",
        "contact.order.desc": "For any question about your order, have your number ready (SIVAA-XXXX-XXXXX) and contact me via WhatsApp for priority handling.",

        /* ── MERCI ── */
        "merci.banner": "Your parcel is being prepared in Geneva 🌿",
        "merci.title": "Thank you!",
        "merci.sub": "Your order has been registered.",
        "merci.orderNum": "Number:",
        "merci.recap": "Summary",
        "merci.delivery": "Swiss Post delivery",
        "merci.total": "Total paid",
        "merci.emailSent": "Confirmation sent to",
        "merci.payLabel": "Complete your payment",
        "merci.twint.title": "Twint",
        "merci.twint.sub": "Swiss banking app · Instant",
        "merci.twint.badge": "🇨🇭 Recommended",
        "merci.twint.hint": "Send",
        "merci.twint.hint2": "to this number from your Twint app",
        "merci.twint.ref": "Reference:",
        "merci.revolut.title": "Pay with Revolut",
        "merci.revolut.sub": "Direct payment link ·",
        "merci.reassurance.q": "A question?",
        "merci.reassurance.link": "Contact me directly on WhatsApp",
        "merci.reassurance.end": ", I prepare your parcel personally in Geneva. 🌿",
        "merci.afterPay": "After payment:",
        "merci.afterPay.desc": "your order is shipped within 24–48h via Swiss Post. You will receive your tracking number by email.",
        "merci.confirmWa": "Confirm via WhatsApp",
        "merci.confirmEmail": "Confirm via email",
        "merci.bottomImg": "Each stick, hand-selected. Each parcel, prepared with care.",
        "merci.back": "← Back to home"
    },

    de: {
        /* ── NAV ── */
        "nav.home": "Startseite",
        "nav.products": "Produkte",
        "nav.journal": "Journal",
        "nav.contact": "Kontakt",
        "nav.order": "Bestellen",
        "nav.buy": "Kaufen",
        /* ── BANDEAU OFFRE ── */
        "offer.label": "Angebot:",
        "offer.p1": "1 Stk. = 6 CHF",
        "offer.p2": "2 Stk. = 11 CHF",
        "offer.p3": "3 Stk. = 15 CHF",
        "offer.hand": "🤝 Gratis-Abholung ab CHF 15",

        /* ── INDEX : HERO ── */
        "hero.badge": "Salvadora-persica-Wurzel · Genf",
        "hero.title.part1": "Die Kunst des",
        "hero.title.part2": "Siwak",
        "hero.title.part3": "in",
        "hero.title.part4": "Genf",
        "hero.subtitle": "Siwak (oder Miswak) ist eine natürliche Zahnbürste: ein Holzstab zum Kauen, für ein frisches, sauberes Mundgefühl.",
        "hero.price": "Ab CHF 6 · gratis Abholung in Genf",
        "hero.cta.order": "Jetzt bestellen →",
        "hero.cta.discover": "Produkte ansehen",
        "hero.trust.shipping": "🚚 Lieferung in die ganze Schweiz",
        "hero.trust.natural": "🌿 100 % Natürlich",
        "hero.trust.ssl": "🔒 Zahlung per Twint oder Revolut",
        "hero.badge.float": "🌿 Seit Jahrhunderten traditionell verwendet",
        "hero.image.alt": "Unbehandelte Siwak-Stäbe, verstreut auf einem hellen Holzbrett",

        /* ── INDEX : PRODUKTE ── */
        "pack.eyebrow": "Unsere Packs",
        "pack.title1": "Der einfachste",
        "pack.title2": "Einstieg",
        "pack.d.name": "Entdecken",
        "pack.d.desc": "3 Premium-Siwak-Stäbe",
        "pack.r.name": "Komplett-Ritual",
        "pack.r.desc": "3 Siwak-Stäbe + 1 Zahnpasta nach Wahl + 1 Schutzetui",
        "pack.tag": "Empfohlen",
        "pack.delivered": "in die Schweiz geliefert",
        "pack.d.pickup": "oder CHF 15 bei Gratis-Abholung in Genf",
        "pack.r.pickup": "oder CHF 31 bei Gratis-Abholung in Genf",
        "pack.cta": "Pack wählen",
        "products.eyebrow": "Die botanische Auswahl",
        "products.title.part1": "Meine",
        "products.title.part2": "Kollektion",
        "products.seeAll": "Alle ansehen →",

        "product1.badge": "Handgeerntet · Pakistan",
        "product1.name": "Premium Siwak-Stab",
        "product1.desc": "Salvadora-persica-Wurzel, von Hand geerntet. Ohne Wasser und Zahnpasta verwendbar.",
        "product1.price": "CHF 6.00 pro Stück",
        "product1.discover": "Entdecken",
        "product1.image.alt": "Fünf SIVÀA Premium-Siwak-Stäbe in Einzelverpackung, fächerförmig angeordnet",

        "product2.badge": "Die frische Alternative · Aus Togo importiert",
        "product2.name": "Allo Togo",
        "product2.desc": "Kauholz vom Fagara-Baum, aus Togo.",
        "product2.price": "CHF 6.00 pro 5 Stück",
        "product2.image.alt": "Allo-Togo-Kauhölzer aus hellem Holz, zu kleinen Bündeln geschnürt",

       "product3.badge": "Unverzichtbares Zubehör",
        "product3.name": "Siwak Schutzetui",
        "product3.desc": "Schützt Ihren Siwak überall vor Staub und Feuchtigkeit.",
        "product3.price": "CHF 6.00 pro Stück",
        "product3.image.alt": "Mattgrünes Siwak-Etui von 21 cm mit eingezeichneten Massen",

        "product4.badge": "Siwak · Gewürznelke",
        "product4.name": "Siwak-Zahnpasta — Gewürznelke",
        "product4.desc": "Siwak- und Gewürznelkenextrakte, warm und würzig im Geschmack.",
        "product4.price": "CHF 10.00 pro Stück",
        "product4.image.alt": "Tube und Schachtel der Siwak-Zahnpasta mit Gewürznelke",

        "modal4.desc": "Zahnpasta mit Siwak- und Gewürznelkenextrakten, warm und würzig im Geschmack. Morgens und abends mit Ihrer gewohnten Zahnbürste verwenden.",
        "modal4.shipping": "🤝 Kostenlose Abholung in Acacias, Genf · 🚚 Lieferung CHF 6.90, gratis ab CHF 40",
        "modal4.priceLabel": "Preis",
        "modal4.buy": "🛍 Jetzt kaufen",

        "product5.badge": "Siwak · Aktivkohle",
        "product5.name": "Siwak-Zahnpasta — Aktivkohle",
        "product5.desc": "Aktivkohle und Siwak-Extrakte für ein sauberes Mundgefühl.",
        "product5.price": "CHF 10.00 pro Stück",
        "product5.image.alt": "Tube und Schachtel der schwarzen Siwak-Zahnpasta mit Aktivkohle",

        "modal5.desc": "Schwarze Zahnpasta mit Aktivkohle und Siwak-Extrakten. Eine originelle Alternative für ein sauberes Mundgefühl nach dem Putzen.",
        "modal5.shipping": "🤝 Kostenlose Abholung in Acacias, Genf · 🚚 Lieferung CHF 6.90, gratis ab CHF 40",
        "modal5.priceLabel": "Preis",
        "modal5.buy": "🛍 Jetzt kaufen",

        "modal3.desc": "Ein Etui, um Ihren Siwak geschützt vor Staub und Feuchtigkeit mitzunehmen. Praktisch in Tasche, Hosentasche oder Kulturbeutel.",
        "modal3.shipping": "🤝 Kostenlose Abholung in Acacias, Genf · 🚚 Lieferung CHF 6.90, gratis ab CHF 40",
        "modal3.priceLabel": "Preis",
        "modal3.buy": "🛍 Jetzt kaufen",
        "modal3.image.alt": "Grünes Reiseetui für den Siwak-Stab, leicht zu öffnen und zu schliessen",

        /* ── POPUP 1 ── */
        "modal1.desc": "Ein Siwak-Stab (auch Miswak genannt) aus der Wurzel von Salvadora persica, von Hand in Pakistan geerntet. Er wird ohne Wasser und Zahnpasta verwendet, wo immer Sie sind.",
        "modal1.shipping": "🤝 Kostenlose Abholung in Acacias, Genf · 🚚 Lieferung CHF 6.90, gratis ab CHF 40",
        "modal1.priceLabel": "Preis",
        "modal1.buy": "🛍 Jetzt kaufen",

        "modal1.thickness.label": "Stärke des Stäbchens",
        "thickness.sizes": "Dünn ≈ 1–1,5 cm · Dick ≈ 2–2,5 cm Durchmesser",
        "modal1.thickness.thin": "Dünn",
        "modal1.thickness.thick": "Dick",
        "modal1.thickness.any": "Egal",
        "modal1.thickness.intro": "Nicht sicher, was Sie wählen sollen? So entscheiden Sie je nach Verwendung:",
        "modal1.thickness.guide.thin": "≈ 1 bis 1,5 cm Durchmesser, flexibler und geschmeidiger, ideal für empfindliches Zahnfleisch und eine präzise Reinigung zwischen den Zähnen.",
        "modal1.thickness.guide.thick": "≈ 2 bis 2,5 cm Durchmesser, robuster und langlebiger, empfohlen für den intensiven täglichen Gebrauch und einen festeren Griff.",
        "modal1.thickness.guide.any": "lassen Sie uns die Stärke aus unserer besten aktuellen Ernte auswählen.",

        /* ── POPUP 2 ── */
        "modal2.desc": "Kauholz vom Fagara-Baum, aus Togo. Sein lebhafter Geschmack mit leichtem Kribbeln ist eine angenehme Abwechslung zum Siwak.",

        /* ── REVIEWS ── */
        "reviews.eyebrow": "Kundenstimmen",
        "reviews.title.part1": "Was meine",
        "reviews.title.part2": "Kunden",
        "reviews.title.suffix": "sagen",
        "reviews.subtitle": "Bewertungen aus Genf und der ganzen Schweiz",
        "review1.text": "\"Eine aussergewöhnliche Entdeckung! Die minzigen Noten von Allo sorgen für eine intensive und lang anhaltende Frische. Seine leichte, natürliche betäubende Wirkung hat mein empfindliches Zahnfleisch sofort beruhigt. Ein wahres Vergnügen.\"",
        "review1.name": "Sophie",
        "review1.location": "Genf · März 2026",
        "review1.tag": "Allo Togo",
        "review2.text": "\"Aussergewöhnliche Qualität. Der Stab ist frisch, flexibel, mit diesem charakteristischen pfeffrigen Aroma eines erstklassigen Siwak. Ich bestelle für die ganze Familie.\"",
        "review2.name": "Karim",
        "review2.location": "Lausanne · Februar 2026",
        "review2.tag": "Premium Siwak",
        "review3.text": "\"Ich benutze nichts anderes mehr! Ich habe den Siwak und das Allo Togo-Stäbchen in meiner täglichen Routine kombiniert und das Ergebnis geliebt. Ihre reinigenden Eigenschaften sind unglaublich, mein Mund war noch nie so gesund und sauber.\"",
        "review3.name": "Inès",
        "review3.location": "Zürich · April 2026",
        "review3.tag": "Hygiene-Set ",
        "stats.reviews": "Seit jeher",
        "stats.delivery": "Versand",

        /* ── FAQ ── */
        "faq.eyebrow": "Häufig gestellte Fragen",
        "faq.title.part1": "Alles über den",
        "faq.title.part2": "Siwak",
        "faq.q1": "Wie verwende ich Siwak zum ersten Mal?",
        "faq.a1": "Rinde etwa 1 cm abschälen, die Spitze kauen, bis sich die Fasern lösen, und dann sanft über die Zähne reiben. Die ausführliche Anleitung finden Sie auf der Produktseite jedes Stabs.",
        "faq.q2": "Wie lange hält ein Stab?",
        "faq.a2": "Ein Stab hält mindestens einen Monat, je nach Gebrauch oft länger: Mit jeder neuen Spitze wird er etwa 1 cm kürzer.",
        "faq.q3": "Hellt Siwak die Zähne auf?",
        "faq.a3": "Siwak wird traditionell zur Zahnreinigung verwendet und hinterlässt ein sauberes Gefühl. Es ist keine Aufhellungsbehandlung: Bei Fragen zur Zahnfarbe wenden Sie sich an Ihre Zahnärztin oder Ihren Zahnarzt.",
        "faq.q4": "Ist Siwak für die Mundhygiene sinnvoll?",
        "faq.a4": "Siwak wird seit Jahrhunderten zur Zahnpflege verwendet. Am besten ergänzt er eine gute Routine: Zähneputzen mit Zahnpasta und regelmässige Kontrollen beim Zahnarzt.",
        "faq.q5": "Soll ich zusätzlich zum Siwak Zahnpasta verwenden?",
        "faq.a5": "Ja, ich empfehle, Ihr gewohntes Zähneputzen mit Zahnpasta morgens und abends beizubehalten und Siwak tagsüber ergänzend zu verwenden.",
        "faq.q6": "Wo finde ich hochwertigen Siwak in der Schweiz (Migros, Coop, Manor)?",
        "faq.a6": "Frischer Siwak ist im Detailhandel oder in Apotheken oft schwer zu finden. Bei SIVÀA Geneva bestellen Sie online: Versand mit Swiss Post in die ganze Schweiz (Versand innerhalb von 48 Std. + 2–3 Tage) oder kostenlose Abholung in Acacias, Genf (Zahlung mit Twint oder Revolut).",
        "faq.q7": "Ich möchte wählen, ob mein Stab dünn oder dick ist. Wie?",
        "faq.a7": "Wählen Sie die Stärke bei der Bestellung oder fügen Sie eine Nachricht hinzu: Ich wähle den Stab aus, der am besten zu Ihnen passt.",
        "faq.payment.q": "Welche Zahlungsmethoden akzeptieren Sie?",
        "faq.payment.a": "Ich akzeptiere Twint und Revolut. Mindestbestellwert CHF 15.00 (Artikel).",
        "faq.noQuestion": "Ihre Frage ist nicht aufgeführt?",
        "faq.contactBtn": "💬 Kontakt aufnehmen",

        /* ── INDEX : STANDORT SECTION ── */
        "loc.eyebrow": "Standort & Prestige",
        "loc.title.part1": "Ihr Siwak in",
        "loc.title.part2": "Genf",
        "loc.subtitle": "Abholung in <strong style=\"color:#d7e7d4;\">Acacias, Genf</strong>, nur wenige Schritte von Plainpalais, nach Vereinbarung für eine persönliche Übergabe.",
        "loc.country": "Schweiz",
        "loc.district": "Quartier Acacias",
        "loc.appointment.title": "Abholung nach Vereinbarung",
        "loc.appointment.desc": "7 Tage die Woche verfügbar, Kontaktieren Sie mich, um einen passenden Termin zu vereinbaren.",
        "loc.payment.title": "Zahlung mit Twint Genf & Revolut",
        "loc.payment.desc": "Sichere Zahlung bei Erhalt. Mindestens 15,00 CHF bei Umtausch vor Ort.",
        "loc.cta": "📞 Termin in Genf vereinbaren",

        /* ── CTA FINAL ── */
        "cta.eyebrow": "Swiss Post Lieferung · Versand innerhalb von 48 Std. + 2–3 Tage",
        "cta.title.part1": "Beginnen Sie Ihr Ritual",
        "cta.title.part2": "heute",
        "cta.subtitle": "Gratis-Abholung in Genf oder Lieferung in die ganze Schweiz. Einfach bestellen, Bestätigung per WhatsApp.",
        "cta.button": "Meinen Siwak bestellen →",

        /* ── FOOTER ── */
        "footer.tagline": "Schweizer Exzellenz im Dienst eines uralten Rituals.",
        "footer.col.products": "Produkte",
        "footer.product.siwak": "Premium Siwak-Stab",
        "footer.product.togo": "Allo Togo",
        "footer.product.etui": "Siwak Schutzetui",
        "footer.col.info": "Informationen",
        "footer.info.journal": "Journal",
        "footer.info.contact": "Kontakt",
        "prestige.eyebrow": "Exzellenz & Vertrauen",
        "prestige.title": "Unsere Garantien",
        "prestige.pay.title": "Zahlung mit Twint oder Revolut",
        "prestige.pay.text": "Einfache Zahlung mit <strong>Twint oder Revolut</strong>. Ich bestätige jede Bestellung persönlich.",
        "prestige.min.title": "Versand ab CHF 15",
        "prestige.min.text": "Bestellungen ab <strong>CHF 15.00 Warenwert</strong> möglich, für Versand und Abholung.",
        "prestige.pickup.title": "Persönliche Übergabe — Acacias, Genf",
        "prestige.pickup.text": "Kostenlose Abholung in Acacias (Quai des Vernets 11, Genf). <a href=\"/de/kontakt.html\" style=\"color:#9dd75a;\">Kontaktieren Sie mich</a>, um die Abholung zu vereinbaren.",
        "prestige.post.title": "Versand mit Swiss Post",
        "prestige.post.text": "Versand innerhalb von 48 Std. nach Zahlungseingang. Lieferung in <strong>die ganze Schweiz</strong> in 2–3 Werktagen, ob nach Zürich, Basel, Bern, Luzern oder anderswohin. <a href=\"/de/versand-abholung.html\" style=\"color:#9dd75a;\">Alle Details</a>",
        "toothpaste.eyebrow": "Das komplette Ritual",
        "toothpaste.title.part1": "Unsere",
        "toothpaste.title.part2": "Siwak-",
        "toothpaste.title.part3": "Zahnpasten",
        "footer.address": "📍 Quai des Vernets 11, 1227 Genf (Acacias)",
        "btn.more": "Mehr erfahren",
        "pp.tree.p1.alt": "Salvadora-persica-Baum mit verschlungenen Ästen, aus dessen Wurzeln der Siwak stammt",
        "pp.tree.p1.caption": "<em>Salvadora persica</em>, der Baum, aus dessen Wurzeln der Siwak-Stab stammt.",
        "pp.tree.p2.alt": "Dorniger Stamm des Fagara, des westafrikanischen Strauchs, aus dem Allo Togo stammt",
        "pp.tree.p2.caption": "Der Strauch, aus dessen Wurzeln und Ästen der Allo-Stab stammt, erkennbar an den Dornen seines Stamms.",
        "pp.map.title": "Abholung in Acacias (Genf)",
        "pp.map.address": "Quai des Vernets 11, 1227 Genf",
        "pp.map.directions": "Route planen →",
        "cmp.row.taste": "Geschmack",
        "cmp.row.texture": "Textur",
        "cmp.row.use": "Verwendung",
        "cmp.row.format": "Format",
        "cmp.col.siwak": "Siwak",
        "cmp.col.allo": "Allo Togo",
        "cmp.siwak.taste": "Holzig, leicht pfeffrig",
        "cmp.allo.taste": "Lebhaft, mit leichtem Kribbeln",
        "cmp.siwak.texture": "Weiche Fasern, die sich zu einem Pinsel öffnen",
        "cmp.allo.texture": "Festeres Holz, härtere Fasern",
        "cmp.siwak.use": "Tägliche Routine, morgens und abends",
        "cmp.allo.use": "Tagsüber als Ergänzung, für einen lebhafteren Geschmack",
        "cmp.siwak.format": "Einzeln, dünn oder dick",
        "cmp.allo.format": "5er-Pack",
        "cmp.link": "Ausführlicher Vergleich: Siwak oder Allo Togo (auf Französisch) →",
        "pp.p1.intro": "Siwak, auch Miswak genannt, ist ein Kaustab aus der Wurzel eines Wüstenstrauchs. Er reinigt die Zähne ohne Wasser, ohne Zahnpasta und ohne Plastik: Sie bereiten einfach die Spitze vor, bis sie eine kleine natürliche Bürste bildet.",
        "pp.p1.k1": "🌿 Reich an natürlichen Stoffen: Der Saft enthält Mineralien, darunter Kieselsäure und natürliches Fluorid, die seit Jahrhunderten zur Zahnpflege genutzt werden",
        "pp.p1.k2": "🌿 Fasern, die sich zu einem Pinsel öffnen und zwischen den Zähnen und entlang des Zahnfleischs reinigen",
        "pp.p1.k3": "🌿 Sofort ein sauberes Gefühl und frischer Atem, auch ohne Zahnpasta",
        "pp.p1.k4": "🌿 Ein Ritual, das seit Jahrhunderten von Generation zu Generation weitergegeben wird",
        "pp.p1.origin.title": "Woher Ihr Stab kommt",
        "pp.p1.origin.1": "Salvadora persica ist ein Strauch trockener Regionen, von Ostafrika bis zum indischen Subkontinent, auch „Zahnbürstenbaum“ genannt. Aus seinen biegsamen, faserigen Wurzeln entsteht der Stab.",
        "pp.p1.origin.2": "Unsere Stäbe werden in Pakistan von Hand geerntet und auf die richtige Länge zugeschnitten. Ihre Verwendung zur Mundhygiene ist sehr alt und wird in vielen Ländern bis heute weitergegeben.",
        "pp.p1.use.title": "So wird er verwendet",
        "pp.p1.use.1": "<strong>Vorbereiten:</strong> Schälen Sie an einem Ende etwa 1 cm Rinde ab.",
        "pp.p1.use.2": "<strong>Kauen:</strong> Kauen Sie dieses Ende sanft mit den Backenzähnen, bis sich die Fasern zu kleinen Borsten auffächern.",
        "pp.p1.use.3": "<strong>Reiben:</strong> Putzen Sie die Zähne mit kleinen Bewegungen vom Zahnfleisch zur Zahnkante, aussen und dann innen.",
        "pp.p1.use.4": "<strong>Schneiden:</strong> Sind die Fasern abgenutzt oder haben ihren Geschmack verloren, schneiden Sie etwa 1 cm ab und beginnen wieder bei Schritt 1.",
        "pp.p1.use.5": "<strong>Aufbewahren:</strong> Spülen Sie die Spitze ab, schütteln Sie sie aus und bewahren Sie den Stab trocken auf, am besten in einem Etui.",
        "pp.p1.life.title": "Haltbarkeit und Aufbewahrung",
        "pp.p1.life.1": "Ein Stab hält mindestens einen Monat, je nach Gebrauch oft länger: Mit jeder neuen Spitze wird er etwa 1 cm kürzer.",
        "pp.p1.life.2": "Bewahren Sie ihn an einem trockenen, luftigen Ort staubgeschützt auf. Ist er ausgetrocknet und die Spitze hart geworden, legen Sie das Ende einige Minuten in Wasser, um es weicher zu machen.",
        "pp.p1.cmp.title": "Siwak oder Allo?",
        "pp.p1.faq.1.q": "Ersetzt Siwak meine Zahnbürste?",
        "pp.p1.faq.1.a": "Viele verwenden ihn ergänzend: Zahnbürste und Zahnpasta morgens und abends, Siwak tagsüber oder unterwegs. Bei Fragen zu Ihrer Mundgesundheit wenden Sie sich an Ihre Zahnärztin oder Ihren Zahnarzt.",
        "pp.p1.faq.2.q": "Braucht man Wasser oder Zahnpasta?",
        "pp.p1.faq.2.a": "Nein. Siwak wird trocken verwendet, überall. Sie können die Spitze vor und nach dem Gebrauch einfach abspülen.",
        "pp.p1.faq.3.q": "Wie schmeckt er?",
        "pp.p1.faq.3.a": "Holzig und leicht pfeffrig, milder als Allo Togo.",
        "pp.p1.faq.4.q": "Wie viele Stäbe soll ich bestellen?",
        "pp.p1.faq.4.a": "Ein Stab hält mindestens einen Monat, je nach Gebrauch oft länger: Mit jeder neuen Spitze wird er etwa 1 cm kürzer. Der Preis sinkt mit der Menge: 1 Stück CHF 6, 2 Stück CHF 11, 3 Stück CHF 15. Die Abholung in Genf ist gratis, ab CHF 15 Warenwert.",
        "pp.p1.faq.5.q": "Kann ich ihn auf Reisen mitnehmen?",
        "pp.p1.faq.5.a": "Ja. Er ist leicht und braucht weder Wasser noch Zahnpasta. Ein Etui schützt ihn in der Tasche oder im Kulturbeutel.",
        "pp.p2.intro": "Allo Togo ist ein traditioneller Kaustab aus Westafrika, direkt aus Togo importiert. Im Mund lebhafter als Siwak, wird er gleich verwendet: Die Spitze kauen, bis sie eine Bürste bildet.",
        "pp.p2.k1": "🌿 Lebhafter, leicht scharfer Geschmack mit einem Kribbeln, das den Mund belebt",
        "pp.p2.k2": "🌿 Festeres Holz als Siwak, für ein kräftiges Reiben entlang der Zähne",
        "pp.p2.k3": "🌿 Sofortiges Frischegefühl, ideal zwischen zwei Mahlzeiten oder nach einem Kaffee",
        "pp.p2.k4": "🌿 Traditioneller Kaustab aus Westafrika, direkt aus Togo importiert",
        "pp.p2.origin.title": "Woher Allo Togo kommt",
        "pp.p2.origin.1": "Der Fagara (Zanthoxylum zanthoxyloides) ist ein dorniger Strauch Westafrikas, erkennbar an den Stacheln an seinem Stamm. Seine Wurzeln und Äste dienen in der Region seit Generationen als Kaustäbe.",
        "pp.p2.origin.2": "Die SIVÀA-Allo-Stäbe werden direkt aus Togo importiert und im 5er-Pack verkauft. Ihr Holz enthält natürliche Stoffe, die beim Kauen das leichte Kribbeln erzeugen.",
        "pp.p2.use.title": "So wird er verwendet",
        "pp.p2.use.1": "<strong>Auswählen:</strong> Nehmen Sie einen Stab aus der Packung und bewahren Sie die anderen trocken auf.",
        "pp.p2.use.2": "<strong>Weich kauen:</strong> Kauen Sie ein Ende mit den Backenzähnen. Dieses Holz ist fester als Siwak: Rechnen Sie etwas mehr Zeit ein, bis sich die Fasern öffnen.",
        "pp.p2.use.3": "<strong>Reinigen:</strong> Reiben Sie jeden Zahn sanft entlang des Zahnfleischrands, ohne zu drücken.",
        "pp.p2.use.4": "<strong>Erneuern:</strong> Ist die Spitze abgenutzt, schneiden Sie etwa 1 cm ab und kauen das neue Ende.",
        "pp.p2.use.5": "<strong>Trocknen:</strong> Spülen Sie den Stab ab und lassen Sie ihn an der Luft trocknen, bevor Sie ihn wegräumen.",
        "pp.p2.life.title": "Haltbarkeit und Aufbewahrung",
        "pp.p2.life.1": "Jeder Stab hält mindestens einen Monat, je nach Gebrauch oft länger: Mit jeder neuen Spitze wird er etwa 1 cm kürzer. Ein 5er-Pack reicht für mehrere Monate.",
        "pp.p2.life.2": "Bewahren Sie unbenutzte Stäbe trocken auf. Den Stab in Gebrauch abgespült und luftgetrocknet aufbewahren; wird er zu hart, macht ein paar Minuten in Wasser die Spitze wieder weich.",
        "pp.p2.cmp.title": "Allo oder Siwak?",
        "pp.p2.cmp.intro": "Sie zögern zwischen Allo und Siwak? Das unterscheidet die beiden.",
        "pp.p2.faq.1.q": "Warum kribbelt Allo Togo ein wenig?",
        "pp.p2.faq.1.a": "Das Holz von Allo Togo enthält natürliche Stoffe, die beim Kauen ein leichtes Kribbeln auslösen. Das ist normal und macht seinen typischen Geschmack aus.",
        "pp.p2.faq.2.q": "Kann ich Allo Togo und Siwak abwechseln?",
        "pp.p2.faq.2.a": "Ja. Viele behalten den Siwak für die Morgenroutine und greifen tagsüber zu einem Allo-Stab, wenn sie einen lebhafteren Geschmack möchten.",
        "pp.p2.faq.3.q": "Kann man die Packung teilen?",
        "pp.p2.faq.3.a": "Ja: Die 5 Stäbe sind einzeln. Jede Person behält ihren eigenen, nach Gebrauch abgespült und getrocknet.",
        "pp.p2.faq.4.q": "Ist der Geschmack beim ersten Mal stark?",
        "pp.p2.faq.4.a": "Das Kribbeln kann anfangs überraschen. Beginnen Sie mit kurzen Kauphasen, bis Sie sich an den Geschmack gewöhnt haben.",
        "pp.p2.faq.5.q": "Braucht man bei Allo Wasser oder Zahnpasta?",
        "pp.p2.faq.5.a": "Nein, Allo wird wie Siwak trocken verwendet. Ein kurzes Abspülen der Spitze vorher und nachher genügt.",
        "pp.p3.intro": "Ein robustes Etui, damit Ihr Siwak sauber bleibt, wenn er das Badezimmer verlässt: in der Tasche, Hosentasche oder im Koffer.",
        "pp.p3.k1": "🌿 Dickes, robustes Material, das Ihren Siwak vor Stössen und Staub schützt",
        "pp.p3.k2": "🌿 Hält den Stab in Tasche, Hosentasche oder Koffer vor Feuchtigkeit geschützt",
        "pp.p3.k3": "🌿 Öffnet und schliesst sich mit einem Handgriff, sogar einhändig",
        "pp.p3.k4": "🌿 Kompaktes Format von 21 cm, für den Siwak-Stab gemacht",
        "pp.p3.why.title": "Wozu das Etui dient",
        "pp.p3.why.1": "Ein Siwak wird trocken und luftig aufbewahrt, braucht aber Schutz, wenn Sie ihn mitnehmen. Das Etui verhindert, dass er durch Schlüssel, Münzen oder den Taschenboden verschmutzt.",
        "pp.p3.why.2": "So haben Sie ihn immer dabei: nach einem Kaffee, im Büro oder auf Reisen ist Ihr Siwak einsatzbereit.",
        "pp.p3.use.title": "Richtig verwenden",
        "pp.p3.use.1": "<strong>Abspülen:</strong> Halten Sie die Spitze Ihres Siwak unter Wasser und schütteln Sie sie aus.",
        "pp.p3.use.2": "<strong>Trocknen:</strong> Lassen Sie die Spitze kurz an der Luft trocknen.",
        "pp.p3.use.3": "<strong>Verstauen:</strong> Schieben Sie den Stab ins Etui und schliessen Sie es.",
        "pp.p3.use.4": "<strong>Lüften:</strong> Nehmen Sie den Siwak zu Hause aus dem Etui, damit er weiter an der Luft trocknet.",
        "pp.p3.care.title": "Pflege",
        "pp.p3.care.1": "Spülen Sie das Etui ab und zu mit klarem Wasser aus und lassen Sie es offen trocknen, bevor Sie Ihren Siwak wieder hineinlegen.",
        "pp.p3.faq.1.q": "Ist ein Siwak im Etui enthalten?",
        "pp.p3.faq.1.a": "Nein, das Etui wird einzeln verkauft (CHF 6.00). Sie können es direkt auf der Bestellseite zu Ihrer Siwak-Bestellung hinzufügen.",
        "pp.p3.faq.2.q": "Welche Stabgrösse passt hinein?",
        "pp.p3.faq.2.a": "Es ist für den SIVÀA Siwak-Stab gedacht. Wenn Sie bei der Grösse unsicher sind, schreiben Sie mir vor der Bestellung auf WhatsApp.",
        "pp.p3.faq.3.q": "Passt ein Allo-Togo-Stab hinein?",
        "pp.p3.faq.3.a": "Schreiben Sie mir auf WhatsApp mit der gewählten Stärke: Ich sage Ihnen, ob der Stab hineinpasst.",
        "pp.p3.faq.4.q": "Hält das Etui den Siwak feucht?",
        "pp.p3.faq.4.a": "Es schützt ihn vor Staub. Gegen Feuchtigkeit verstauen Sie den Stab erst, wenn die Spitze trocken ist, und nehmen ihn zu Hause aus dem Etui.",
        "pp.p3.faq.5.q": "Wie viele Etuis brauche ich?",
        "pp.p3.faq.5.a": "Eines pro Siwak in Gebrauch genügt. Wenn Sie einen Stab zu Hause und einen im Büro haben, nehmen Sie zwei.",
        "pp.p4.intro": "Eine Zahnpasta, die Siwak und Gewürznelke vereint, ein Gewürz mit warmem Duft. Sie wird wie eine gewöhnliche Zahnpasta mit Ihrer gewohnten Zahnbürste verwendet.",
        "pp.p4.k1": "🌿 Siwak-Extrakte kombiniert mit Gewürznelke, einem traditionell zur Mundhygiene verwendeten Gewürz",
        "pp.p4.k2": "🌿 Warmer, würziger Geschmack als Abwechslung zu Minzzahnpasten",
        "pp.p4.k3": "🌿 Sauberes Mundgefühl und frischer Atem nach dem Putzen",
        "pp.p4.k4": "🌿 Morgens und abends verwendbar, mit Hand- oder elektrischer Zahnbürste",
        "pp.p4.inside.title": "Was drin ist",
        "pp.p4.inside.1": "Ihre Rezeptur verbindet Siwak- und Gewürznelkenextrakte. Die vollständige Zutatenliste steht auf der Verpackung: Prüfen Sie sie, wenn Sie auf bestimmte Inhaltsstoffe empfindlich reagieren.",
        "pp.p4.use.title": "So wird sie verwendet",
        "pp.p4.use.1": "Geben Sie eine kleine Menge Zahnpasta auf Ihre Zahnbürste.",
        "pp.p4.use.2": "Putzen Sie zwei Minuten lang alle Zahnflächen.",
        "pp.p4.use.3": "Ausspucken und den Mund ausspülen.",
        "pp.p4.use.4": "Morgens und abends wiederholen.",
        "pp.p4.pair.title": "Mit einem Siwak",
        "pp.p4.pair.1": "Zahnpasta und Stab ergänzen sich: morgens und abends mit der Zahnpasta putzen, tagsüber den Siwak verwenden, zum Beispiel nach einer Mahlzeit oder einem Kaffee.",
        "pp.p4.faq.1.q": "Ist der Geschmack stark?",
        "pp.p4.faq.1.a": "Die Gewürznelke sorgt für einen warmen, würzigen Geschmack, ausgeprägter als bei einer Minzzahnpasta.",
        "pp.p4.faq.2.q": "Für wen ist sie gedacht?",
        "pp.p4.faq.2.a": "Für alle, die den Geschmack von Gewürznelke mögen und eine Zahnpasta mit Siwak-Extrakten suchen. Im Zweifelsfall (Kinder, Schwangerschaft, Allergie) fragen Sie Ihre Zahnärztin, Ihren Zahnarzt oder Ihre Apotheke.",
        "pp.p4.faq.3.q": "Kann ich sie mit einer elektrischen Zahnbürste verwenden?",
        "pp.p4.faq.3.a": "Ja, sie eignet sich für Hand- wie für elektrische Zahnbürsten.",
        "pp.p4.faq.4.q": "Was ist der Unterschied zur Aktivkohle-Zahnpasta?",
        "pp.p4.faq.4.a": "Diese setzt auf den warmen, würzigen Geschmack der Gewürznelke. Die schwarze Aktivkohle-Zahnpasta hinterlässt ein sauberes Mundgefühl. Beide enthalten Siwak-Extrakte.",
        "pp.p4.faq.5.q": "Wie bewahre ich sie auf?",
        "pp.p4.faq.5.a": "Tube nach Gebrauch gut verschliessen und bei Raumtemperatur aufbewahren.",
        "pp.p5.intro": "Eine schwarze Zahnpasta, die Aktivkohle mit Siwak-Extrakten verbindet. Eine originelle Ergänzung Ihrer natürlichen Routine, mit sauberem Mundgefühl nach dem Putzen.",
        "pp.p5.k1": "🌿 Aktivkohle und Siwak-Extrakte in einer originellen schwarzen Paste",
        "pp.p5.k2": "🌿 Sauberes Mundgefühl und frischer Atem nach jedem Putzen",
        "pp.p5.k3": "🌿 Eine verblüffend schwarze Farbe, die beim Ausspülen verschwindet",
        "pp.p5.k4": "🌿 Morgens und abends mit Ihrer gewohnten Zahnbürste verwenden",
        "pp.p5.inside.title": "Was drin ist",
        "pp.p5.inside.1": "Sie vereint Aktivkohle, die ihr die schwarze Farbe gibt, und Siwak-Extrakte. Die genaue Zusammensetzung finden Sie vor der ersten Anwendung auf der Verpackung.",
        "pp.p5.use.title": "So wird sie verwendet",
        "pp.p5.use.1": "Nehmen Sie eine erbsengrosse Menge Zahnpasta.",
        "pp.p5.use.2": "Putzen Sie zwei Minuten lang sanft, ohne zu drücken.",
        "pp.p5.use.3": "Spülen Sie Mund und Bürste gründlich mit klarem Wasser aus.",
        "pp.p5.use.4": "Täglich oder im Wechsel verwenden, ganz nach Ihren Gewohnheiten.",
        "pp.p5.pair.title": "Mit einem Siwak",
        "pp.p5.pair.1": "Verwenden Sie diese Zahnpasta morgens und abends und den Siwak tagsüber: Zusammen ergeben sie eine einfache Routine.",
        "pp.p5.faq.1.q": "Warum ist sie schwarz?",
        "pp.p5.faq.1.a": "Die Farbe kommt von der enthaltenen Aktivkohle.",
        "pp.p5.faq.2.q": "Für wen ist sie gedacht?",
        "pp.p5.faq.2.a": "Für alle, die eine Zahnpasta mit Aktivkohle und Siwak-Extrakten suchen. Bei empfindlichen Zähnen oder empfindlichem Zahnfleisch fragen Sie vor der täglichen Anwendung Ihre Zahnärztin oder Ihren Zahnarzt.",
        "pp.p5.faq.3.q": "Eignet sie sich für eine elektrische Zahnbürste?",
        "pp.p5.faq.3.a": "Ja. Denken Sie nur daran, den Bürstenkopf nach Gebrauch gut auszuspülen.",
        "pp.p5.faq.4.q": "Was ist der Unterschied zur Gewürznelken-Zahnpasta?",
        "pp.p5.faq.4.a": "Diese mit Aktivkohle hinterlässt ein sauberes Mundgefühl. Die Gewürznelken-Zahnpasta zeichnet sich durch ihren warmen, würzigen Geschmack aus. Beide enthalten Siwak-Extrakte.",
        "pp.p5.faq.5.q": "Wie bewahre ich die Tube auf?",
        "pp.p5.faq.5.a": "Nach jedem Gebrauch verschliessen und vor Wärme geschützt aufbewahren.",
        "pp.faq.title": "Häufige Fragen",
        "blog.thickness.image.alt": "Zwei Siwak-Stäbe nebeneinander, ein dicker und ein dünner, mit sichtbaren Fasern",
        "blog.togo.image.alt": "Ein Siwak-Stab neben gebündelten Allo-Togo-Kaustäben auf einem Tisch",
        "modal1.image.alt": "Siwak-Kauhölzer aus Salvadora-persica-Wurzel, jeweils einzeln verpackt",
        "modal2.image.alt": "Packung Allo-Togo-Kaustäbe aus hellem Holz, direkt aus Togo importiert",
        "modal4.image.alt": "Siwak-Zahnpasta mit Gewürznelke in brauner Verpackung",
        "modal5.image.alt": "Siwak-Zahnpasta mit Aktivkohle in schwarz-goldener Verpackung",
        "blog.xylitol.image.alt": "Schale mit Xylit-Pulver und Holzlöffel, umgeben von grünen Blättern",
        "blog.xyxy.image.alt": "Bambuszahnbürste neben einem Glas Xylit und frischer Minze",
        "blog.vs.image.alt": "Siwak-Stab im Vergleich mit einer klassischen Zahnbürste und Zahnpasta",
        "checkout.img.p1.alt": "SIVÀA Premium-Siwak-Stab in Verpackung, Artikel Ihrer Bestellung",
        "checkout.img.p2.alt": "Allo-Togo-Kaustäbe aus hellem Holz, Artikel Ihrer Bestellung",
        "checkout.img.p4.alt": "Siwak-Zahnpasta mit Gewürznelke, Artikel Ihrer Bestellung",
        "checkout.img.p5.alt": "Schwarze Siwak-Zahnpasta mit Aktivkohle, Artikel Ihrer Bestellung",
        "pp.p1.k5": "🌿 Null Plastik, 100 % biologisch abbaubar, überallhin mitzunehmen",
        "pp.p2.k5": "🌿 5er-Pack ohne Plastik, für zu Hause, das Büro oder die Tasche",
        "pp.p3.k5": "🌿 Verlängert die Lebensdauer Ihres Siwak, weil er zwischen zwei Anwendungen sauber bleibt",
        "pp.p4.k5": "🌿 Die ideale Ergänzung zum Siwak-Stab im Laufe des Tages",
        "pp.p5.k5": "🌿 Lässt sich mit dem Siwak-Stab zu einer 100-%-Siwak-Routine kombinieren",
        "pp.p1.subtitle": "Kauholz aus der Wurzel von Salvadora persica, von Hand in Pakistan geerntet.",
        "pp.p2.subtitle": "Kauholz vom Fagara-Baum, aus Togo.",
        "pp.p3.subtitle": "Schutzetui, um Ihren Siwak staubgeschützt überallhin mitzunehmen.",
        "pp.p4.subtitle": "Zahnpasta mit Siwak und Gewürznelke, für ein Putzen mit würziger Note.",
        "pp.p5.subtitle": "Schwarze Zahnpasta mit Aktivkohle und Siwak, für eine originelle Routine.",
        "nav.close": "Schliessen",
        "modal2.priceLabel": "Preis",
        "blog.vs.date": "02. Nov. 2026",
        "blog.vs.title": "Sollte man die Zahnbürste durch Siwak ersetzen?",
        "blog.vs.excerpt": "Eine neutrale, belegte Analyse: Wirkung auf Zahnbelag, tatsächlicher Fluoridgehalt, Risiko von Zahnfleischrückgang und was Gesundheitsbehörden sagen.",
        "article.breadcrumb": "Siwak: Herkunft und Sunna",
        "article.hero.title": "Was ist Siwak? <em class=\"accent\">Herkunft</em>, Anwendung und <em class=\"accent\">Sunna</em>",
        "footer.info.shipping": "Versand & Abholung",
        "pp.crumb.home": "Startseite",
        "pp.crumb.products": "Produkte",
        "pp.bundle.title": "Staffelpreise",
        "pp.whatsapp": "Fragen? WhatsApp",
        "pp.delivery.title": "Versand & Abholung",
        "pp.delivery.text": "Sie wohnen in Zürich oder Basel? Swiss Post liefert in 2 bis 3 Werktagen, nach Versand innerhalb von 48 Std. (CHF 6.90, gratis ab CHF 40 Warenwert), auch nach Bern, Luzern oder Lausanne. In Genf holen Sie Ihre Bestellung kostenlos in Acacias ab, nahe Plainpalais, nach Vereinbarung.",
        "pp.delivery.link": "Abholort ansehen →",
        "pp.related.title": "Das könnte Ihnen auch gefallen",
        "pp.related.see": "Zum Produkt →",
        "pp.read.title": "Weiterlesen",
        "ship.eyebrow": "Bestellen aus der ganzen Schweiz",
        "ship.title": "Versand & Abholung",
        "ship.intro": "Ihre SIVÀA-Produkte werden mit Swiss Post in die ganze Schweiz verschickt, oder Sie holen sie kostenlos persönlich in Genf ab. Hier finden Sie alles, was Sie vor der Bestellung wissen müssen.",
        "ship.post.title": "Versand mit Swiss Post in die ganze Schweiz",
        "ship.post.text": "Versandkosten: <strong>CHF 6.90, gratis ab CHF 40 Warenwert</strong> (CHF 3.90 mit dem Komplett-Ritual). Ihr Paket wird <strong>innerhalb von 48 Std.</strong> nach Zahlungseingang verschickt und in <strong>2 bis 3 Werktagen</strong> zugestellt. Preis und Lieferzeit sind in der ganzen Schweiz gleich: Zürich, Basel, Bern, Luzern, St. Gallen, Winterthur, Freiburg, Lausanne, Genf und überall sonst.",
        "ship.pickup.title": "Kostenlose Abholung in Acacias (Genf)",
        "ship.pickup.text": "Sie sind in Genf? Wählen Sie die <strong>kostenlose persönliche Abholung</strong> in Acacias (Quai des Vernets 11, 1227 Genf), nur wenige Schritte von Plainpalais und Carouge entfernt. Nach Ihrer Bestellung kontaktiere ich Sie per WhatsApp, um Zeit und genauen Ort der Abholung festzulegen.",
        "ship.min.title": "Mindestbestellwert",
        "ship.min.text": "Bestellungen sind ab <strong>CHF 15.00 Warenwert</strong> (ohne Versandkosten) möglich, für Versand und Abholung gleichermassen. Zum Beispiel: 3 Siwak-Stäbe, oder eine Zahnpasta und ein Allo Togo.",
        "ship.pay.title": "Zahlung",
        "ship.pay.text": "Zahlung mit <strong>Twint</strong> oder <strong>Revolut</strong>. Beim Versand erfolgt die Zahlung vor dem Versand, und der Screenshot wird per WhatsApp gesendet. Bei Abholung können Sie auch vor Ort mit Twint bezahlen.",
        "ship.abroad.title": "Versand ins Ausland",
        "ship.abroad.text": "Derzeit werden Bestellungen <strong>nur innerhalb der Schweiz</strong> geliefert.",
        "ship.returns.title": "Rücksendungen",
        "ship.returns.text": "Sie haben ab Erhalt 14 Tage Zeit, um Ihr Widerrufsrecht auszuüben. Die vollständigen Bedingungen finden Sie im <a href=\"/de/impressum.html\" style=\"color:#9dd75a;\">Impressum</a>.",
        "ship.cta": "Jetzt bestellen →",
        "ship.contact": "Eine Frage zur Lieferung? Schreiben Sie mir auf WhatsApp",
        "footer.col.legal": "Rechtliches",
        "footer.legal.cgv": "AGB",
        "footer.legal.privacy": "Datenschutz",
        "footer.legal.returns": "Rückgabe",
        "footer.copyright": "© 2026 SIVÀA Geneva · Genf, Schweiz.",
        "footer.single": "© 2026 SIVÀA Geneva · Schweizer Exzellenz im Dienst eines uralten Rituals.",

        /* ── BLOG ── */
        "blog.hero.eyebrow": "Journal & Handwerk",
        "blog.hero.title.part1": "Das",
        "blog.hero.title.part2": "Journal",
        "blog.hero.title.part3": "SIVÀA Geneva",
        "blog.hero.subtitle": "Tradition, natürliche Zahnwissenschaft, uralte Rituale. Alles Wissenswerte über Siwak und natürliche Hygiene.",
        "blog.featured.badge": "Hauptartikel",
        "blog.featured.cat": "Tradition & Sunna",
        "blog.featured.title": "Was ist Siwak? Vorteile, Anwendung und Sunna",
        "blog.featured.excerpt": "Siwak ist nicht nur eine natürliche Alternative zur Zahnbürste. Es ist ein botanisches Erbe, mehrere Jahrtausende alt, im Herzen islamischer, afrikanischer und asiatischer Zivilisationen. Entdecken Sie, warum Millionen von Menschen ihn noch heute verwenden.",
        "blog.featured.date": "12. Mai 2026",
        "blog.featured.readTime": "8 Min. Lesezeit",
        "blog.featured.link": "Ganzen Artikel lesen",
        "blog.filter.all": "Alle Artikel",
        "blog.filter.tradition": "Tradition",
        "blog.filter.science": "Wissenschaft & Gesundheit",
        "blog.filter.guide": "Praktischer Leitfaden",
        "blog.filter.local": "Lokaler Leitfaden",
        "blog.readArticle": "Artikel lesen",
        "blog.cat.science": "Wissenschaft & Gesundheit",
        "blog.cat.guide": "Praktischer Leitfaden",
        "blog.cat.tradition": "Tradition",
        "blog.cat.local": "Lokaler Leitfaden",
        "blog.art1.title": "Siwak vs Zahnbürste: Was ist besser?",
        "blog.art1.excerpt": "Hält sich das natürliche Putzholz gegen Schalltechnologien und Nylonborsten?",
        "blog.art1.date": "08. Mai 2026",
        "blog.art2.title": "Echten Siwak in Genf kaufen: unser kompletter Leitfaden",
        "blog.art2.excerpt": "Von Genf bis zu den besten lokalen Adressen: So erkennt man einen frischen, hochwertigen Siwak.",
        "blog.art2.date": "02. Mai 2026",
        "blog.art3.title": "Xylitol + Siwak: die ideale Kombination für Ihre Zähne",
         "blog.art3.excerpt": "Die wenig bekannte Synergie zwischen Birkenzucker und Salvadora-persica-Wurzel — inspiriert von den Protokollen der Dr. Ellie Phillips.",
         "blog.art3.date": "20. Mai 2026",
         "blog.art3.image.alt": "Xylitol und Siwak kombiniert für vollständige natürliche Zahnhygiene",
        "blog.thickness.title": "Dicker oder dünner Siwak: was ist die richtige Wahl?",
        "blog.thickness.excerpt": "Vergleichstabelle, empfohlene Profile und praktische Tipps, um die richtige Stärke für Ihr Zahnfleisch und Ihre Routine zu wählen.",
        "blog.togo.date": "21. Nov. 2026",
        "blog.results.image.alt": "Siwak-Stab mit offenen Fasern auf einem bemoosten Stein",
        "blog.results.date": "29. Dez. 2026",
        "blog.results.title": "Siwak: Welche Ergebnisse und wie schnell? (auf Französisch)",
        "blog.results.excerpt": "Frische ab den ersten Tagen, Gewohnheit nach einigen Wochen: was Sie Woche für Woche erwarten können.",
        "blog.togo.title": "Siwak oder Allo Togo: Unterschiede und was wann verwenden",
        "blog.togo.excerpt": "Vergleichstabelle und unsere Tipps für morgens, nach dem Essen und auf Reisen.",
        "blog.thickness.date": "12. Sept 2026",
        "blog.art4.title": "Die 70 Wirkstoffe der Salvadora persica erklärt",
        "blog.art4.excerpt": "Kieselsäure, Tannine, natürliches Fluorid, Alkaloide, wissenschaftliche Aufschlüsselung dessen, was Ihr Stab wirklich enthält.",
        "blog.art4.date": "20. Apr 2024",
        "blog.art5.title": "Die Geschichte des Siwak durch die Zivilisationen",
        "blog.art5.excerpt": "Von Arabien bis zum alten Ägypten, von Pakistan bis Ostafrika, die jahrtausendealte Reise einer heiligen Pflanze.",
        "blog.art5.date": "14. Apr 2024",
        "blog.art6.title": "Wie hält man seinen Siwak länger frisch?",
        "blog.art6.excerpt": "Expertentipps zur Erhaltung von Frische, Aromen und Wirksamkeit Ihres Siwak-Stabs.",
        "blog.art6.date": "06. Apr 2024",
        "blog.art7.title": "Siwak während des Ramadan: was die Tradition sagt",
        "blog.art7.excerpt": "Darf Siwak während des Fastens verwendet werden? Die Meinungen der Gelehrten und die Praxis der Gefährten.",
        "blog.art7.date": "29. März 2024",
        "blog.art8.title": "Hinter den Kulissen meiner SIVÀA-Auswahl in Genf",
        "blog.art8.excerpt": "Wie ich jeden Stab auswähle, teste und verpacke, bevor ich ihn nach Genf liefere.",
        "blog.art8.date": "18. März 2024",
        "blog.art9.title": "Natürliche Weisse: Siwak-Kieselsäure vs chemische Bleichmittel",
        "blog.art9.excerpt": "Wissenschaftlicher Vergleich zwischen der natürlichen Kieselsäure von Salvadora persica und industriellen Bleichmitteln.",
        "blog.art9.date": "10. März 2024",
        "blog.loadMore": "Weitere Artikel ansehen",
        "blog.newsletter.eyebrow": "Journal & Rituale",
        "blog.newsletter.title": "Bleiben Sie über neue Artikel informiert",
        "blog.newsletter.subtitle": "Erhalten Sie jeden Monat die besten Artikel des SIVÀA Journals, Tradition, Wissenschaft und botanisches Handwerk.",
        "blog.newsletter.placeholder": "ihre@email.ch",
        "blog.newsletter.subscribe": "Abonnieren",
        "blog.newsletter.nospam": "Kein Spam. Abmeldung mit einem Klick.",
        "blog.featured.image.alt": "Natürlicher Siwak-Stab auf einem moosbewachsenen Stein",
        "blog.art1.image.alt": "Siwak gegen moderne elektrische Zahnbürste im Vergleich",
        "blog.art2.image.alt": "Echten Siwak in Genf kaufen, SIVÀA Geneva",
        "blog.art3.image.alt": "Schritt-für-Schritt Siwak-Anleitung für Anfänger",
        "blog.art4.image.alt": "Wirkstoffe der Salvadora persica und natürliche Kieselsäure",
        "blog.art5.image.alt": "Jahrtausendealte Geschichte des Siwak durch Zivilisationen",
        "blog.art6.image.alt": "Frischeerhaltung eines Siwak-Stabs",
        "blog.art7.image.alt": "Verwendung des Siwak während des Ramadan-Monats",
        "blog.art8.image.alt": "Auswahl der SIVÀA Geneva Siwak-Stäbe",
        "blog.art9.image.alt": "Natürliche Aufhellung durch Siwak und aktive Kieselsäure",

        /* ── CONTACT ── */
        "contact.header.eyebrow": "Siwak in Genf",
        "contact.header.title.part1": "Kontaktieren Sie",
        "contact.header.title.part2": "mich",
        "contact.header.subtitle": "Ich antworte normalerweise innerhalb von 2–4 Stunden während des Tages.",
        "contact.form.subjectLabel": "Betreff Ihrer Nachricht",
        "contact.pill.order": "📦 Bestellung / Lieferung",
        "contact.pill.product": "🌿 Produktfrage",
        "contact.pill.return": "↩️ Rücksendung / Umtausch",
        "contact.pill.partner": "🤝 Partnerschaft",
        "contact.pill.other": "💬 Andere",
        "contact.field.firstname": "Vorname *",
        "contact.field.lastname": "Name *",
        "contact.field.email": "E-Mail *",
        "contact.field.subject": "Betreff",
        "contact.field.order": "Bestellnummer (falls zutreffend)",
        "contact.field.message": "Ihre Nachricht *",
        "contact.placeholder.firstname": "Ahmad",
        "contact.placeholder.lastname": "Al-Rashid",
        "contact.placeholder.email": "ihre@email.ch",
        "contact.placeholder.order": "SIVAA-2026-XXXXX",
        "contact.placeholder.message": "Beschreiben Sie Ihre Frage oder Situation…",
        "contact.send": "Per WhatsApp senden",
        "contact.required": "* Pflichtfelder",
        "contact.success.title": "WhatsApp wurde geöffnet!",
        "contact.success.subtitle": "Senden Sie die vorausgefüllte Nachricht in WhatsApp, ich antworte innerhalb von 2–4 Stunden während des Tages.",
        "contact.success.again": "Weitere Nachricht senden",
        "contact.wa.title": "WhatsApp",
        "contact.wa.desc": "Der schnellste Weg. Antwort in wenigen Minuten.",
        "contact.wa.cta": "Unterhaltung öffnen →",
        "contact.email.title": "E-Mail",
        "contact.email.cta": "E-Mail senden →",
        "contact.info.title": "Praktische Informationen",
        "contact.info.hours.label": "Öffnungszeiten",
        "contact.info.hours.value": "7 Tage die Woche, nach Vereinbarung",
        "contact.info.atelier.label": "Abholort",
        "contact.info.atelier.value": "Quai des Vernets 11, 1227 Genf, Schweiz",
        "contact.info.delivery.label": "Lieferung",
        "contact.info.delivery.value": "Swiss Post · 2–3 Werktage, CHF 6.90, gratis ab CHF 40 · ganze Schweiz",
        "contact.info.returns.label": "Rückgabe",
        "contact.info.returns.value": "14 Tage ohne Begründung, Umtausch oder Rückerstattung",
        "contact.order.note": "Haben Sie bestellt?",
        "contact.order.desc": "Für Fragen zu Ihrer Bestellung halten Sie Ihre Nummer bereit (SIVAA-XXXX-XXXXX) und kontaktieren Sie mich via WhatsApp für eine prioritäre Bearbeitung.",

        /* ── MERCI ── */
        "merci.banner": "Ihr Paket wird in Genf vorbereitet 🌿",
        "merci.title": "Danke!",
        "merci.sub": "Ihre Bestellung wurde registriert.",
        "merci.orderNum": "Nummer:",
        "merci.recap": "Übersicht",
        "merci.delivery": "Swiss Post Lieferung",
        "merci.total": "Total bezahlt",
        "merci.emailSent": "Bestätigung gesendet an",
        "merci.payLabel": "Zahlung abschliessen",
        "merci.twint.title": "Twint",
        "merci.twint.sub": "Schweizer Banking-App · Sofort",
        "merci.twint.badge": "🇨🇭 Empfohlen",
        "merci.twint.hint": "Senden Sie",
        "merci.twint.hint2": "an diese Nummer aus Ihrer Twint-App",
        "merci.twint.ref": "Referenz:",
        "merci.revolut.title": "Mit Revolut bezahlen",
        "merci.revolut.sub": "Direkter Zahlungslink ·",
        "merci.reassurance.q": "Eine Frage?",
        "merci.reassurance.link": "Kontaktieren Sie mich direkt auf WhatsApp",
        "merci.reassurance.end": ", ich bereite Ihr Paket persönlich in Genf vor. 🌿",
        "merci.afterPay": "Nach der Zahlung:",
        "merci.afterPay.desc": "Ihre Bestellung wird innerhalb von 24–48 Stunden via Swiss Post versendet. Sie erhalten Ihre Sendungsnummer per E-Mail.",
        "merci.confirmWa": "Per WhatsApp bestätigen",
        "merci.confirmEmail": "Per E-Mail bestätigen",
        "merci.bottomImg": "Jeder Stab, von Hand ausgewählt. Jedes Paket, mit Sorgfalt vorbereitet.",
        "merci.back": "← Zurück zur Startseite"
    }
};

/* ════════════════════════════════════════════════════════════════
   CORE LOGIC
════════════════════════════════════════════════════════════════ */

const LANG_META = {
    fr: { flag: "🇫🇷", label: "Français" },
    en: { flag: "🇬🇧", label: "English"  },
    de: { flag: "🇩🇪", label: "Deutsch"  }
};

// Langue imposée par la page (pages /de/ générées : <html data-page-lang="de">)
const PAGE_LANG = document.documentElement.getAttribute('data-page-lang');
const HOME_URL = PAGE_LANG === 'de' ? '/de/' : '/';
// Liens du menu injecté : pages allemandes sur les pages /de/
const NAV_URL = PAGE_LANG === 'de'
    ? { blog: '/de/journal/', contact: '/de/kontakt.html', checkout: '/de/kasse.html' }
    : { blog: '/blog.html', contact: '/contact.html', checkout: '/checkout.html' };

function getStoredLang() {
    if (PAGE_LANG && translations[PAGE_LANG]) return PAGE_LANG;
    try {
        const saved = localStorage.getItem('sivaa_lang');
        if (saved && translations[saved]) return saved;
    } catch (e) {}
    // Sans choix du visiteur : la langue de la page (français par défaut), jamais celle du navigateur,
    // pour que Google et les visiteurs voient la page dans sa langue d'origine.
    const pageLang = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2).toLowerCase();
    return translations[pageLang] ? pageLang : 'fr';
}

// Choix de langue par l'utilisateur : si la page existe dans cette langue
// (balise hreflang), on y va ; sinon on traduit la page sur place.
function switchLanguage(lang) {
    if (!translations[lang]) return;
    const alt = document.querySelector('link[rel="alternate"][hreflang="' + lang + '"]');
    // On garde seulement le chemin : la navigation reste sur le domaine courant
    const pathOf = (link) => new URL(link.getAttribute('href'), location.href).pathname;
    let target = alt ? pathOf(alt) : null;
    if (!target && PAGE_LANG && lang !== PAGE_LANG) {
        const def = document.querySelector('link[rel="alternate"][hreflang="x-default"]');
        target = def ? pathOf(def) : '/';
    }
    if (target && target !== location.pathname) {
        try { localStorage.setItem('sivaa_lang', lang); } catch (e) {}
        location.href = target + location.hash;
        return;
    }
    try { localStorage.setItem('sivaa_lang', lang); } catch (e) {}
    applyLanguage(lang);
}

// Langue dans laquelle le HTML de la page est déjà écrit (FR à la racine, DE sous /de/)
const STATIC_LANG = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2).toLowerCase();

function applyLanguage(lang, initial) {
    if (!translations[lang]) return;
    const dict = translations[lang];
    // Au chargement, si la page est déjà dans la bonne langue, inutile de réécrire tous les textes
    // (évite un recalcul complet de la mise en page sur mobile)
    const skipText = initial && lang === STATIC_LANG;

    // Le menu injecté par ce script est écrit en français : on le traduit toujours
    const textScope = skipText ? '#burger-overlay [data-i18n], .sivaa-mobile-right [data-i18n]' : '[data-i18n]';
    document.querySelectorAll(textScope).forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    if (!skipText) document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const key = el.getAttribute('data-i18n-alt');
        if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    if (!skipText) document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    if (!skipText) document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key] !== undefined) el.setAttribute('title', dict[key]);
    });

    document.documentElement.setAttribute('lang', lang);

    // Update desktop switcher display
    const current = document.querySelector('.sivaa-lang-current');
    if (current) {
        current.innerHTML =
            '<span class="sivaa-lang-flag">' + LANG_META[lang].flag + '</span>' +
            '<span class="sivaa-lang-code">' + lang.toUpperCase() + '</span>' +
            '<span class="sivaa-lang-caret">▾</span>';
    }

    // Update all lang buttons (desktop dropdown + burger)
    document.querySelectorAll('.sivaa-lang-item, .sivaa-blang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Close desktop dropdown
    const menu = document.getElementById('sivaa-lang-menu');
    if (menu) menu.classList.remove('open');
    const switcher = document.getElementById('sivaa-lang-switcher');
    if (switcher) switcher.classList.remove('open');

    // Close burger menu after language switch
    closeBurger();

    // Hook pour les pages qui ont leurs propres textes (ex. checkout.html)
    if (typeof window.onSivaaLanguageChange === 'function') window.onSivaaLanguageChange(lang);
}

/* ────────────────────────────────────────────────────────────────
   BURGER MENU — Mobile/Tablet
   Injecte sur TOUTES les pages :
   - Mobile navbar : Logo | CTA Commander | Burger
   - Desktop navbar : liens normaux + switcher de langue
   - Overlay plein écran avec liens + CTA + switcher de langue
──────────────────────────────────────────────────────────────── */
function closeBurger() {
    const overlay = document.getElementById('burger-overlay');
    const btn = document.getElementById('burger-btn');
    if (overlay) overlay.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

function toggleBurger() {
    const overlay = document.getElementById('burger-overlay');
    const btn = document.getElementById('burger-btn');
    if (!overlay) return;
    const isOpen = overlay.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
}

function injectBurgerMenu() {
    if (document.getElementById('sivaa-nav-styles')) return; // déjà injecté

    /* ── STYLES ── */
    const style = document.createElement('style');
    style.id = 'sivaa-nav-styles';
    style.textContent = `
    /* ══ CHAMPS : 16 px minimum sur mobile, sinon iOS zoome et reste zoomé ══ */
    @media(max-width:767px){input:not([type="radio"]):not([type="checkbox"]),select,textarea{font-size:16px !important;}}
    /* ══ DESKTOP : lang switcher ══ */
    .sivaa-lang-switcher{position:relative;display:inline-flex;align-items:center;font-family:'Inter',sans-serif;}
    .sivaa-lang-current{display:inline-flex;align-items:center;gap:.45rem;background:rgba(32,45,33,.6);border:1px solid rgba(66,73,57,.4);color:#d7e7d4;padding:.42rem .8rem;border-radius:.5rem;font-size:.78rem;cursor:pointer;transition:all .2s;user-select:none;white-space:nowrap;}
    .sivaa-lang-current:hover{background:rgba(42,56,43,.9);border-color:rgba(157,215,90,.3);}
    .sivaa-lang-flag{font-size:.95rem;line-height:1;}
    .sivaa-lang-code{font-weight:600;letter-spacing:.05em;}
    .sivaa-lang-caret{font-size:.6rem;color:#8c9380;transition:transform .2s;}
    .sivaa-lang-switcher.open .sivaa-lang-caret{transform:rotate(180deg);}
    .sivaa-lang-menu{position:absolute;top:calc(100% + .5rem);right:0;min-width:11rem;background:#152317;border:1px solid rgba(66,73,57,.4);border-radius:.6rem;padding:.4rem;box-shadow:0 16px 48px rgba(0,0,0,.6);opacity:0;visibility:hidden;transform:translateY(-8px);transition:all .2s ease;z-index:9999;}
    .sivaa-lang-menu.open{opacity:1;visibility:visible;transform:translateY(0);}
    .sivaa-lang-item{display:flex;align-items:center;gap:.7rem;padding:.65rem .8rem;border-radius:.4rem;color:#c2c9b4;font-size:.85rem;cursor:pointer;transition:all .15s;background:transparent;border:none;width:100%;text-align:left;font-family:inherit;}
    .sivaa-lang-item:hover{background:rgba(42,56,43,.8);color:#d7e7d4;}
    .sivaa-lang-item.active{color:#9dd75a;font-weight:600;}
    .sivaa-lang-item .sivaa-lang-flag{font-size:1.1rem;}

    /* ══ MOBILE : nav right group ══ */
    .sivaa-mobile-right{display:none;align-items:center;gap:.625rem;}
    .sivaa-mobile-cta{
      display:inline-flex;align-items:center;
      background:#9dd75a;color:#1e3700;
      font-weight:700;font-size:.78rem;font-family:'Inter',sans-serif;
      padding:.4rem .875rem;border-radius:.4rem;text-decoration:none;
      white-space:nowrap;transition:background .15s;
      -webkit-tap-highlight-color:transparent;
    }
    .sivaa-mobile-cta:hover{background:#b7f473;}

    /* ══ BURGER BUTTON ══ */
    #burger-btn{
      display:none;background:transparent;border:none;
      cursor:pointer;padding:.45rem;border-radius:.4rem;
      color:#d7e7d4;transition:background .2s;
      -webkit-tap-highlight-color:transparent;flex-shrink:0;
    }
    #burger-btn:hover{background:rgba(42,56,43,.6);}
    #burger-btn svg{display:block;width:1.375rem;height:1.375rem;}

    /* ══ BREAKPOINT LOGIC ══ */
    @media(max-width:767px){
      /* Mobile : cache les liens desktop, montre le groupe mobile */
      .sivaa-mobile-right{display:flex !important;}
      #burger-btn{display:flex !important;align-items:center;justify-content:center;}
      /* Cache tous les liens nav sauf le logo sur mobile */
      nav .nav-links,
      nav .nav-links-desktop{display:none !important;}
      /* Cache aussi le switcher desktop */
      .sivaa-lang-switcher{display:none !important;}
    }
    @media(min-width:768px){
      .sivaa-mobile-right{display:none !important;}
      #burger-btn{display:none !important;}
      #burger-overlay{display:none !important;}
    }

    /* ══ BURGER OVERLAY ══ */
    #burger-overlay{
      position:fixed;inset:0;z-index:9000;
      background:rgba(5,17,7,.97);
      display:flex;flex-direction:column;
      opacity:0;visibility:hidden;
      transition:opacity .28s ease,visibility .28s ease;
    }
    #burger-overlay.open{opacity:1;visibility:visible;}

    .sivaa-bh{
      display:flex;align-items:center;justify-content:space-between;
      padding:0 1.25rem;height:64px;flex-shrink:0;
      border-bottom:1px solid rgba(66,73,57,.25);
    }
    .sivaa-bh-logo{font-family:'Newsreader',Georgia,serif;font-size:1.25rem;font-weight:300;letter-spacing:.1em;color:#d7e7d4;text-decoration:none;}
    .sivaa-bh-logo span{color:#9dd75a;font-size:.85rem;letter-spacing:.06em;}
    #sivaa-burger-close{background:transparent;border:none;cursor:pointer;padding:.5rem;color:#8c9380;transition:color .2s;-webkit-tap-highlight-color:transparent;}
    #sivaa-burger-close:hover{color:#d7e7d4;}
    #sivaa-burger-close svg{display:block;width:1.25rem;height:1.25rem;}

    .sivaa-bnav{
      display:flex;flex-wrap:wrap;justify-content:center;align-items:center;
      column-gap:1.75rem;row-gap:.25rem;
      padding:2.5rem 1.25rem 0;flex-shrink:0;
    }
    .sivaa-bnav-link{
      display:inline-flex;align-items:center;justify-content:center;
      min-height:44px;padding:0 .25rem;
      font-size:1.375rem;font-weight:300;font-family:'Newsreader',Georgia,serif;
      color:#c2c9b4;text-decoration:none;white-space:nowrap;
      transition:color .2s;
    }
    .sivaa-bnav-link:hover,.sivaa-bnav-link:active{color:#d7e7d4;}

    .sivaa-bcta{
      display:flex;align-items:center;justify-content:center;gap:.5rem;
      align-self:center;margin:1.75rem auto 0;flex-shrink:0;min-height:44px;
      background:#9dd75a;color:#1e3700;
      font-weight:700;font-size:1rem;font-family:'Inter',sans-serif;
      padding:.9rem 1.5rem;border-radius:.625rem;text-decoration:none;
      transition:background .2s;-webkit-tap-highlight-color:transparent;
    }
    .sivaa-bcta:active{background:#b7f473;}

    .sivaa-blang{
      margin-top:auto;
      border-top:1px solid rgba(66,73,57,.25);
      padding:1.1rem 1.75rem 2rem;flex-shrink:0;
    }
    .sivaa-blang-label{font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:#8c9380;margin-bottom:.75rem;}
    .sivaa-blang-row{display:flex;gap:.5rem;}
    .sivaa-blang-btn{
      display:flex;align-items:center;gap:.4rem;
      padding:.45rem .875rem;border-radius:.5rem;
      font-size:.82rem;font-weight:500;font-family:'Inter',sans-serif;
      background:rgba(22,37,24,.8);border:1px solid rgba(66,73,57,.35);
      color:#c2c9b4;cursor:pointer;transition:all .2s;
      -webkit-tap-highlight-color:transparent;
    }
    .sivaa-blang-btn:hover,.sivaa-blang-btn:active{background:rgba(42,56,43,.8);border-color:rgba(157,215,90,.3);color:#d7e7d4;}
    .sivaa-blang-btn.active{background:rgba(39,80,10,.5);border-color:#9dd75a;color:#9dd75a;font-weight:600;}
  `;
    document.head.appendChild(style);

    const initial = getStoredLang();

    /* ── OVERLAY HTML ── */
    const overlay = document.createElement('div');
    overlay.id = 'burger-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Menu de navigation');
    overlay.innerHTML = `
    <div class="sivaa-bh">
      <a href="${HOME_URL}" class="sivaa-bh-logo" onclick="closeBurger()">SIVÀA <span>Geneva</span></a>
      <button id="sivaa-burger-close" onclick="closeBurger()" aria-label="${PAGE_LANG === 'de' ? 'Menü schliessen' : 'Fermer le menu'}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>
    <div class="sivaa-bnav" role="navigation">
      <a href="${HOME_URL}" class="sivaa-bnav-link" onclick="closeBurger()"><span data-i18n="nav.home">Accueil</span></a>
      <a href="${NAV_URL.blog}" class="sivaa-bnav-link" onclick="closeBurger()"><span data-i18n="nav.journal">Journal</span></a>
      <a href="${NAV_URL.contact}" class="sivaa-bnav-link" onclick="closeBurger()"><span data-i18n="nav.contact">Contact</span></a>
    </div>
    <a href="${NAV_URL.checkout}" class="sivaa-bcta" onclick="closeBurger()" data-i18n="nav.order">Commander</a>
    <div class="sivaa-blang">
      <p class="sivaa-blang-label">Langue / Language / Sprache</p>
      <div class="sivaa-blang-row">
        ${Object.keys(LANG_META).map(code => `
          <button class="sivaa-blang-btn${code === initial ? ' active' : ''}" data-lang="${code}" onclick="switchLanguage('${code}')">
            <span>${LANG_META[code].flag}</span><span>${code.toUpperCase()}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
    document.body.insertBefore(overlay, document.body.firstChild);

    /* ── INJECT INTO EACH NAV ──
       Structure attendue dans toutes les pages :
         <nav>
           <div class="nav-inner">
             <a class="nav-logo">…</a>
             <div class="nav-links">…</div>   ← liens desktop
           </div>
         </nav>
       On va :
       1. Ajouter 'nav-links-desktop' sur .nav-links pour le masquer en mobile
       2. Insérer le group mobile [CTA + burger] juste avant .nav-links
    */
    document.querySelectorAll('nav').forEach(nav => {
        if (nav.closest('#burger-overlay')) return; // pas dans le menu ouvert lui-même
        // Chercher le container interne (nav-inner ou premier div)
        const inner = nav.querySelector('.nav-inner') || nav.querySelector(':scope > div') || nav;

        // Marquer .nav-links comme desktop-only
        const navLinks = inner.querySelector('.nav-links');
        if (navLinks) navLinks.classList.add('nav-links-desktop');

        // Groupe mobile : CTA + burger button
        const mobileGroup = document.createElement('div');
        mobileGroup.className = 'sivaa-mobile-right';
        mobileGroup.innerHTML = `
      <a href="${NAV_URL.checkout}" class="sivaa-mobile-cta" data-i18n="nav.order">Commander</a>
      <button id="burger-btn" onclick="toggleBurger()" aria-label="${PAGE_LANG === 'de' ? 'Menü öffnen' : 'Ouvrir le menu'}" aria-expanded="false" aria-controls="burger-overlay">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    `;
        inner.appendChild(mobileGroup);
    });

    // Fermeture sur Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeBurger();
    });
}

/* ────────────────────────────────────────────────────────────────
   DESKTOP LANGUAGE SELECTOR
   Injecté dans .nav-links-desktop (tous les navs)
──────────────────────────────────────────────────────────────── */
function injectLanguageSelector() {
    if (document.getElementById('sivaa-lang-switcher')) return; // déjà injecté

    const initial = getStoredLang();
    const selectorHTML = `
    <div class="sivaa-lang-switcher" id="sivaa-lang-switcher">
      <div class="sivaa-lang-current" onclick="toggleLangMenu(event)">
        <span class="sivaa-lang-flag">${LANG_META[initial].flag}</span>
        <span class="sivaa-lang-code">${initial.toUpperCase()}</span>
        <span class="sivaa-lang-caret">▾</span>
      </div>
      <div class="sivaa-lang-menu" id="sivaa-lang-menu">
        ${Object.keys(LANG_META).map(code => `
          <button class="sivaa-lang-item${code === initial ? ' active' : ''}" data-lang="${code}" onclick="switchLanguage('${code}')">
            <span class="sivaa-lang-flag">${LANG_META[code].flag}</span>
            <span>${LANG_META[code].label}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

    // Injecter dans le premier .nav-links-desktop trouvé (ou .nav-links en fallback)
    document.querySelectorAll('nav').forEach(nav => {
        const container = nav.querySelector('.nav-links-desktop') || nav.querySelector('.nav-links');
        if (container) {
            const wrapper = document.createElement('div');
            wrapper.innerHTML = selectorHTML;
            container.appendChild(wrapper.firstElementChild);
        }
    });
}

function toggleLangMenu(e) {
    e.stopPropagation();
    const switcher = document.getElementById('sivaa-lang-switcher');
    const menu = document.getElementById('sivaa-lang-menu');
    if (!menu) return;
    const isOpen = menu.classList.toggle('open');
    if (switcher) switcher.classList.toggle('open', isOpen);
}

document.addEventListener('click', () => {
    const menu = document.getElementById('sivaa-lang-menu');
    const switcher = document.getElementById('sivaa-lang-switcher');
    if (menu) menu.classList.remove('open');
    if (switcher) switcher.classList.remove('open');
});

/* ────────────────────────────────────────────────────────────────
   Init on DOM ready
──────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    injectBurgerMenu();
    injectLanguageSelector();        // desktop
    injectLanguageSelectorMobile();  // mobile
    const lang = getStoredLang();
    if (!PAGE_LANG && lang !== (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2)) {
        const alt = document.querySelector('link[rel="alternate"][hreflang="' + lang + '"]');
        const target = alt && new URL(alt.getAttribute('href'), location.href).pathname;
        if (target && target !== location.pathname) { location.replace(target + location.search + location.hash); return; }
    }
    applyLanguage(lang, true);
});

/* ────────────────────────────────────────────────────────────────
   MOBILE LANGUAGE SELECTOR
   Injecté dans .nav-links-mobile (menu burger)
──────────────────────────────────────────────────────────────── */
function injectLanguageSelectorMobile() {
    if (document.getElementById('sivaa-lang-switcher-mobile')) return; // déjà injecté

    const initial = getStoredLang();
    const selectorHTML = `
    <div class="sivaa-lang-switcher sivaa-lang-switcher-mobile" id="sivaa-lang-switcher-mobile">
      <div class="sivaa-lang-current" onclick="toggleLangMenuMobile(event)">
        <span class="sivaa-lang-flag">${LANG_META[initial].flag}</span>
        <span class="sivaa-lang-code">${initial.toUpperCase()}</span>
        <span class="sivaa-lang-caret">▾</span>
      </div>
      <div class="sivaa-lang-menu" id="sivaa-lang-menu-mobile">
        ${Object.keys(LANG_META).map(code => `
          <button class="sivaa-lang-item${code === initial ? ' active' : ''}" data-lang="${code}" onclick="switchLanguage('${code}'); closeBurgerMenu();">
            <span class="sivaa-lang-flag">${LANG_META[code].flag}</span>
            <span>${LANG_META[code].label}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

    // Injecter dans .nav-links-mobile (menu burger)
    document.querySelectorAll('nav').forEach(nav => {
        const container = nav.querySelector('.nav-links-mobile');
        if (container) {
            const wrapper = document.createElement('div');
            wrapper.innerHTML = selectorHTML;
            container.appendChild(wrapper.firstElementChild);
        }
    });
}

function toggleLangMenuMobile(e) {
    e.stopPropagation();
    const switcher = document.getElementById('sivaa-lang-switcher-mobile');
    const menu = document.getElementById('sivaa-lang-menu-mobile');
    if (!menu) return;
    const isOpen = menu.classList.toggle('open');
    if (switcher) switcher.classList.toggle('open', isOpen);
}

// Fermeture au clic extérieur (mobile)
document.addEventListener('click', () => {
    const menu = document.getElementById('sivaa-lang-menu-mobile');
    const switcher = document.getElementById('sivaa-lang-switcher-mobile');
    if (menu) menu.classList.remove('open');
    if (switcher) switcher.classList.remove('open');
});

/* ════════════════════════════════════════════════════════════════
   INTERACTIONS (toutes les pages)
   - FAQ : une seule question ouverte à la fois, ouverture / fermeture animées
   - Survol : transitions douces sur boutons, cartes et liens (états hover seulement,
     l'apparence au repos ne change pas)
   - Défilement : apparition discrète des blocs situés sous la ligne de flottaison
   - prefers-reduced-motion : aucune animation de mouvement
════════════════════════════════════════════════════════════════ */
const SV_REDUCE = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const SV_EASE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';

function injectInteractionStyles() {
    const css = `
@media (hover: hover) and (pointer: fine) {
  .btn-primary, .btn-ghost, .btn-more, .nav-cta, .sivaa-mobile-cta {
    transition: background-color .25s ease, border-color .25s ease, color .25s ease, box-shadow .3s ease, transform .3s ${SV_EASE};
  }
  .btn-primary:hover, .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 8px 20px -10px rgba(157,215,90,.55); }
  .btn-ghost:hover, .btn-more:hover { transform: translateY(-1px); }
  .card-siv.sv-done, .tile, .blog-card, .map-card {
    transition: background-color .3s ease, border-color .3s ease, box-shadow .4s ease, transform .4s ${SV_EASE};
    transition-delay: 0s;
  }
  .card-siv.sv-done:hover, .tile:hover, .blog-card:hover { transform: translateY(-4px); box-shadow: 0 18px 36px -22px rgba(0,0,0,.75); }
  .footer-col a, .footer-bottom a, .reads a, .cmp-link a, .pp-delivery a, .article-body a { transition: color .2s ease, opacity .2s ease; }
  .reads a:hover, .cmp-link a:hover, .pp-delivery a:hover { opacity: .85; }
}
.btn-primary:active, .btn-ghost:active, .btn-more:active, .nav-cta:active, .sivaa-mobile-cta:active { transform: scale(.98); transition-duration: .08s; }
details > summary > span:last-child { display: inline-block; transition: transform .3s ${SV_EASE}; }
details[open] > summary > span:last-child { transform: rotate(45deg); }
.faq summary::after { transition: transform .3s ${SV_EASE}; }
.sv-reveal { opacity: 0; transform: translateY(18px); }
.sv-reveal.sv-in { opacity: 1; transform: none; transition: opacity .6s ${SV_EASE}, transform .7s ${SV_EASE}; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto !important; }
  .sv-reveal { opacity: 1; transform: none; }
  .btn-primary:hover, .btn-ghost:hover, .btn-more:hover, .nav-cta:hover, .card-siv:hover, .tile:hover, .blog-card:hover,
  .btn-primary:active, .btn-ghost:active, .btn-more:active { transform: none !important; }
  details > summary > span:last-child, .faq summary::after { transition: none; }
}`;
    const style = document.createElement('style');
    style.id = 'sivaa-interactions';
    style.textContent = css;
    document.head.appendChild(style);
}

/* FAQ en accordéon : un seul <details> ouvert par groupe (même parent) */
function initFaqAccordion() {
    const running = new WeakMap();
    const animate = (d, open) => {
        const summary = d.querySelector(':scope > summary');
        const prev = running.get(d);
        const from = d.getBoundingClientRect().height;
        if (prev) prev.cancel();
        if (SV_REDUCE.matches) { d.open = open; delete d.dataset.svState; return; }
        let to;
        if (open) { d.open = true; to = d.getBoundingClientRect().height; }
        else { to = summary.getBoundingClientRect().height + (d.offsetHeight - d.clientHeight); }
        if (Math.abs(to - from) < 1) { d.open = open; delete d.dataset.svState; return; }
        const overflow = d.style.overflow;
        d.style.overflow = 'hidden';
        const anim = d.animate({ height: [from + 'px', to + 'px'] }, { duration: open ? 340 : 260, easing: SV_EASE });
        const answer = summary.nextElementSibling;
        if (open && answer) answer.animate({ opacity: [0, 1], transform: ['translateY(-6px)', 'none'] }, { duration: 320, delay: 60, easing: SV_EASE, fill: 'backwards' });
        running.set(d, anim);
        anim.onfinish = () => { if (!open) d.open = false; d.style.overflow = overflow; running.delete(d); delete d.dataset.svState; };
        anim.oncancel = () => { d.style.overflow = overflow; };
    };
    document.querySelectorAll('details').forEach((d) => {
        const summary = d.querySelector(':scope > summary');
        if (!summary) return;
        summary.addEventListener('click', (e) => {
            e.preventDefault();
            // Question ouverte (et pas déjà en train de se fermer) : on la referme
            if (d.open && d.dataset.svState !== 'closing') { d.dataset.svState = 'closing'; animate(d, false); return; }
            d.dataset.svState = 'opening';
            [...d.parentElement.children].forEach((o) => {
                if (o !== d && o.tagName === 'DETAILS' && o.open && o.dataset.svState !== 'closing') { o.dataset.svState = 'closing'; animate(o, false); }
            });
            animate(d, true);
        });
    });
}

/* Cartes de l'accueil : une fois apparues, elles reçoivent les transitions de survol */
function initRevealHandoff() {
    document.querySelectorAll('.card-siv.reveal').forEach((card) => {
        const done = () => card.classList.add('sv-done');
        card.addEventListener('transitionend', (e) => { if (e.target === card && e.propertyName === 'transform') done(); });
        if (SV_REDUCE.matches) done();
    });
}

/* Apparition au défilement des blocs sous la ligne de flottaison (pages sans animations propres) */
function initScrollReveal() {
    if (SV_REDUCE.matches || !('IntersectionObserver' in window)) return;
    const SEL = '.pp-section, .tiles > .tile, .ship-card, .map-card, .blog-card, .article-body > h2, .article-body > h3, .article-body > div, .article-body > figure, .article-body > table, .article-body > .table-wrap, .article-body > blockquote, .article-body > [data-lang-block] > h2, .article-body > [data-lang-block] > h3, .article-body > [data-lang-block] > div';
    const fold = window.innerHeight;
    const items = [...document.querySelectorAll(SEL)].filter((el) => !el.closest('.reveal, .modal-overlay') && el.getBoundingClientRect().top > fold);
    if (!items.length) return;
    const io = new IntersectionObserver((entries) => {
        let n = 0;
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.style.transitionDelay = Math.min(n++ * 70, 210) + 'ms';
            el.classList.add('sv-in');
            io.unobserve(el);
            el.addEventListener('transitionend', () => { el.classList.remove('sv-reveal', 'sv-in'); el.style.transitionDelay = ''; }, { once: true });
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
    items.forEach((el) => { el.classList.add('sv-reveal'); io.observe(el); });
    // Sécurité : un bloc déjà dépassé (défilement très rapide, ancre, bas de page) s'affiche tout de suite
    let ticking = false;
    const sweep = () => {
        ticking = false;
        const left = document.querySelectorAll('.sv-reveal:not(.sv-in)');
        if (!left.length) { window.removeEventListener('scroll', onScroll); return; }
        const limit = window.innerHeight;
        left.forEach((el) => { if (el.getBoundingClientRect().top < limit) { el.classList.add('sv-in'); io.unobserve(el); el.addEventListener('transitionend', () => { el.classList.remove('sv-reveal', 'sv-in'); el.style.transitionDelay = ''; }, { once: true }); } });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(sweep); } };
    window.addEventListener('scroll', onScroll, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
    injectInteractionStyles();
    initFaqAccordion();
    initRevealHandoff();
    initScrollReveal();
});

/* ════════════════════════════════════════════════════════════════
   ÉPAISSEUR DU SIWAK ET DE L'ALLO TOGO (toutes les pages)
   - Un choix fait n'importe où (fenêtre produit, fiche, paiement) est mémorisé et
     réaffiché partout : au chargement, au retour arrière et dans les autres onglets.
   - « Commander » sans choix : « Peu importe » est enregistré, sans jamais remplacer
     un choix déjà fait.
════════════════════════════════════════════════════════════════ */
const SV_THICK_KEYS = {
    'thickness-modal1': 'sivaa_siwak_thickness',
    'thickness-checkout': 'sivaa_siwak_thickness',
    'thickness-modal2': 'sivaa_allotogo_thickness',
    'thickness-checkout-allotogo': 'sivaa_allotogo_thickness',
};
const SV_THICK_VALUES = ['fin', 'epais', 'peu-importe'];
const svThickGet = (key) => { try { const v = localStorage.getItem(key); return SV_THICK_VALUES.includes(v) ? v : null; } catch (e) { return null; } };
const svThickSet = (key, v) => { try { localStorage.setItem(key, v); } catch (e) {} };
// Clé de stockage d'un bouton radio d'épaisseur (null si ce n'en est pas un)
function svThickKeyOf(input) {
    if (!input || input.type !== 'radio') return null;
    if (SV_THICK_KEYS[input.name]) return SV_THICK_KEYS[input.name];
    const box = input.closest('[data-storage-key]');
    return box && input.name === 'thickness-page' ? box.getAttribute('data-storage-key') : null;
}
function svThickInputs(key) {
    return [...document.querySelectorAll('input[type="radio"]')].filter((i) => svThickKeyOf(i) === key);
}
// Réaffiche le choix mémorisé (sans rien enregistrer)
function svThickRefresh() {
    ['sivaa_siwak_thickness', 'sivaa_allotogo_thickness'].forEach((key) => {
        const v = svThickGet(key);
        if (v) svThickInputs(key).forEach((i) => { i.checked = (i.value === v); });
    });
}
function initThicknessSync() {
    svThickRefresh();
    // Choix du client : enregistré et répercuté sur les autres sélecteurs de la page
    document.addEventListener('change', (e) => {
        const key = svThickKeyOf(e.target);
        if (!key || !e.target.checked) return;
        svThickSet(key, e.target.value);
        svThickInputs(key).forEach((i) => { i.checked = (i.value === e.target.value); });
    });
    // « Commander » / « Acheter » : sans choix enregistré, « Peu importe »
    document.addEventListener('click', (e) => {
        const link = e.target.closest && e.target.closest('a[href]');
        if (!link || !/(checkout|kasse)\.html(\?|#|$)/.test(link.getAttribute('href'))) return;
        const scope = link.closest('.modal-box, .pp-buy, .card-siv') || document;
        const keys = new Set([...scope.querySelectorAll('input[type="radio"]')].map(svThickKeyOf).filter(Boolean));
        keys.forEach((key) => { if (!svThickGet(key)) svThickSet(key, 'peu-importe'); });
    }, true);
    // Retour arrière (page restaurée depuis le cache) et autres onglets
    window.addEventListener('pageshow', svThickRefresh);
    window.addEventListener('storage', (e) => { if (e.key === 'sivaa_siwak_thickness' || e.key === 'sivaa_allotogo_thickness') svThickRefresh(); });
}
document.addEventListener('DOMContentLoaded', initThicknessSync);
