# MAREN — Private Nail Studio Website

Clean editorial nail studio website with integrated **$0/month Square Free Plan** checkout.

## Service Menu
- **Gel Manicure** — Starting at $35 · 50 min
- **Gel Pedicure** — Starting at $35 · 60 min
- **Gel-X Full Set** — Starting at $40 · 90 min
- **Gel-X Removal** — $15 flat · 30 min
- **Builder Gel Overlay** — Starting at $30 · 75 min
- **Design Upcharges** — Chrome (+$5), Gems ($1–$5 each) · *Price varies depending on design*
- **Deposit** — $20 Apple Pay (supported directly through Square Checkout)

## Preview Locally
Double-click `index.html` to view the site and test the booking drawer in Preview Mode.

## Connect Live Square Payments ($0/month)
Edit **`square-config.js`**:

1. **Square Payment Links (easiest — no server needed)**
   - In Square Dashboard → **Payments → Payment Links**, create links for your `$20` deposit and each service.
   - Set `mode: 'payment_link'` and paste the `https://square.link/...` URLs into `paymentLinks`.

2. **Square Web Payments SDK (embedded card form)**
   - Copy your `applicationId` and `locationId` from Square Developer Dashboard.
   - Set `mode: 'web_sdk'` and `environment: 'sandbox'` (or `'production'` when live).
   - Run `server-example.js` on any Node.js host with `SQUARE_ACCESS_TOKEN` and `SQUARE_LOCATION_ID` set as environment variables so your secret token stays private.

Standard U.S. Square Free Plan rates: **3.3% + $0.30** online / Payment Links / Web SDK; **2.6% + $0.15** in-person tap, dip, or swipe; **$0/month** subscription.

## Social Media & Print Flyers
Ready-to-post high-resolution PNG flyers are inside `flyers/`:
- `flyers/maren-story-9x16.png` (`1080 × 1920`) — Instagram Story, Instagram Highlight frame, and Facebook Story (safe-zone padded top and bottom)
- `flyers/maren-post-4x5.png` (`1080 × 1350`) — Facebook Post and Instagram Feed Post
- `flyers/maren-highlight-cover.png` (`1080 × 1920`) — Centered circular Highlight cover matching the studio aesthetic

Open **`flyer.html`** in your browser to preview all formats, pull edits automatically from `square-config.js`, or print a one-page sheet (`Print / Save PDF`).

## Deploy Live for Free on Netlify
This folder is pre-configured with `netlify.toml` (no build command needed — zero monthly hosting cost on Netlify's Free Starter plan).

### Option A — Drag & Drop (Fastest, 30 seconds)
1. Go to https://app.netlify.com/drop and sign in (free account, no card required).
2. Drag the entire `nail-studio` folder straight into the upload box.
3. Netlify publishes your site immediately with a free HTTPS URL (`https://random-name.netlify.app`).
4. In **Site configuration → Change site name**, pick your own link (e.g. `maren-nails.netlify.app`). Your flyer is also available at `/flyer`.

### Option B — Connect GitHub (Best for ongoing edits)
1. Push this folder to a GitHub repo.
2. In Netlify, choose **Add new site → Import an existing project** and select the repo.
3. Netlify detects `netlify.toml` automatically (`publish = "."`). Click **Deploy**.

> **Note:** Leave `server-example.js` unused if you choose **Square Payment Links** (recommended — works natively on free static Netlify hosting!). Only deploy `server-example.js` separately if you later switch to `mode: 'web_sdk'`.

## Replacing Photo Placeholders with Your Own Photos
All 4 nail/studio photo slots are currently clean placeholders (the previous sample photos are kept in `assets/` if you want to reference them). When you have your own photos:
1. Save them into `assets/` using these exact filenames:
   - `hero-manicure.jpg` (4:3 landscape)
   - `gelx-detail.jpg` (3:4 portrait)
   - `studio-table.jpg` (4:3 landscape)
   - `gel-pedi.jpg` (3:4 portrait)
2. Replace the matching `<div class="... photo-placeholder">` blocks in `index.html` and `flyer.html` with `<img src="assets/<filename>" alt="..." />`.
3. Re-commit your change with Git (`git add .` then `git commit -m "Add real studio photos"`).

## Customize Branding & Background
- Edit studio name, city, hours, email, Instagram, and deposit amount in `square-config.js`.
- Replace `assets/cheetah-print.jpg` if you ever want to swap the background pattern.
