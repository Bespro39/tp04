# site-annonce

Site d'annonces réalisé avec Next.js (App Router), JavaScript et TailwindCSS.

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```
Ouvrez http://localhost:3000

## Build de production (Question 5)

```bash
npm run build
npm run start
```

`npm run build` génère une version optimisée de l'application (pages
statiques/pré-rendues, JS/CSS minifiés, code-splitting automatique) dans le
dossier `.next`. `npm run start` lance ensuite un serveur Node.js qui sert
cette version optimisée.

## Structure

- `app/` — pages (App Router) : accueil, annonces, annonces/[id], publier, contact
- `components/` — Header, NavBar, Footer, AnnonceCard, AnnonceList,
  DetailsAnnonceCard, ContactForm, AnnonceForm
- `data/annonces.js` — données des annonces
- `public/logo.svg` — logo du site
