import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const links = z
  .object({
    instagram: z.string().url().optional(),
    youtube: z.string().url().optional(),
    spotify: z.string().url().optional(),
    soundcloud: z.string().url().optional(),
    tiktok: z.string().url().optional(),
  })
  .default({});

/** Artistes accompagnés par l'association */
const artists = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artists' }),
  schema: z.object({
    name: z.string(),
    discipline: z.string(), // ex. « Rap », « Chant · R&B »
    city: z.string().optional(),
    photo: z.string().optional(), // chemin dans /public, ex. /images/artistes/nom.jpg
    tagline: z.string(), // une phrase courte
    since: z.number().optional(), // année du début de l'accompagnement
    links,
    order: z.number().default(99),
    featured: z.boolean().default(false),
  }),
});

/** Émissions Sunlive (une page = une édition) */
const sunlive = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sunlive' }),
  schema: z.object({
    title: z.string(),
    edition: z.number(),
    date: z.coerce.date().optional(), // date de diffusion (à compléter)
    summary: z.string(),
    cover: z.string().optional(),
    youtubeId: z.string().optional(),
    views: z.number().optional(), // vues YouTube (relevé manuel)
    twitchUrl: z.string().url().optional(),
    artists: z.array(reference('artists')).default([]),
    guests: z.array(z.string()).default([]), // invités non accompagnés par l'asso
    gallery: z.array(z.string()).default([]),
  }),
});

/** Cosmic : concours de freestyle + showcase */
const cosmic = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cosmic' }),
  schema: z.object({
    title: z.string(),
    edition: z.number(),
    date: z.coerce.date(),
    location: z.string(),
    summary: z.string(),
    cover: z.string().optional(),
    youtubeId: z.string().optional(),
    winner: z.string().optional(),
    showcase: z.array(reference('artists')).default([]),
    showcaseGuests: z.array(z.string()).default([]),
    stats: z
      .object({
        candidats: z.number().optional(),
        spectateurs: z.number().optional(),
      })
      .default({}),
    gallery: z.array(z.string()).default([]),
  }),
});

/** Autres événements musicaux */
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    location: z.string(),
    category: z.string(), // ex. « Concert », « Atelier », « Open mic »
    summary: z.string(),
    cover: z.string().optional(),
    link: z.string().url().optional(),
    artists: z.array(reference('artists')).default([]),
  }),
});

export const collections = { artists, sunlive, cosmic, events };
