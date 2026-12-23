(function () {
  const TARGET = 1;
  const MIN = 2;
  const MAX = 16;
  const SKIP = '.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern';
  const BADGE = '.ytp-ad-player-overlay-layout__ad-info-container, .ytp-ad-simple-ad-badge, .ytp-ad-badge';

  let saved = null;

  function adCount() {
    const el = document.querySelector(BADGE);
    const text = el ? el.textContent : '';
    const m = text.match(/\d+\s+of\s+(\d+)/i);
    return m ? parseInt(m[1], 10) : 1;
  }

  function update(e) {
    const video = e.target;
    const player = video.closest('#movie_player');
    if (!player) return;

    const showingAd = player.classList.contains('ad-showing');

    if (!showingAd) {
      if (saved) {
        video.playbackRate = saved.rate;
        video.muted = saved.muted;
        saved = null;
      }
      return;
    }

    if (!saved) {
      saved = { rate: video.playbackRate, muted: video.muted };
    }

    video.muted = true;

    const skipBtn = document.querySelector(SKIP);
    if (skipBtn) skipBtn.click();

    const count = adCount();
    const rate = Math.min(MAX, Math.max(MIN, (video.duration * count) / TARGET));
    video.playbackRate = rate;
  }

  const events = ['loadedmetadata', 'durationchange', 'playing', 'timeupdate', 'ratechange'];
  events.forEach((evt) => {
    document.addEventListener(evt, update, true);
  });
})();
