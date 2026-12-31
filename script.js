const siteHeader = document.querySelector(".site-header");
const currentYear = String(new Date().getFullYear());
document.querySelectorAll("[data-current-year]").forEach((el) => {
  el.textContent = currentYear;
});
const menuToggle = document.querySelector("#menu-toggle");
const menuButton = document.querySelector("[data-menu-button]");
const menuIconOpen = document.querySelector("#menu-icon-open");
const menuIconClose = document.querySelector("#menu-icon-close");
const menuLinks = document.querySelectorAll("[data-menu-link]");

function updateHeaderScroll() {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
}

window.addEventListener("scroll", updateHeaderScroll, { passive: true });
updateHeaderScroll();

function setMenuState(isOpen) {
  if (!menuToggle) return;

  menuToggle.checked = isOpen;
  menuButton?.setAttribute("aria-expanded", String(isOpen));
  menuIconOpen?.classList.toggle("hidden", isOpen);
  menuIconClose?.classList.toggle("hidden", !isOpen);
}

menuToggle?.addEventListener("change", () => {
  setMenuState(menuToggle.checked);
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setMenuState(false);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuState(false);
  }
});

// Sin backend: arma un mailto con lo que escribió la persona.
document.querySelector("[data-contact-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = `Consulta de ${data.get("nombre")}`;
  const body = `${data.get("mensaje")}\n\n${data.get("nombre")} · ${data.get("email")}`;
  window.location.href = `mailto:cachorritorock@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const albumSlides = document.querySelectorAll(".album-slideshow .album-slide");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (albumSlides.length > 1 && !reduceMotion) {
  let currentSlide = 0;

  window.setInterval(() => {
    albumSlides[currentSlide].classList.remove("is-active");
    currentSlide = (currentSlide + 1) % albumSlides.length;
    albumSlides[currentSlide].classList.add("is-active");
  }, 3200);
}

const audioPlayer = document.querySelector("#audio-player");
const audioToggle = document.querySelector("#audio-toggle");
const audioIconPlay = document.querySelector("#audio-icon-play");
const audioIconPause = document.querySelector("#audio-icon-pause");
const audioProgress = document.querySelector("#audio-progress");
const audioCurrentTime = document.querySelector("#audio-current-time");
const audioDuration = document.querySelector("#audio-duration");
const audioStatus = document.querySelector("#audio-status");
const audioMute = document.querySelector("#audio-mute");
const audioVolume = document.querySelector("#audio-volume");

const volumeOnSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const volumeOffSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;

function getSavedVolume() {
  try {
    const saved = Number(localStorage.getItem("juanenriquez_volume"));
    return Number.isFinite(saved) && saved >= 0 && saved <= 1 ? saved : 1;
  } catch {
    return 1;
  }
}

function saveVolume(val) {
  try {
    localStorage.setItem("juanenriquez_volume", String(val));
  } catch {}
}

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");

  return `${minutes}:${remainingSeconds}`;
}

function setAudioPlayingState(isPlaying) {
  if (!audioToggle) return;

  audioToggle.classList.toggle("is-playing", isPlaying);
  audioIconPlay?.classList.toggle("hidden", isPlaying);
  audioIconPause?.classList.toggle("hidden", !isPlaying);
  audioToggle.setAttribute(
    "aria-label",
    isPlaying ? "Pausar Jijiji selección" : "Reproducir Jijiji selección"
  );

  if (audioStatus) {
    audioStatus.textContent = isPlaying ? "Reproduciendo ahora" : "Pausado";
  }
}

function updateAudioProgress() {
  if (!audioPlayer || !audioProgress) return;

  const duration = audioPlayer.duration || 0;
  const currentTime = audioPlayer.currentTime || 0;
  const progress = duration ? (currentTime / duration) * 100 : 0;

  audioProgress.value = String(progress);

  if (audioCurrentTime) audioCurrentTime.textContent = formatAudioTime(currentTime);
  if (audioDuration) audioDuration.textContent = formatAudioTime(duration);
}

if (audioPlayer && audioToggle && audioProgress) {
  audioToggle.addEventListener("click", async () => {
    if (audioPlayer.paused) {
      try {
        await audioPlayer.play();
      } catch {
        if (audioStatus) audioStatus.textContent = "No se pudo iniciar el audio";
      }
    } else {
      audioPlayer.pause();
    }
  });

  audioPlayer.addEventListener("play", () => setAudioPlayingState(true));
  audioPlayer.addEventListener("pause", () => setAudioPlayingState(false));
  audioPlayer.addEventListener("loadedmetadata", updateAudioProgress);
  audioPlayer.addEventListener("timeupdate", updateAudioProgress);

  audioPlayer.addEventListener("ended", () => {
    setAudioPlayingState(false);
    audioProgress.value = "0";
    if (audioCurrentTime) audioCurrentTime.textContent = "0:00";
  });

  audioProgress.addEventListener("input", () => {
    const duration = audioPlayer.duration || 0;
    if (!duration) return;

    audioPlayer.currentTime = (Number(audioProgress.value) / 100) * duration;
    updateAudioProgress();
  });

  if (audioVolume && audioMute) {
    let lastVolume = getSavedVolume() || 1;

    function syncVolumeUI() {
      const effectiveVol = audioPlayer.muted ? 0 : audioPlayer.volume;
      audioVolume.value = String(effectiveVol);
      const isMuted = effectiveVol === 0;
      audioMute.innerHTML = isMuted ? volumeOffSvg : volumeOnSvg;
      audioMute.setAttribute("aria-label", isMuted ? "Activar sonido" : "Silenciar audio");
    }

    audioPlayer.volume = getSavedVolume();
    syncVolumeUI();

    audioVolume.addEventListener("input", () => {
      const val = Number(audioVolume.value);
      audioPlayer.volume = val;
      audioPlayer.muted = val === 0;
      if (val > 0) lastVolume = val;
      saveVolume(val);
      syncVolumeUI();
    });

    audioMute.addEventListener("click", () => {
      if (audioPlayer.muted || audioPlayer.volume === 0) {
        audioPlayer.muted = false;
        audioPlayer.volume = lastVolume > 0 ? lastVolume : 1;
        saveVolume(audioPlayer.volume);
      } else {
        lastVolume = audioPlayer.volume;
        audioPlayer.muted = true;
      }
      syncVolumeUI();
    });
  }
}
