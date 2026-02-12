# Wedding Invitation

A single-page, animated wedding invitation for Esther Asala & Chukwude Miracle Ebuka.

## Deploy on GitHub Pages (share online)

1. **Create a new repo on GitHub**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: e.g. `wedding-invitation` (this will be in your URL)
   - Choose **Public**, leave “Add a README” unchecked, then **Create repository**

2. **Push this folder to GitHub** (run in Terminal from the `IV` folder):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/wedding-invitation.git
   git branch -M main
   git push -u origin main
   ```
   Replace `YOUR_USERNAME` and `wedding-invitation` with your GitHub username and repo name.

3. **Turn on GitHub Pages**
   - In the repo: **Settings** → **Pages**
   - Under **Source** choose **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)** → **Save**

4. **Your live link** (after 1–2 minutes):
   `https://YOUR_USERNAME.github.io/wedding-invitation/`  
   Share this link with guests.

## View locally

Open `index.html` in your browser (double-click or run a local server):

```bash
# From the IV folder:
python3 -m http.server 8080
# Then visit http://localhost:8080
```

## Customize

1. **Names** — Replace "Bride's Name" and "Groom's Name" in `index.html` and in the footer.
2. **Date & time** — Update "Saturday, the 15th of March 2026" and "Three o'clock in the afternoon" in the Save the date section and footer (e.g. "15 · 03 · 2026").
3. **Venue** — The address is set to Apo Resettlement Zone B, Abuja. The "Open in Google Maps" link is ready. For the embedded map: open [Google Maps](https://www.google.com/maps), search for your venue, click **Share** → **Embed a map**, then replace the `<iframe src="...">` in the Venue section with the code Google gives you.
4. **RSVP** — The form posts to [Formspree](https://formspree.io). Create a form there and replace `YOUR_FORM_ID` in the form `action` with your form ID.
5. **Photos** — Replace the "Our moments" placeholders with real images: add `<img src="your-photo.jpg" alt="Description">` inside each `.gallery-item` and remove the `.gallery-placeholder` div; in CSS you can use `.gallery-item img { width: 100%; height: 100%; object-fit: cover; }`.
6. **Story** — Edit the "Our story" paragraph to your own text.

## Files

- `index.html` — Page structure and content
- `styles.css` — Layout, typography, and animations
- `script.js` — Hero load animation and scroll-triggered reveals
