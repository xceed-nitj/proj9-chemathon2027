# IIChE-ChEMATHON 2027

Website for IIChE-ChEMATHON 2027, the third edition of the IIChE Hackathon
(Grand Finale 18–20 February 2027, Dr. B. R. Ambedkar NIT Jalandhar).

Built with React + Vite. The page sits on an animated periodic-table background
whose tiles slowly light up in their element-category colours.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

Pages: `/` (home), `/problems` (problem statements), `/sponsors`
(sponsorship), `/location` and
`/<template id>` (any AMS common template page). Every path must be served
`index.html`: `public/_redirects` does it on Netlify, `public/.htaccess` on
Apache and `vercel.json` on Vercel. Other servers need the same rule.

## Editing content

All event details (theme, guidelines, problem statements, prizes, dates, fees,
sponsorship, committee, FAQ, contact) are in **`src/content.js`**. Change them
there; the layout code does not need to be touched. The idea submission form is
`site.submissionUrl`.

The pulse background is configured in `pulse` in the same file: accent colour,
speed (`seconds`, larger is slower) and `tileColors` (`'periodic'` or `'accent'`).

## AMS backend (conference module)

The site talks to the AMS conference module the same way the MAC2027 site
(`xceed-nitj/Proj8-Ece-MAC2027`) does. `src/api/getenvironment.js` is copied from
it: it uses `https://xceed.nitj.ac.in` when that server is up, and
`https://nitjtt.onrender.com` otherwise.

The conference id is `6b0117a59570b0e3d8a5cd04`, set in `src/api/conference.js`
(override it with `VITE_CONF_ID` in a `.env` file). These parts of the site come
from the admin panel; each falls back to `src/content.js` if the API
returns nothing or cannot be reached:

| Feature | Endpoint (`/conferencemodule/...`) | Where it shows |
| --- | --- | --- |
| Navbar | `navitem/public/:confId` (used when `navbarMode` is `"dynamic"`) | header menu |
| Event dates | `eventDates/conference/:confId` | every date on the page (see below) |
| How to reach | `commontemplate/:id` (id in `templatePages.location` in `content.js`), else `location/:confId` | `/location` page |
| Common template pages | `commontemplate/:id` | `/<template id>`, e.g. admin navbar items of type "template" |
| Nearby attractions | `images/conference/:confId` | `/location` page (hidden when empty) |

Everything else is static content from `src/content.js`.

### Event dates

Every date on the home page — hero, About, How it works, Guidelines, Important
dates, FAQ and the venue card — comes from `src/api/eventDates.js`, so changing a
date in the admin panel changes it everywhere. Each entry in `dates` in
`src/content.js` has a `key` and a `match` pattern; an admin-panel event date
whose title matches the pattern replaces that entry's date (an extended date
shows the new date with the old one struck through). Titles like these match:

| key | admin title, e.g. |
| --- | --- |
| `ideaOpen` | Launch of problem statements and idea submission |
| `ideaClose` | Idea submission deadline |
| `screening` | Screening of ideas |
| `prelim` | Preliminary result publication |
| `comms` | Communication with finalist teams |
| `registration` | Grand Finale team registration |
| `announce` | Announcement of Grand Finale teams |
| `finale` | Grand Finale & winner announcement |

An admin event date is a single day and is shown as that day. The Grand Finale
is the exception: its admin date is taken as the last day (winner announcement)
and the site shows the three days ending on it, e.g. 20 Feb → 18 – 20 Feb. When the admin panel has any event
dates, the Important dates section lists the admin entries in admin order.
