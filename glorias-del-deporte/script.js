const tracks = [
  {
    title: "Ailín Pérez",
    page: "ailin-perez.html",
    image: "images/ailin-perez.webp",
    audio: "https://www.dropbox.com/scl/fi/ypt6o58hsrr4myketmi6g/TRACK_01_AilinPerez.mp3?rlkey=oq39yqpbzngrso8jttn0ecuyk&st=7g43k5u3&raw=1",
  },
  {
    title: "El Pato Fillol",
    page: "el-pato-fillol.html",
    image: "images/el-pato-fillol.webp",
    audio: "https://www.dropbox.com/scl/fi/xn2q0br7s516g0wwu2bwk/TRACK_02_PatoFillol.mp3?rlkey=vy9ekov85otp1rgow7wllndu0&st=bw06it80&raw=1",
  },
  {
    title: "Esteban Ribovics",
    page: "esteban-ribovics.html",
    image: "images/esteban-ribovics.webp",
    audio: "https://www.dropbox.com/scl/fi/7x3s5arrjt3wzqonc5fad/TRACK_03_EstebanRibovics.mp3?rlkey=7jpcxn6kbiwtav0rue1ygffp3&st=waj4rkgw&raw=1",
  },
  {
    title: "Francisco Prado",
    page: "francisco-prado.html",
    image: "images/francisco-prado.webp",
    audio: "https://www.dropbox.com/scl/fi/l7otsh6dmq1kpecblfd3r/TRACK_04_FranciscoPrado.mp3?rlkey=x20z5hrkwt051pl8srwjtfjjl&st=f9ikkg2t&raw=1",
  },
  {
    title: "Gaby Sabatini",
    page: "gaby-sabatini.html",
    image: "images/gaby-sabatini.webp",
    audio: "https://www.dropbox.com/scl/fi/m04nktuvsrplsx1cmjkrr/TRACK_05_GabySabatini.mp3?rlkey=s6fa5hh27i5rx6bm3wb9i43jb&st=o07b93n6&raw=1",
  },
  {
    title: "Ilia Topuria",
    page: "ilia-topuria.html",
    image: "images/ilia-topuria.webp",
    audio: "https://www.dropbox.com/scl/fi/nl0ywlpz2edowl001bvo0/TRACK_06_IliaTopuria.mp3?rlkey=bnfd3wp2nbci8xy7nndd57hsn&st=0c9bm0g3&raw=1",
  },
  {
    title: "Noche UFC",
    page: "noche-ufc.html",
    image: "images/noche-ufc.webp",
    audio: "https://www.dropbox.com/scl/fi/qi9q2d402goegs3m3rhd5/TRACK_07_NocheUFC.mp3?rlkey=rc15rx079fzqs1dmyyeip6n7n&st=fclebe0t&raw=1",
  },
  {
    title: "Santiago Ponzinibbio",
    page: "santiago-ponzinibbio.html",
    image: "images/santiago-ponzinibbio.webp",
    audio: "https://www.dropbox.com/scl/fi/18wcl03bzixqiddfn6bdl/TRACK_08_SantiagoPonzinibbio.mp3?rlkey=ppixw9fzzgirg9kxer4e123eg&st=qyjxsoj3&raw=1",
  },
];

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
  document.querySelectorAll("audio").forEach((a) => {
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

const tracksGrid = document.querySelector("#tracksGrid");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function pauseOtherTracks(currentAudio) {
  document.querySelectorAll("audio").forEach((audio) => {
    if (audio !== currentAudio) {
      audio.pause();
      const btn = audio.closest(".track-card")?.querySelector(".play-button");
      if (btn) btn.innerHTML = playSvg;
    }
  });
}

function createTrackCard(track, index) {
  const card = document.createElement("article");
  card.className = "track-card";

  card.innerHTML = `
    <a class="track-art-link" href="${track.page}" aria-label="Abrir la página de ${track.title}">
      <div class="track-art">
        <img src="${track.image}" alt="Portada de ${track.title}" loading="lazy" />
      </div>
    </a>
    <div class="track-body">
      <div class="track-header">
        <h3><a href="${track.page}">${track.title}</a></h3>
        <span class="track-num">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="audio-player">
        <button class="play-button" type="button" aria-label="Reproducir ${track.title}">${playSvg}</button>
        <div class="progress-wrap">
          <input class="progress" type="range" min="0" max="100" value="0" step="0.1" aria-label="Progreso de ${track.title}" />
          <div class="time-row">
            <span class="current-time">0:00</span>
            <span class="duration">0:00</span>
          </div>
        </div>
        <audio preload="metadata" src="${track.audio}"></audio>
      </div>
      <div class="track-footer-row">
        <a class="track-page-link" href="${track.page}">Abrir página del tema →</a>
        <div class="volume-control">
          <button class="volume-toggle" type="button" aria-label="Silenciar">${sharedVolume === 0 ? volumeOffSvg : volumeOnSvg}</button>
          <input class="volume-slider" type="range" min="0" max="1" value="${sharedVolume}" step="0.01" aria-label="Volumen de ${track.title}" />
        </div>
      </div>
    </div>
  `;

  const audio = card.querySelector("audio");
  audio.volume = sharedVolume;
  audio.muted = sharedVolume === 0;
  const playButton = card.querySelector(".play-button");
  const progress = card.querySelector(".progress");
  const currentTime = card.querySelector(".current-time");
  const duration = card.querySelector(".duration");
  const volumeSlider = card.querySelector(".volume-slider");
  const volumeToggle = card.querySelector(".volume-toggle");

  volumeSlider.addEventListener("input", () => {
    applyVolumeToAll(Number(volumeSlider.value));
  });

  volumeToggle.addEventListener("click", () => {
    applyVolumeToAll(sharedVolume === 0 ? lastNonZeroVolume : 0);
  });

  playButton.addEventListener("click", async () => {
    if (audio.paused) {
      pauseOtherTracks(audio);
      try {
        await audio.play();
      } catch {
        return;
      }
      playButton.innerHTML = pauseSvg;
      playButton.setAttribute("aria-label", `Pausar ${track.title}`);
    } else {
      audio.pause();
      playButton.innerHTML = playSvg;
      playButton.setAttribute("aria-label", `Reproducir ${track.title}`);
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    const percentage = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    progress.value = String(percentage);
    currentTime.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("ended", () => {
    playButton.innerHTML = playSvg;
    progress.value = "0";
    currentTime.textContent = "0:00";
  });

  progress.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  });

  return card;
}

tracks.forEach((track, index) => {
  tracksGrid?.appendChild(createTrackCard(track, index));
});

const menuToggle = document.getElementById("menu-toggle");
document.querySelectorAll("[data-menu-link]").forEach((link) => {
  link.addEventListener("click", () => {
    if (menuToggle) menuToggle.checked = false;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle) {
    menuToggle.checked = false;
  }
});
