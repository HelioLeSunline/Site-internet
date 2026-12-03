// Informations générales du site. Un champ vide ('') n'est pas affiché.
export const site = {
  name: 'Le Sunline',
  baseline: 'Production · Accompagnement · Live',
  slogan: 'L’union des artistes et des professionnels du son',
  description:
    "Le Sunline est une association qui produit et accompagne gratuitement des artistes, réalise l'émission rap SunLive et a créé le Cosmic, concours de freestyle et showcase.",
  email: '', // À COMPLÉTER : email de contact officiel
  socials: {
    instagram: 'https://www.instagram.com/sunline.studio/',
    youtube: 'https://www.youtube.com/@sunline.studio',
    twitch: '', // À COMPLÉTER : lien de la chaîne Twitch
  },
  // Formulaire de contact : créer un formulaire gratuit sur formspree.io et coller l'URL ici
  formEndpoint: '',
  // Nombre d'éditions du Cosmic déjà organisées (les pages détaillées arriveront avec les contenus)
  cosmicEditions: 3,
};

export const socialLinks = (
  [
    ['Instagram', site.socials.instagram],
    ['YouTube', site.socials.youtube],
    ['Twitch', site.socials.twitch],
  ] as const
).filter(([, url]) => url);

/** Lien de contact principal : l'email s'il est renseigné, sinon Instagram. */
export const contact = site.email
  ? { href: `mailto:${site.email}`, label: site.email, cta: 'Écrire un email' }
  : { href: site.socials.instagram, label: '@sunline.studio', cta: 'Nous écrire sur Instagram' };

// Chiffres déclaratifs — les compteurs d'éditions/vues/artistes reçus sont calculés automatiquement.
export const manualStats = [
  { value: '10', label: 'Artistes accompagnés gratuitement' },
];
