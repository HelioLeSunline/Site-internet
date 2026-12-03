# PRD — Site lesunline.fr

> **Document de référence du projet.** Il fixe l'objectif, les règles et les étapes à suivre.
> 🔒 **Seul le propriétaire du projet (@HelioLeSunline) peut modifier ce fichier.**
> Toute autre personne, ou tout assistant IA, doit le respecter sans le changer.
> Une modification n'est faite que sur demande explicite du propriétaire.

---

## 1. Objectif

Créer le site officiel de l'association **Le Sunline** sur **lesunline.fr**.

Le site sert de **CV de l'association** pour appuyer une **demande de local auprès des mairies**.
Ce local permettra d'ouvrir un **studio associatif** et d'y recevoir les membres de l'association.

Le site doit **prouver** ce que l'association a déjà réalisé, avec des contenus réels et des chiffres vérifiables.

**Slogan :** « L'union des artistes et des professionnels du son »

## 2. Public visé

1. **Les mairies et collectivités** (cible prioritaire) : elles doivent comprendre en quelques minutes qui nous sommes, ce que nous avons fait et ce que nous demandons.
2. **Les artistes** qui veulent être accompagnés ou passer au SunLive.
3. **Les partenaires, médias et le public**.

## 3. Contenu du site

| Page | Contenu |
|---|---|
| Accueil | Logo, slogan, photos du SunLive, chiffres clés, Cosmic, artistes, projet de studio |
| L'association | Histoire, valeurs, membres du bureau |
| SunLive | L'émission (YouTube + Twitch) : une page par édition, avec vidéo, article, artistes et photos |
| Cosmic | Concours de freestyle + showcase : une page par édition (3 à ce jour) |
| Artistes | Les artistes accompagnés gratuitement (une dizaine) : une fiche chacun |
| Événements | Chronologie de tous les événements produits |
| Projet de studio | Page pour les mairies : bilan chiffré, usage du futur local, notre demande |
| Contact | Email, réseaux sociaux, formulaire |

## 4. Règles

### 4.1 Contenu et vérité
- **Aucune information inventée.** Dates, chiffres, noms, citations, résultats : tout doit venir du propriétaire ou d'une source vérifiable (ex. la chaîne YouTube).
- Ce qui n'est pas encore fourni reste marqué **« à compléter »** ou n'est pas affiché. On ne remplit jamais un trou au hasard.
- Les chiffres (vues, nombre d'éditions, d'artistes) sont **calculés automatiquement** à partir du contenu quand c'est possible.
- Les textes des articles sont ceux du propriétaire. On peut les mettre en forme, mais pas changer leur sens.

### 4.2 Identité visuelle
- **Noir et blanc**, centrée sur les **photos des artistes** (notamment pendant les SunLive).
- **Logo soleil** officiel de l'association (flammes, éclipse, rayons fins). Pas d'autre logo, pas de monogramme.
- Typographie large et grasse pour les titres (Archivo), sobre pour le texte.
- **Pas de doré** ni d'effet « luxe clinquant ». L'élégance vient de la sobriété et des photos.
- Les photos sont affichées en noir et blanc pour garder une cohérence.

### 4.3 Données personnelles et sécurité
Le dépôt GitHub est **public** : tout ce qui y est enregistré est visible par tous.
- **Jamais** de mot de passe, clé d'accès ou code secret dans les fichiers.
- **Jamais** d'informations privées sur les artistes ou les membres : téléphone, adresse, date de naissance, email personnel.
- Une photo ou une information sur un artiste n'est publiée qu'avec **son accord**.
- Seuls les liens publics des artistes (Instagram, YouTube, Spotify…) sont affichés.

### 4.4 Qualité technique
- Le site doit **compiler sans erreur** (`npm run build`) avant chaque mise en ligne.
- Le rendu est vérifié **sur ordinateur et sur téléphone**.
- Les pages doivent rester **rapides** : photos compressées, vidéos chargées uniquement au clic.
- Tout le site est en **français**.

### 4.5 Organisation du travail
- Le travail se fait sur une **branche de travail**, puis est fusionné dans `main` après validation du propriétaire.
- Ce qui est fusionné dans `main` est **mis en ligne automatiquement**.
- Ce fichier `PRD.md` n'est modifié **que par le propriétaire** ou à sa demande explicite.

## 5. Étapes

| # | Étape | Statut |
|---|---|---|
| 1 | Créer la base du site (pages, design, navigation, mobile) | ✅ Fait |
| 2 | Adopter la DA noir et blanc + logo soleil + slogan | ✅ Fait (logo provisoire) |
| 3 | Intégrer les 5 SunLive depuis YouTube (vidéos, artistes, vues) | ✅ Fait |
| 4 | Rendre le dépôt public | ✅ Fait |
| 5 | Recevoir les contenus du propriétaire (voir section 6) | ⏳ En attente |
| 6 | Intégrer les contenus : SunLive, Cosmic, artistes, association | ⏳ |
| 7 | Finaliser la page « Projet de studio » + dossier PDF pour les mairies | ⏳ |
| 8 | Activer le formulaire de contact | ⏳ |
| 9 | Mise en ligne : GitHub Pages + DNS Hostinger vers lesunline.fr + HTTPS | ⏳ |
| 10 | Relecture finale par le propriétaire, puis envoi aux mairies | ⏳ |

## 6. Contenus à fournir par le propriétaire

- [ ] Logo officiel (SVG de préférence, sinon PNG sans fond)
- [ ] Photos d'origine des SunLive (sans texte incrusté)
- [ ] Articles et dates de diffusion de chaque SunLive
- [ ] Cosmic : dates, lieux, gagnants, nombre de candidats et de spectateurs, récits, photos
- [ ] Artistes accompagnés : nom, discipline, ville, phrase d'accroche, bio, photo, liens publics (avec leur accord)
- [ ] Association : histoire, année de création, membres du bureau, statut
- [ ] Email de contact officiel, lien Twitch
- [ ] Chiffres complémentaires : spectateurs, abonnés, etc.
- [ ] Infos sur le local recherché : surface, quartier, usages prévus

## 7. Mise en ligne

1. Fusionner la branche de travail dans `main`.
2. GitHub → **Settings → Pages** → Source : **GitHub Actions**.
3. Hostinger → **Domaines → lesunline.fr → DNS** : ajouter 4 enregistrements **A** (`@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) et 1 **CNAME** (`www` → `heliolesunline.github.io`). Supprimer les anciens enregistrements A/CNAME de `@` et `www`.
4. GitHub → **Settings → Pages** → domaine `lesunline.fr` → cocher **Enforce HTTPS** (une fois le certificat prêt).

## 8. Critères de réussite

- Une personne de la mairie comprend en **moins de 2 minutes** qui nous sommes, ce que nous avons fait et ce que nous demandons.
- Chaque affirmation du site est **vérifiable** (vidéo, photo, chiffre).
- Le site s'affiche correctement sur téléphone et se charge rapidement.
- `lesunline.fr` et `www.lesunline.fr` fonctionnent en HTTPS.
