/* ==========================================================================
   Custom Dark-Studio Video Player Component
   ========================================================================== */
(function () {
  const ICONS = {
    play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    playLarge: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-left:2px" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>',
    volOn: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>',
    volOff: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',
    repeat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
    max: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    min: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  };

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const total = Math.floor(sec);
    const mins = Math.floor(total / 60);
    const rem = total % 60;
    return String(mins).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
  }

  window.mountVideoPlayer = function (container, src, title) {
    let loop = true;
    let muted = false;
    let volume = 0.85;
    let duration = 0;
    let hideTimer = null;

    container.innerHTML =
      '<div class="studio-video-player">' +
      '  <video class="studio-video-element" autoplay loop playsinline disablepictureinpicture disableremoteplayback controlslist="nodownload noplaybackrate"></video>' +
      '  <button type="button" class="studio-video-center-play" aria-label="Play video" hidden>' +
      ICONS.playLarge +
      '  </button>' +
      '  <div class="studio-video-hud visible">' +
      '    <div class="studio-video-scrubber-row">' +
      '      <div class="studio-video-track">' +
      '        <div class="studio-video-track-fill" style="width: 0%"></div>' +
      '        <input type="range" min="0" max="1" step="0.05" value="0" aria-label="Seek video timeline" class="studio-video-range" />' +
      '      </div>' +
      '    </div>' +
      '    <div class="studio-video-controls-row">' +
      '      <div class="studio-video-left">' +
      '        <button type="button" class="studio-video-btn js-vp-play" aria-label="Pause video" title="Pause (Space)">' +
      ICONS.pause +
      '        </button>' +
      '        <span class="studio-video-time">00:00 <span style="opacity:0.45">/</span> 00:00</span>' +
      '      </div>' +
      '      <div class="studio-video-right">' +
      '        <div class="studio-video-volume-group">' +
      '          <button type="button" class="studio-video-btn js-vp-mute" aria-label="Mute" title="Mute / Unmute (M)">' +
      ICONS.volOn +
      '          </button>' +
      '          <div class="studio-video-vol-track">' +
      '            <div class="studio-video-track-fill js-vp-vol-fill" style="width: 85%"></div>' +
      '            <input type="range" min="0" max="1" step="0.05" value="0.85" aria-label="Video volume" class="studio-video-range js-vp-vol-range" />' +
      '          </div>' +
      '        </div>' +
      '        <button type="button" class="studio-video-btn active js-vp-loop" aria-label="Disable loop" aria-pressed="true" title="Loop playback">' +
      ICONS.repeat +
      '        </button>' +
      '        <button type="button" class="studio-video-btn js-vp-fs" aria-label="Fullscreen" title="Fullscreen (F)">' +
      ICONS.max +
      '        </button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    const playerEl = container.querySelector('.studio-video-player');
    const video = container.querySelector('.studio-video-element');
    const centerPlay = container.querySelector('.studio-video-center-play');
    const hud = container.querySelector('.studio-video-hud');
    const seekFill = container.querySelector('.studio-video-track .studio-video-track-fill');
    const seekRange = container.querySelector('.studio-video-track .studio-video-range');
    const playBtn = container.querySelector('.js-vp-play');
    const timeLabel = container.querySelector('.studio-video-time');
    const muteBtn = container.querySelector('.js-vp-mute');
    const volFill = container.querySelector('.js-vp-vol-fill');
    const volRange = container.querySelector('.js-vp-vol-range');
    const loopBtn = container.querySelector('.js-vp-loop');
    const fsBtn = container.querySelector('.js-vp-fs');

    video.src = encodeURI(src);
    video.setAttribute('aria-label', title);

    function scheduleHudHide() {
      if (hideTimer !== null) window.clearTimeout(hideTimer);
      hud.classList.add('visible');
      hideTimer = window.setTimeout(function () {
        if (!video.paused) hud.classList.remove('visible');
      }, 2200);
    }

    function syncPlayState() {
      const playing = !video.paused;
      centerPlay.hidden = playing;
      playBtn.innerHTML = playing ? ICONS.pause : ICONS.play;
      playBtn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
      playBtn.setAttribute('title', playing ? 'Pause (Space)' : 'Play (Space)');
      if (!playing) {
        hud.classList.add('visible');
      }
    }

    function syncTime() {
      const curr = video.currentTime || 0;
      const dur = duration || video.duration || 0;
      const pct = dur > 0 ? Math.min(100, (curr / dur) * 100) : 0;
      seekFill.style.width = pct + '%';
      seekRange.max = String(dur || 1);
      seekRange.value = String(curr);
      timeLabel.innerHTML =
        formatTime(curr) + ' <span style="opacity:0.45">/</span> ' + formatTime(dur);
    }

    function togglePlay() {
      if (video.paused) {
        video.play().catch(function () {});
        scheduleHudHide();
      } else {
        video.pause();
        hud.classList.add('visible');
      }
    }

    function toggleMute() {
      muted = !video.muted;
      video.muted = muted;
      const eff = muted ? 0 : volume;
      muteBtn.innerHTML = eff === 0 ? ICONS.volOff : ICONS.volOn;
      muteBtn.setAttribute('aria-label', eff === 0 ? 'Unmute' : 'Mute');
      volFill.style.width = eff * 100 + '%';
      volRange.value = String(eff);
      scheduleHudHide();
    }

    function toggleFullscreen() {
      if (document.fullscreenElement === playerEl) {
        document.exitFullscreen().catch(function () {});
      } else if (playerEl.requestFullscreen) {
        playerEl.requestFullscreen().catch(function () {});
      }
    }

    function onFsChange() {
      const isFs = document.fullscreenElement === playerEl;
      playerEl.classList.toggle('is-fullscreen', isFs);
      fsBtn.innerHTML = isFs ? ICONS.min : ICONS.max;
      fsBtn.setAttribute('aria-label', isFs ? 'Exit fullscreen' : 'Fullscreen');
    }

    function onKeyDown(e) {
      const target = e.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    }

    video.addEventListener('loadedmetadata', function () {
      duration = video.duration || 0;
      video.volume = volume;
      syncTime();
    });
    video.addEventListener('timeupdate', syncTime);
    video.addEventListener('play', syncPlayState);
    video.addEventListener('pause', syncPlayState);
    video.addEventListener('click', togglePlay);

    centerPlay.addEventListener('click', togglePlay);
    playBtn.addEventListener('click', togglePlay);
    muteBtn.addEventListener('click', toggleMute);
    fsBtn.addEventListener('click', toggleFullscreen);

    seekRange.addEventListener('input', function () {
      video.currentTime = Number(seekRange.value);
      syncTime();
      scheduleHudHide();
    });

    volRange.addEventListener('input', function () {
      volume = Number(volRange.value);
      muted = volume === 0;
      video.volume = volume;
      video.muted = muted;
      muteBtn.innerHTML = muted ? ICONS.volOff : ICONS.volOn;
      volFill.style.width = volume * 100 + '%';
      scheduleHudHide();
    });

    loopBtn.addEventListener('click', function () {
      loop = !loop;
      video.loop = loop;
      loopBtn.classList.toggle('active', loop);
      loopBtn.setAttribute('aria-pressed', String(loop));
      loopBtn.setAttribute('aria-label', loop ? 'Disable loop' : 'Enable loop');
    });

    playerEl.addEventListener('mousemove', scheduleHudHide);
    playerEl.addEventListener('pointerdown', scheduleHudHide);
    playerEl.addEventListener('mouseleave', function () {
      if (!video.paused) hud.classList.remove('visible');
    });

    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);

    syncPlayState();
    scheduleHudHide();

    return {
      destroy: function () {
        if (hideTimer !== null) window.clearTimeout(hideTimer);
        document.removeEventListener('fullscreenchange', onFsChange);
        window.removeEventListener('keydown', onKeyDown);
        video.pause();
        video.removeAttribute('src');
        video.load();
      },
    };
  };
})();
