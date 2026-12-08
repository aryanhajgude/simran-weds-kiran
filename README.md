# Wedding Invitation Website

A responsive, one-page wedding invitation website inspired by the example shared in chat. It includes:

- Couple names, wedding date, and a live countdown
- Editable Mehendi, Haldi, Wedding, and additional event cards
- Time, date, venue, and a directions link for every event
- Main venue details and Google Maps directions
- Bride's and groom's family names
- Add-to-calendar (`.ics`) download
- Native share button / copy-link fallback
- Optional WhatsApp RSVP button
- Mobile-friendly layout and no build step

## 1. Personalize your invitation

Open **`config.js`** and change the values in `window.WEDDING_CONFIG`.

Important formats:

- Dates: `YYYY-MM-DD` (example: `2027-02-14`)
- Times: 24-hour format (example: `17:30` means 5:30 PM)
- WhatsApp number: country code + number, digits only (example: `919876543210`)
- Google Maps: paste a share/directions link into `mapsUrl` if you have one. If left blank, the website creates a Google Maps search link from the address.

You can add or remove events in the `events` array. Each event can have its own `venueName`, `venueAddress`, and optional `mapsUrl` (the last one is supported if you add it to an event object).

Before publishing, replace all placeholder names, dates, venue details, and family names.

## 2. Test it on your computer

The site is plain HTML, CSS, and JavaScript. No npm install or build command is required.

- Easiest: double-click `index.html` to open it in your browser.
- Recommended local server: from this folder run `python -m http.server 8000`, then visit `http://localhost:8000`.

## 3. Deploy on Vercel

### Option A — GitHub (recommended)
1. Create a new GitHub repository.
2. Upload all files from this folder (`index.html`, `styles.css`, `script.js`, `config.js`, `favicon.svg`).
3. Open [Vercel](https://vercel.com/) and sign in with GitHub.
4. Click **Add New → Project**, then import the repository.
5. Set **Framework Preset** to **Other**.
6. Leave **Build Command** empty and set **Output Directory** to `.` (the project root).
7. Click **Deploy**. Vercel will give you a public link you can share with guests.

### Option B — Vercel CLI
Install Vercel CLI, sign in, open this project folder in a terminal, and run:

```bash
vercel
```

Follow the prompts. For a production deployment, run:

```bash
vercel --prod
```

## Notes

- The website is static; it does not need a database or backend.
- RSVP currently opens a pre-filled WhatsApp message. It does not store guest responses.
- The countdown uses the visitor's local browser time. Wedding times should be entered in the local time zone where the event takes place.
- Google Fonts are used for typography; fallback fonts are included if the visitor is offline.
