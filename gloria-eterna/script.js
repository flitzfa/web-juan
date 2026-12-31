const tracks = [
  {
    match: "Argentina vs. Arabia Saudita",
    title: "Tropezón no es caída",
    genre: "Cuarteto estilo cordobés",
    audio: "https://www.dropbox.com/scl/fi/45m8fwidhyhyihq9euub8/1.-Arabia.-Tropezon-no-es-caida-1.wav?rlkey=mcft1hgt12jrbyem78gw29y87&st=gqvfgw3d&raw=1",
  },
  {
    match: "Argentina vs. México",
    title: "Garra",
    genre: "Reggaeton",
    audio: "https://www.dropbox.com/scl/fi/3nydbz89fih3uhn5ycn9p/2.-Mexico.-Garra-y-coraje-1.wav?rlkey=geupe5doutxmy53pnadq3ffmd&st=lgnfkub8&raw=1",
  },
  {
    match: "Argentina vs. Polonia",
    title: "Chezny compadre",
    genre: "Rock",
    audio: "https://www.dropbox.com/scl/fi/req6bqpwcn4fbtugi41dw/3.-Polonia.-Chezni-compadre-1.wav?rlkey=gblk0z42tetevjwrtx3dfwgis&st=2d1nyv3s&raw=1",
  },
  {
    match: "Argentina vs. Australia",
    title: "Canguro vs. Yacaré",
    genre: "Cumbia bonaerense",
    audio: "https://www.dropbox.com/scl/fi/wij4crbglxbkebd15mp1q/4.-Australia.-Canguro-vs-Yacare-1.wav?rlkey=tvofgr71kizz7p9ci01xlf6n2&st=2clnqgbo&raw=1",
  },
  {
    match: "Argentina vs. Países Bajos",
    title: "El Topo Gigio",
    genre: "Rocksteady",
    audio: "https://www.dropbox.com/scl/fi/sje7pfwjlncltxe2e8l53/5.-Paises-bajos.-El-topo-giggio-de-van-Gaal-1.wav?rlkey=78fpuevyybzwzc4hhy5qb7vp1&st=5r1j6odh&raw=1",
  },
  {
    match: "Argentina vs. Croacia",
    title: "Tranqui 120",
    genre: "Reggae",
    audio: "https://www.dropbox.com/scl/fi/t6f6iiggpzbdrhhpvg76b/6.-Croacia.-Chapa-de-campeon-1.wav?rlkey=46su495zq5pxhs1xl53qnpqfd&st=1wpxt5l5&raw=1",
  },
  {
    match: "Argentina vs. Francia",
    title: "Prueba de fuego",
    genre: "Cumbia santafesina",
    audio: "https://www.dropbox.com/scl/fi/s53yf39fitxjmlypwvyfa/7.-Francia.-Prueba-de-fuego-1.wav?rlkey=srw0psbr7wk7c4mbe5co1087f&st=5svzbnxr&raw=1",
  },
  {
    match: "La premiación",
    title: "La premiación",
    genre: "Rock",
    audio: "https://www.dropbox.com/scl/fi/ntgylzmpzoxnwopxudhjs/8.-Premiacion-1.wav?rlkey=6vti2clh65sd7ury7chk151nd&st=56306r4e&raw=1",
  },
  {
    match: "Lista de los guerreros",
    title: "Lista de los guerreros",
    genre: "Ska",
    audio: "https://www.dropbox.com/scl/fi/4fwiciqmvr2oxkytubpzo/9.-Lista-de-los-guerreros-1.wav?rlkey=8h7vcrs3l28ohnxca2ho1uqg6&st=val66cp4&raw=1",
  },
  {
    match: "Gloria eterna",
    title: "Gloria eterna",
    genre: "Canción homenaje al 10",
    audio: "https://www.dropbox.com/scl/fi/5nlaog95oysaqz2dbdoeg/10.-Gloria-eterna-1.wav?rlkey=cre0wh4766y7p6934nhioqx55&st=dxhxfluz&raw=1",
  },
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const slides = document.querySelectorAll(".hero-slide");

if (slides.length > 1 && !reduceMotion) {
  let currentSlide = 0;
  window.setInterval(() => {
    slides[currentSlide].classList.remove("is-active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("is-active");
  }, 4600);
}

const playSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>`;
const pauseSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`;
const volumeOnSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const volumeOffSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;

let sharedVolume = (() => {
  try {
    const saved = Number(localStorage.getItem("juanenriquez_volume"));
    return Number.isFinite(saved) && saved >= 0 && saved <= 1 ? saved : 1;
  } catch {
    return 1;
  }
})();
let lastNonZeroVolume = sharedVolume > 0 ? sharedVolume : 1;

function applyVolumeToAll(val) {
  sharedVolume = val;
  if (val > 0) lastNonZeroVolume = val;
  try {
    localStorage.setItem("juanenriquez_volume", String(val));
  } catch {}

  const isMuted = val === 0;
  document.querySelectorAll(".track-audio").forEach((a) => {
    a.volume = val;
    a.muted = isMuted;
  });
  document.querySelectorAll(".volume-slider").forEach((s) => {
    s.value = String(val);
  });
  document.querySelectorAll(".volume-toggle").forEach((btn) => {
    btn.innerHTML = isMuted ? volumeOffSvg : volumeOnSvg;
    btn.setAttribute("aria-label", isMuted ? "Activar sonido" : "Silenciar");
  });
}

function createTrackRow(track, index) {
  const article = document.createElement("article");
  article.className = "track-row";
  article.innerHTML = `
    <div class="track-main">
      <span class="track-num">${String(index + 1).padStart(2, "0")}</span>
      <button class="play-toggle" type="button" aria-label="Reproducir ${track.title}">${playSvg}</button>
      <div class="track-title">${track.title}</div>
      <div class="track-match">${track.match}</div>
      <div class="track-genre">${track.genre}</div>
    </div>
    <div class="track-scrubber">
      <input class="player-progress" type="range" min="0" max="100" value="0" step="0.1" aria-label="Progreso de ${track.title}" />
      <span class="player-time">0:00 / 0:00</span>
      <div class="volume-control">
        <button class="volume-toggle" type="button" aria-label="Silenciar">${sharedVolume === 0 ? volumeOffSvg : volumeOnSvg}</button>
        <input class="volume-slider" type="range" min="0" max="1" value="${sharedVolume}" step="0.01" aria-label="Volumen de ${track.title}" />
      </div>
    </div>
    <audio class="track-audio" preload="metadata" src="${track.audio}"></audio>
  `;
  const audio = article.querySelector("audio");
  if (audio) {
    audio.volume = sharedVolume;
    audio.muted = sharedVolume === 0;
  }
  return article;
}

const grid = document.querySelector("#trackGrid");
tracks.forEach((track, index) => grid?.appendChild(createTrackRow(track, index)));

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
}

function updatePlayer(audio) {
  const row = audio.closest(".track-row");
  const progress = row?.querySelector(".player-progress");
  const time = row?.querySelector(".player-time");
  if (!progress || !time) return;

  const duration = audio.duration || 0;
  const current = audio.currentTime || 0;
  progress.value = duration ? String((current / duration) * 100) : "0";
  time.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
}

function setPlaybackState(button, isPlaying) {
  const row = button.closest(".track-row");
  const title = row?.querySelector(".track-title")?.textContent || "tema";
  button.classList.toggle("is-playing", isPlaying);
  row?.classList.toggle("is-active", isPlaying);
  button.innerHTML = isPlaying ? pauseSvg : playSvg;
  button.setAttribute("aria-label", `${isPlaying ? "Pausar" : "Reproducir"} ${title}`);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".play-toggle");
  if (!button) return;

  const row = button.closest(".track-row");
  const audio = row?.querySelector("audio");
  if (!audio) return;

  document.querySelectorAll("audio").forEach((otherAudio) => {
    if (otherAudio !== audio) {
      otherAudio.pause();
      const otherButton = otherAudio.closest(".track-row")?.querySelector(".play-toggle");
      if (otherButton) setPlaybackState(otherButton, false);
    }
  });

  if (audio.paused) {
    setPlaybackState(button, true);
    audio.play().catch(() => setPlaybackState(button, false));
  } else {
    audio.pause();
    setPlaybackState(button, false);
  }
});

document.addEventListener("pause", (event) => {
  if (!event.target.matches("audio")) return;
  const button = event.target.closest(".track-row")?.querySelector(".play-toggle");
  if (button) setPlaybackState(button, false);
}, true);

document.addEventListener("timeupdate", (event) => {
  if (event.target.matches("audio")) updatePlayer(event.target);
}, true);

document.addEventListener("loadedmetadata", (event) => {
  if (event.target.matches("audio")) updatePlayer(event.target);
}, true);

document.addEventListener("ended", (event) => {
  if (!event.target.matches("audio")) return;
  const audio = event.target;
  const button = audio.closest(".track-row")?.querySelector(".play-toggle");
  if (button) setPlaybackState(button, false);
  audio.currentTime = 0;
  updatePlayer(audio);
}, true);

document.addEventListener("input", (event) => {
  const vol = event.target.closest(".volume-slider");
  if (vol) {
    applyVolumeToAll(Number(vol.value));
    return;
  }
  const progress = event.target.closest(".player-progress");
  if (!progress) return;
  const audio = progress.closest(".track-row")?.querySelector("audio");
  if (!audio || !audio.duration) return;
  audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  updatePlayer(audio);
});

document.addEventListener("click", (event) => {
  const volBtn = event.target.closest(".volume-toggle");
  if (!volBtn) return;
  applyVolumeToAll(sharedVolume === 0 ? lastNonZeroVolume : 0);
});

const lightbox = document.querySelector("#imageLightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxClose = lightbox?.querySelector(".lightbox-close");

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  lightboxImage.alt = "";
}

document.querySelectorAll(".moment-figure img, .cover-frame img").forEach((image) => {
  image.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    lightboxClose?.focus();
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

const menuToggle = document.getElementById("menu-toggle");
document.querySelectorAll("[data-menu-link]").forEach((link) => {
  link.addEventListener("click", () => {
    if (menuToggle) menuToggle.checked = false;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    if (menuToggle) menuToggle.checked = false;
  }
});
