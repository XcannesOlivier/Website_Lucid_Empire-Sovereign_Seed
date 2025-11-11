// ========================================
// SOVEREIGN SEED - PROFESSIONAL INTERFACE
// Clean and trustworthy user experience
// ========================================

// ====================
// MULTI-LANGUAGE SYSTEM (FR/EN/ES)
// ====================
const translations = {
  fr: {
    // Navigation
    home: "Accueil",
    "how-it-works": "Comment ça marche",
    about: "À propos",
    news: "Actualités",
    "download-free": "Télécharger GRATUIT",

    // Trust banner
    "trusted-by": "Approuvé par 2 000+ utilisateurs",
    "offline-security":
      "100% Sécurité Hors Ligne | Open Source | Conforme BIP-39",

    // Hero section
    "hero-title": "VOTRE CRYPTO.<br>VOS CLÉS.<br>VOTRE SÉCURITÉ.",
    "hero-subtitle":
      "Générateur de phrase de seed <strong>hors ligne</strong> de qualité professionnelle pour les utilisateurs crypto individuels. Générez votre phrase de seed BIP-39 <strong>100% hors ligne</strong>, avec <strong>5 mots QUE VOUS choisissez</strong>.",
    "download-tool": "TÉLÉCHARGER L'OUTIL SÉCURISÉ (GRATUIT)",
    "satisfied-users": "Utilisateurs Satisfaits",
    "offline-no-tracking": "100% Hors Ligne | Aucun Suivi",
    "rating-opensource": "Note 4.9/5 | Open Source",

    // Security features
    "security-features": "🛡️ 3 FONCTIONNALITÉS DE SÉCURITÉ CLÉS",
    "feature1-title": "FONCTIONNALITÉ #1 : TRANSPARENCE OPEN SOURCE",
    "feature1-desc":
      "Vérifiez le code vous-même. Aucune vulnérabilité cachée. Notre code est 100% open-source sur GitHub. Transparence totale. Audit professionnel bienvenu.",
    "feature2-title": "FONCTIONNALITÉ #2 : GÉNÉRATION HORS LIGNE",
    "feature2-desc":
      "Sécurité air-gap complète. Votre seed ne touche jamais Internet. Générez localement. Aucune communication serveur. Confidentialité maximale.",
    "feature3-title":
      "FONCTIONNALITÉ #3 : ENTROPIE CONTRÔLÉE PAR L'UTILISATEUR",
    "feature3-desc":
      "Vous choisissez 5 mots pour une personnalisation renforcée. Ajoute votre propre entropie au processus. Conforme BIP-39 avec votre contribution personnelle incluse.",

    // Why choose section
    "why-choose": "⚡ POURQUOI CHOISIR SOVEREIGN SEED ?",
    "benefit1-title": "CONTRÔLE TOTAL",
    "benefit1-desc":
      "Vous êtes responsable. Pas de tiers. Pas de confiance aveugle. Générez vos seeds hors ligne.",
    "benefit2-title": "VÉRIFIABLE",
    "benefit2-desc":
      "Code open-source. Aucune boîte noire. Inspectez chaque ligne. Vérifiez la sécurité vous-même.",
    "benefit3-title": "PROFESSIONNEL",
    "benefit3-desc":
      "Standard BIP-39. Compatible avec tous les principaux portefeuilles. Solution de niveau entreprise.",

    // How it works
    "step1-title": "1️⃣ TÉLÉCHARGEZ",
    "step1-desc": "Obtenez le fichier .zip. Déconnectez Internet.",
    "step2-title": "2️⃣ GÉNÉREZ",
    "step2-desc": "Ouvrez localement. Choisissez 5 mots personnels.",
    "step3-title": "3️⃣ SÉCURISEZ",
    "step3-desc":
      "Écrivez votre seed phrase. Stockez-la en sécurité hors ligne.",

    // Trust section
    "trusted-users": "Approuvé par 2 000+ utilisateurs",
    "pro-security": "Sécurité Professionnelle",
    "community-verified": "Vérifié par la Communauté",

    // CTA
    "cta-title": "🔐 PRÊT À SÉCURISER VOS CRYPTOS ?",
    "cta-subtitle":
      "Rejoignez des milliers d'utilisateurs qui protègent leurs actifs avec Sovereign Seed.",
    "download-sovereign": "TÉLÉCHARGER SOVEREIGN SEED",
    "get-sovereign": "⬇️ OBTENIR SOVEREIGN SEED MAINTENANT (GRATUIT)",

    // Demo section
    "see-in-action": "⚙️ VOIR EN ACTION",
    "try-browser": "Essayez le générateur directement dans votre navigateur.",
    "real-security":
      "Pour une vraie sécurité, téléchargez la version hors ligne.",

    // Solution section
    "professional-solution": "✓ SOLUTION PROFESSIONNELLE",
    "sovereign-seed-title": "SOVEREIGN SEED :",
    "enterprise-security":
      "SÉCURITÉ DE NIVEAU ENTREPRISE POUR LES PARTICULIERS",
    "solution-desc":
      "Générez une phrase de seed de 12 mots conforme BIP-39 avec 5 mots que VOUS choisissez personnellement. Compatible avec Bitcoin, Ethereum, XRP, Solana et toutes les principales blockchains.",
    "feature-offline": "100% Génération Hors Ligne",
    "feature-choose": "Vous Choisissez 5 Mots",
    "feature-bip39": "Standard BIP-39",
    "feature-multi": "Support Multi-Blockchain",
    "feature-opensource": "Code Open Source",
    "feature-noads": "Aucune Pub | Aucun Suivi",
    "feature-languages": "Anglais + Français",
    "feature-mobile": "Compatible Mobile",
    "secure-crypto-cta": "🔐 SÉCURISEZ VOS CRYPTOS → TÉLÉCHARGER MAINTENANT",
    "demo-warning":
      "⚠️ Ceci est une DÉMO. Pour une sécurité maximale, utilisez la version hors ligne.",
    "download-offline-version": "🔒 TÉLÉCHARGER LA VERSION COMPLÈTE HORS LIGNE",

    // Social proof & CTAs
    "see-how-works": "Voir Comment ça Marche",
    "explore-also": "Explorez également :",
    "back-to-top": "↑ Retour en haut ↑",

    // Testimonials
    "testimonial-title":
      "💬 APPROUVÉ PAR DES UTILISATEURS CRYPTO DU MONDE ENTIER",
    "testimonial1-text":
      "Enfin un générateur de seed en qui je peux avoir confiance. Code transparent, aucune fonctionnalité cachée. J'ai téléchargé la version hors ligne pour une sécurité maximale.",
    "testimonial1-author": "- CryptoUser47",
    "testimonial2-text":
      "Pouvoir choisir 5 de mes propres mots me donne une tranquillité d'esprit. Solution professionnelle avec contrôle utilisateur.",
    "testimonial2-author": "- SecureHodler",
    "testimonial3-text":
      "Open source, auditable, hors ligne. Tout ce dont un utilisateur crypto sérieux a besoin. Exactement ce que je cherchais.",
    "testimonial3-author": "- BTCEnthusiast",

    // Pricing
    "pricing-title": "💎 CHOISISSEZ VOTRE OPTION",
    "standard-title": "🔒 STANDARD",
    "standard-price": "GRATUIT",
    "standard-subtitle": "Sécurité professionnelle gratuite",
    "standard-feature1": "Générateur de seed phrase hors ligne",
    "standard-feature2": "Conformité BIP-39 complète",
    "standard-feature3": "Choisissez 5 mots personnels",
    "standard-feature4": "Listes de mots anglais + français",
    "standard-feature5": "Bitcoin, Ethereum, XRP, Solana...",
    "standard-feature6": "Aucune pub, aucun suivi",
    "standard-feature7": "Code open-source sur GitHub",
    "download-now": "TÉLÉCHARGER MAINTENANT",
    "premium-title": "👑 SUPPORT PREMIUM",
    "premium-price": "DONATION",
    "premium-subtitle": "Soutenez le développement",
    "premium-feature1": "Tout ce qui est dans Standard",
    "premium-feature2": "Support email prioritaire",
    "premium-feature3": "Priorité aux demandes de fonctionnalités",
    "premium-feature4": "Mises à jour exclusives",
    "premium-feature5": "Aidez à financer le développement",
    "premium-feature6": "Nom dans les contributeurs",
    "premium-feature7": "Sentiment de soutenir le FOSS",
    "support-project": "SOUTENIR LE PROJET",

    // Links section
    "quick-links-title": "ACCÈS RAPIDE",
    "link-features": "🔍 Fonctionnalités",
    "link-about": "👤 À Propos",
    "link-news": "📰 Actualités",

    // Final CTA
    "final-cta-title": "🔐 PRÊT À SÉCURISER VOS CRYPTOS ?",
    "final-cta-subtitle":
      "Rejoignez des milliers d'utilisateurs crypto qui priorisent la sécurité et le contrôle. Votre seed. Votre souveraineté. Votre sécurité.",
    "final-cta-download": "⬇️ TÉLÉCHARGER SOVEREIGN SEED MAINTENANT (GRATUIT)",
    "works-on":
      "✓ Fonctionne sur Windows, Mac, Linux | ✓ Compatible mobile | ✓ Aucune installation requise",
    "technical-details": "📖 Détails Techniques",

    // Footer
    "built-by": "Créé par",
    "opensource-mit": "Open Source sous Licence MIT",
    "quick-links": "Liens Rapides",
    resources: "Ressources",
    "github-repo": "Dépôt GitHub",
    "bip39-standard": "Standard BIP-39",
    "security-guide": "Guide de Sécurité",
    "footer-title": "🔒 SÉCURITÉ CRYPTO PROFESSIONNELLE",
    "footer-how": "Comment ça Marche",
    "footer-about": "À Propos",
    "footer-news": "Actualités",
    "footer-donate": "Faire un Don",
    "footer-join-community": "🏴 REJOIGNEZ LA COMMUNAUTÉ",
    "footer-support": "Soutenir",
    "footer-copyright": "Sovereign Seed © 2025 | Licence MIT Open Source",
    "tagline-footer": "VOTRE SEED. VOTRE SOUVERAINETÉ. VOTRE SÉCURITÉ.",
    "xcannes-desc": "Plateforme Décentralisée d'Échange de Devises",
    "bip39-standard": "Standard BIP-39",
    "security-guide": "Guide de Sécurité",
    "tagline-footer": "VOS CLÉS. VOTRE SOUVERAINETÉ. VOTRE SÉCURITÉ.",

    // Exit popup
    "popup-title": "🔒 SÉCURISEZ VOS CRYPTOS",
    "popup-text-1":
      "Envisagez de télécharger notre générateur de seed professionnel hors ligne.",
    "popup-text-2": "Gratuit, open-source et approuvé par 2 000+ utilisateurs.",
    "popup-download": "🔐 TÉLÉCHARGER L'OUTIL GRATUIT",
    "exit-popup-benefit":
      "🎁 <strong>Outil gratuit :</strong> Sovereign Seed - 100% hors ligne, conforme BIP-39, approuvé par 2 000+ utilisateurs.",
    "exit-popup-decline": "Peut-être plus tard",

    // Tweets/News page
    "news-hero-title": "ACTUALITÉS ET ANALYSES DE SÉCURITÉ CRYPTO",
    "news-hero-subtitle":
      "🌍 La crypto devient stratégie nationale. L'IA devient souveraine. Vos actifs méritent une protection professionnelle.",
    "news-hero-desc":
      "Alors que les gouvernements adoptent le Bitcoin et déploient une infrastructure IA sécurisée, les détenteurs individuels de crypto ont besoin d'une sécurité de niveau entreprise. Restez informé des meilleures pratiques de protection des actifs numériques.",
    "secure-crypto-assets": "🛡️ SÉCURISEZ VOS ACTIFS CRYPTO",
    "latest-insights-title": "🔐 DERNIÈRES ANALYSES DE SÉCURITÉ",
    "latest-insights-subtitle":
      "Mises à jour critiques sur la révolution crypto-IA.",
    "stay-informed-secure": "Restez informé. Restez en sécurité.",

    // About page
    "about-badge": "🌟 LE PROJET",
    "about-hero-title": "À PROPOS DE<br/>SOVEREIGN SEED",
    "about-hero-subtitle": "Développeurs open-source. Une mission.",
    "about-hero-strong":
      "Fournir une sécurité crypto professionnelle pour tous.",
    "mission-badge": "🎯 LA MISSION",
    "mission-title": "LA SOUVERAINETÉ NUMÉRIQUE",
    "mission-subtitle": "N'EST PAS OPTIONNELLE",
    "mission-text1":
      "Dans un monde où les Big Tech contrôlent vos données, où les gouvernements suivent vos transactions, et où les plateformes centralisées détiennent vos clés...",
    "mission-text2": "Sovereign Seed est né d'une croyance simple :",
    "mission-quote":
      '"Si vous ne contrôlez pas votre phrase de seed, vous ne contrôlez pas vos cryptos. Si vous ne contrôlez pas vos cryptos, vous ne contrôlez pas votre avenir."',
    "mission-text3":
      "C'est pourquoi j'ai construit un outil qui vous permet de vous injecter dans le processus de génération. Choisissez 5 de vos propres mots. Rendez votre seed uniquement vôtre. Libérez-vous de la confiance aveugle.",
    "creator-title": "👤 LE CRÉATEUR",
    "creator-name": "Lucid-Empire",
    "creator-desc1":
      "Un développeur autodidacte passionné par la technologie blockchain, l'IA et la souveraineté numérique.",
    "creator-desc2":
      "Après des années à voir des gens perdre leurs cryptos à cause de hacks, d'arnaques et de défaillances centralisées, la décision a été prise de construire quelque chose de différent. Quelque chose de transparent. Hors ligne. Souverain.",
    "creator-desc3":
      "Sovereign Seed est une contribution à la communauté. C'est open-source, gratuit et conçu pour redonner le pouvoir aux gens.",
    "github-link": "GitHub",
    "xcannes-link": "XCannes.com",
    "values-title": "💎 NOS VALEURS",
    "value1-title": "🔓 TRANSPARENCE",
    "value1-desc": "Code 100% open-source. Aucun secret. Aucune porte dérobée.",
    "value2-title": "🛡️ SÉCURITÉ",
    "value2-desc":
      "Génération hors ligne. Aucun suivi. Aucune collecte de données.",
    "value3-title": "⚡ SOUVERAINETÉ",
    "value3-desc":
      "Vous contrôlez le processus. Vous choisissez les mots. Vous possédez la seed.",
    "value4-title": "🤝 COMMUNAUTÉ",
    "value4-desc":
      "Gratuit pour toujours. Construit pour la communauté, par la communauté.",
    "roadmap-title": "🚀 FEUILLE DE ROUTE",
    "roadmap-current": "ACTUEL",
    "roadmap-item1": "Générateur BIP-39 de base",
    "roadmap-item2": "Entropie contrôlée par l'utilisateur (5 mots)",
    "roadmap-item3": "Support multi-langues (EN/FR)",
    "roadmap-item4": "Version hors ligne complète",
    "roadmap-next": "PROCHAINEMENT",
    "roadmap-item5": "Application de bureau (Electron)",
    "roadmap-item6": "Langues supplémentaires",
    "roadmap-item7": "Fonctionnalités de vérification avancées",
    "roadmap-item8": "Support de portefeuille matériel",
    "support-title": "💪 SOUTENEZ LE PROJET",
    "support-desc":
      "Sovereign Seed est gratuit et le restera toujours. Si vous trouvez ce projet utile, envisagez de soutenir son développement.",
    "donate-button": "☕ FAIRE UN DON",
    "star-github": "⭐ STAR SUR GITHUB",
    "spread-word": "📢 PARTAGEZ LE MOT",

    // About - Tech Stack
    "built-with-title": "🛠️ CONSTRUIT AVEC",
    "tech-html": "HTML5 + CSS3",
    "tech-js": "JavaScript Vanilla",
    "tech-crypto": "Web Crypto API",
    "tech-bip39": "Standard BIP-39",
    "tech-sha": "Hachage SHA-256",
    "tech-zero": "Zéro Dépendances",
    "tech-desc":
      "Pas de frameworks. Pas de superflu. Pas de suivi. Juste du code pur et auditable.",

    // About - Other Projects
    "other-projects-title": "🚀 AUTRES PROJETS",
    "xcannes-title": "XCannes - Plateforme Décentralisée d'Échange de Devises",
    "xcannes-desc":
      "Un DEX construit sur le XRP Ledger pour échanger des devises mondiales en utilisant des stablecoins. Propulsé par le token XCS pour l'accès à la plateforme.",
    "visit-xcannes": "Visiter XCannes →",
    "ai-title": "Développement IA Local",
    "ai-desc":
      "Construction de systèmes IA souverains avec Docker, n8n, Ollama, Qdrant et PostgreSQL. Consultez la stack technique complète sur le site principal.",
    "ai-quote":
      '"La vraie souveraineté IA signifie posséder vos modèles, vos données et votre vie privée."',

    // About - Philosophy
    "philosophy-badge": "💭 PHILOSOPHIE",
    "philosophy-title": "POURQUOI JE CONSTRUIS",
    "philosophy-text1":
      "La souveraineté ne concerne pas seulement les cryptos. Il s'agit de données, d'IA, d'identité et de liberté.",
    "philosophy-text2": "Chaque outil que je construis suit trois principes :",
    "philosophy-principle1": "1. Transparence → Code open-source, auditable",
    "philosophy-principle2":
      "2. Hors ligne d'abord → Aucun serveur, aucun suivi, aucune exposition",
    "philosophy-principle3":
      "3. Contrôle utilisateur → Vous le possédez, vous l'exécutez, vous décidez",
    "philosophy-end":
      "Si ces principes résonnent en vous, rejoignez la communauté.",

    // About - CTA Section
    "about-cta-title": "🔒 PRÊT À REPRENDRE LE CONTRÔLE ?",
    "about-cta-subtitle":
      "Téléchargez Sovereign Seed et rejoignez des milliers de personnes qui se battent pour la souveraineté crypto.",
    "about-cta-button": "⬇️ TÉLÉCHARGER SOVEREIGN SEED (GRATUIT)",

    // Features Page
    "features-hero-badge": "⚙️ COMMENT ÇA MARCHE",
    "features-hero-title": "SIMPLE.<br />SÉCURISÉ.<br />SOUVERAIN.",
    "features-hero-subtitle":
      "Comprendre les phrases de seed BIP-39 facilement.<br /><strong>Aucun doctorat requis.</strong>",
    "features-steps-badge": "🎯 3 ÉTAPES SIMPLES",
    "features-steps-title": "COMMENT SOVEREIGN SEED FONCTIONNE",
    "step1-number": "1️⃣",
    "step1-title": "CHOISISSEZ 5 MOTS",
    "step1-desc":
      "Sélectionnez <strong>5 mots</strong> de la liste officielle BIP-39 (2048 mots). Ce sont VOS choix personnels. Personne d'autre ne peut les deviner.",
    "step1-example":
      'Exemple : "océan", "guitare", "tempête", "liberté", "bitcoin"',
    "step2-number": "2️⃣",
    "step2-title": "NOUS COMPLÉTONS À 12",
    "step2-desc":
      "Notre algorithme ajoute <strong>7 mots aléatoires</strong> et calcule une <strong>somme de contrôle SHA-256</strong> pour créer une phrase de seed BIP-39 valide de 12 mots.",
    "step2-example":
      "Vos 5 mots + 6 aléatoires + 1 somme de contrôle = 12 mots au total",
    "step3-number": "3️⃣",
    "step3-title": "UTILISEZ PARTOUT",
    "step3-desc":
      "Votre seed de 12 mots est <strong>conforme BIP-39</strong>. Utilisez-la dans n'importe quel portefeuille : Ledger, Trezor, MetaMask, Trust Wallet, Xaman...",
    "step3-example":
      "Compatible : BTC, ETH, XRP, SOL, DOGE, et plus de 1000 blockchains",
    "features-security-title": "🔒 POURQUOI C'EST SÉCURISÉ",
    "features-math-title": "🎲 Les Mathématiques Derrière",
    "features-math-text1": "Une phrase de seed BIP-39 de 12 mots a :",
    "features-math-combinations":
      "2,048¹² = 5,44 × 10³⁹ combinaisons possibles",
    "features-math-text2":
      "C'est <strong>5 444 517 870 735 015 415 413 993 718 908 291 383 296</strong> possibilités.",
    "features-math-text3":
      "Même si le supercalculateur le plus rapide du monde testait <strong>1 milliard de combinaisons par seconde</strong>, il faudrait <strong>1,7 × 10²³ années</strong> pour craquer votre seed.",
    "features-math-universe":
      "(C'est des billions de fois plus long que l'âge de l'univers)",
    "features-threat-title": "🔒 LA SEULE VRAIE MENACE",
    "features-threat-text":
      "Votre phrase de seed ne sera <strong>JAMAIS</strong> crackée par force brute.<br />Le seul moyen de la compromettre est si <strong>quelqu'un vole vos 12 mots</strong> ou si vous utilisez un <strong>générateur avec porte dérobée</strong>.",
    "features-threat-bottom":
      "C'est pourquoi Sovereign Seed est open-source et hors ligne.",
    "features-bip39-title": "📖 QU'EST-CE QUE BIP-39 ?",
    "features-bip39-text1":
      "<strong>BIP-39</strong> (Bitcoin Improvement Proposal 39) est le standard de l'industrie pour générer des phrases de seed dans les portefeuilles de cryptomonnaie.",
    "features-bip39-how-title": "Comment ça fonctionne :",
    "features-bip39-list1":
      "Utilise une liste de <strong>2 048 mots prédéfinis</strong>",
    "features-bip39-list2":
      "Chaque mot représente <strong>11 bits d'entropie</strong>",
    "features-bip39-list3":
      "12 mots = <strong>132 bits</strong> (128 entropie + 4 somme de contrôle)",
    "features-bip39-list4":
      "La somme de contrôle est un <strong>hash SHA-256</strong> qui valide la seed",
    "features-bip39-list5":
      "Fonctionne sur <strong>toutes les blockchains majeures</strong>",
    "features-bip39-text2":
      "Chaque portefeuille légitime utilise BIP-39. C'est le standard universel.",
    "features-bip39-bottom":
      "C'est pourquoi Sovereign Seed est compatible partout.",
    "features-offline-title": "🛡️ HORS LIGNE = SÉCURITÉ MAXIMALE",
    "features-offline-item1-title": "Aucune Requête Serveur",
    "features-offline-item1-desc": "Tout s'exécute dans votre navigateur",
    "features-offline-item2-title": "Internet Non Requis",
    "features-offline-item2-desc": "Téléchargez et exécutez hors ligne",
    "features-offline-item3-title": "Aucune Donnée Envoyée",
    "features-offline-item3-desc": "Zéro suivi, zéro exposition",
    "features-offline-item4-title": "Open Source",
    "features-offline-item4-desc": "Auditez le code sur GitHub",
    "features-offline-item5-title": "API Web Crypto",
    "features-offline-item5-desc": "Cryptographie native du navigateur",
    "features-offline-item6-title": "Zéro Dépendances",
    "features-offline-item6-desc": "JavaScript pur et vanilla",
    "features-offline-bottom":
      'Si votre appareil est hors ligne et sécurisé, votre génération de seed est <strong style="color: #338fdd">100% privée</strong>.',
    "features-faq-title": "❓ FAQ RAPIDE",
    "features-faq1-q": "Puis-je l'utiliser pour de l'argent réel ?",
    "features-faq1-a":
      "<strong>OUI.</strong> La phrase de seed générée est 100% conforme BIP-39 et fonctionne avec n'importe quel portefeuille. Cependant, testez toujours avec de petits montants d'abord et assurez-vous de comprendre comment fonctionnent les phrases de seed avant de les utiliser pour de grosses sommes.",
    "features-faq2-q": "Est-ce plus sûr que les portefeuilles matériels ?",
    "features-faq2-a":
      "Sovereign Seed génère la seed. Un portefeuille matériel la <strong>stocke</strong> en toute sécurité. Utilisez les deux : générez hors ligne avec Sovereign Seed, puis importez dans votre Ledger/Trezor.",
    "features-faq3-q": "Pourquoi me laisser choisir 5 mots ?",
    "features-faq3-a":
      "Parce que cela ajoute <strong>votre entropie personnelle</strong> à la génération. Aucune IA, aucun botnet, aucun hacker ne peut reproduire VOS choix. Cela rend votre seed uniquement vôtre.",
    "features-faq4-q": "Dois-je vous faire confiance ?",
    "features-faq4-a":
      "<strong>NON.</strong> Le code est open-source sur GitHub. Vous pouvez auditer chaque ligne. Téléchargez la version hors ligne et exécutez-la sur un ordinateur isolé. Aucune confiance requise.",
    "features-cta-title": "🔒 PRÊT À GÉNÉRER VOTRE SEED ?",
    "features-cta-subtitle":
      "Téléchargez Sovereign Seed et prenez le contrôle de votre sécurité crypto.",
    "features-cta-button": "⬇️ TÉLÉCHARGER MAINTENANT (GRATUIT)",

    // Tweets/News page - Articles complets
    "ai-revolution-tag": "🤖 RÉVOLUTION IA",
    "ai-article-title": "IA Souveraine : La Dernière Frontière Libre",
    "ai-article-p1":
      'L\'avenir de l\'IA est <strong>souverain, local et sécurisé</strong>. Le <a href="https://www.nvidia.com/en-us/products/workstations/dgx-spark/" target="_blank" rel="noopener" class="toxic-link">DGX Spark</a> de NVIDIA le prouve : <strong>supercalculateurs de bureau de 1 pétaFLOP</strong> exécutant des modèles de centaines de milliards de paramètres <em>hors ligne</em>.',
    "ai-spec-power": "Puissance Brute",
    "ai-spec-memory": "Mémoire Unifiée",
    "ai-spec-size": "Taille Bureau",
    "ai-insight":
      "💡 <strong>Philosophie Sovereign Seed :</strong> Possédez vos données. Possédez vos modèles. Possédez votre avenir. Tout comme l'IA devient locale, vos phrases de seed doivent être <em>générées hors ligne, stockées hors ligne, contrôlées par VOUS</em>.",
    "ai-cta": "🛡️ SÉCURISEZ VOS CRYPTOS PROFESSIONNELLEMENT",

    "crypto-strategy-tag": "₿ STRATÉGIE CRYPTO",
    "crypto-article-title":
      "Réserves Bitcoin Gouvernementales : Implications pour la Sécurité Individuelle",
    "crypto-article-p1":
      "Mars 2025 : Le Président Trump annonce la <strong>Réserve Stratégique Bitcoin</strong>—un stock fédéral de <span class=\"toxic-text\">Bitcoin, XRP, Solana, Ethereum et Cardano</span>. Le message est clair : <strong>la crypto n'est plus marginale. C'est une infrastructure stratégique.</strong>",
    "crypto-alert-title": "ANALYSE DE SÉCURITÉ :",
    "crypto-alert-text":
      "Alors que les institutions mettent en œuvre une sécurité crypto de niveau entreprise, <em>les utilisateurs individuels ont besoin d'une protection équivalente</em>. Une gestion sécurisée des phrases de seed est essentielle.",
    "crypto-insight":
      '💡 <strong>Fait :</strong> <a href="https://www.whitehouse.gov/fact-sheets/2025/03/fact-sheet-president-donald-j-trump-establishes-the-strategic-bitcoin-reserve-and-u-s-digital-asset-stockpile/" target="_blank" rel="noopener" class="toxic-link">Déclaration officielle de la Maison Blanche</a> confirme que la crypto est désormais une <em>infrastructure de sécurité nationale</em>. Votre sécurité personnelle doit être au même niveau.',
    "crypto-cta": "🔒 GÉNÉRER UNE PHRASE DE SEED SÉCURISÉE",

    "sovereignty-tag": "🔐 SOUVERAINETÉ",
    "sovereignty-article-title":
      "Contrôlez Vos Données = Contrôlez Votre Avenir",
    "sovereignty-article-p1":
      "À l'ère numérique, <strong>la sécurité des données est primordiale</strong>—et les phrases de seed sont les clés de vos actifs crypto. Les vulnérabilités des exchanges, les attaques de phishing et les identifiants perdus représentent <strong>des milliards d'actifs crypto perdus chaque année</strong>.",
    "sovereignty-stat1-value": "$3,8 Mds",
    "sovereignty-stat1-label": "Perdus en Bitcoin (est.)",
    "sovereignty-stat2-value": "20%",
    "sovereignty-stat2-label": "De tous les BTC inaccessibles",
    "sovereignty-stat3-value": "100%",
    "sovereignty-stat3-label": "Sécurité Hors Ligne",
    "sovereignty-insight":
      "💡 <strong>La Différence Sovereign Seed :</strong> Générez hors ligne. Stockez hors ligne. <em>Zéro confiance en des tiers</em>. Votre seed ne touche jamais un serveur, n'entre jamais dans le cloud, ne quitte jamais votre contrôle.",
    "sovereignty-cta": "🛡️ TÉLÉCHARGER L'OUTIL GRATUIT - 100% HORS LIGNE",

    "share-title": "📡 PARTAGEZ LES CONNAISSANCES EN SÉCURITÉ",
    "share-desc":
      "Partagez ces analyses avec d'autres détenteurs de crypto. La connaissance renforce la sécurité.",
    "share-facebook": "📘 Partager sur Facebook",
    "share-twitter": "🐦 Partager sur X/Twitter",

    "final-cta-title": "SÉCURISEZ VOS ACTIFS CRYPTO AUJOURD'HUI",
    "final-cta-desc":
      "🔐 Génération de phrase de seed de niveau professionnel pour les utilisateurs individuels. <strong>Téléchargez maintenant. 100% gratuit. 100% hors ligne. 100% sécurisé.</strong>",
    "downloads-label": "Téléchargements",
    "breaches-label": "Violations",
    "rating-label": "Note",
    "download-sovereign-seed": "TÉLÉCHARGER SOVEREIGN SEED - GRATUIT",
    "how-it-works-read": "Comment Ça Marche (2 min de lecture)",
    "guarantee-text":
      "✅ Pas d'inscription • ✅ Pas de suivi • ✅ Pas de cloud • ✅ Open source • ✅ Conforme BIP-39",

    // Footer tweets.html
    "footer-description":
      "Générateur de phrase de seed hors ligne professionnel. Sécurisez vos actifs crypto avec une technologie open-source conforme BIP-39.",
    "footer-tagline-tweets":
      "🔐 <em>Vos Clés. Votre Sécurité. Votre Contrôle.</em>",
    "footer-quick-access": "Accès Rapide",
    "footer-about-creator": "À Propos du Créateur",
    "footer-news-intel": "Actualités & Analyses",
    "footer-download-tool": "Télécharger l'Outil",
    "footer-other-projects": "Autres Projets",
    "footer-security-notice": "Avis de Sécurité",
    "footer-always-verify": "Vérifiez toujours :",
    "footer-security-text":
      "Utilisez Sovereign Seed uniquement sur des appareils hors ligne. Ne saisissez jamais votre phrase de seed sur un site web. Nous ne vous la demanderons jamais.",
    "footer-copyright-tweets":
      "© 2025 Lucid-Empire | Sovereign Seed - Sécurité Crypto Professionnelle 🔒",
    "footer-credits-tweets":
      "Créé par Lucid-Empire. Conçu pour la confiance. Sécurisé par les meilleures pratiques.",
  },

  en: {
    // Navigation
    home: "Home",
    "how-it-works": "How It Works",
    about: "About",
    news: "News",
    "download-free": "Download FREE",

    // Trust banner
    "trusted-by": "Trusted by 2,000+ users",
    "offline-security":
      "100% Offline Security | Open Source | BIP-39 Compliant",

    // Hero section
    "hero-title": "YOUR CRYPTO.<br>YOUR KEYS.<br>YOUR SECURITY.",
    "hero-subtitle":
      "Professional-grade <strong>offline seed phrase generator</strong> for individual crypto users. Generate your BIP-39 seed phrase <strong>100% offline</strong>, with <strong>5 words YOU choose</strong>.",
    "download-tool": "DOWNLOAD SECURE TOOL (FREE)",
    "satisfied-users": "Satisfied Users",
    "offline-no-tracking": "100% Offline | No Tracking",
    "rating-opensource": "4.9/5 Rating | Open Source",

    // Security features
    "security-features": "🛡️ 3 KEY SECURITY FEATURES",
    "feature1-title": "FEATURE #1: OPEN SOURCE TRANSPARENCY",
    "feature1-desc":
      "Verify the code yourself. No hidden vulnerabilities. Our code is 100% open-source on GitHub. Full transparency. Professional auditing welcome.",
    "feature2-title": "FEATURE #2: OFFLINE GENERATION",
    "feature2-desc":
      "Complete air-gap security. Your seed never touches the internet. Generate locally. No server communication. Maximum privacy.",
    "feature3-title": "FEATURE #3: USER-CONTROLLED ENTROPY",
    "feature3-desc":
      "You choose 5 words for enhanced personalization. Adds your own entropy to the process. BIP-39 compliant with your personal input included.",

    // Why choose section
    "why-choose": "⚡ WHY CHOOSE SOVEREIGN SEED?",
    "benefit1-title": "FULL CONTROL",
    "benefit1-desc":
      "You're in charge. No third parties. No blind trust. Generate your seeds offline.",
    "benefit2-title": "VERIFIABLE",
    "benefit2-desc":
      "Open-source code. No black boxes. Inspect every line. Verify security yourself.",
    "benefit3-title": "PROFESSIONAL",
    "benefit3-desc":
      "BIP-39 standard. Compatible with all major wallets. Enterprise-grade solution.",

    // How it works
    "step1-title": "1️⃣ DOWNLOAD",
    "step1-desc": "Get the .zip file. Disconnect internet.",
    "step2-title": "2️⃣ GENERATE",
    "step2-desc": "Open locally. Choose 5 personal words.",
    "step3-title": "3️⃣ SECURE",
    "step3-desc": "Write down your seed phrase. Store it safely offline.",

    // Trust section
    "trusted-users": "Trusted by 2,000+ users",
    "pro-security": "Professional Security",
    "community-verified": "Community Verified",

    // CTA
    "cta-title": "🔐 READY TO SECURE YOUR CRYPTO?",
    "cta-subtitle":
      "Join thousands of users protecting their assets with Sovereign Seed.",
    "download-sovereign": "DOWNLOAD SOVEREIGN SEED",
    "get-sovereign": "⬇️ GET SOVEREIGN SEED NOW (FREE)",

    // Demo section
    "see-in-action": "⚙️ SEE IT IN ACTION",
    "try-browser": "Try the generator directly in your browser.",
    "real-security": "For real security, download the offline version.",

    // Solution section
    "professional-solution": "✓ PROFESSIONAL SOLUTION",
    "sovereign-seed-title": "SOVEREIGN SEED:",
    "enterprise-security": "ENTERPRISE-GRADE SECURITY FOR INDIVIDUALS",
    "solution-desc":
      "Generate a BIP-39 compliant 12-word seed phrase with 5 words YOU personally choose. Compatible with Bitcoin, Ethereum, XRP, Solana, and all major blockchains.",
    "feature-offline": "100% Offline Generation",
    "feature-choose": "You Choose 5 Words",
    "feature-bip39": "BIP-39 Standard",
    "feature-multi": "Multi-Blockchain Support",
    "feature-opensource": "Open Source Code",
    "feature-noads": "No Ads | No Tracking",
    "feature-languages": "English + French",
    "feature-mobile": "Mobile Compatible",
    "secure-crypto-cta": "🔐 SECURE YOUR CRYPTO → DOWNLOAD NOW",
    "demo-warning":
      "⚠️ This is a DEMO. For maximum security, use the offline version.",
    "download-offline-version": "🔒 DOWNLOAD FULL OFFLINE VERSION",

    // Social proof & CTAs
    "see-how-works": "See How It Works",
    "explore-also": "Also explore:",
    "back-to-top": "↑ Back to top ↑",

    // Testimonials
    "testimonial-title": "💬 TRUSTED BY CRYPTO USERS WORLDWIDE",
    "testimonial1-text":
      "Finally, a seed generator I can trust. Transparent code, no hidden features. Downloaded the offline version for maximum security.",
    "testimonial1-author": "- CryptoUser47",
    "testimonial2-text":
      "Being able to choose 5 of my own words gives me peace of mind. Professional solution with user control.",
    "testimonial2-author": "- SecureHodler",
    "testimonial3-text":
      "Open source, auditable, offline. Everything a serious crypto user needs. Exactly what I was looking for.",
    "testimonial3-author": "- BTCEnthusiast",

    // Pricing
    "pricing-title": "💎 CHOOSE YOUR OPTION",
    "standard-title": "🔒 STANDARD",
    "standard-price": "FREE",
    "standard-subtitle": "Professional security for free",
    "standard-feature1": "Offline seed phrase generator",
    "standard-feature2": "Full BIP-39 compliance",
    "standard-feature3": "Choose 5 personal words",
    "standard-feature4": "English + French wordlists",
    "standard-feature5": "Bitcoin, Ethereum, XRP, Solana...",
    "standard-feature6": "No ads, no tracking",
    "standard-feature7": "Open-source code on GitHub",
    "download-now": "DOWNLOAD NOW",
    "premium-title": "👑 PREMIUM SUPPORT",
    "premium-price": "DONATION",
    "premium-subtitle": "Support development",
    "premium-feature1": "Everything in Standard",
    "premium-feature2": "Priority email support",
    "premium-feature3": "Feature requests priority",
    "premium-feature4": "Exclusive updates",
    "premium-feature5": "Help fund development",
    "premium-feature6": "Name in contributors",
    "premium-feature7": "Feel good about supporting FOSS",
    "support-project": "SUPPORT THE PROJECT",

    // Links section
    "quick-links-title": "QUICK ACCESS",
    "link-features": "🔍 Features",
    "link-about": "👤 About",
    "link-news": "📰 News",

    // Final CTA
    "final-cta-title": "🔐 READY TO SECURE YOUR CRYPTO?",
    "final-cta-subtitle":
      "Join thousands of crypto users who prioritize security and control. Your seed. Your sovereignty. Your security.",
    "final-cta-download": "⬇️ DOWNLOAD SOVEREIGN SEED NOW (FREE)",
    "works-on":
      "✓ Works on Windows, Mac, Linux | ✓ Mobile-friendly | ✓ No installation required",
    "technical-details": "📖 Technical Details",

    // Footer
    "built-by": "Built by",
    "opensource-mit": "Open Source MIT License",
    "quick-links": "Quick Links",
    resources: "Resources",
    "github-repo": "GitHub Repository",
    "bip39-standard": "BIP-39 Standard",
    "security-guide": "Security Guide",
    "footer-title": "🔒 PROFESSIONAL CRYPTO SECURITY",
    "footer-how": "How It Works",
    "footer-about": "About",
    "footer-news": "News",
    "footer-donate": "Donate",
    "footer-join-community": "🏴 JOIN THE COMMUNITY",
    "footer-support": "Support",
    "footer-copyright": "Sovereign Seed © 2025 | Open Source MIT License",
    "tagline-footer": "YOUR SEED. YOUR SOVEREIGNTY. YOUR SECURITY.",
    "xcannes-desc": "Decentralized Currency Exchange",

    // Exit popup
    "popup-title": "🔒 SECURE YOUR CRYPTO",
    "popup-text-1":
      "Consider downloading our professional offline seed generator.",
    "popup-text-2": "Free, open-source, and trusted by 2,000+ users.",
    "popup-download": "🔐 DOWNLOAD FREE TOOL",
    "exit-popup-benefit":
      "🎁 <strong>Free tool:</strong> Sovereign Seed - 100% offline, BIP-39 compliant, trusted by 2,000+ users.",
    "exit-popup-decline": "Maybe later",

    // Tweets/News page
    "news-hero-title": "CRYPTO SECURITY NEWS & INSIGHTS",
    "news-hero-subtitle":
      "🌍 Crypto becomes national strategy. AI goes sovereign. Your assets deserve professional protection.",
    "news-hero-desc":
      "As governments adopt Bitcoin and deploy secure AI infrastructure, individual crypto holders need enterprise-grade security. Stay informed about digital asset protection best practices.",
    "secure-crypto-assets": "🛡️ SECURE YOUR CRYPTO ASSETS",
    "latest-insights-title": "🔐 LATEST SECURITY INSIGHTS",
    "latest-insights-subtitle": "Critical updates on the crypto-AI revolution.",
    "stay-informed-secure": "Stay informed. Stay secure.",

    // About page
    "about-badge": "🌟 THE PROJECT",
    "about-hero-title": "ABOUT<br/>SOVEREIGN SEED",
    "about-hero-subtitle": "Open-source developers. One mission.",
    "about-hero-strong": "Provide professional crypto security for everyone.",
    "mission-badge": "🎯 THE MISSION",
    "mission-title": "DIGITAL SOVEREIGNTY",
    "mission-subtitle": "IS NOT OPTIONAL",
    "mission-text1":
      "In a world where Big Tech controls your data, where governments track your transactions, and where centralized exchanges hold your keys...",
    "mission-text2": "Sovereign Seed was born from a simple belief:",
    "mission-quote":
      "\"If you don't control your seed phrase, you don't control your crypto. If you don't control your crypto, you don't control your future.\"",
    "mission-text3":
      "That's why I built a tool that lets YOU inject yourself into the generation process. Choose 5 of your own words. Make your seed uniquely yours. Break free from blind trust.",
    "creator-title": "👤 THE CREATOR",
    "creator-name": "Lucid-Empire",
    "creator-desc1":
      "A self-taught developer passionate about blockchain technology, AI, and digital sovereignty.",
    "creator-desc2":
      "After years of watching people lose their crypto to hacks, scams, and centralized failures, the decision was made to build something different. Something transparent. Offline. Sovereign.",
    "creator-desc3":
      "Sovereign Seed is a contribution to the community. It's open-source, free, and designed to give power back to the people.",
    "github-link": "GitHub",
    "xcannes-link": "XCannes.com",
    "values-title": "💎 OUR VALUES",
    "value1-title": "🔓 TRANSPARENCY",
    "value1-desc": "100% open-source code. No secrets. No backdoors.",
    "value2-title": "🛡️ SECURITY",
    "value2-desc": "Offline generation. No tracking. No data collection.",
    "value3-title": "⚡ SOVEREIGNTY",
    "value3-desc":
      "You control the process. You choose the words. You own the seed.",
    "value4-title": "🤝 COMMUNITY",
    "value4-desc": "Free forever. Built for the community, by the community.",
    "roadmap-title": "🚀 ROADMAP",
    "roadmap-current": "CURRENT",
    "roadmap-item1": "Basic BIP-39 generator",
    "roadmap-item2": "User-controlled entropy (5 words)",
    "roadmap-item3": "Multi-language support (EN/FR)",
    "roadmap-item4": "Full offline version",
    "roadmap-next": "COMING SOON",
    "roadmap-item5": "Desktop app (Electron)",
    "roadmap-item6": "Additional languages",
    "roadmap-item7": "Advanced verification features",
    "roadmap-item8": "Hardware wallet support",
    "support-title": "💪 SUPPORT THE PROJECT",
    "support-desc":
      "Sovereign Seed is free and always will be. If you find this project useful, consider supporting its development.",
    "donate-button": "☕ DONATE",
    "star-github": "⭐ STAR ON GITHUB",
    "spread-word": "📢 SPREAD THE WORD",

    // About - Tech Stack
    "built-with-title": "🛠️ BUILT WITH",
    "tech-html": "HTML5 + CSS3",
    "tech-js": "Vanilla JavaScript",
    "tech-crypto": "Web Crypto API",
    "tech-bip39": "BIP-39 Standard",
    "tech-sha": "SHA-256 Hashing",
    "tech-zero": "Zero Dependencies",
    "tech-desc":
      "No frameworks. No bloat. No tracking. Just pure, auditable code.",

    // About - Other Projects
    "other-projects-title": "🚀 OTHER PROJECTS",
    "xcannes-title": "XCannes - Decentralized Currency Exchange",
    "xcannes-desc":
      "A DEX built on the XRP Ledger for exchanging world currencies using stablecoins. Powered by XCS token for platform access.",
    "visit-xcannes": "Visit XCannes →",
    "ai-title": "Local AI Development",
    "ai-desc":
      "Building sovereign AI systems with Docker, n8n, Ollama, Qdrant, and PostgreSQL. Check the full tech stack on the main site.",
    "ai-quote":
      '"True AI sovereignty means owning your models, your data, and your privacy."',

    // About - Philosophy
    "philosophy-badge": "💭 PHILOSOPHY",
    "philosophy-title": "WHY I BUILD",
    "philosophy-text1":
      "Sovereignty isn't just about crypto. It's about data, AI, identity, and freedom.",
    "philosophy-text2": "Every tool I build follows three principles:",
    "philosophy-principle1": "1. Transparency → Open-source, auditable code",
    "philosophy-principle2":
      "2. Offline-First → No servers, no tracking, no exposure",
    "philosophy-principle3":
      "3. User Control → You own it, you run it, you decide",
    "philosophy-end":
      "If these principles resonate with you, join the community.",

    // About - CTA Section
    "about-cta-title": "🔒 READY TO TAKE CONTROL?",
    "about-cta-subtitle":
      "Download Sovereign Seed and join thousands fighting for crypto sovereignty.",
    "about-cta-button": "⬇️ DOWNLOAD SOVEREIGN SEED (FREE)",

    // Features Page
    "features-hero-badge": "⚙️ HOW IT WORKS",
    "features-hero-title": "SIMPLE.<br />SECURE.<br />SOVEREIGN.",
    "features-hero-subtitle":
      "Understanding BIP-39 seed phrases made easy.<br /><strong>No PhD required.</strong>",
    "features-steps-badge": "🎯 3 SIMPLE STEPS",
    "features-steps-title": "HOW SOVEREIGN SEED WORKS",
    "step1-number": "1️⃣",
    "step1-title": "CHOOSE 5 WORDS",
    "step1-desc":
      "Select <strong>5 words</strong> from the official BIP-39 list (2048 words). These are YOUR personal choices. Nobody else can guess them.",
    "step1-example":
      'Example: "ocean", "guitar", "storm", "freedom", "bitcoin"',
    "step2-number": "2️⃣",
    "step2-title": "WE COMPLETE TO 12",
    "step2-desc":
      "Our algorithm adds <strong>7 random words</strong> and calculates a <strong>SHA-256 checksum</strong> to create a valid 12-word BIP-39 seed phrase.",
    "step2-example": "Your 5 words + 6 random + 1 checksum = 12 words total",
    "step3-number": "3️⃣",
    "step3-title": "USE ANYWHERE",
    "step3-desc":
      "Your 12-word seed is <strong>BIP-39 compliant</strong>. Use it in any wallet: Ledger, Trezor, MetaMask, Trust Wallet, Xaman...",
    "step3-example":
      "Compatible: BTC, ETH, XRP, SOL, DOGE, and 1000+ blockchains",
    "features-security-title": "🔒 WHY IT'S SECURE",
    "features-math-title": "🎲 The Math Behind It",
    "features-math-text1": "A 12-word BIP-39 seed phrase has:",
    "features-math-combinations": "2,048¹² = 5.44 × 10³⁹ possible combinations",
    "features-math-text2":
      "That's <strong>5,444,517,870,735,015,415,413,993,718,908,291,383,296</strong> possibilities.",
    "features-math-text3":
      "Even if the world's fastest supercomputer tested <strong>1 billion combinations per second</strong>, it would take <strong>1.7 × 10²³ years</strong> to crack your seed.",
    "features-math-universe":
      "(That's trillions of times longer than the age of the universe)",
    "features-threat-title": "🔒 The ONLY Real Threat",
    "features-threat-text":
      "Your seed phrase will <strong>NEVER</strong> be cracked by brute force.<br />The only way it gets compromised is if <strong>someone steals your 12 words</strong> or you use a <strong>backdoored generator</strong>.",
    "features-threat-bottom":
      "That's why Sovereign Seed is open-source and offline.",
    "features-bip39-title": "📖 WHAT IS BIP-39?",
    "features-bip39-text1":
      "<strong>BIP-39</strong> (Bitcoin Improvement Proposal 39) is the industry standard for generating seed phrases in cryptocurrency wallets.",
    "features-bip39-how-title": "How it works:",
    "features-bip39-list1":
      "Uses a list of <strong>2,048 predefined words</strong>",
    "features-bip39-list2":
      "Each word represents <strong>11 bits of entropy</strong>",
    "features-bip39-list3":
      "12 words = <strong>132 bits</strong> (128 entropy + 4 checksum)",
    "features-bip39-list4":
      "The checksum is a <strong>SHA-256 hash</strong> that validates the seed",
    "features-bip39-list5":
      "Works across <strong>all major blockchains</strong>",
    "features-bip39-text2":
      "Every legitimate wallet uses BIP-39. It's the universal standard.",
    "features-bip39-bottom":
      "That's why Sovereign Seed is compatible everywhere.",
    "features-offline-title": "🛡️ OFFLINE = MAXIMUM SECURITY",
    "features-offline-item1-title": "No Server Requests",
    "features-offline-item1-desc": "Everything runs in your browser",
    "features-offline-item2-title": "No Internet Required",
    "features-offline-item2-desc": "Download and run offline",
    "features-offline-item3-title": "No Data Sent",
    "features-offline-item3-desc": "Zero tracking, zero exposure",
    "features-offline-item4-title": "Open Source",
    "features-offline-item4-desc": "Audit the code on GitHub",
    "features-offline-item5-title": "Web Crypto API",
    "features-offline-item5-desc": "Browser-native cryptography",
    "features-offline-item6-title": "Zero Dependencies",
    "features-offline-item6-desc": "Pure vanilla JavaScript",
    "features-offline-bottom":
      'If your device is offline and secure, your seed generation is <strong style="color: #338fdd">100% private</strong>.',
    "features-faq-title": "❓ QUICK FAQ",
    "features-faq1-q": "Can I use this for real money?",
    "features-faq1-a":
      "<strong>YES.</strong> The seed phrase generated is 100% BIP-39 compliant and works with any wallet. However, always test with small amounts first and make sure you understand how seed phrases work before using them for large sums.",
    "features-faq2-q": "Is it safer than hardware wallets?",
    "features-faq2-a":
      "Sovereign Seed generates the seed. A hardware wallet <strong>stores</strong> it securely. Use both: generate offline with Sovereign Seed, then import into your Ledger/Trezor.",
    "features-faq3-q": "Why let me choose 5 words?",
    "features-faq3-a":
      "Because it adds <strong>your personal entropy</strong> to the generation. No AI, no botnet, no hacker can replicate YOUR choices. It makes your seed uniquely yours.",
    "features-faq4-q": "Do I need to trust you?",
    "features-faq4-a":
      "<strong>NO.</strong> The code is open-source on GitHub. You can audit every line. Download the offline version and run it on an air-gapped computer. Zero trust required.",
    "features-cta-title": "🔒 READY TO GENERATE YOUR SEED?",
    "features-cta-subtitle":
      "Download Sovereign Seed and take control of your crypto security.",
    "features-cta-button": "⬇️ DOWNLOAD NOW (FREE)",

    // Tweets/News page - Complete articles
    "ai-revolution-tag": "🤖 AI REVOLUTION",
    "ai-article-title": "Sovereign AI: The Last Free Frontier",
    "ai-article-p1":
      'The future of AI is <strong>sovereign, local, and secure</strong>. NVIDIA\'s <a href="https://www.nvidia.com/en-us/products/workstations/dgx-spark/" target="_blank" rel="noopener" class="toxic-link">DGX Spark</a> proves it: <strong>1 petaFLOP desktop supercomputers</strong> running hundreds-of-billions-parameter models <em>offline</em>.',
    "ai-spec-power": "Raw Power",
    "ai-spec-memory": "Unified Memory",
    "ai-spec-size": "Desktop Size",
    "ai-insight":
      "💡 <strong>Sovereign Seed philosophy:</strong> Own your data. Own your models. Own your future. Just like AI goes local, your seed phrases must be <em>generated offline, stored offline, controlled by YOU</em>.",
    "ai-cta": "🛡️ SECURE YOUR CRYPTO PROFESSIONALLY",

    "crypto-strategy-tag": "₿ CRYPTO STRATEGY",
    "crypto-article-title":
      "Government Bitcoin Reserves: Implications for Individual Security",
    "crypto-article-p1":
      'March 2025: President Trump announces the <strong>Strategic Bitcoin Reserve</strong>—a federal stockpile of <span class="toxic-text">Bitcoin, XRP, Solana, Ethereum, and Cardano</span>. The message is clear: <strong>crypto is no longer fringe. It\'s strategic infrastructure.</strong>',
    "crypto-alert-title": "SECURITY INSIGHT:",
    "crypto-alert-text":
      "While institutions implement enterprise-grade crypto security, <em>individual users need equivalent protection</em>. Secure seed phrase management is essential.",
    "crypto-insight":
      '💡 <strong>Fact:</strong> <a href="https://www.whitehouse.gov/fact-sheets/2025/03/fact-sheet-president-donald-j-trump-establishes-the-strategic-bitcoin-reserve-and-u-s-digital-asset-stockpile/" target="_blank" rel="noopener" class="toxic-link">Official White House statement</a> confirms crypto is now <em>national security infrastructure</em>. Your personal security should match that level.',
    "crypto-cta": "🔒 GENERATE SECURE SEED PHRASE",

    "sovereignty-tag": "🔐 SOVEREIGNTY",
    "sovereignty-article-title": "Control Your Data = Control Your Future",
    "sovereignty-article-p1":
      "In the digital age, <strong>data security is paramount</strong>—and seed phrases are the keys to your crypto assets. Exchange vulnerabilities, phishing attacks, and lost credentials represent <strong>billions in crypto assets lost annually</strong>.",
    "sovereignty-stat1-value": "$3.8B",
    "sovereignty-stat1-label": "Lost in Bitcoin (est.)",
    "sovereignty-stat2-value": "20%",
    "sovereignty-stat2-label": "Of all BTC inaccessible",
    "sovereignty-stat3-value": "100%",
    "sovereignty-stat3-label": "Offline Security",
    "sovereignty-insight":
      "💡 <strong>The Sovereign Seed Difference:</strong> Generate offline. Store offline. <em>Zero trust in third parties</em>. Your seed never touches a server, never enters the cloud, never leaves your control.",
    "sovereignty-cta": "🛡️ DOWNLOAD FREE TOOL - 100% OFFLINE",

    "share-title": "📡 SHARE SECURITY KNOWLEDGE",
    "share-desc":
      "Share these insights with fellow crypto holders. Knowledge enhances security.",
    "share-facebook": "📘 Share on Facebook",
    "share-twitter": "🐦 Share on X/Twitter",

    "final-cta-title": "SECURE YOUR CRYPTO ASSETS TODAY",
    "final-cta-desc":
      "🔐 Professional-grade seed phrase generation for individual users. <strong>Download now. 100% free. 100% offline. 100% secure.</strong>",
    "downloads-label": "Downloads",
    "breaches-label": "Breaches",
    "rating-label": "Rating",
    "download-sovereign-seed": "DOWNLOAD SOVEREIGN SEED - FREE",
    "how-it-works-read": "How It Works (2 min read)",
    "guarantee-text":
      "✅ No signup • ✅ No tracking • ✅ No cloud • ✅ Open source • ✅ BIP-39 compliant",

    // Footer tweets.html
    "footer-description":
      "Professional offline seed phrase generator. Secure your crypto assets with BIP-39 compliant, open-source technology.",
    "footer-tagline-tweets":
      "🔐 <em>Your Keys. Your Security. Your Control.</em>",
    "footer-quick-access": "Quick Access",
    "footer-about-creator": "About the Creator",
    "footer-news-intel": "News & Intel",
    "footer-download-tool": "Download Tool",
    "footer-other-projects": "Other Projects",
    "footer-security-notice": "Security Notice",
    "footer-always-verify": "Always verify:",
    "footer-security-text":
      "Use Sovereign Seed only on offline devices. Never enter your seed phrase on any website. We will never ask for it.",
    "footer-copyright-tweets":
      "© 2025 Lucid-Empire | Sovereign Seed - Professional Crypto Security 🔒",
    "footer-credits-tweets":
      "Built by Lucid-Empire. Designed for trust. Secured by best practices.",
  },

  es: {
    // Navigation
    home: "Inicio",
    "how-it-works": "Cómo Funciona",
    about: "Acerca de",
    news: "Noticias",
    "download-free": "Descargar GRATIS",

    // Trust banner
    "trusted-by": "Confiado por 2,000+ usuarios",
    "offline-security":
      "100% Seguridad Sin Conexión | Código Abierto | Compatible BIP-39",

    // Hero section
    "hero-title": "TU CRIPTO.<br>TUS CLAVES.<br>TU SEGURIDAD.",
    "hero-subtitle":
      "Generador de frase semilla <strong>sin conexión</strong> de nivel profesional para usuarios cripto individuales. Genera tu frase semilla BIP-39 <strong>100% sin conexión</strong>, con <strong>5 palabras QUE TÚ eliges</strong>.",
    "download-tool": "DESCARGAR HERRAMIENTA SEGURA (GRATIS)",
    "satisfied-users": "Usuarios Satisfechos",
    "offline-no-tracking": "100% Sin Conexión | Sin Rastreo",
    "rating-opensource": "Calificación 4.9/5 | Código Abierto",

    // Security features
    "security-features": "🛡️ 3 CARACTERÍSTICAS CLAVE DE SEGURIDAD",
    "feature1-title": "CARACTERÍSTICA #1: TRANSPARENCIA DE CÓDIGO ABIERTO",
    "feature1-desc":
      "Verifique el código usted mismo. Sin vulnerabilidades ocultas. Nuestro código es 100% de código abierto en GitHub. Transparencia total. Auditoría profesional bienvenida.",
    "feature2-title": "CARACTERÍSTICA #2: GENERACIÓN SIN CONEXIÓN",
    "feature2-desc":
      "Seguridad air-gap completa. Su seed nunca toca Internet. Genere localmente. Sin comunicación con el servidor. Máxima privacidad.",
    "feature3-title": "CARACTERÍSTICA #3: ENTROPÍA CONTROLADA POR EL USUARIO",
    "feature3-desc":
      "Usted elige 5 palabras para personalización mejorada. Agrega su propia entropía al proceso. Compatible con BIP-39 con su aportación personal incluida.",

    // Why choose section
    "why-choose": "⚡ ¿POR QUÉ ELEGIR SOVEREIGN SEED?",
    "benefit1-title": "CONTROL TOTAL",
    "benefit1-desc":
      "Usted está a cargo. Sin terceros. Sin confianza ciega. Genere sus seeds sin conexión.",
    "benefit2-title": "VERIFICABLE",
    "benefit2-desc":
      "Código de código abierto. Sin cajas negras. Inspeccione cada línea. Verifique la seguridad usted mismo.",
    "benefit3-title": "PROFESIONAL",
    "benefit3-desc":
      "Estándar BIP-39. Compatible con todas las billeteras principales. Solución de nivel empresarial.",

    // How it works
    "step1-title": "1️⃣ DESCARGAR",
    "step1-desc": "Obtenga el archivo .zip. Desconecte Internet.",
    "step2-title": "2️⃣ GENERAR",
    "step2-desc": "Abra localmente. Elija 5 palabras personales.",
    "step3-title": "3️⃣ ASEGURAR",
    "step3-desc":
      "Anote su frase semilla. Guárdela de forma segura sin conexión.",

    // Trust section
    "trusted-users": "Confiado por 2,000+ usuarios",
    "pro-security": "Seguridad Profesional",
    "community-verified": "Verificado por la Comunidad",

    // CTA
    "cta-title": "🔐 ¿LISTO PARA ASEGURAR SU CRIPTO?",
    "cta-subtitle":
      "Únase a miles de usuarios que protegen sus activos con Sovereign Seed.",
    "download-sovereign": "DESCARGAR SOVEREIGN SEED",
    "get-sovereign": "⬇️ OBTENER SOVEREIGN SEED AHORA (GRATIS)",

    // Demo section
    "see-in-action": "⚙️ VÉALO EN ACCIÓN",
    "try-browser": "Pruebe el generador directamente en su navegador.",
    "real-security": "Para seguridad real, descargue la versión sin conexión.",

    // Solution section
    "professional-solution": "✓ SOLUCIÓN PROFESIONAL",
    "sovereign-seed-title": "SOVEREIGN SEED:",
    "enterprise-security": "SEGURIDAD DE NIVEL EMPRESARIAL PARA PARTICULARES",
    "solution-desc":
      "Genere una frase semilla de 12 palabras compatible con BIP-39 con 5 palabras que USTED elija personalmente. Compatible con Bitcoin, Ethereum, XRP, Solana y todas las principales blockchains.",
    "feature-offline": "100% Generación Sin Conexión",
    "feature-choose": "Usted Elige 5 Palabras",
    "feature-bip39": "Estándar BIP-39",
    "feature-multi": "Soporte Multi-Blockchain",
    "feature-opensource": "Código Abierto",
    "feature-noads": "Sin Anuncios | Sin Rastreo",
    "feature-languages": "Inglés + Francés",
    "feature-mobile": "Compatible con Móviles",
    "secure-crypto-cta": "🔐 ASEGURE SU CRIPTO → DESCARGAR AHORA",
    "demo-warning":
      "⚠️ Esto es una DEMOSTRACIÓN. Para máxima seguridad, use la versión sin conexión.",
    "download-offline-version": "🔒 DESCARGAR VERSIÓN COMPLETA SIN CONEXIÓN",

    // Social proof & CTAs
    "see-how-works": "Ver Cómo Funciona",
    "explore-also": "Explore también:",
    "back-to-top": "↑ Volver arriba ↑",

    // Testimonials
    "testimonial-title": "💬 CONFIADO POR USUARIOS CRIPTO DE TODO EL MUNDO",
    "testimonial1-text":
      "Finalmente, un generador de seed en el que puedo confiar. Código transparente, sin características ocultas. Descargué la versión sin conexión para máxima seguridad.",
    "testimonial1-author": "- CryptoUser47",
    "testimonial2-text":
      "Poder elegir 5 de mis propias palabras me da tranquilidad. Solución profesional con control del usuario.",
    "testimonial2-author": "- SecureHodler",
    "testimonial3-text":
      "Código abierto, auditable, sin conexión. Todo lo que un usuario cripto serio necesita. Exactamente lo que estaba buscando.",
    "testimonial3-author": "- BTCEnthusiast",

    // Pricing
    "pricing-title": "💎 ELIJA SU OPCIÓN",
    "standard-title": "🔒 ESTÁNDAR",
    "standard-price": "GRATIS",
    "standard-subtitle": "Seguridad profesional gratuita",
    "standard-feature1": "Generador de frase semilla sin conexión",
    "standard-feature2": "Cumplimiento completo de BIP-39",
    "standard-feature3": "Elija 5 palabras personales",
    "standard-feature4": "Listas de palabras inglés + francés",
    "standard-feature5": "Bitcoin, Ethereum, XRP, Solana...",
    "standard-feature6": "Sin anuncios, sin rastreo",
    "standard-feature7": "Código abierto en GitHub",
    "download-now": "DESCARGAR AHORA",
    "premium-title": "👑 SOPORTE PREMIUM",
    "premium-price": "DONACIÓN",
    "premium-subtitle": "Apoye el desarrollo",
    "premium-feature1": "Todo lo que está en Estándar",
    "premium-feature2": "Soporte por email prioritario",
    "premium-feature3": "Prioridad en solicitudes de funciones",
    "premium-feature4": "Actualizaciones exclusivas",
    "premium-feature5": "Ayude a financiar el desarrollo",
    "premium-feature6": "Nombre en los colaboradores",
    "premium-feature7": "Siéntase bien apoyando FOSS",
    "support-project": "APOYAR EL PROYECTO",

    // Links section
    "quick-links-title": "ACCESO RÁPIDO",
    "link-features": "🔍 Características",
    "link-about": "👤 Acerca de",
    "link-news": "📰 Noticias",

    // Final CTA
    "final-cta-title": "🔐 ¿LISTO PARA ASEGURAR SU CRIPTO?",
    "final-cta-subtitle":
      "Únase a miles de usuarios cripto que priorizan la seguridad y el control. Su seed. Su soberanía. Su seguridad.",
    "final-cta-download": "⬇️ DESCARGAR SOVEREIGN SEED AHORA (GRATIS)",
    "works-on":
      "✓ Funciona en Windows, Mac, Linux | ✓ Compatible con móviles | ✓ No requiere instalación",
    "technical-details": "📖 Detalles Técnicos",

    // Footer
    "built-by": "Creado por",
    "opensource-mit": "Licencia MIT de Código Abierto",
    "quick-links": "Enlaces Rápidos",
    resources: "Recursos",
    "github-repo": "Repositorio GitHub",
    "bip39-standard": "Estándar BIP-39",
    "security-guide": "Guía de Seguridad",
    "footer-title": "🔒 SEGURIDAD CRIPTO PROFESIONAL",
    "footer-how": "Cómo Funciona",
    "footer-about": "Acerca de",
    "footer-news": "Noticias",
    "footer-donate": "Donar",
    "footer-join-community": "🏴 ÚNETE A LA COMUNIDAD",
    "footer-support": "Apoyar",
    "footer-copyright":
      "Sovereign Seed © 2025 | Licencia MIT de Código Abierto",
    "tagline-footer": "SUS CLAVES. SU SOBERANÍA. SU SEGURIDAD.",
    "xcannes-desc": "Intercambio Descentralizado de Divisas",

    // Exit popup
    "popup-title": "🔒 ASEGURE SU CRIPTO",
    "popup-text-1":
      "Considere descargar nuestro generador de seed profesional sin conexión.",
    "popup-text-2":
      "Gratuito, de código abierto y confiado por 2,000+ usuarios.",
    "popup-download": "🔐 DESCARGAR HERRAMIENTA GRATUITA",
    "exit-popup-benefit":
      "🎁 <strong>Herramienta gratuita:</strong> Sovereign Seed - 100% sin conexión, compatible con BIP-39, confiado por 2,000+ usuarios.",
    "exit-popup-decline": "Tal vez más tarde",

    // Tweets/News page
    "news-hero-title": "NOTICIAS Y ANÁLISIS DE SEGURIDAD CRIPTO",
    "news-hero-subtitle":
      "🌍 La cripto se convierte en estrategia nacional. La IA se vuelve soberana. Sus activos merecen protección profesional.",
    "news-hero-desc":
      "A medida que los gobiernos adoptan Bitcoin y despliegan infraestructura IA segura, los titulares individuales de cripto necesitan seguridad de nivel empresarial. Manténgase informado sobre las mejores prácticas de protección de activos digitales.",
    "secure-crypto-assets": "🛡️ ASEGURE SUS ACTIVOS CRIPTO",
    "latest-insights-title": "🔐 ÚLTIMOS ANÁLISIS DE SEGURIDAD",
    "latest-insights-subtitle":
      "Actualizaciones críticas sobre la revolución cripto-IA.",
    "stay-informed-secure": "Manténgase informado. Manténgase seguro.",

    // About page
    "about-badge": "🌟 EL PROYECTO",
    "about-hero-title": "ACERCA DE<br/>SOVEREIGN SEED",
    "about-hero-subtitle": "Desarrolladores de código abierto. Una misión.",
    "about-hero-strong":
      "Proporcionar seguridad cripto profesional para todos.",
    "mission-badge": "🎯 LA MISIÓN",
    "mission-title": "LA SOBERANÍA DIGITAL",
    "mission-subtitle": "NO ES OPCIONAL",
    "mission-text1":
      "En un mundo donde las Big Tech controlan sus datos, donde los gobiernos rastrean sus transacciones y donde los intercambios centralizados tienen sus claves...",
    "mission-text2": "Sovereign Seed nació de una creencia simple:",
    "mission-quote":
      '"Si no controla su frase semilla, no controla su cripto. Si no controla su cripto, no controla su futuro."',
    "mission-text3":
      "Por eso construí una herramienta que le permite inyectarse en el proceso de generación. Elija 5 de sus propias palabras. Haga su seed únicamente suyo. Libérese de la confianza ciega.",
    "creator-title": "👤 EL CREADOR",
    "creator-name": "Lucid-Empire",
    "creator-desc1":
      "Un desarrollador autodidacta apasionado por la tecnología blockchain, la IA y la soberanía digital.",
    "creator-desc2":
      "Después de años de ver a la gente perder sus criptos por hacks, estafas y fallas centralizadas, se tomó la decisión de construir algo diferente. Algo transparente. Sin conexión. Soberano.",
    "creator-desc3":
      "Sovereign Seed es una contribución a la comunidad. Es de código abierto, gratuito y diseñado para devolver el poder a las personas.",
    "github-link": "GitHub",
    "xcannes-link": "XCannes.com",
    "values-title": "💎 NUESTROS VALORES",
    "value1-title": "🔓 TRANSPARENCIA",
    "value1-desc":
      "Código 100% de código abierto. Sin secretos. Sin puertas traseras.",
    "value2-title": "🛡️ SEGURIDAD",
    "value2-desc":
      "Generación sin conexión. Sin rastreo. Sin recopilación de datos.",
    "value3-title": "⚡ SOBERANÍA",
    "value3-desc":
      "Usted controla el proceso. Usted elige las palabras. Usted posee la seed.",
    "value4-title": "🤝 COMUNIDAD",
    "value4-desc":
      "Gratis para siempre. Construido para la comunidad, por la comunidad.",
    "roadmap-title": "🚀 HOJA DE RUTA",
    "roadmap-current": "ACTUAL",
    "roadmap-item1": "Generador BIP-39 básico",
    "roadmap-item2": "Entropía controlada por el usuario (5 palabras)",
    "roadmap-item3": "Soporte multiidioma (EN/FR)",
    "roadmap-item4": "Versión sin conexión completa",
    "roadmap-next": "PRÓXIMAMENTE",
    "roadmap-item5": "Aplicación de escritorio (Electron)",
    "roadmap-item6": "Idiomas adicionales",
    "roadmap-item7": "Funciones de verificación avanzadas",
    "roadmap-item8": "Soporte de billetera de hardware",
    "support-title": "💪 APOYAR EL PROYECTO",
    "support-desc":
      "Sovereign Seed es gratuito y siempre lo será. Si encuentra este proyecto útil, considere apoyar su desarrollo.",
    "donate-button": "☕ DONAR",
    "star-github": "⭐ ESTRELLA EN GITHUB",
    "spread-word": "📢 CORRA LA VOZ",

    // About - Tech Stack
    "built-with-title": "🛠️ CONSTRUIDO CON",
    "tech-html": "HTML5 + CSS3",
    "tech-js": "JavaScript Vanilla",
    "tech-crypto": "Web Crypto API",
    "tech-bip39": "Estándar BIP-39",
    "tech-sha": "Hashing SHA-256",
    "tech-zero": "Cero Dependencias",
    "tech-desc":
      "Sin frameworks. Sin exceso. Sin rastreo. Solo código puro y auditable.",

    // About - Other Projects
    "other-projects-title": "🚀 OTROS PROYECTOS",
    "xcannes-title": "XCannes - Intercambio Descentralizado de Divisas",
    "xcannes-desc":
      "Un DEX construido en el XRP Ledger para intercambiar divisas mundiales usando stablecoins. Impulsado por el token XCS para el acceso a la plataforma.",
    "visit-xcannes": "Visitar XCannes →",
    "ai-title": "Desarrollo de IA Local",
    "ai-desc":
      "Construcción de sistemas de IA soberanos con Docker, n8n, Ollama, Qdrant y PostgreSQL. Consulte la pila tecnológica completa en el sitio principal.",
    "ai-quote":
      '"La verdadera soberanía de IA significa poseer sus modelos, sus datos y su privacidad."',

    // About - Philosophy
    "philosophy-badge": "💭 FILOSOFÍA",
    "philosophy-title": "POR QUÉ CONSTRUYO",
    "philosophy-text1":
      "La soberanía no se trata solo de cripto. Se trata de datos, IA, identidad y libertad.",
    "philosophy-text2": "Cada herramienta que construyo sigue tres principios:",
    "philosophy-principle1": "1. Transparencia → Código abierto, auditable",
    "philosophy-principle2":
      "2. Sin conexión primero → Sin servidores, sin seguimiento, sin exposición",
    "philosophy-principle3":
      "3. Control del usuario → Usted lo posee, lo ejecuta, decide",
    "philosophy-end":
      "Si estos principios resuenan contigo, únete a la comunidad.",

    // About - CTA Section
    "about-cta-title": "🔒 ¿LISTO PARA TOMAR EL CONTROL?",
    "about-cta-subtitle":
      "Descargue Sovereign Seed y únase a miles que luchan por la soberanía cripto.",
    "about-cta-button": "⬇️ DESCARGAR SOVEREIGN SEED (GRATIS)",

    // Features Page
    "features-hero-badge": "⚙️ CÓMO FUNCIONA",
    "features-hero-title": "SIMPLE.<br />SEGURO.<br />SOBERANO.",
    "features-hero-subtitle":
      "Comprender las frases semilla BIP-39 es fácil.<br /><strong>No se requiere doctorado.</strong>",
    "features-steps-badge": "🎯 3 PASOS SIMPLES",
    "features-steps-title": "CÓMO FUNCIONA SOVEREIGN SEED",
    "step1-number": "1️⃣",
    "step1-title": "ELIGE 5 PALABRAS",
    "step1-desc":
      "Seleccione <strong>5 palabras</strong> de la lista oficial BIP-39 (2048 palabras). Estas son SUS elecciones personales. Nadie más puede adivinarlas.",
    "step1-example":
      'Ejemplo: "océano", "guitarra", "tormenta", "libertad", "bitcoin"',
    "step2-number": "2️⃣",
    "step2-title": "COMPLETAMOS A 12",
    "step2-desc":
      "Nuestro algoritmo agrega <strong>7 palabras aleatorias</strong> y calcula una <strong>suma de verificación SHA-256</strong> para crear una frase semilla BIP-39 válida de 12 palabras.",
    "step2-example":
      "Sus 5 palabras + 6 aleatorias + 1 suma de verificación = 12 palabras en total",
    "step3-number": "3️⃣",
    "step3-title": "USAR EN CUALQUIER LUGAR",
    "step3-desc":
      "Su semilla de 12 palabras es <strong>compatible con BIP-39</strong>. Úsela en cualquier billetera: Ledger, Trezor, MetaMask, Trust Wallet, Xaman...",
    "step3-example":
      "Compatible: BTC, ETH, XRP, SOL, DOGE, y más de 1000 blockchains",
    "features-security-title": "🔒 POR QUÉ ES SEGURO",
    "features-math-title": "🎲 Las Matemáticas Detrás",
    "features-math-text1": "Una frase semilla BIP-39 de 12 palabras tiene:",
    "features-math-combinations":
      "2,048¹² = 5.44 × 10³⁹ combinaciones posibles",
    "features-math-text2":
      "Eso es <strong>5,444,517,870,735,015,415,413,993,718,908,291,383,296</strong> posibilidades.",
    "features-math-text3":
      "Incluso si la supercomputadora más rápida del mundo probara <strong>mil millones de combinaciones por segundo</strong>, tomaría <strong>1.7 × 10²³ años</strong> descifrar su semilla.",
    "features-math-universe":
      "(Eso es billones de veces más largo que la edad del universo)",
    "features-threat-title": "🔒 La ÚNICA Amenaza Real",
    "features-threat-text":
      "Su frase semilla <strong>NUNCA</strong> será descifrada por fuerza bruta.<br />La única forma de comprometerla es si <strong>alguien roba sus 12 palabras</strong> o usa un <strong>generador con puerta trasera</strong>.",
    "features-threat-bottom":
      "Por eso Sovereign Seed es de código abierto y sin conexión.",
    "features-bip39-title": "📖 ¿QUÉ ES BIP-39?",
    "features-bip39-text1":
      "<strong>BIP-39</strong> (Bitcoin Improvement Proposal 39) es el estándar de la industria para generar frases semilla en billeteras de criptomonedas.",
    "features-bip39-how-title": "Cómo funciona:",
    "features-bip39-list1":
      "Usa una lista de <strong>2,048 palabras predefinidas</strong>",
    "features-bip39-list2":
      "Cada palabra representa <strong>11 bits de entropía</strong>",
    "features-bip39-list3":
      "12 palabras = <strong>132 bits</strong> (128 entropía + 4 suma de verificación)",
    "features-bip39-list4":
      "La suma de verificación es un <strong>hash SHA-256</strong> que valida la semilla",
    "features-bip39-list5":
      "Funciona en <strong>todas las principales blockchains</strong>",
    "features-bip39-text2":
      "Todas las billeteras legítimas usan BIP-39. Es el estándar universal.",
    "features-bip39-bottom":
      "Por eso Sovereign Seed es compatible en todas partes.",
    "features-offline-title": "🛡️ SIN CONEXIÓN = SEGURIDAD MÁXIMA",
    "features-offline-item1-title": "Sin Solicitudes al Servidor",
    "features-offline-item1-desc": "Todo se ejecuta en su navegador",
    "features-offline-item2-title": "Internet No Requerido",
    "features-offline-item2-desc": "Descargar y ejecutar sin conexión",
    "features-offline-item3-title": "Sin Datos Enviados",
    "features-offline-item3-desc": "Cero seguimiento, cero exposición",
    "features-offline-item4-title": "Código Abierto",
    "features-offline-item4-desc": "Auditar el código en GitHub",
    "features-offline-item5-title": "API Web Crypto",
    "features-offline-item5-desc": "Criptografía nativa del navegador",
    "features-offline-item6-title": "Cero Dependencias",
    "features-offline-item6-desc": "JavaScript puro y vanilla",
    "features-offline-bottom":
      'Si su dispositivo está sin conexión y seguro, su generación de semilla es <strong style="color: #338fdd">100% privada</strong>.',
    "features-faq-title": "❓ PREGUNTAS FRECUENTES",
    "features-faq1-q": "¿Puedo usar esto para dinero real?",
    "features-faq1-a":
      "<strong>SÍ.</strong> La frase semilla generada es 100% compatible con BIP-39 y funciona con cualquier billetera. Sin embargo, siempre pruebe con pequeñas cantidades primero y asegúrese de comprender cómo funcionan las frases semilla antes de usarlas para grandes sumas.",
    "features-faq2-q": "¿Es más seguro que las billeteras de hardware?",
    "features-faq2-a":
      "Sovereign Seed genera la semilla. Una billetera de hardware la <strong>almacena</strong> de forma segura. Use ambos: genere sin conexión con Sovereign Seed, luego importe en su Ledger/Trezor.",
    "features-faq3-q": "¿Por qué dejarme elegir 5 palabras?",
    "features-faq3-a":
      "Porque agrega <strong>su entropía personal</strong> a la generación. Ninguna IA, ningún botnet, ningún hacker puede replicar SUS elecciones. Hace que su semilla sea únicamente suya.",
    "features-faq4-q": "¿Necesito confiar en usted?",
    "features-faq4-a":
      "<strong>NO.</strong> El código es de código abierto en GitHub. Puede auditar cada línea. Descargue la versión sin conexión y ejecútela en una computadora aislada. Cero confianza requerida.",
    "features-cta-title": "🔒 ¿LISTO PARA GENERAR SU SEMILLA?",
    "features-cta-subtitle":
      "Descargue Sovereign Seed y tome el control de su seguridad cripto.",
    "features-cta-button": "⬇️ DESCARGAR AHORA (GRATIS)",

    // Tweets/News page - Artículos completos
    "ai-revolution-tag": "🤖 REVOLUCIÓN IA",
    "ai-article-title": "IA Soberana: La Última Frontera Libre",
    "ai-article-p1":
      'El futuro de la IA es <strong>soberano, local y seguro</strong>. El <a href="https://www.nvidia.com/en-us/products/workstations/dgx-spark/" target="_blank" rel="noopener" class="toxic-link">DGX Spark</a> de NVIDIA lo demuestra: <strong>supercomputadoras de escritorio de 1 petaFLOP</strong> ejecutando modelos de cientos de miles de millones de parámetros <em>sin conexión</em>.',
    "ai-spec-power": "Potencia Bruta",
    "ai-spec-memory": "Memoria Unificada",
    "ai-spec-size": "Tamaño Escritorio",
    "ai-insight":
      "💡 <strong>Filosofía Sovereign Seed:</strong> Posea sus datos. Posea sus modelos. Posea su futuro. Así como la IA se vuelve local, sus frases semilla deben ser <em>generadas sin conexión, almacenadas sin conexión, controladas por USTED</em>.",
    "ai-cta": "🛡️ ASEGURE SUS CRIPTOS PROFESIONALMENTE",

    "crypto-strategy-tag": "₿ ESTRATEGIA CRIPTO",
    "crypto-article-title":
      "Reservas Bitcoin Gubernamentales: Implicaciones para la Seguridad Individual",
    "crypto-article-p1":
      'Marzo 2025: El Presidente Trump anuncia la <strong>Reserva Estratégica Bitcoin</strong>—un stock federal de <span class="toxic-text">Bitcoin, XRP, Solana, Ethereum y Cardano</span>. El mensaje es claro: <strong>la cripto ya no es marginal. Es infraestructura estratégica.</strong>',
    "crypto-alert-title": "ANÁLISIS DE SEGURIDAD:",
    "crypto-alert-text":
      "Mientras las instituciones implementan seguridad cripto de nivel empresarial, <em>los usuarios individuales necesitan protección equivalente</em>. La gestión segura de frases semilla es esencial.",
    "crypto-insight":
      '💡 <strong>Hecho:</strong> <a href="https://www.whitehouse.gov/fact-sheets/2025/03/fact-sheet-president-donald-j-trump-establishes-the-strategic-bitcoin-reserve-and-u-s-digital-asset-stockpile/" target="_blank" rel="noopener" class="toxic-link">Declaración oficial de la Casa Blanca</a> confirma que la cripto ahora es <em>infraestructura de seguridad nacional</em>. Su seguridad personal debe estar a ese nivel.',
    "crypto-cta": "🔒 GENERAR FRASE SEMILLA SEGURA",

    "sovereignty-tag": "🔐 SOBERANÍA",
    "sovereignty-article-title": "Controle Sus Datos = Controle Su Futuro",
    "sovereignty-article-p1":
      "En la era digital, <strong>la seguridad de los datos es primordial</strong>—y las frases semilla son las llaves de sus activos cripto. Las vulnerabilidades de los exchanges, los ataques de phishing y las credenciales perdidas representan <strong>miles de millones en activos cripto perdidos anualmente</strong>.",
    "sovereignty-stat1-value": "$3.8B",
    "sovereignty-stat1-label": "Perdidos en Bitcoin (est.)",
    "sovereignty-stat2-value": "20%",
    "sovereignty-stat2-label": "De todos los BTC inaccesibles",
    "sovereignty-stat3-value": "100%",
    "sovereignty-stat3-label": "Seguridad Sin Conexión",
    "sovereignty-insight":
      "💡 <strong>La Diferencia Sovereign Seed:</strong> Genere sin conexión. Almacene sin conexión. <em>Cero confianza en terceros</em>. Su semilla nunca toca un servidor, nunca entra en la nube, nunca sale de su control.",
    "sovereignty-cta": "🛡️ DESCARGAR HERRAMIENTA GRATIS - 100% SIN CONEXIÓN",

    "share-title": "📡 COMPARTIR CONOCIMIENTOS DE SEGURIDAD",
    "share-desc":
      "Comparta estos análisis con otros tenedores de cripto. El conocimiento mejora la seguridad.",
    "share-facebook": "📘 Compartir en Facebook",
    "share-twitter": "🐦 Compartir en X/Twitter",

    "final-cta-title": "ASEGURE SUS ACTIVOS CRIPTO HOY",
    "final-cta-desc":
      "🔐 Generación de frase semilla de nivel profesional para usuarios individuales. <strong>Descargue ahora. 100% gratis. 100% sin conexión. 100% seguro.</strong>",
    "downloads-label": "Descargas",
    "breaches-label": "Violaciones",
    "rating-label": "Calificación",
    "download-sovereign-seed": "DESCARGAR SOVEREIGN SEED - GRATIS",
    "how-it-works-read": "Cómo Funciona (2 min de lectura)",
    "guarantee-text":
      "✅ Sin registro • ✅ Sin seguimiento • ✅ Sin nube • ✅ Código abierto • ✅ Compatible BIP-39",

    // Footer tweets.html
    "footer-description":
      "Generador de frase semilla sin conexión profesional. Asegure sus activos cripto con tecnología de código abierto compatible con BIP-39.",
    "footer-tagline-tweets":
      "🔐 <em>Tus Claves. Tu Seguridad. Tu Control.</em>",
    "footer-quick-access": "Acceso Rápido",
    "footer-about-creator": "Acerca del Creador",
    "footer-news-intel": "Noticias y Análisis",
    "footer-download-tool": "Descargar Herramienta",
    "footer-other-projects": "Otros Proyectos",
    "footer-security-notice": "Aviso de Seguridad",
    "footer-always-verify": "Siempre verifique:",
    "footer-security-text":
      "Use Sovereign Seed solo en dispositivos sin conexión. Nunca ingrese su frase semilla en ningún sitio web. Nunca se la pediremos.",
    "footer-copyright-tweets":
      "© 2025 Lucid-Empire | Sovereign Seed - Seguridad Cripto Profesional 🔒",
    "footer-credits-tweets":
      "Creado por Lucid-Empire. Diseñado para la confianza. Asegurado con las mejores prácticas.",
  },
};

let currentLanguage = "en"; // Langue par défaut

// Détecter le pays par IP et définir la langue
async function detectCountryAndSetLanguage() {
  try {
    const response = await fetch(
      "http://ip-api.com/json/?fields=countryCode,country"
    );
    const data = await response.json();
    const country = data.countryCode;

    console.log("🌍 Pays détecté:", data.country, "(" + country + ")");

    // Pays francophones
    if (
      [
        "FR",
        "BE",
        "CH",
        "CA",
        "MC",
        "LU",
        "CI",
        "SN",
        "ML",
        "BF",
        "NE",
        "TG",
        "BJ",
        "GN",
        "TD",
        "RW",
        "BI",
        "CD",
        "CG",
        "GA",
        "CM",
        "CF",
        "MG",
        "KM",
        "DJ",
        "SC",
        "MU",
        "VU",
        "HT",
      ].includes(country)
    ) {
      setLanguage("fr");
    }
    // Pays hispanophones
    else if (
      [
        "ES",
        "MX",
        "AR",
        "CO",
        "PE",
        "VE",
        "CL",
        "EC",
        "GT",
        "CU",
        "BO",
        "DO",
        "HN",
        "PY",
        "SV",
        "NI",
        "CR",
        "PA",
        "UY",
        "GQ",
      ].includes(country)
    ) {
      setLanguage("es");
    }
    // Anglais par défaut
    else {
      setLanguage("en");
    }
  } catch (error) {
    console.log(
      "⚠️ Détection IP échouée, utilisation de la langue du navigateur"
    );
    detectBrowserLanguage();
  }
}

// Fallback: détecter la langue du navigateur
function detectBrowserLanguage() {
  const browserLang = (navigator.language || navigator.userLanguage)
    .substring(0, 2)
    .toLowerCase();

  if (browserLang === "fr") {
    setLanguage("fr");
  } else if (browserLang === "es") {
    setLanguage("es");
  } else {
    setLanguage("en");
  }
}

// Changer la langue
function setLanguage(lang) {
  if (!translations[lang]) {
    console.error("Langue non supportée:", lang);
    return;
  }

  currentLanguage = lang;
  localStorage.setItem("sovereignSeedLanguage", lang);
  document.documentElement.lang = lang;

  // Appliquer les traductions
  applyTranslations();

  // Mettre à jour les boutons de langue
  updateLanguageButtons();

  console.log("✅ Langue définie:", lang.toUpperCase());
}

// Appliquer les traductions à la page
function applyTranslations() {
  const t = translations[currentLanguage];

  // Traduire tous les éléments avec data-i18n
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (t[key]) {
      element.innerHTML = t[key];
    }
  });
}

// Mettre à jour l'apparence des boutons de langue
function updateLanguageButtons() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const btnLang = btn.getAttribute("data-lang");
    if (btnLang === currentLanguage) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// Initialiser au chargement de la page
window.addEventListener("DOMContentLoaded", () => {
  // Vérifier si une langue a été sauvegardée
  const savedLang = localStorage.getItem("sovereignSeedLanguage");

  if (savedLang && translations[savedLang]) {
    setLanguage(savedLang);
  } else {
    detectCountryAndSetLanguage();
  }

  // Ajouter les event listeners aux boutons de langue
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      setLanguage(lang);
    });
  });
});

// ====================
// SMOOTH SCROLL
// ====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ====================
// CTA BUTTON TRACKING
// ====================
const ctaButtons = document.querySelectorAll(".cta-weapon, .pricing-cta");

ctaButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Subtle click feedback
    button.style.transform = "translateY(-2px)";
    setTimeout(() => {
      button.style.transform = "translateY(0)";
    }, 150);

    // Track download attempt
    console.log("CTA clicked:", button.textContent);

    // Increase local counter
    const currentCount = parseInt(
      localStorage.getItem("localDownloads") || "0"
    );
    localStorage.setItem("localDownloads", (currentCount + 1).toString());

    // Optional: send to analytics
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', 'download_click', {
    //         'button_text': button.textContent
    //     });
    // }
  });
});

// ====================
// CARDS ANIMATION ON SCROLL
// ====================
const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "0";
      entry.target.style.transform = "translateY(30px)";

      setTimeout(() => {
        entry.target.style.transition = "all 0.6s ease";
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }, 100);

      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all cards
document
  .querySelectorAll(".threat-card, .testimonial-card, .pricing-card")
  .forEach((card) => {
    observer.observe(card);
  });

// ====================
// EXIT INTENT POPUP (Softer approach)
// ====================
let exitPopupShown = false;

document.addEventListener("mouseleave", (e) => {
  // Trigger when mouse leaves from the top (trying to close tab/window)
  if (e.clientY < 0 && !exitPopupShown) {
    showExitPopup();
  }
});

function showExitPopup() {
  const popup = document.getElementById("exitPopup");
  if (popup) {
    popup.classList.add("active");
    exitPopupShown = true;

    // Track in localStorage to avoid showing again
    localStorage.setItem("sovereignSeedExitPopupShown", "true");
  }
}

function closeExitPopup() {
  const popup = document.getElementById("exitPopup");
  if (popup) {
    popup.classList.remove("active");
  }
}

// Check if popup was already shown (don't show again in same session)
if (localStorage.getItem("sovereignSeedExitPopupShown")) {
  exitPopupShown = true;
}

// Close popup when clicking outside
document.addEventListener("click", (e) => {
  const popup = document.getElementById("exitPopup");
  if (popup && e.target === popup) {
    closeExitPopup();
  }
});

// ====================
// SUBTLE PARALLAX EFFECT
// ====================
let scrollPosition = 0;

window.addEventListener("scroll", () => {
  scrollPosition = window.pageYOffset;

  const hero = document.querySelector(".hero-apocalypse");
  if (hero && scrollPosition < window.innerHeight) {
    hero.style.transform = `translateY(${scrollPosition * 0.15}px)`;
  }
});

// ====================
// PREVENT POPUP BLOCKING
// ====================
document.querySelectorAll("a[download]").forEach((link) => {
  link.addEventListener("click", (e) => {
    // Ensure download works properly
    console.log("Downloading:", link.getAttribute("href"));
  });
});

// ====================
// PAGE VISIBILITY
// ====================
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    console.log("Page hidden");
  } else {
    console.log("Page visible");
  }
});

// ====================
// LOADING COMPLETE
// ====================
console.log("� Sovereign Seed - Professional security tool loaded");
