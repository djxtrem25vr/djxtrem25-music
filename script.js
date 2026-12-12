(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const channelUrl = typeof config.youtubeChannel === "string" ? config.youtubeChannel.trim() : "";
  const videosUrl = typeof config.youtubeVideos === "string" ? config.youtubeVideos.trim() : (channelUrl ? `${channelUrl.replace(/\/$/, "")}/videos` : "");
  const playlistInput = typeof config.youtubePlaylist === "string" ? config.youtubePlaylist.trim() : "";

  function getPlaylistId(value) {
    if (!value) return "";
    try {
      const url = new URL(value);
      return url.searchParams.get("list") || "";
    } catch (error) {
      // A raw playlist ID can also be entered instead of a full URL.
      return /^[A-Za-z0-9_-]+$/.test(value) ? value : "";
    }
  }

  const playlistId = getPlaylistId(playlistInput);
  const playerFrame = document.getElementById("playerFrame");
  const allSongsLink = document.getElementById("allSongsLink");

  if (playlistId && playerFrame) {
    const iframe = document.createElement("iframe");
    // YouTube requires an HTTP Referer (or equivalent client identity) for embedded playback.
    // Set the policy before assigning src and inserting the iframe into the document.
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.title = "DJ Xtrem25(VR) YouTube grojaraštis";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.src = `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlistId)}`;
    playerFrame.replaceChildren(iframe);
    if (allSongsLink) {
      allSongsLink.href = `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`;
      allSongsLink.classList.remove("is-disabled");
    }
  } else if (allSongsLink) {
    // Kol nėra nurodyto grojaraščio, nuoroda vis tiek atveria oficialų
    // kanalo vaizdo įrašų puslapį, o ne neveikiantį tuščią mygtuką.
    allSongsLink.href = videosUrl || channelUrl || "https://www.youtube.com";
    allSongsLink.classList.remove("is-disabled");
    allSongsLink.setAttribute("aria-label", "Atidaryti DJ Xtrem25(VR) vaizdo įrašus YouTube kanale");
  }

  ["headerYoutube", "heroYoutube", "contactYoutube"].forEach((id) => {
    const link = document.getElementById(id);
    if (link) link.href = channelUrl || videosUrl || "https://www.youtube.com";
  });

  const channelVideosButton = document.getElementById("channelVideosButton");
  if (channelVideosButton) {
    channelVideosButton.href = playlistId
      ? `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`
      : (videosUrl || channelUrl || "https://www.youtube.com");
  }

  const year = document.getElementById("currentYear");
  if (year) year.textContent = String(new Date().getFullYear());

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Uždaryti meniu" : "Atidaryti meniu");
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Atidaryti meniu");
      });
    });
  }
})();
