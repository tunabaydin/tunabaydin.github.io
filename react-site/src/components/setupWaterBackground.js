export default function setupWaterBackground(video, motion) {
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let pageHidden = false;

  function updatePlayback() {
    if (!video.hasAttribute("src")) return;
    if (document.hidden || pageHidden || motion.matches) video.pause();
    else if (video.paused) video.play().catch(() => {});
  }

  document.addEventListener("visibilitychange", updatePlayback, options);
  motion.addEventListener("change", updatePlayback, options);
  window.addEventListener("pagehide", () => {
    pageHidden = true;
    updatePlayback();
  }, options);
  window.addEventListener("pageshow", () => {
    pageHidden = false;
    updatePlayback();
  }, options);

  return {
    start() {
      if (!video.hasAttribute("src")) {
        video.preload = "metadata";
        video.src = video.dataset.src;
      }
      updatePlayback();
    },
    stop() {
      listeners.abort();
      video.pause();
    },
  };
}
