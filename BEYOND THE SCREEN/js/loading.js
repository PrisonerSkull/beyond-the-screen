const dots = document.getElementById("loadingDots");
const video = document.querySelector(".loading-video");

if (dots) {
  let dotCount = 1;

  window.setInterval(() => {
    dotCount = (dotCount % 3) + 1;
    dots.textContent = ".".repeat(dotCount);
  }, 450);
}

// Show the loading animation briefly, then automatically open the main menu.
// The destination is relative to this loading-screen folder.
const MAIN_MENU_URL = "../video-game-main-menu/index.html";
const MINIMUM_LOADING_TIME = 3000;
const VIDEO_READY_TIMEOUT = 7000;

const startedAt = Date.now();
let hasNavigated = false;

function openMainMenu() {
  if (hasNavigated) return;
  hasNavigated = true;

  const remainingTime = Math.max(0, MINIMUM_LOADING_TIME - (Date.now() - startedAt));
  window.setTimeout(() => {
    window.location.href = MAIN_MENU_URL;
  }, remainingTime);
}

if (video) {
  // Start as soon as the loading video is ready to play.
  if (video.readyState >= 3) {
    openMainMenu();
  } else {
    video.addEventListener("canplay", openMainMenu, { once: true });
    // If a browser cannot report video readiness, don't leave the user stuck.
    window.setTimeout(openMainMenu, VIDEO_READY_TIMEOUT);
  }
} else {
  // Graceful fallback if the video element is removed.
  window.setTimeout(openMainMenu, MINIMUM_LOADING_TIME);
}
