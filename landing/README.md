# landing

The Cinerie landing page. A static site (plain HTML, CSS and a little JS), no build step. Dark only: "the lights are down".

This is where the brand's fancy pieces live: the beam, light pool, spill frame, ticket and screen frames, the "lights down" image grade. Specs and assets are in `../branding/`. The app does not contain these.

## Run it

```bash
cd landing && python3 -m http.server 4173
```

Then open http://localhost:4173.

## The story (top to bottom)

1. **Hero**: "Some films you only want to feel again." Tap a poster and the projector finds it (an easter egg: nothing lights on hover).
2. **You remember a few**: hover magnifies a poster and shows its title; tap the ones you remember.
3. **Log**: swipe a title right (watched, with an optional one-line reason) or left (not for me).
4. **Say why**: the same film with just a rating, then with a reason.
5. **Keep**: everything in genre rows and seats; tap a seat to make it yours.
6. **Recommend**: pick a mood, get a different title.
7. **Feel it again**: a clip you can play and pause (coming soon).
8. **The promise**: private, never lost, shared later.
9. **Close**: "Your seat is waiting." → Go to the app.

## Motion rule

Every interaction shows something the product does. Hover = look closer (title, magnify). Tap or swipe = do the real action (remember, log, choose). The page then changes state so you see the result. Don't add motion that only decorates.

Every "Go to the app" button reads `APP_URL` at the top of `main.js`. Set it when the app has an address.

## Posters

Popular films and series, loaded from TMDB's image CDN (`posters.js` holds title and poster path). Add more by adding a line there. TMDB attribution is in the footer. Commercial-use licensing is still to be confirmed (`../context/data-sources.md`).

## Not done yet

- Chair-i wordmark and the circle-to-dot intro animation (waiting on the chair 7 export, see `context/todos.md`). The nav uses the symbol plus the name in Bricolage Grotesque.
- `APP_URL` is a placeholder (`/app`).
- Real OG share image, analytics, and a deploy target (Railway or Cloudflare Pages).
- The recommendation, mood chips and clips are illustrative examples, not live features.
