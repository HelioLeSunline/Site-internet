# lesunline.fr — site de l'association Le Sunline

Site statique construit avec [Astro](https://astro.build). Charte : noir & blanc, photo, logo soleil en traits fins.

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère le site dans dist/
```

## Ajouter / modifier du contenu

Tout le contenu est dans `src/content/`, un fichier Markdown par élément :

| Dossier | Contenu | URL |
|---|---|---|
| `src/content/artists/` | Un fichier par artiste accompagné | `/artistes/<nom-du-fichier>/` |
| `src/content/sunlive/` | Une édition de l'émission Sunlive | `/sunlive/<nom-du-fichier>/` |
| `src/content/cosmic/` | Une édition du Cosmic | `/cosmic/<nom-du-fichier>/` |
| `src/content/events/` | Autres événements | `/evenements/` |

- Les champs disponibles sont décrits dans `src/content.config.ts`.
- Pour lier un artiste à une édition, mettre le **nom de son fichier** (sans `.md`) dans la liste `artists:` (Sunlive / événements) ou `showcase:` (Cosmic). Sa page artiste affichera automatiquement ses apparitions.
- Photos : les déposer dans `public/images/...` et les référencer avec `/images/...` (champs `photo`, `cover`, `gallery`).
- Vidéo YouTube : renseigner `youtubeId` (la partie après `v=` dans l'URL).
- Infos générales (email, réseaux, chiffres déclaratifs) : `src/data/site.ts`.

## Mise en ligne

Le workflow `.github/workflows/deploy.yml` publie le site sur GitHub Pages à chaque push sur `main`.
Le fichier `public/CNAME` déclare le domaine `lesunline.fr`.

DNS à configurer chez Hostinger (zone DNS de lesunline.fr) :

| Type | Nom | Valeur |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | heliolesunline.github.io |
