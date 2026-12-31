
const screens = document.querySelectorAll(".screen");

const progress = document.getElementById("progress");

const envelope = document.getElementById("envelope");
const envelopeCta = document.getElementById("envelopeCta");
const envelopeHint = document.getElementById("envelopeHint");

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

const restartButton = document.getElementById("restartButton");

let currentIndex = 0;
let envelopeOpened = false;

function updateProgress() {
  progress.textContent =
    `${String(currentIndex + 1).padStart(2, "0")} / ${String(screens.length).padStart(2, "0")}`;
}

function showScreen(index) {
  if (index < 0 || index >= screens.length) return;

  screens[currentIndex].classList.remove("active");

  currentIndex = index;

  screens[currentIndex].classList.add("active");

  updateProgress();
}

function nextScreen() {
  if (currentIndex < screens.length - 1) {
    showScreen(currentIndex + 1);
  }
}

/* NORMAL NAVIGATION */

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", nextScreen);
});

/* MUSIC */

function updateMusicUI() {
  const playing = !music.paused;

  musicIcon.textContent = playing ? "♫" : "♪";
  musicLabel.textContent = playing ? "ON" : "OFF";
}

async function playMusic() {
  try {
    await music.play();
  } catch (error) {
    updateMusicUI();

    envelopeHint.textContent =
      "Letter opened! Tap the music icon to play ♡";
  }
}

musicToggle.addEventListener("click", async () => {

  if (!music.paused) {
    music.pause();
  } else {
    await playMusic();
  }

  updateMusicUI();
});

music.addEventListener("play", updateMusicUI);
music.addEventListener("pause", updateMusicUI);

/* OPEN LETTER */

function openLetter() {

  if (envelopeOpened) return;

  envelopeOpened = true;

  envelope.classList.add("opened");

  envelopeHint.textContent =
    "A little surprise is waiting inside ♡";

  envelopeCta.innerHTML =
    'Continue <span>→</span>';

  playMusic();
}

envelope.addEventListener("click", openLetter);

envelopeCta.addEventListener("click", () => {

  if (!envelopeOpened) {
    openLetter();
  } else {
    nextScreen();
  }

});

/* RESTART */

restartButton.addEventListener("click", () => {
  showScreen(0);
});

/* KEYBOARD */

document.addEventListener("keydown", event => {

  if (event.key === "ArrowRight") {
    nextScreen();
  }

  if (event.key === "ArrowLeft" && currentIndex > 0) {
    showScreen(currentIndex - 1);
  }

});

/* INITIALIZE */

updateProgress();
updateMusicUI();
