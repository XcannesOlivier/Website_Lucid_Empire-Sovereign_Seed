# Sovereign Seed - Générateur de Seed Phrase BIP-39

![Version](https://img.shields.io/badge/version-1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

> **Générateur de Seed Phrase sécurisé, personnalisé et souverain**
>
> Créez vos propres phrases de récupération BIP-39 en choisissant 5 mots vous-même, puis complétez automatiquement vers une phrase valide de 12 mots compatible avec Bitcoin, Ethereum, XRP, Solana, et plus encore.

---

## 🌟 Caractéristiques

- ✅ **Souveraineté** - Vous choisissez 5 mots personnels
- ✅ **Sécurité** - Standard BIP-39 officiel
- ✅ **Multi-blockchain** - Bitcoin, Ethereum, XRP, Solana, Dogecoin...
- ✅ **Multilingue** - Anglais et Français
- ✅ **Offline** - Fonctionne hors ligne
- ✅ **Open Source** - Code auditable publiquement
- ✅ **Responsive** - Compatible mobile et desktop

---

## 🚀 Démarrage Rapide

### Méthode 1 : En Ligne (HTTPS uniquement)

1. Visitez le site web hébergé
2. Choisissez 5 mots dans la liste BIP-39
3. Cliquez sur "Complete to 12 words"
4. Votre seed phrase est générée !

⚠️ **Important** : Pour des raisons de sécurité, le générateur ne fonctionne que sur HTTPS, pas sur HTTP.

### Méthode 2 : Offline (Recommandé pour la production)

1. Téléchargez la version offline : `generator-seed-one-shot.zip`
2. Extrayez le fichier ZIP
3. Ouvrez `index.html` dans votre navigateur
4. Utilisez le générateur sans connexion internet

---

## 📁 Structure du Projet

```
website-Sovereign-Seed/
├── index.html              # Page d'accueil
├── About.html              # À propos et projets
├── Features.html           # Explication technique BIP-39
├── tweets.html             # Actualités crypto/IA
├── styles.css              # Styles principaux
├── school.css              # Styles Holberton
├── behavior.js             # Interactions JavaScript
├── generator-seed/         # Générateur en ligne
│   ├── index.html
│   ├── css/style.css
│   ├── js/
│   │   ├── main.js        # Logique du générateur
│   │   └── bip39.js       # Fonctions cryptographiques
│   └── wordlists/
│       ├── english.js     # 2048 mots anglais BIP-39
│       └── french.js      # 2048 mots français BIP-39
├── generator-seed-one-shot/ # Version offline téléchargeable
├── sovereign-seed-offline/  # Autre version offline
├── img/                    # Images et ressources
├── downloads/              # Fichiers téléchargeables
└── README.md               # Ce fichier
```

---

## 🔒 Sécurité

### Génération Locale

Toutes les opérations cryptographiques se font **dans votre navigateur**. Aucune donnée n'est envoyée sur internet.

### Standard BIP-39

Utilise le standard officiel [BIP-39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) reconnu par l'industrie crypto.

### Comment ça marche ?

1. **Vous choisissez 5 mots** → 55 bits d'entropie
2. **Le système ajoute 73 bits aléatoires** → Total : 128 bits
3. **Calcul du checksum** → Hash SHA-256 (4 bits)
4. **Conversion en 12 mots** → 132 bits ÷ 11 bits/mot = 12 mots

**Résultat** : Une seed phrase BIP-39 valide avec votre touche personnelle unique.

---

## 🌐 Compatibilité

### Navigateurs

| Navigateur | Version | Support    |
| ---------- | ------- | ---------- |
| Chrome     | 90+     | ✅ Complet |
| Firefox    | 88+     | ✅ Complet |
| Safari     | 14+     | ✅ Complet |
| Edge       | 90+     | ✅ Complet |

Nécessite le support de **Web Crypto API**.

### Blockchains

- Bitcoin (BTC)
- Ethereum (ETH)
- XRP (Ripple)
- Solana (SOL)
- Dogecoin (DOGE)
- Dash (DASH)
- Et beaucoup d'autres...

---

## 📖 Documentation Technique

### Architecture

**Frontend uniquement** - HTML5 + CSS3 + Vanilla JavaScript

**Pas de backend** - Tout se passe côté client

**Cryptographie** - Web Crypto API (SHA-256)

### Fichiers Principaux

#### `generator-seed/js/main.js`

- Gestion de l'interface utilisateur
- Sélection des mots
- Appels aux fonctions BIP-39

#### `generator-seed/js/bip39.js`

- Génération de la seed phrase
- Calcul du checksum SHA-256
- Validation BIP-39

#### `generator-seed/wordlists/*.js`

- Listes officielles BIP-39 de 2048 mots
- Anglais et Français

---

## 🛠️ Installation sur Hébergement Web

### Sur OVH Mutualisé (ou similaire)

1. **Téléchargez tous les fichiers du projet**

2. **Uploadez via FTP** (FileZilla, WinSCP, etc.)

   ```
   Serveur FTP : ftp.votredomaine.com
   Utilisateur : votre-login-ovh
   Mot de passe : votre-mot-de-passe
   ```

3. **Copiez les fichiers** dans le dossier `www` ou `public_html`

4. **Permissions** (chmod)

   - Fichiers HTML/CSS/JS : 644
   - Dossiers : 755

5. **Testez** : `https://votredomaine.com`

⚠️ **HTTPS obligatoire** : Configurez un certificat SSL (Let's Encrypt gratuit sur OVH)

---

## 🧪 Vérification de votre Seed

Vous pouvez vérifier votre seed phrase générée avec des outils reconnus :

- **[Ian Coleman's BIP39 Tool](https://iancoleman.io/bip39/)** (version offline disponible)
- **[Coinplate Recoverer](https://getcoinplate.com/bip39-seed-phrase-mnemonics-generator-offline-online-tool/)** (offline recommandé)
- **[OneKey BIP39](https://bip39.onekey.so/)** (en ligne)

⚠️ **Important** : Utilisez toujours les versions offline pour des seeds phrases réelles !

---

## 📱 Utilisation Mobile

### Sur iOS/Android

1. Téléchargez un éditeur HTML gratuit :

   - **iOS** : Buffer Editor, Textastic
   - **Android** : WebCode, Acode

2. Importez le dossier `generator-seed-one-shot`

3. Ouvrez `index.html` dans l'éditeur

4. Lancez le générateur (même hors ligne)

---

## 🎓 Pour Holberton School

Ce projet a été créé dans le cadre du test d'admission à **Holberton School**.

### Compétences Démontrées

- ✅ **HTML5 sémantique** - Structure propre et accessible
- ✅ **CSS3 moderne** - Responsive design, animations
- ✅ **JavaScript ES6+** - Programmation asynchrone, Web Crypto API
- ✅ **Cryptographie** - Implémentation BIP-39, SHA-256
- ✅ **UX/UI Design** - Interface intuitive
- ✅ **Documentation** - README complet, code commenté
- ✅ **Sécurité** - Bonnes pratiques cryptographiques

### Technologies Utilisées

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- JavaScript Vanilla (ES6+)
- Web Crypto API
- Responsive Web Design
- BIP-39 Standard

---

## ⚠️ Avertissement

**À DES FINS ÉDUCATIVES ET DE TEST UNIQUEMENT**

Ce générateur est fourni tel quel à des fins d'apprentissage sur BIP-39 et la sécurité des cryptomonnaies.

**Pour un usage en production :**

- Utilisez toujours des wallets établis et audités
- Testez avec de petits montants d'abord
- Stockez votre seed phrase de manière sécurisée hors ligne
- Ne partagez JAMAIS votre seed phrase
- Envisagez un hardware wallet pour de gros montants

Les créateurs n'assument aucune responsabilité pour les fonds perdus ou les seed phrases compromises.

---

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

---

## 📄 Licence

MIT License - voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👤 Auteur

**Olivier Desruelle**

- GitHub : [@XcannesOlivier](https://github.com/XcannesOlivier)
- Projet : [Sovereign Seed](https://github.com/XcannesOlivier/website-Sovereign-Seed)
- Donation : [PayPal](https://paypal.me/OlivierDesruelle)

Créé pour le projet d'admission à **Holberton School**.

---

## 🙏 Remerciements

- **Standard BIP-39** - Bitcoin Improvement Proposal 39
- **Holberton School** - Inspiration et formation
- **Communauté Crypto** - Pour les retours et le soutien
- **Open Source Community** - Pour les outils et librairies

---

## 📚 Ressources

- [Spécification BIP-39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [Holberton School](https://www.holbertonschool.com/)
- [Projet XCannes](https://www.xcannes.com/)

---

## 📞 Support

Pour toute question ou problème :

1. Ouvrez une [issue GitHub](https://github.com/XcannesOlivier/website-Sovereign-Seed/issues)
2. Consultez la [documentation BIP-39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
3. Contactez-moi via GitHub

---

**Construit avec ❤️ pour la souveraineté numérique**

🔐 Your Seed, Your Sovereignty 🔐
