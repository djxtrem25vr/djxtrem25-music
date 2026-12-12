# DJ Xtrem25(VR) — Official Music Website

Responsive single-page music website, built with plain HTML, CSS and JavaScript. No build tools or paid services are required.

## Homepage design

The homepage now opens with the full DJ Xtrem25(VR) logo artwork as a wide hero banner. The full logo remains visible on desktop and mobile screens. A smaller transparent version is retained for the sticky navigation, artist/about section, footer and browser icon.

- `assets/dj-xtrem25-banner.webp` — full-width hero banner artwork.
- `assets/dj-xtrem25-logo.png` — transparent logo for smaller placements.
- `favicon.png` and `favicon.svg` — browser tab icons.

## YouTube channel and playlist

The official channel and playlist are already configured in `config.js`:

- Channel: https://www.youtube.com/@Xtrem25
- Videos: https://www.youtube.com/@Xtrem25/videos
- Playlist: https://www.youtube.com/playlist?list=PLSNJ__JK3YXI

To change the playlist later, update the `youtubePlaylist` value in `config.js` and upload the updated file.

The playlist is embedded using YouTube's privacy-enhanced `youtube-nocookie.com` player. New tracks added to that playlist become available in the embedded player automatically; the website files do not need to be updated for each new song. The playlist must be public or unlisted and its videos must be available for embedding.

## Publish for free with GitHub Pages

1. Sign in to GitHub and create a **public** repository, for example `djxtrem25-music`.
2. Upload `index.html`, `styles.css`, `script.js`, `config.js`, `favicon.png`, `favicon.svg`, and the entire `assets` folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. GitHub will display the published website address in the Pages section.

`README.md` can stay in the repository; it is not shown as the homepage.

## YouTube player and Error 153

The page declares `Referrer-Policy` using `strict-origin-when-cross-origin`, and the playlist iframe explicitly sets the same `referrerpolicy` before its source is loaded. YouTube requires an HTTP Referer (or equivalent API client identity) for embedded playback. Test the player from the published HTTPS GitHub Pages address, not by opening `index.html` directly as a `file://` URL. If Error 153 persists on the published page, check whether a browser extension, privacy setting, proxy, or hosting/CDN response header is removing or overriding the Referer; the playlist can still be opened directly on YouTube.

## Local preview

For a local preview, run a simple static server from this folder, for example `python -m http.server 8000`, then open `http://localhost:8000`.
