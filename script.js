/* =========================================
   A MORNING SOMEWHERE
========================================= */

/* =========================================
   ELEMENTS
========================================= */

const app = document.getElementById("app");

const story = document.getElementById("story");

const eyebrow = document.getElementById("eyebrow");

const title = document.getElementById("title");

const subtitle = document.getElementById("subtitle");

const action = document.getElementById("action");

const clock = document.getElementById("clock");

const progress = document.getElementById("progress");

const toast = document.getElementById("toast");

/* =========================================
   STORY DATA
========================================= */

let stage = 0;

const scenes = [
  {
    eyebrow: "A quiet morning",

    title: "Hey...",

    subtitle: "Wake up.",

    button: "Wake up ☀",

    time: "06:00",

    progress: 18,
  },

  {
    eyebrow: "It's still early",

    title: "Take your time.",

    subtitle: "The world is still asleep.",

    button: "Stay a little longer",

    time: "06:05",

    progress: 36,
  },

  {
    eyebrow: "One little choice",

    title: "Or see the morning.",

    subtitle: "Something beautiful is waiting outside.",

    button: "Show me →",

    time: "06:10",

    progress: 58,
  },
];

/* =========================================
   CHANGE STORY
========================================= */

function setScene(index) {
  const scene = scenes[index];

  eyebrow.textContent = scene.eyebrow;

  title.textContent = scene.title;

  subtitle.textContent = scene.subtitle;

  action.textContent = scene.button;

  clock.textContent = scene.time;

  progress.style.width = scene.progress + "%";

  story.animate(
    [
      {
        opacity: 0,

        transform: "translate(-50%, -47%)",
      },

      {
        opacity: 1,

        transform: "translate(-50%, -50%)",
      },
    ],

    {
      duration: 650,

      easing: "ease-out",
    },
  );
}

/* =========================================
   MAIN BUTTON
========================================= */

action.addEventListener("click", () => {
  stage++;

  /* FIRST TWO SCENES */

  if (stage < 3) {
    setScene(stage);

    if (stage === 1) {
      app.classList.add("dawn");
    }

    return;
  }

  /* =================================
           SUNRISE
        ================================= */

  story.classList.add("exit");

  app.classList.add("day");

  clock.textContent = "06:20";

  progress.style.width = "100%";

  setTimeout(
    () => {
      story.style.display = "none";

      showToast("You made it. Enjoy the morning. 🌅");

      startMusic();
    },

    850,
  );
});

/* =========================================
   MUSIC
========================================= */

const songs = [
  ["Atif Aslam: Pehli Dafa Song", "assets/music/Pehli_Dafa.mp3"],

  ["Tum Ho", "assets/music/Tum_Ho.mp3"],

  ["Tera Hone Laga Hoon", "assets/music/Tera_Hone_laga_hoon.mp3"],

  ["Bin Tere", "assets/music/Bin_Tere.mp3"],

  ["Tum Ho Toh", "assets/music/Tum_Ho_Toh.mp3"],

  ["O Rangrez", "assets/music/O_Rangrez.mp3"],

  ["Samjhawan", "assets/music/Samjhawan.mp3"],

  ["Jiya Dhadak Dhadak Jaye", "assets/music/Jiya_Dhadak_Dhadak_Jaye.mp3"],

  ["Tere Bina", "assets/music/Tere_Bina.mp3"],

  ["Ishqa Ve", "assets/music/Ishqa_Ve.mp3"],

  [
    "Kiska Hai Ye Tumko Intezar Main Hoon Na",
    "assets/music/Kiska_Hai_Ye_Tumko_Intezar_Main_Hoon_Na.mp3",
  ],

  ["Naina Da Kya Kasoor", "assets/music/Naina_Da_Kya_Kasoor.mp3"],

  ["Hoshwalon Ko Khabar Kya", "assets/music/Hoshwalon_Ko_Khabar_Kya.mp3"],

  ["Saudebaazi", "assets/music/Saudebaazi.mp3"],

  [
    "Hona Tha Pyar Hua Mere Yaar",
    "assets/music/Hona_Tha_Pyar_Hua_Mere_Yaar.mp3",
  ],

  ["Channa Ve", "assets/music/Channa_Ve.mp3"],

  [
    "Dil Kyun Yeh Mera Shor Kare",
    "assets/music/Dil_Kyun_Yeh_Mera_Shor_Kare.mp3",
  ],

  ["Yeh Fitoor Mera", "assets/music/Yeh_Fitoor_Mera.mp3"],

  ["Phir Le Aya Dil", "assets/music/Phir_Le_Aya_Dil.mp3"],

  ["Maana Ke Hum Yaar Nahin", "assets/music/Maana_Ke_Hum_Yaar_Nahin.mp3"],

  ["Aaj Din Chadheya", "assets/music/Aaj_Din_Chadheya.mp3"],

  ["Teri Deewani", "assets/music/Teri_Deewani.mp3"],

  ["Enna Sona", "assets/music/Enna_Sona.mp3"],

  ["Saibo", "assets/music/Saibo.mp3"],

  ["Pal Pal Har Pal", "assets/music/Pal_Pal_Har_Pal.mp3"],

  ["Haan Ke Haan", "assets/music/Haan_Ke_Haan.mp3"],

  ["Kinna Sona", "assets/music/Kinna_Sona.mp3"],

  ["Humsafar", "assets/music/Humsafar.mp3"],

  ["Tere Bin", "assets/music/Tere_Bin.mp3"],

  ["SAB TERA", "assets/music/SAB_TERA.mp3"],
];

let currentSong = 0;

const audio = new Audio();

audio.preload = "metadata";

const songName = document.getElementById("song");

const musicBar = document.getElementById("bar");

const playButton = document.getElementById("play");

const nextButton = document.getElementById("next");

const previousButton = document.getElementById("prev");

const muteButton = document.getElementById("mute");

/* =========================================
   LOAD SONG
========================================= */

function loadSong(index, autoPlay = false) {
  currentSong = (index + songs.length) % songs.length;

  songName.textContent = songs[currentSong][0];

  musicBar.style.width = "0%";

  audio.src = songs[currentSong][1];

  if (autoPlay) {
    audio
      .play()

      .then(() => {
        playButton.textContent = "❚❚";
      })

      .catch(() => {
        showToast("Add your MP3 files to assets/music/");
      });
  }
}

/* =========================================
   START MUSIC
========================================= */

function startMusic() {
  loadSong(currentSong, true);
}

/* =========================================
   PLAY / PAUSE
========================================= */

playButton.addEventListener("click", () => {
  if (audio.paused) {
    audio
      .play()

      .then(() => {
        playButton.textContent = "❚❚";
      })

      .catch(() => {
        showToast("Add your MP3 files to assets/music/");
      });
  } else {
    audio.pause();

    playButton.textContent = "▶";
  }
});

/* =========================================
   NEXT
========================================= */

nextButton.addEventListener("click", () => {
  loadSong(currentSong + 1, true);

  playButton.textContent = "❚❚";
});

/* =========================================
   PREVIOUS
========================================= */

previousButton.addEventListener("click", () => {
  loadSong(currentSong - 1, true);

  playButton.textContent = "❚❚";
});

/* =========================================
   MUTE
========================================= */

muteButton.addEventListener("click", () => {
  audio.muted = !audio.muted;

  muteButton.textContent = audio.muted ? "🔇" : "🔊";
});

/* =========================================
   MUSIC PROGRESS
========================================= */

audio.addEventListener("timeupdate", () => {
  if (audio.duration && Number.isFinite(audio.duration)) {
    const percentage = (audio.currentTime / audio.duration) * 100;

    musicBar.style.width = percentage + "%";
  }
});

/* =========================================
   AUTO NEXT SONG
========================================= */

audio.addEventListener("ended", () => {
  loadSong(currentSong + 1, true);
});

/* =========================================
   TOAST
========================================= */

function showToast(message) {
  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(
    () => {
      toast.classList.remove("show");
    },

    2500,
  );
}

/* =========================================
   INTERACTION AFTER SUNRISE
========================================= */

app.addEventListener("click", (event) => {
  if (app.classList.contains("day") && !event.target.closest(".player")) {
    showToast("Breathe in. Slow morning. ☕");
  }
});

/* =========================================
   INITIAL SONG
========================================= */

loadSong(0);
