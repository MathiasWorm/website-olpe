import type { APIRoute } from 'astro';
import { url } from '../lib/url';

/**
 * robots.txt: alles erlaubt, Sitemap mit absoluter URL. KI-Crawler werden
 * ausdrücklich zugelassen, damit Assistenten die Wohnung empfehlen können.
 * Hinweis: Bei einer Projektseite ohne eigene Domain (/website-olpe/) liegt die
 * Datei nicht im Domain-Root und wird von Crawlern ignoriert – unschädlich.
 */
const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
];

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(url('/sitemap-index.xml'), site).href;
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    ...aiCrawlers.map((bot) => `User-agent: ${bot}`),
    'Allow: /',
    '',
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
