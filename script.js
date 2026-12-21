const page = document.body.dataset.page;

function bindFilm(videoId, overlayId, playBtnId, missingId, onEnded) {
  const video = document.getElementById(videoId);
  const overlay = document.getElementById(overlayId);
  const playBtn = document.getElementById(playBtnId);
  const missing = document.getElementById(missingId);

  if (!video) return;

  const source = video.querySelector("source");
  const markMissing = () => {
    if (overlay) overlay.classList.add("is-hidden");
    if (missing) missing.classList.remove("hidden");
  };

  if (source) {
    source.addEventListener("error", markMissing);
  }
  video.addEventListener("error", markMissing, true);

  video.addEventListener("loadeddata", () => {
    if (missing) missing.classList.add("hidden");
  });

  if (playBtn && overlay) {
    playBtn.addEventListener("click", () => {
      overlay.classList.add("is-hidden");
      video.play().catch(() => {});
    });
  }

  video.addEventListener("play", () => {
    if (overlay) overlay.classList.add("is-hidden");
  });

  if (onEnded) {
    video.addEventListener("ended", onEnded);
  }
}

if (page === "birthday") {
  const nextChapter = document.getElementById("next-chapter");

  bindFilm(
    "birthday-video",
    "birthday-overlay",
    "play-birthday-btn",
    "birthday-missing",
    () => {
      if (nextChapter) {
        nextChapter.classList.remove("is-hidden");
        nextChapter.setAttribute("aria-hidden", "false");
        nextChapter.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  );
}

if (page === "surprise") {
  bindFilm(
    "couple-video",
    "couple-overlay",
    "play-couple-btn",
    "couple-missing"
  );
}
