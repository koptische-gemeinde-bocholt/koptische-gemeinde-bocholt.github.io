# Koptisch-Orthodoxe Gemeinde Bocholt – Website

A small static website (HTML, CSS, JavaScript, no build step) for the Coptic Orthodox community in Bocholt, Germany.
Languages: German, Arabic, English. No cookies, no trackers, no embedded third-party content.

## What it has

- **Services**: weekly liturgy times, upcoming dates, "add to calendar" (.ics) buttons, directions.
- **Prayer books**: the Agpeya (Book of Hours) with the psalms and gospel of every hour, and short prayers.
  The current prayer hour is suggested automatically. Text language and font size can be changed.
- **Calendar**: today's Coptic date, the current church season, and the feasts and fasts for the next 12 months
  (Easter and the movable feasts are calculated automatically).
- **Links**: diocese, online Agpeya, daily readings.

## How to change service times or the address

Edit `data/church.json`:

- `weekly`: one entry per weekly service. `day` is 0 = Sunday, 1 = Monday, … 6 = Saturday.
- `special`: one-off services, for example
  `{ "date": "2027-01-06", "start": "20:00", "end": "01:00", "title": { "de": "Weihnachtsliturgie", "en": "Nativity Liturgy", "ar": "قداس عيد الميلاد" } }`
- `address.lines` and `address.mapQuery`: the address shown and used for directions.
- `announcements`: news shown on the home page, e.g. `{ "date": "2026-12-01", "until": "2026-12-24", "text": { "de": "…", "en": "…", "ar": "…", "nl": "…" } }`.
- Set `"placeholder": false` once the times are confirmed (this removes the "provisional" label).

## How to add a book

1. Create a file in `books/`, for example `books/my-book.json`:

```json
{
  "sections": [
    {
      "title": { "de": "Titel", "en": "Title", "ar": "العنوان" },
      "blocks": [
        { "type": "text", "text": { "de": "Text…", "en": "Text…", "ar": "نص…" } },
        { "type": "ref", "ref": "Ps 23" }
      ]
    }
  ]
}
```

   `text` blocks hold your own text in each language. `ref` blocks show a Bible passage from `data/bible-de.json` / `data/bible-en.json`
   (to add passages there, run the data script again or add them by hand in the same format).

2. Add it to `books/index.json`:

```json
{ "id": "my-book", "kind": "generic", "file": "books/my-book.json",
  "title": { "de": "…", "en": "…", "ar": "…" }, "subtitle": { "de": "…", "en": "…", "ar": "…" } }
```

A PDF can also be a book: put it in `books/files/` and add an entry with `"kind": "pdf"` and `"file": "books/files/NAME.pdf"` (files must be under 100 MB).

**Only add texts you are allowed to publish**: your own texts, texts of the church with its permission, or public-domain texts.

## Text sources and licences

- Arabic Bible text: Smith & Van Dyck 1865 (public domain).
- English Bible text: King James Version (public domain).
- Dutch Bible text: Statenvertaling (public domain).
- German Bible text: Elberfelder Bibel 1905 (public domain).
- The order of psalms and gospels in each Agpeya hour is the traditional order of the Coptic Orthodox Church.
- `books/files/annual-rite-hymns.pdf`: hymn book by Osama Lotfy, published with permission.
- `books/files/annual-liturgies.pdf`: the community's own liturgy slides, published with the community's permission.
- Prayer texts such as the Creed, litanies and absolutions are not included; the site links to official online sources instead.

## Not in search engines

The page has a `noindex` tag, and `robots.txt` blocks the PDF and data folders, so search engines should not list the site. Only people with the link find it.

## Publishing

The site is published with GitHub Pages directly from the `main` branch on every push.
To test locally: `python -m http.server` in this folder, then open http://localhost:8000.

- Social icons in `assets/icons/`: Simple Icons (CC0 licence), brand logos used only to link to the church accounts.
