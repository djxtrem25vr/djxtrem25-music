# DJ Xtrem25(VR) — Official Music Website

Responsive single-page music website, built with plain HTML, CSS and JavaScript. No build tools or paid services are required.

## Connect your YouTube channel and playlist

The supplied channel and playlist are already configured in `config.js`. If you replace the playlist in the future:
1. Open `config.js`.
2. Change the `youtubePlaylist` value to the new public or unlisted playlist URL (or its ID).
3. Save the file and upload the updated website files again.

Example:

```js
window.SITE_CONFIG = {
  artistName: "DJ Xtrem25(VR)",
  youtubeChannel: "https://www.youtube.com/@Xtrem25",
  youtubeVideos: "https://www.youtube.com/@Xtrem25/videos",
  youtubePlaylist: "https://www.youtube.com/playlist?list=PLSNJ__JK3YXI",
  pageTitle: "DJ Xtrem25(VR) — Official Music"
};
```

The official DJ Xtrem25(VR) channel and playlist are already connected. The playlist used by this site is `https://www.youtube.com/playlist?list=PLSNJ__JK3YXI`.

The supplied playlist is embedded using YouTube's privacy-enhanced `youtube-nocookie.com` player. New tracks added to that playlist become available in the embedded player automatically; the website files do not need to be updated for each new song. The playlist must be public or unlisted and its videos must be available for embedding.

## Publish for free with GitHub Pages

1. Sign in to GitHub and create a **public** repository, for example `djxtrem25-music`.
2. Upload `index.html`, `styles.css`, `script.js`, `config.js`, `favicon.png`, and the entire `assets` folder (which contains the official transparent PNG logo) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. GitHub will display the published website address in the Pages section.

`README.md` can stay in the repository; it is not shown as the website homepage.

## Local preview

You can open `index.html` directly in a modern browser. For a closer match to hosted behavior, run a simple local static server from this folder, for example `python -m http.server 8000`, then open `http://localhost:8000`.


## Official artist logo

The transparent official DJ Xtrem25(VR) logo is used in the site header, artist/about section, footer, and browser tab icon. The main image is `assets/dj-xtrem25-logo.png`; the favicon is `favicon.png`. Keep the `assets` folder in the same location when publishing the site.
