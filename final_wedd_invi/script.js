document.addEventListener("DOMContentLoaded", () => {
  // ---------------- LEFT-RIGHT CURTAIN & AUTO-PLAY SONG ----------------
  const curtainOverlay = document.getElementById("curtainOverlay");
  const openCurtainBtn = document.getElementById("openCurtainBtn");
  const songPlayer = document.getElementById("weddingSongPlayer");

  document.body.classList.add("curtain-locked");

  function autoPlayWeddingSong() {
    if (!songPlayer) return;
    songPlayer.currentTime = 0;
    songPlayer.volume = 1.0;
    const playPromise = songPlayer.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        const retryOnce = () => {
          songPlayer.play().catch(() => {});
          window.removeEventListener("pointerdown", retryOnce);
        };
        window.addEventListener("pointerdown", retryOnce, { once: true });
      });
    }
  }

  function revealInvitation() {
    if (curtainOverlay.classList.contains("is-open")) return;
    curtainOverlay.classList.add("is-open");
    document.body.classList.remove("curtain-locked");
    autoPlayWeddingSong();
    triggerVisibleSections();
  }

  openCurtainBtn?.addEventListener("click", revealInvitation);
  curtainOverlay?.addEventListener("click", (e) => {
    if (e.target === curtainOverlay) {
      revealInvitation();
    }
  });

  // ---------------- LIVE WEDDING COUNTDOWN (26 JAN 2027) ----------------
  const targetDate = new Date("2027-01-26T00:00:00+05:30").getTime();
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const statusEl = document.getElementById("countdownStatus");

  function updateCountdown() {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      daysEl.textContent = "0";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (statusEl) {
        statusEl.textContent = "শুভ বিবাহের মহেন্দ্রক্ষণ উপস্থিত! • Wedding Day Celebrations!";
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    // No leading zeros on days (e.g., 63 instead of 063)
    daysEl.textContent = String(days);
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");

    if (statusEl) {
      statusEl.textContent = "২৬শে জানুয়ারি, ২০২৭ (26/01/2027) শুভ বিবাহের অপেক্ষায়";
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ---------------- SCROLL REVEAL ANIMATIONS ----------------
  const sections = document.querySelectorAll(".reveal-section");

  function triggerVisibleSections() {
    const triggerPoint = window.innerHeight * 0.92;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < triggerPoint) {
        sec.classList.add("is-visible");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    sections.forEach((sec) => observer.observe(sec));
  } else {
    triggerVisibleSections();
    window.addEventListener("scroll", triggerVisibleSections, { passive: true });
  }

  setTimeout(triggerVisibleSections, 350);

  // ---------------- FLOATING MARIGOLD PETALS & GOLDEN SPARKLES ----------------
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas?.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    if (!canvas) return;
    const count = window.innerWidth < 600 ? 22 : 42;
    const palette = ["#f2c96b", "#e59a24", "#e85d75", "#ffd97d", "#d4a338"];
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: i % 3 === 0 ? 2.5 + Math.random() * 2.5 : 5 + Math.random() * 6,
      speedY: 0.45 + Math.random() * 0.95,
      speedX: (Math.random() - 0.5) * 0.7,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      alpha: 0.35 + Math.random() * 0.5,
      color: palette[i % palette.length],
      isSparkle: i % 3 === 0
    }));
  }

  function drawParticles() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle) * 0.35;
      p.angle += p.spin;

      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
      if (p.x > canvas.width + 20) p.x = -20;
      if (p.x < -20) p.x = canvas.width + 20;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;

      if (p.isSparkle) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();
  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
});
