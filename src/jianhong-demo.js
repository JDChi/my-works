const stage = document.querySelector("[data-jianhong-demo]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (stage && !reducedMotion.matches && "IntersectionObserver" in window) {
  playInView(stage);
}

function playInView(stage) {
  const visibleFraction = 0.6;
  let video;
  let inView = false;
  let active = true;

  function finish() {
    active = false;
    observer.disconnect();
    document.removeEventListener("visibilitychange", syncPlayback);
  }

  function restoreScreenshot() {
    finish();
    reducedMotion.removeEventListener("change", onMotionChange);
    if (video) {
      video.remove();
      video.removeAttribute("src");
      video.load();
    }
  }

  function onMotionChange() {
    if (reducedMotion.matches) restoreScreenshot();
  }

  function syncPlayback() {
    if (!active) return;
    if (!inView || document.hidden) {
      video?.pause();
      return;
    }

    if (!video) {
      const narrow = window.matchMedia("(max-width: 560px)").matches;
      video = document.createElement("video");
      video.hidden = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("aria-hidden", "true");
      video.addEventListener("playing", () => { video.hidden = false; }, { once: true });
      video.addEventListener("ended", finish, { once: true });
      video.addEventListener("error", restoreScreenshot, { once: true });
      video.src = narrow ? "./media/jianhong-mobile.mp4" : "./media/jianhong-desktop.mp4";
      stage.append(video);
    }

    video.play().catch(error => {
      // A quick scroll or switching tabs can pause a pending play request.
      if (active && error.name !== "AbortError") restoreScreenshot();
    });
  }

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= visibleFraction;
    syncPlayback();
  }, { threshold: visibleFraction });

  observer.observe(stage);
  document.addEventListener("visibilitychange", syncPlayback);
  reducedMotion.addEventListener("change", onMotionChange);
}
