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
  ["Sunrise", "assets/music/song1.mp3"],

  ["Chai Time", "assets/music/song2.mp3"],

  ["Mountain Morning", "assets/music/song3.mp3"],

  ["Peaceful Piano", "assets/music/song4.mp3"],

  ["Happy Morning", "assets/music/song5.mp3"],

  ["Golden Hour", "assets/music/song6.mp3"],

  ["Morning Hour", "assets/music/song7.mp3"],

  ["What a Morning", "assets/music/song8.mp3"],

  ["A Soft Morning", "assets/music/song9.mp3"],

  ["Coffee & Sunshine", "assets/music/song10.mp3"],

  ["Dreamy Morning", "assets/music/song11.mp3"],

  ["Mountain Breeze", "assets/music/song12.mp3"],

  ["First Light", "assets/music/song13.mp3"],

  ["Morning Clouds", "assets/music/song14.mp3"],

  ["Warm Sunshine", "assets/music/song15.mp3"],

  ["Quiet Mountains", "assets/music/song16.mp3"],

  ["A Beautiful Day", "assets/music/song17.mp3"],

  ["Sunlight & Tea", "assets/music/song18.mp3"],

  ["Peaceful Sunrise", "assets/music/song19.mp3"],

  ["Until The Morning", "assets/music/song20.mp3"],

  ["Morning Melody", "assets/music/song21.mp3"],

  ["Whispers of Dawn", "assets/music/song22.mp3"],

  ["Tea Under the Sun", "assets/music/song23.mp3"],

  ["Into the Sunrise", "assets/music/song24.mp3"],

  ["Misty Mountain", "assets/music/song25.mp3"],

  ["A Little Sunshine", "assets/music/song26.mp3"],

  ["Dawn by the Window", "assets/music/song27.mp3"],

  ["Clouds & Coffee", "assets/music/song28.mp3"],

  ["Golden Morning", "assets/music/song29.mp3"],

  ["Where The Morning Begins", "assets/music/song30.mp3"],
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
