import type { APIRoute } from 'astro';
import { apartment, rating } from '../data/apartment';
import { floors, formatArea } from '../data/floorplan';
import { localeUrl, type Lang } from '../i18n';
import { holiduUrl } from '../lib/holidu';

/**
 * llms.txt (https://llmstxt.org): kompakte Zusammenfassung der Website für
 * KI-Assistenten. Wird beim Build aus den Stammdaten erzeugt, damit sie nie
 * veraltet. Englisch als Hauptsprache, Links auf beide Sprachfassungen.
 */
const lang: Lang = 'en';

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');

  const body = `# ${apartment.name.en} (${apartment.name.de})

> ${apartment.summary.en} Holiday apartment for up to ${apartment.maxGuests} guests in Olpe at Lake Bigge (Biggesee), Sauerland, North Rhine-Westphalia, Germany. Bookings are made via Holidu.

## Key facts

${list([
  ...apartment.facts.map(
    (fact) => `${fact.value} ${fact.label.en.toLowerCase()}`,
  ),
  `Price: from €${apartment.priceFrom} per night (current prices on Holidu)`,
  `Location: ${apartment.location}, Germany`,
  `Guest rating: ${rating.score}/${rating.maxScore} (“${rating.label.en}”) from ${rating.count} verified ${rating.count === 1 ? 'review' : 'reviews'} on ${rating.source}`,
])}

## Rooms

${floors
  .map(
    (floor) =>
      `### ${floor.name.en}\n\n${list(
        floor.rooms.map(
          (room) =>
            `${room.name.en}: ${formatArea(room.area, lang)}${room.note ? ` (${room.note.en})` : ''}`,
        ),
      )}`,
  )
  .join('\n\n')}

## Amenities

${list(apartment.highlights.map((item) => `${item.title.en}: ${item.text.en}`))}

### Family-friendly

${list(apartment.kids.map((item) => `${item.title.en}: ${item.text.en}`))}

## FAQ and house rules

${apartment.faq.map((item) => `**${item.question.en}** ${item.answer.en}`).join('\n\n')}

## Booking

- [Check availability and book on Holidu](${holiduUrl({ lang })})

## Pages

- [Home page (English)](${abs(localeUrl('home', 'en'))})
- [Startseite (Deutsch)](${abs(localeUrl('home', 'de'))})
- [Imprint](${abs(localeUrl('imprint', 'en'))})
- [Privacy policy](${abs(localeUrl('privacy', 'en'))})
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
