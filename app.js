/* =========================================================
   HPBD LÊ NGỌC KIM (EM CÍ) — INTERACTIVE LOGIC
   ========================================================= */

// ---------- DATA ----------
const PLAYLIST = [
  {
    title: 'Đa Đoan',
    artist: 'MAD LONG • Ca Sĩ Mặt Nạ 2026',
    type: 'youtube',
    videoId: 'FyHzDUe4SK4',
    tag: 'YT'
  },
  {
    title: 'Đông Tây Nam Bắc',
    artist: 'Ái Phương',
    type: 'youtube',
    videoId: 'IkL6WGRWid0',
    tag: 'YT'
  },
  {
    title: 'Nhất Bái Thiên Địa',
    artist: 'The Flob (prod. CHIN)',
    type: 'youtube',
    videoId: 'Mhv4DuhXr6w',
    tag: 'YT'
  },
  {
    title: 'Một Lời Đồn',
    artist: 'Bệt Band ft. Tuyên • Feel Du Show',
    type: 'youtube',
    videoId: 'tdQ3T4HFv6w',
    tag: 'YT'
  },
  {
    title: 'Happy Birthday (8-bit Mint)',
    artist: 'Chiptune dành riêng cho em Cí 🎂',
    type: 'chiptune',
    tag: '8-BIT'
  }
];

const PHOTOS = [
  { src: 'images/photo-01.jpg', caption: 'Em Cí xinh tươi #01 ✨' },
  { src: 'images/photo-02.jpg', caption: 'Khoảnh khắc đáng yêu #02 🌿' },
  { src: 'images/photo-03.jpg', caption: 'Nụ cười tỏa nắng #03 ☀️' },
  { src: 'images/photo-04.jpg', caption: 'Kỷ niệm thật chill #04 🎀' },
  { src: 'images/photo-05.jpg', caption: 'Đi chơi siêu vui nè #05 🦜' },
  { src: 'images/photo-06.jpg', caption: 'Một ngày thật đẹp #06 💚' },
  { src: 'images/photo-07.jpg', caption: 'Dễ thương xỉu #07 ✨' },
  { src: 'images/photo-08.jpg', caption: 'Lưu giữ thanh xuân #08 📸' },
  { src: 'images/photo-09.jpg', caption: 'Hai đứa mình nhí nhố #09 💕' },
  { src: 'images/photo-10.jpg', caption: 'Góc nhỏ bình yên #10 🍃' },
  { src: 'images/photo-11.jpg', caption: 'Mãi rạng rỡ nha #11 🌸' },
  { src: 'images/photo-12.jpg', caption: 'Em Cí cute quá trời #12 🎂' },
  { src: 'images/photo-13.jpg', caption: 'Năng lượng tích cực #13 ⭐' },
  { src: 'images/photo-14.jpg', caption: 'Đẹp đôi hết nấc #14 💐' }
];

const MAP_PINS = [
  { x: 18, y: 30, icon: '🦜', photoIdx: 4, title: 'Chuyến đi chơi siêu vui', caption: 'Em Cí đội nón thú cưng cho chim ăn nè!' },
  { x: 46, y: 42, icon: '💕', photoIdx: 8, title: 'Buổi hẹn ăn ngon', caption: 'Nháy mắt một cái là tim anh tan chảy luôn.' },
  { x: 76, y: 30, icon: '💐', photoIdx: 13, title: 'Ngày thật rạng rỡ', caption: 'Áo dài hồng & vest xanh dưới cổng hoa siêu xinh!' },
  { x: 80, y: 74, icon: '✨', photoIdx: 0, title: 'Góc chụp cận siêu xinh', caption: 'Lúc nào cũng giữ nụ cười tươi tắn như này nha.' },
  { x: 28, y: 78, icon: '🎂', photoIdx: 11, title: 'Tuổi 24 thật bình an', caption: 'Chúc em Cí tuổi mới luôn hạnh phúc và thành công!' }
];

const LETTER_TEXT = `Hehe, chúc mừng sinh nhật em Cí nhó!

Cả năm qua em Cí đã làm rất tốt rồi. Sang tuổi mới, chúc em luôn giữ mãi năng lượng tích cực, thật nhiều niềm vui và hạnh phúc bên gia đình, người thân. Mong em tuổi mới công việc thuận lợi, gặt hái thêm thật nhiều thành công, lúc nào cũng dồi dào sức khỏe và bình an nha!

Áí nhì ô <3 <3 <3`;

// ---------- CONFETTI ENGINE ----------
const confettiCanvas = document.getElementById('confetti-canvas');
const cCtx = confettiCanvas.getContext('2d');
let confettiPieces = [];
let confettiAnimId = null;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeConfetti);
resizeConfetti();

function launchConfetti(count = 110) {
  const colors = ['#6ee7b7', '#ff8fab', '#ffe38f', '#64dfdf', '#ffad8f', '#ffffff'];
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -10 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      life: 160 + Math.random() * 80
    });
  }
  if (!confettiAnimId) animateConfetti();
}

function animateConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vrot;
    p.life--;
    cCtx.save();
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rot);
    cCtx.fillStyle = p.color;
    cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    cCtx.restore();
  });
  confettiPieces = confettiPieces.filter((p) => p.life > 0 && p.y < confettiCanvas.height + 30);
  if (confettiPieces.length > 0) {
    confettiAnimId = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimId = null;
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

// ---------- STAGE NAVIGATION ----------
const stageIntro = document.getElementById('stage-intro');
const stageWish = document.getElementById('stage-wish');
const stageWorld = document.getElementById('stage-world');

function showStage(target) {
  [stageIntro, stageWish, stageWorld].forEach((s) => s.classList.remove('stage-active'));
  target.classList.add('stage-active');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Stage 1: Bouquet click
const btnOpenBouquet = document.getElementById('btn-open-bouquet');
function openIntro() {
  launchConfetti(45);
  showStage(stageWish);
}
btnOpenBouquet.addEventListener('click', openIntro);
btnOpenBouquet.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openIntro();
  }
});

// Stage 2: Playful Wish Dialog
const wishDialog = document.querySelector('.wish-dialog');
const wishTitlebar = document.getElementById('wish-titlebar');
const wishHeading = document.getElementById('wish-heading');
const wishDesc = document.getElementById('wish-desc');
const btnWishYes = document.getElementById('btn-wish-yes');
const btnWishNo = document.getElementById('btn-wish-no');
let noClickCount = 0;

btnWishNo.addEventListener('click', () => {
  noClickCount++;
  wishDialog.classList.remove('shake');
  void wishDialog.offsetWidth;
  wishDialog.classList.add('shake');

  if (noClickCount === 1) {
    wishTitlebar.textContent = 'ERROR_404.exe';
    wishHeading.textContent = "ERROR 404: Không tìm thấy nút 'Không'!";
    wishDesc.textContent = 'Hệ thống chỉ nhận điều ước dễ thương của em Cí thui, thử lại đi nhó 🥺';
    btnWishYes.textContent = 'Ước luôn nè! ✨';
    btnWishNo.textContent = 'Vẫn bấm Không';
  } else {
    wishTitlebar.textContent = 'just_one_wish.exe';
    wishHeading.textContent = 'Chắc chưa đó em Cí? Chỉ một điều ước nhỏ xíu thui mà 🎂';
    wishDesc.textContent = 'Nhắm mắt ước tuổi 24 thật nhiều niềm vui rồi mở quà nha!';
    btnWishYes.textContent = 'Ok ước nè! 💚';
    btnWishNo.classList.add('hidden');
  }
});

const ribbonStack = document.getElementById('ribbon-stack');

function playRibbonReveal() {
  if (!ribbonStack) return;
  ribbonStack.classList.remove('revealed');
  void ribbonStack.offsetWidth;
  ribbonStack.classList.add('revealed');
}

if (ribbonStack) {
  ribbonStack.querySelectorAll('.ribbon-banner').forEach((banner) => {
    banner.addEventListener('click', () => {
      launchConfetti(45);
      playCelebrationChime();
    });
  });
}

btnWishYes.addEventListener('click', () => {
  launchConfetti(140);
  playCelebrationChime();
  showStage(stageWorld);
  playRibbonReveal();
  startLetterTypewriter();
});

// ---------- MUSIC PLAYER (AUDIO-ONLY YOUTUBE + 8-BIT CHIPTUNE) ----------
const trackListEl = document.getElementById('track-list');
const ytIframe = document.getElementById('yt-iframe');
const eqBars = document.getElementById('eq-bars');
const waveStatus = document.getElementById('wave-status');
const npTitle = document.getElementById('np-title');
const pillTrackText = document.getElementById('pill-track-text');
const pillLiveDot = document.getElementById('pill-live-dot');
const pillToggleBtn = document.getElementById('pill-toggle-btn');
const btnPlayCurrent = document.getElementById('btn-play-current');
const vinylDisc = document.getElementById('vinyl-disc');
const vinylArm = document.getElementById('vinyl-arm');

let currentTrackIdx = 0;
let isPlaying = false;
let chiptuneTimer = null;
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// 8-bit Happy Birthday melody notes [frequency Hz, duration ms]
const HPBD_NOTES = [
  [262, 260], [262, 160], [294, 420], [262, 420], [349, 420], [330, 760],
  [262, 260], [262, 160], [294, 420], [262, 420], [392, 420], [349, 760],
  [262, 260], [262, 160], [523, 420], [440, 420], [349, 420], [330, 420], [294, 600],
  [466, 260], [466, 160], [440, 420], [349, 420], [392, 420], [349, 820]
];

function stopChiptune() {
  if (chiptuneTimer) {
    clearTimeout(chiptuneTimer);
    chiptuneTimer = null;
  }
}

function playChiptuneLoop(step = 0) {
  if (!isPlaying || PLAYLIST[currentTrackIdx].type !== 'chiptune') return;
  const ctx = getAudioContext();
  const [freq, dur] = HPBD_NOTES[step % HPBD_NOTES.length];
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0.06, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur / 1000);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur / 1000);

  chiptuneTimer = setTimeout(() => playChiptuneLoop(step + 1), dur + 45);
}

function playCelebrationChime() {
  try {
    const ctx = getAudioContext();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = ctx.currentTime + i * 0.11;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  } catch (_) {
    // Ignore audio context restriction
  }
}

function updatePlayerUI() {
  const track = PLAYLIST[currentTrackIdx];
  npTitle.textContent = `${track.title} — ${track.artist}`;
  pillTrackText.textContent = `${track.title} • ${track.artist}`;

  vinylDisc.classList.toggle('spinning', isPlaying);
  vinylArm.classList.toggle('active', isPlaying);
  eqBars.classList.toggle('playing', isPlaying);
  pillLiveDot.classList.toggle('playing', isPlaying);
  pillToggleBtn.textContent = isPlaying ? '❚❚' : '▶';
  btnPlayCurrent.textContent = isPlaying ? '❚❚ Tạm dừng' : '▶ Phát nhạc';

  if (isPlaying) {
    waveStatus.innerHTML = `🎶 Đang phát: <strong>${track.title}</strong>`;
  } else {
    waveStatus.innerHTML = 'Bấm <strong>▶ Phát nhạc</strong> hoặc chọn bài bên cạnh nhé ♪';
  }

  document.querySelectorAll('.track-item').forEach((el, idx) => {
    el.classList.toggle('active', idx === currentTrackIdx);
  });
}

function selectTrack(idx, autoPlay = true) {
  stopChiptune();
  currentTrackIdx = (idx + PLAYLIST.length) % PLAYLIST.length;
  const track = PLAYLIST[currentTrackIdx];
  isPlaying = autoPlay;

  if (track.type === 'youtube') {
    ytIframe.src = autoPlay
      ? `https://www.youtube.com/embed/${track.videoId}?autoplay=1&rel=0`
      : 'about:blank';
  } else {
    ytIframe.src = 'about:blank';
    if (autoPlay) playChiptuneLoop(0);
  }
  updatePlayerUI();
}

function togglePlayPause() {
  const track = PLAYLIST[currentTrackIdx];
  if (isPlaying) {
    isPlaying = false;
    stopChiptune();
    ytIframe.src = 'about:blank';
  } else {
    isPlaying = true;
    if (track.type === 'youtube') {
      ytIframe.src = `https://www.youtube.com/embed/${track.videoId}?autoplay=1&rel=0`;
    } else {
      playChiptuneLoop(0);
    }
  }
  updatePlayerUI();
}

function renderPlaylist() {
  trackListEl.innerHTML = '';
  PLAYLIST.forEach((track, idx) => {
    const li = document.createElement('li');
    li.className = 'track-item' + (idx === currentTrackIdx ? ' active' : '');
    li.innerHTML = `
      <div class="track-left">
        <span class="track-num">0${idx + 1}</span>
        <div class="track-meta">
          <div class="track-name">${track.title}</div>
          <div class="track-artist">${track.artist}</div>
        </div>
      </div>
      <span class="track-tag">${track.tag}</span>
    `;
    li.addEventListener('click', () => selectTrack(idx, true));
    trackListEl.appendChild(li);
  });
}

document.getElementById('btn-prev-track').addEventListener('click', () => selectTrack(currentTrackIdx - 1, true));
document.getElementById('btn-next-track').addEventListener('click', () => selectTrack(currentTrackIdx + 1, true));
btnPlayCurrent.addEventListener('click', togglePlayPause);
pillToggleBtn.addEventListener('click', togglePlayPause);
renderPlaylist();
updatePlayerUI();

// ---------- POLAROID SCRAPBOOK & LIGHTBOX ----------
const polaroidGrid = document.getElementById('polaroid-grid');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbCaption = document.getElementById('lb-caption');
let photoOrder = PHOTOS.map((_, i) => i);
let activePhotoIndex = 0;

function renderPolaroids() {
  polaroidGrid.innerHTML = '';
  photoOrder.forEach((photoIdx) => {
    const item = PHOTOS[photoIdx];
    const card = document.createElement('article');
    card.className = 'polaroid-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', item.caption);
    card.innerHTML = `
      <span class="polaroid-tape" aria-hidden="true"></span>
      <div class="polaroid-img-box">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
      </div>
      <div class="polaroid-cap">${item.caption}</div>
    `;
    const open = () => openLightbox(photoIdx);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
    polaroidGrid.appendChild(card);
  });
}

function openLightbox(idx) {
  activePhotoIndex = (idx + PHOTOS.length) % PHOTOS.length;
  const item = PHOTOS[activePhotoIndex];
  lbImg.src = item.src;
  lbTitle.textContent = `photo_${String(activePhotoIndex + 1).padStart(2, '0')}.jpg`;
  lbCaption.textContent = item.caption;
  lightbox.classList.remove('hidden');
}

function closeLightbox() {
  lightbox.classList.add('hidden');
}

document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => openLightbox(activePhotoIndex - 1));
document.getElementById('lb-next').addEventListener('click', () => openLightbox(activePhotoIndex + 1));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') openLightbox(activePhotoIndex - 1);
  if (e.key === 'ArrowRight') openLightbox(activePhotoIndex + 1);
});

document.getElementById('btn-shuffle-photos').addEventListener('click', () => {
  for (let i = photoOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [photoOrder[i], photoOrder[j]] = [photoOrder[j], photoOrder[i]];
  }
  renderPolaroids();
});

renderPolaroids();

// ---------- TYPEWRITER LETTER ----------
const letterBody = document.getElementById('letter-body');
const letterCursor = document.getElementById('letter-cursor');
let typewriterTimer = null;

function startLetterTypewriter() {
  if (typewriterTimer) clearInterval(typewriterTimer);
  letterBody.textContent = '';
  letterCursor.classList.remove('hidden');
  let i = 0;
  typewriterTimer = setInterval(() => {
    letterBody.textContent += LETTER_TEXT[i];
    i++;
    if (i >= LETTER_TEXT.length) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
  }, 26);
}

document.getElementById('btn-replay-letter').addEventListener('click', startLetterTypewriter);

// ---------- MEMORY MAP PINS ----------
const mapBoard = document.getElementById('pixel-map-board');
const mapPreviewImg = document.getElementById('map-preview-img');
const mapPreviewTitle = document.getElementById('map-preview-title');
const mapPreviewCaption = document.getElementById('map-preview-caption');

function renderMapPins() {
  MAP_PINS.forEach((pin, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'map-pin' + (idx === 2 ? ' active' : '');
    btn.style.left = `${pin.x}%`;
    btn.style.top = `${pin.y}%`;
    btn.textContent = pin.icon;
    btn.setAttribute('aria-label', pin.title);
    btn.addEventListener('click', () => {
      document.querySelectorAll('.map-pin').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      mapPreviewImg.src = PHOTOS[pin.photoIdx].src;
      mapPreviewTitle.textContent = pin.title;
      mapPreviewCaption.textContent = pin.caption;
    });
    mapBoard.appendChild(btn);
  });

  // Initialize with pin 2 (couple under flower arch)
  const initPin = MAP_PINS[2];
  mapPreviewImg.src = PHOTOS[initPin.photoIdx].src;
  mapPreviewTitle.textContent = initPin.title;
  mapPreviewCaption.textContent = initPin.caption;
}
renderMapPins();

// ---------- INTERACTIVE BLOW-OUT-THE-CANDLES CAKE ----------
const flames = Array.from(document.querySelectorAll('.flame'));
const smokes = Array.from(document.querySelectorAll('.smoke'));
const meterFill = document.getElementById('meter-fill');
const cakeStatusText = document.getElementById('cake-status-text');
const wishGrantedBanner = document.getElementById('wish-granted-banner');
const btnEnableMic = document.getElementById('btn-enable-mic');
const btnManualBlow = document.getElementById('btn-manual-blow');
const btnRelight = document.getElementById('btn-relight');

let candlesOut = false;
let micStream = null;
let micAnimId = null;
let blowSustainedFrames = 0;

function extinguishCandles() {
  if (candlesOut) return;
  candlesOut = true;
  flames.forEach((f) => {
    f.classList.remove('windy');
    f.classList.add('out');
  });
  smokes.forEach((s) => {
    s.classList.remove('puff');
    void s.offsetWidth;
    s.classList.add('puff');
  });
  meterFill.style.width = '100%';
  cakeStatusText.innerHTML = '✨ <strong>Woa!! Em Cí đã thổi tắt hết nến rồi!</strong> ✨';
  wishGrantedBanner.classList.remove('hidden');
  btnRelight.classList.remove('hidden');
  btnManualBlow.classList.add('hidden');
  stopMic();
  playCelebrationChime();
  launchConfetti(180);
}

function relightCandles() {
  candlesOut = false;
  blowSustainedFrames = 0;
  flames.forEach((f) => f.classList.remove('out', 'windy'));
  smokes.forEach((s) => s.classList.remove('puff'));
  meterFill.style.width = '0%';
  cakeStatusText.innerHTML = 'Bật micro và <strong>thổi nhẹ vào điện thoại/máy tính</strong>, hoặc bấm nút thổi nến bên dưới nhé!';
  wishGrantedBanner.classList.add('hidden');
  btnRelight.classList.add('hidden');
  btnManualBlow.classList.remove('hidden');
  btnEnableMic.textContent = '🎤 Bật Micro để thổi nến';
  btnEnableMic.disabled = false;
}

function stopMic() {
  if (micAnimId) {
    cancelAnimationFrame(micAnimId);
    micAnimId = null;
  }
  if (micStream) {
    micStream.getTracks().forEach((t) => t.stop());
    micStream = null;
  }
}

btnEnableMic.addEventListener('click', async () => {
  if (candlesOut) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    cakeStatusText.textContent = 'Trình duyệt này chưa hỗ trợ Micro — em Cí bấm nút "💨 Bấm để thổi tắt nến" bên cạnh nhé!';
    return;
  }
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = getAudioContext();
    const source = ctx.createMediaStreamSource(micStream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);

    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    btnEnableMic.textContent = '🎤 Đang nghe... Thổi đi em Cí!';
    btnEnableMic.disabled = true;
    cakeStatusText.innerHTML = '💨 <strong>Thổi mạnh vào micro của điện thoại/laptop nào em Cí ơi!</strong>';

    const monitorBlow = () => {
      if (candlesOut) return;
      analyser.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
      const avg = sum / dataArray.length;
      const pct = Math.min(100, Math.round((avg / 65) * 100));
      meterFill.style.width = `${pct}%`;

      if (avg > 30) {
        flames.forEach((f) => f.classList.add('windy'));
        blowSustainedFrames++;
        if (blowSustainedFrames > 14) {
          extinguishCandles();
          return;
        }
      } else {
        flames.forEach((f) => f.classList.remove('windy'));
        blowSustainedFrames = Math.max(0, blowSustainedFrames - 1);
      }
      micAnimId = requestAnimationFrame(monitorBlow);
    };
    monitorBlow();
  } catch (_) {
    cakeStatusText.textContent = 'Chưa cấp quyền Micro — không sao đâu, em Cí bấm nút "💨 Bấm để thổi tắt nến" vẫn siêu vui nha!';
  }
});

btnManualBlow.addEventListener('click', () => {
  flames.forEach((f) => f.classList.add('windy'));
  meterFill.style.width = '75%';
  setTimeout(extinguishCandles, 240);
});

btnRelight.addEventListener('click', relightCandles);
