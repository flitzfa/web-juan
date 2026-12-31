// Reproductor y botón de compartir, compartidos por las páginas de cada deportista.
const audio = document.querySelector("audio");
const button = document.querySelector(".play-toggle");
const iconPlay = document.querySelector(".icon-play");
const iconPause = document.querySelector(".icon-pause");
const progress = document.querySelector(".track-progress");
const current = document.querySelector(".current-time");
const duration = document.querySelector(".duration");
const shareButton = document.querySelector(".share-link");
const copyToast = document.querySelector("#copy-toast");
const volumeToggle = document.querySelector(".volume-toggle");
const volumeSlider = document.querySelector(".volume-slider");
let toastTimer;

const volumeOnSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const volumeOffSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;

const getSavedVolume = () => {
  try {
    const saved = Number(localStorage.getItem("juanenriquez_volume"));
    return Number.isFinite(saved) && saved >= 0 && saved <= 1 ? saved : 1;
  } catch {
    return 1;
  }
};

const saveVolume = (val) => {
  try {
    localStorage.setItem("juanenriquez_volume", String(val));
  } catch {}
};

const formatTime = (seconds) =>
  Number.isFinite(seconds)
    ? `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`
    : "0:00";

const setPlayingState = (playing) => {
  button?.classList.toggle("is-playing", playing);
  iconPlay?.toggleAttribute("hidden", playing);
  iconPause?.toggleAttribute("hidden", !playing);
  button?.setAttribute("aria-label", playing ? "Pausar canción" : "Reproducir canción");
};

const update = () => {
  if (!audio || !progress) return;
  progress.value = audio.duration ? String((audio.currentTime / audio.duration) * 100) : "0";
  if (current) current.textContent = formatTime(audio.currentTime);
  if (duration) duration.textContent = formatTime(audio.duration);
};

const showToast = () => {
  if (!copyToast) return;
  clearTimeout(toastTimer);
  copyToast.classList.add("is-visible");
  toastTimer = setTimeout(() => {
    copyToast.classList.remove("is-visible");
  }, 2000);
};

button?.addEventListener("click", () => {
  if (!audio) return;
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
});

audio?.addEventListener("play", () => setPlayingState(true));
audio?.addEventListener("pause", () => setPlayingState(false));
audio?.addEventListener("loadedmetadata", update);
audio?.addEventListener("timeupdate", update);
audio?.addEventListener("ended", () => {
  setPlayingState(false);
  if (progress) progress.value = "0";
  if (current) current.textContent = "0:00";
});

progress?.addEventListener("input", () => {
  if (!audio || !audio.duration) return;
  audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  update();
});

shareButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast();
  } catch {
    showToast();
  }
});

if (audio && volumeSlider && volumeToggle) {
  let lastVolume = getSavedVolume() || 1;

  const syncVolumeUI = () => {
    const effectiveVol = audio.muted ? 0 : audio.volume;
    volumeSlider.value = String(effectiveVol);
    const isMuted = effectiveVol === 0;
    volumeToggle.innerHTML = isMuted ? volumeOffSvg : volumeOnSvg;
    volumeToggle.setAttribute("aria-label", isMuted ? "Activar sonido" : "Silenciar");
  };

  audio.volume = getSavedVolume();
  audio.muted = audio.volume === 0;
  syncVolumeUI();

  volumeSlider.addEventListener("input", () => {
    const val = Number(volumeSlider.value);
    audio.volume = val;
    audio.muted = val === 0;
    if (val > 0) lastVolume = val;
    saveVolume(val);
    syncVolumeUI();
  });

  volumeToggle.addEventListener("click", () => {
    if (audio.muted || audio.volume === 0) {
      audio.muted = false;
      audio.volume = lastVolume > 0 ? lastVolume : 1;
      saveVolume(audio.volume);
    } else {
      lastVolume = audio.volume;
      audio.muted = true;
    }
    syncVolumeUI();
  });
}
