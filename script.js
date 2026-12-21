// Celebration confetti & floating hearts canvas engine
const canvas = document.getElementById("celebration-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animFrameId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const COLORS = ["#f5c469", "#ffe3a8", "#ff7eb3", "#ffc2dc", "#b388ff", "#ffffff"];

function launchBurst(count = 75, mode = "confetti") {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: mode === "hearts" ? canvas.height + 20 : -20 - Math.random() * 120,
      vx: (Math.random() - 0.5) * 4.2,
      vy: mode === "hearts" ? -(2.2 + Math.random() * 3.5) : 2.5 + Math.random() * 4.2,
      size: mode === "hearts" ? 14 + Math.random() * 10 : 6 + Math.random() * 7,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
      alpha: 1,
      mode,
    });
  }
  if (!animFrameId) {
    animateParticles();
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.alpha > 0.02);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.vRot;

    if (p.mode === "confetti") {
      p.vy += 0.04;
      if (p.y > canvas.height - 60) p.alpha -= 0.025;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    } else {
      if (p.y < canvas.height * 0.25) p.alpha -= 0.015;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.font = `${p.size}px sans-serif`;
      ctx.fillText(Math.random() > 0.2 ? "💖" : "✨", p.x, p.y);
      ctx.restore();
    }
  }

  if (particles.length > 0) {
    animFrameId = requestAnimationFrame(animateParticles);
  } else {
    animFrameId = null;
  }
}

// Intro -> Main Transition
const introScreen = document.getElementById("intro-screen");
const mainContent = document.getElementById("main-content");
const openSurpriseBtn = document.getElementById("open-surprise-btn");
const videoBirthday = document.getElementById("video-birthday");
const videoCouple = document.getElementById("video-couple");

openSurpriseBtn.addEventListener("click", () => {
  introScreen.classList.add("hidden");
  mainContent.classList.remove("hidden");
  launchBurst(95, "confetti");

  // Try playing video 1 if available
  if (videoBirthday && videoBirthday.readyState >= 2) {
    videoBirthday.play().catch(() => {});
  }
});

// Graceful placeholder fallback when video files aren't added yet
function setupVideoFallback(videoEl, placeholderId) {
  const placeholder = document.getElementById(placeholderId);
  if (!videoEl || !placeholder) return;

  const showPlaceholder = () => placeholder.classList.remove("hidden");
  const hidePlaceholder = () => placeholder.classList.add("hidden");

  videoEl.addEventListener("error", showPlaceholder, true);
  const sourceEl = videoEl.querySelector("source");
  if (sourceEl) {
    sourceEl.addEventListener("error", showPlaceholder);
  }
  videoEl.addEventListener("loadeddata", hidePlaceholder);
}

setupVideoFallback(videoBirthday, "placeholder-birthday");
setupVideoFallback(videoCouple, "placeholder-couple");

// Chapter 2 Surprise Reveal
const revealCoupleBtn = document.getElementById("reveal-couple-btn");
const chapter2 = document.getElementById("chapter-2");
const bridgeHint = document.getElementById("bridge-hint");

function revealCoupleSurprise() {
  if (!chapter2.classList.contains("revealed")) {
    chapter2.classList.add("revealed");
    launchBurst(85, "confetti");
    setTimeout(() => launchBurst(35, "hearts"), 350);
  }
  chapter2.scrollIntoView({ behavior: "smooth", block: "start" });

  // Pause video 1 if still playing
  if (videoBirthday && !videoBirthday.paused) {
    videoBirthday.pause();
  }
}

revealCoupleBtn.addEventListener("click", revealCoupleSurprise);

if (videoBirthday) {
  videoBirthday.addEventListener("ended", () => {
    bridgeHint.textContent = "Birthday edit khatam! Ab neeche click karke apna surprise dekho 🎁💕";
    revealCoupleBtn.classList.add("pulse-glow");
  });
}

// Interactive Blessings Button
const sendLoveBtn = document.getElementById("send-love-btn");
const blessingToast = document.getElementById("blessing-toast");

const BLESSINGS = [
  "🧿 Touchwood! Hamesha aise hi saath aur khush raho!",
  "💕 Jijuu, Didi ji ka dhyaan rakhna & take care of yourself too!",
  "🙏 God bless you both with endless smiles and success!",
  "🥂 Best couple award goes to you two — forever & always!",
  "✨ Nazar na lage aap dono ki pyaari si jodi ko! 💖",
];
let blessingIdx = 0;

sendLoveBtn.addEventListener("click", () => {
  launchBurst(28, "hearts");
  blessingToast.textContent = BLESSINGS[blessingIdx % BLESSINGS.length];
  blessingIdx += 1;
});
