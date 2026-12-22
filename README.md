# Site web Manexa

Site vitrine de **Manexa** : des outils pour faire grandir les entreprises algériennes (visibilité, gestion, logiciels, service client).
Il existe en **français** (`/`), en **arabe** (`/ar/`) et en **anglais** (`/en/`). La page d'accueil raconte l'histoire au fil du défilement, avec des animations GSAP.

- **Technique** : Next.js 16 (App Router), exporté en **site statique** (`out/`), TypeScript et CSS simple (variables CSS). GSAP + ScrollTrigger pour les animations, Lenis pour le défilement doux.
- **Polices** : Cairo (titres) et Tajawal (texte). Elles sont téléchargées une fois au moment du build, puis servies par le site lui-même : aucun appel à Google pendant la visite.
- **Aucun cookie, aucun traqueur.** Un emplacement est prévu pour un outil de statistiques respectueux de la vie privée (`analytics` dans `src/config/site.ts`).

---

## 1. Installer et lancer en local

Prérequis : **Node.js 20 ou plus** (testé avec Node 24).

```bash
npm install
npm run dev          # http://localhost:3000 (développement, rechargement automatique)
```

Version de production (le site tel qu'il sera mis en ligne) :

```bash
npm run build        # crée le dossier out/ (HTML, CSS, JS, images, polices)
npm run preview      # sert out/ sur http://localhost:4173
```

---

## 2. Où modifier quoi ?

| Je veux changer… | Fichier |
|---|---|
| **Les textes** (toutes les pages) | `src/i18n/fr.json` (français), `src/i18n/ar.json` (arabe) et `src/i18n/en.json` (anglais). Aucun texte n'est écrit dans les composants. |
| Le téléphone, WhatsApp, e-mail, ville, réseaux sociaux | `src/config/site.ts` |
| L'identité légale (nom, N° auto-entrepreneur, NIF, adresse) | `src/config/site.ts` → `legal` (reprise à l'identique dans le pied de page et les pages légales) |
| Les dates « Dernière mise à jour » des pages légales | `src/config/site.ts` → `legalUpdated` |
| Le statut Meta (`none` / `pending` / `approved`) | `src/config/site.ts` → `META_TECH_PROVIDER_STATUS` |
| **Les logiciels à télécharger** (lien, version, taille…) | `src/config/software.ts` |
| Les couleurs, espacements | `src/styles/globals.css` (variables en haut du fichier) |
| Les animations | `src/motion/home.ts` (accueil) et `src/motion/engine.ts` (communes) |

> **Anglais : `src/i18n/en.json` est aussi à relire.** Les adresses anglaises gardent les mêmes noms que les françaises (`/en/logiciels/`, `/en/confidentialite/`…), pour que le changement de langue reste simple.
>
> **Arabe : `src/i18n/ar.json` est « À relire »** par un locuteur natif. Le texte est en arabe standard simple, pensé pour des lecteurs algériens. La conversation de la démo de l'assistant reste volontairement en darija.

**Structure du JSON** : `ar.json` et `en.json` doivent garder exactement la même structure que `fr.json` (mêmes clés, mêmes listes). Le build échoue si une clé manque, ce qui protège contre les oublis.

Les textes peuvent contenir des variables remplies automatiquement depuis `site.ts` : `{phone}`, `{email}`, `{legalLine}`, `{dataRetention}`, `{deletionDelay}`…

---

## 3. Pages de détail, ajouter un service ou un logiciel

L'accueil présente chaque service et chaque logiciel en quelques mots. Le détail se trouve sur une page dédiée :

- **Services** : `/services/visibilite-digitale/`, `/services/automatisation-gestion/`, `/services/adaptation-logiciels/`, `/services/whatsapp-automatisation/` (et `/ar/services/…`).
- **Logiciels** : `/logiciels/atelier/`, `/logiciels/pos/`, `/logiciels/payments/` (et `/ar/logiciels/…`). `/logiciels/` présente les trois.

**Ajouter un service** (le site n'est pas limité aux services actuels) :
1. Dans `src/i18n/fr.json`, `ar.json` **et** `en.json`, ajoutez un élément à `services.items`, avec le **même `id`** dans les trois fichiers : c'est l'adresse de la page (`"id": "formation-equipes"` → `/services/formation-equipes/`). Champs : `name`, `desc` (une phrase pour l'accueil), `list` (ce que vous faites), `example` (ou `""`), `objective`.
2. C'est tout : la carte apparaît sur l'accueil, la page de détail est créée, le compteur se met à jour et le sitemap aussi. Sans illustration dédiée, le service affiche le logo. Pour lui en donner une, ajoutez un composant dans `src/components/home/ServiceIllustrations.tsx` et référencez-le dans `SERVICE_ILLUS` (`src/components/home/Services.tsx`).
3. Si vous le souhaitez, ajoutez le frein correspondant dans `vision.problems`.
4. Lancez `npm run og` pour créer son image de partage.

**Ajouter un logiciel** : ajoutez-le dans `src/config/software.ts` (nouveau `slug`), ajoutez ses textes dans `software.items.{slug}` des deux fichiers JSON, puis créez sa fenêtre de démonstration dans `src/components/mockups/AppWindows.tsx` (ou donnez-lui une capture d'écran via `screenshot`).

## 3 bis. Téléchargements des logiciels

Les dépôts des logiciels sont privés : les installateurs publics sont rangés dans un dépôt **public** à part, **`Manexa-company/downloads`**, qui ne contient que des fichiers d'installation (aucun code source).

| Logiciel (site) | Release dans `downloads` | Fichiers |
|---|---|---|
| Manexa Atelier | `atelier` | `Manexa-Atelier-Setup.exe` |
| Manexa POS | `pos` | `Manexa-POS-Setup.exe` |
| Manexa Payments (Facilité) | `facilite` | `Manexa-Payments-Setup.exe` |
| Manexa Tasmim 3D | `tasmim-3d` | `Manexa-Tasmim-3D-Setup.exe`, `Manexa-Tasmim-3D.apk` |

Les noms ne changent jamais d'une version à l'autre ; le nom de la release porte la version (« Manexa POS 1.0.7 »). C'est réglé dans `src/config/software.ts`.

- **Publication automatique** : quand une étiquette de version (`v1.2.3`) est poussée sur le dépôt d'un logiciel, son build Windows (et Android pour Tasmim 3D) remplace les fichiers de sa release dans `downloads`, puis demande au site de se reconstruire.
- **Le site lit ces releases au moment du build** (`npm run downloads` écrit `src/config/downloads.json`) : version, taille et lien de chaque fichier qui existe vraiment.
- Tant qu'un logiciel n'a aucun fichier publié, son bouton reste **« Demander la version d'essai »** (WhatsApp). Le site ne pointe donc jamais vers un fichier absent.
- Le site se reconstruit aussi chaque nuit et à la demande (*Actions → Website (GitHub Pages) → Run workflow*).

---

## 4. Ajouter les vraies captures d'écran des logiciels

En attendant les captures, chaque logiciel est montré par une **démo animée en HTML** (fenêtre, curseur, étapes).

1. Exportez une capture d'environ 1200 px de large en **WebP ou AVIF** (par exemple avec [Squoosh](https://squoosh.app), qualité 75).
2. Placez-la dans `public/software/`, par exemple `public/software/pos.webp`.
3. Dans `src/config/software.ts`, renseignez-la :
   ```ts
   screenshot: { src: "/software/pos.webp", width: 1200, height: 750 },
   ```
   La capture remplace alors la démo animée, sur l'accueil et sur `/logiciels/`. Elle est chargée en différé (`loading="lazy"`), avec sa taille déclarée.

Le logo d'origine est rangé dans `src/assets/brand/manexa-logo.png`, pour référence. Le site utilise une version SVG reconstruite (`src/components/brand/Logo.tsx`), où chaque carré, barre et le point ont leur propre identifiant pour l'animation.

---

## 5. Mettre en ligne

`npm run build` produit un dossier **`out/`** de fichiers statiques, qui s'héberge n'importe où. Les adresses se terminent par `/` (`/logiciels/` → `out/logiciels/index.html`), ce qui fonctionne sur tous les hébergeurs. La page 404 est `out/404.html`.

Avant le premier déploiement, mettez le **vrai domaine** dans `src/config/site.ts` (`url`) ou dans la variable d'environnement `NEXT_PUBLIC_SITE_URL`. Il sert pour les adresses canoniques, le sitemap et les images de partage.

### GitHub Pages (choisi)
Le workflow `.github/workflows/pages.yml` construit le site et le publie à chaque push sur `main`.
1. Dépôt GitHub → *Settings → Pages* → *Source* : **GitHub Actions**.
2. *Settings → Pages → Custom domain* : votre domaine (par exemple `www.manexa-tech.com`), puis cochez *Enforce HTTPS* quand GitHub le propose.
3. Chez le fournisseur du domaine : un enregistrement `CNAME` de `www` vers `manexa-company.github.io`. Pour le domaine nu (`manexa-tech.com`), des enregistrements `A` vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153` et `185.199.111.153`.
4. *Settings → Secrets and variables → Actions → Variables* : `SITE_URL` = `https://www.manexa-tech.com` (adresses canoniques, sitemap, images de partage).

Le site est prévu pour être servi à la racine d'un domaine : sans domaine, l'adresse `manexa-company.github.io/<dépôt>/` affiche les pages sans leurs styles.

### Netlify
1. *Add new site → Import an existing project* et choisissez le dépôt Git (ou glissez-déposez le dossier `out/` dans *Deploys*).
2. Commande de build : `npm run build`. Dossier publié : `out`.
3. La page 404 est prise en compte automatiquement (`404.html`).

### Cloudflare Pages
1. *Workers & Pages → Create → Pages → Connect to Git*.
2. *Framework preset* : **None**. Commande : `npm run build`. Dossier de sortie : `out`. Variable `NODE_VERSION` = `20` ou plus.
3. `404.html` est servie automatiquement pour les pages inconnues.

### Vercel
1. *Add New → Project* et importez le dépôt. Vercel reconnaît Next.js et l'export statique (`output: "export"`).
2. Aucun réglage particulier : le dossier `out/` est publié.

### Hébergement classique (FTP, cPanel, hébergeur algérien)
1. `npm run build` sur votre ordinateur.
2. Avec FileZilla (ou le gestionnaire de fichiers cPanel), envoyez **le contenu** du dossier `out/` (pas le dossier lui-même) dans `public_html/` (ou `www/`).
3. Pour la page 404, ajoutez un fichier `.htaccess` dans `public_html/` (serveurs Apache) :
   ```apache
   ErrorDocument 404 /404.html
   ```
4. Activez le HTTPS (certificat Let's Encrypt gratuit, généralement dans cPanel → *SSL/TLS Status*).

### Relier le nom de domaine
- **Netlify, Cloudflare Pages, Vercel** : dans les réglages du projet, *Domains → Add domain*, puis suivez les instructions DNS. En général, c'est un enregistrement `CNAME` pour `www` vers l'adresse fournie, plus un enregistrement `A`/`ALIAS` (ou une redirection) pour le domaine nu. Le certificat HTTPS est automatique.
- **Domaine en `.dz`** (via le CERIST ou un revendeur) : demandez au gestionnaire du domaine d'ajouter ces enregistrements DNS, ou de déléguer les serveurs DNS à Cloudflare.
- **Hébergement classique** : faites pointer le domaine vers l'hébergeur (serveurs DNS ou enregistrement `A` vers l'IP du serveur).

---

## 6. Pages légales (Meta)

Adresses stables à déclarer dans les paramètres de l'app Meta (*Paramètres → Général*) :

| Page | Français | Arabe |
|---|---|---|
| Politique de confidentialité | `https://VOTRE-DOMAINE/confidentialite/` | `/ar/confidentialite/` |
| Conditions d'utilisation | `https://VOTRE-DOMAINE/conditions/` | `/ar/conditions/` |
| Suppression des données | `https://VOTRE-DOMAINE/suppression-des-donnees/` | `/ar/suppression-des-donnees/` |
| Mentions légales | `https://VOTRE-DOMAINE/mentions-legales/` | `/ar/mentions-legales/` |

- Meta vérifie que **le nom, l'adresse et le téléphone** du site correspondent aux documents officiels : remplissez `legal` dans `site.ts` exactement comme sur vos documents.
- Les textes sont rédigés clairement, mais **doivent être relus par un juriste** (TODO en tête de `src/components/pages/LegalPage.tsx`).
- **Statut Meta** : tant que `META_TECH_PROVIDER_STATUS` n'est pas `"approved"`, le site ne se présente jamais comme partenaire ou fournisseur technologique Meta et n'affiche aucun logo Meta, WhatsApp, Messenger ou Instagram. Ces noms n'apparaissent qu'en texte, pour décrire la compatibilité. La valeur `"pending"` affiche la phrase « Manexa est en cours de validation comme fournisseur technologique Meta. » dans la section « Ce qu'il faut pour activer l'assistant ».

---

## 7. Animations et accessibilité

- **Le site est complet sans JavaScript** : le HTML montre l'état final de chaque animation. GSAP part toujours d'un état « avant » qu'il crée lui-même, donc aucun contenu n'est caché en attendant un script.
- **Réduction des animations** (`prefers-reduced-motion`) : pas de défilement doux, pas de section épinglée, pas d'animation au défilement, démos et bandeau d'activité à l'arrêt. Tout s'affiche dans son état final.
- **Accès rapide aux services et aux logiciels** : la Vision et les Services ne sont pas épinglés. Les cartes de la Vision apparaissent en fondu, et l'illustration de chaque service se joue une fois quand elle arrive à l'écran. Seules la piste horizontale des logiciels (ordinateur) et la conversation de l'assistant sont épinglées.
- **Mobile (moins de 1024 px de large, ou écran de moins de 700 px de haut)** : pas d'épinglage long ni de défilement horizontal. Les logiciels deviennent des cartes à faire glisser (*scroll-snap*), seule la conversation de l'assistant reste brièvement épinglée, et les illustrations jouent une fois à l'apparition.
- **Arabe (RTL)** : mise en page miroir et mouvements horizontaux inversés (la piste des logiciels défile dans l'autre sens). Le **logo ne se retourne jamais**, c'est une marque.
- **Éléments automatiques** (démos, bandeau d'activité) : bouton pause visible, arrêt hors de l'écran, arrêt avec la réduction des animations.
- Seuls `transform` et `opacity` sont animés (plus le tracé des lignes SVG).
- Le bandeau « Exemples d'activité » est explicitement une **illustration** : aucune statistique inventée n'est présentée comme réelle. Les compteurs n'affichent que des chiffres vrais, calculés à partir des données (nombre de services, nombre de logiciels, 3 langues).

---

## 8. Vérifications et captures d'écran

```bash
npm run build && npm run preview     # dans un terminal
npm run check                        # dans un autre : chaque page FR/AR à 360 px (débordement horizontal, erreurs console, un seul h1)
npm run shots                        # captures de l'accueil : bureau 1440 px et mobile 390 px, FR et AR, 3 positions
npm run og                           # régénère les images de partage 1200×630 (public/og/)
npm run todos                        # met à jour la liste des TODO ci-dessous
```

Ces outils pilotent Google Chrome (installé sur la machine) sans aucune dépendance supplémentaire. Chemin de Chrome modifiable avec la variable `CHROME`.

Les captures pour la relecture sont dans `screenshots/` :
`home-{fr|ar}-{desktop|mobile}-{top|services-600|assistant-1200}.png`.

### Performance : point d'attention
Le cahier des charges visait **moins de 120 Ko de JavaScript (gzip)** sur l'accueil. Avec Next.js, React et le moteur Next représentent déjà environ **180 Ko gzip** au chargement initial, auxquels s'ajoutent environ **53 Ko** pour GSAP, ScrollTrigger et Lenis, chargés juste après l'affichage de la page. Le contenu est rendu en HTML statique, donc il s'affiche sans attendre le JavaScript. Les scores Lighthouse n'ont pas encore été mesurés : à faire sur la version en ligne (Chrome → DevTools → Lighthouse → Mobile).

---

## 9. Structure du projet

```
app/
  (fr)/layout.tsx + pages          → <html lang="fr" dir="ltr">, pages françaises
  (ar)/layout.tsx + ar/… pages     → <html lang="ar" dir="rtl">, pages arabes (mêmes adresses sous /ar/)
  global-not-found.tsx             → page 404 bilingue (out/404.html)
  sitemap.ts, robots.ts            → sitemap.xml, robots.txt
src/
  config/site.ts, software.ts      → réglages
  i18n/fr.json, ar.json, index.ts  → textes et utilitaires (chemins, métadonnées, hreflang)
  components/brand|layout|home|mockups|pages|ui
  motion/                          → moteur d'animation (chargé après l'affichage)
  styles/                          → globals, home, mockups, pages
public/og/                         → images de partage par page et par langue
tools/                             → captures, vérifications, images OG, liste des TODO
proposal/                          → proposition initiale et aperçu du hero
```

---

## 10. Liste des TODO à compléter

<!-- TODOS:START -->

_37 occurrences de « TODO » dans 9 fichiers (généré par `npm run todos`)._

**src/components/home/Closing.tsx**

- [ ] L76 : `{/* Témoignages : bloc prêt, masqué tant qu'il n'y a pas de vrais témoignages (TODO). */}`

**src/components/layout/Footer.tsx**

- [ ] L51 : `<li>{d.footer.follow}{locale === "fr" ? "\u00a0:" : ":"} <Maybe value={site.social.facebook === "TODO" ? "TODO: Facebook" : "Facebook"} href={site.social.fac…`

**src/components/pages/ContactForm.tsx**

- [ ] L12 : `export const FORM_ENDPOINT: string | null = null; // TODO (optionnel) : URL d'un service de formulaire`

**src/components/pages/HomePage.tsx**

- [ ] L23 : `email: site.email, // TODO`
- [ ] L29 : `streetAddress: site.address, // TODO`
- [ ] L30 : `addressLocality: site.city, // TODO`
- [ ] L31 : `addressRegion: site.wilaya, // TODO`

**src/components/pages/LegalPage.tsx**

- [ ] L1 : `TODO: faire relire par un juriste (politique de confidentialité, conditions, suppression des données,`
- [ ] L16 : `const parts = t.split(/(\[[^\]]+\]|TODO[^.,;)]*)/g);`
- [ ] L19 : `{parts.map((p, i) => (/^\[|^TODO/.test(p) ? <mark key={i} className="todo">{p}</mark> : <span key={i}>{p}</span>))}`

**src/config/site.ts**

- [ ] L2 : `* Site-wide settings. Every value marked TODO must be filled in before going live`
- [ ] L10 : `* Public URL, no trailing slash. TODO: real domain (e.g. https://www.manexa.dz). Used for canonical, sitemap, OG.`
- [ ] L19 : `email: "TODO@manexa.dz", // TODO: email de contact`
- [ ] L20 : `city: "TODO: ville", // TODO: ville`
- [ ] L21 : `wilaya: "TODO: wilaya", // TODO: wilaya`
- [ ] L22 : `address: "TODO: adresse complète", // TODO: adresse (identique aux documents officiels pour Meta)`
- [ ] L23 : `* Google Maps link for the contact page. TODO`
- [ ] L24 : `mapsUrl: "https://www.google.com/maps/search/?api=1&query=TODO",`
- [ ] L27 : `facebook: "TODO", // TODO: URL de la Page Facebook`
- [ ] L28 : `instagram: "TODO", // TODO: URL du compte Instagram`
- [ ] L33 : `ownerName: "[PRÉNOM NOM]", // TODO`
- [ ] L34 : `autoEntrepreneurNumber: "[NUMÉRO AUTO-ENTREPRENEUR]", // TODO`
- [ ] L35 : `nif: "[NIF]", // TODO`
- [ ] L36 : `address: "[ADRESSE]", // TODO`
- [ ] L37 : `wilaya: "[WILAYA]", // TODO`
- [ ] L38 : `dataRetention: "TODO: durée de conservation", // TODO: ex. « 12 mois après la fin du contrat »`
- [ ] L39 : `deletionDelay: "TODO: délai", // TODO: ex. « 30 jours »`
- [ ] L69 : `return !value || value.includes("TODO");`

**src/config/software.ts**

- [ ] L2 : `* Trial downloads. While 'downloadUrl' is "TODO", the button becomes`
- [ ] L23 : `TODO: confirmer les fonctionnalités de chaque logiciel (textes dans src/i18n/fr.json et ar.json → software.items).`
- [ ] L25 : `{ slug: "atelier", name: "Manexa Atelier", version: "TODO", platform: "Windows (TODO)", size: "TODO", downloadUrl: "TODO", releaseNotesUrl: null, color: "#4d…`
- [ ] L26 : `{ slug: "pos", name: "Manexa POS", version: "TODO", platform: "Windows (TODO)", size: "TODO", downloadUrl: "TODO", releaseNotesUrl: null, color: "#4cc2df", s…`
- [ ] L27 : `{ slug: "payments", name: "Manexa Payments", version: "TODO", platform: "Windows (TODO)", size: "TODO", downloadUrl: "TODO", releaseNotesUrl: null, color: "#…`

**src/i18n/ar.json**

- [ ] L407 : `{ "h": "الاستضافة", "p": ["TODO: اسم مستضيف الموقع وعنوانه ووسيلة الاتصال به."] },`
- [ ] L435 : `{ "h": "القانون المطبّق", "p": ["تخضع هذه الشروط للقانون الجزائري. TODO: المحكمة المختصة."] }`

**src/i18n/fr.json**

- [ ] L407 : `{ "h": "Hébergement", "p": ["TODO: nom, adresse et contact de l'hébergeur du site."] },`
- [ ] L435 : `{ "h": "Droit applicable", "p": ["Ces conditions sont régies par le droit algérien. TODO: tribunal compétent."] }`

<!-- TODOS:END -->
