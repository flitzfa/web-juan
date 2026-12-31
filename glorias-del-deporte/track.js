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
let toastTimer;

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
