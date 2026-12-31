//* Alerts ------------
function showCopiedBadge() {
  copiedNotification.classList.remove('hidden');
  setTimeout(() => copiedNotification.classList.add('hidden'), 2500);
}
function showMusicCopiedBadge() {
  musicCopiedNotification.classList.remove('hidden');
  setTimeout(() => musicCopiedNotification.classList.add('hidden'), 2500);
}

function copyFocusMessage() {
  const currentImg = backgroundImages[currentImageIndex];
  const currentTrack = musicTracks[currentMusicIndex];
  const textToCopy = `focusing with ${currentImg.author} ${currentImg.authorUrl} and ${currentTrack.author} ${currentTrack.authorUrl}`;
  const textArea = document.createElement("textarea");
  textArea.value = textToCopy;
  document.body.appendChild(textArea);
  textArea.select();
  try {
      document.execCommand('copy');
      showCopiedBadge();
  } catch (err) {
      console.error('Failed to copy', err);
  }
  document.body.removeChild(textArea);
}

function copyMusicFocusMessage() {
  const currentImg = backgroundImages[currentImageIndex] || backgroundImages[0];
  const currentTrack = musicTracks[currentMusicIndex] || musicTracks[0];
  if (!currentImg || !currentTrack) return;

  const textToCopy = `focusing with ${currentImg.author} ${currentImg.authorUrl} and ${currentTrack.author} ${currentTrack.authorUrl}`;
  const textArea = document.createElement("textarea");
  textArea.value = textToCopy;
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand('copy');
    showMusicCopiedBadge();
  } catch (err) {
    console.error('Failed to copy', err);
  }
  document.body.removeChild(textArea);
}

function shareMusicOnSocial(platform) {
  copyMusicFocusMessage();
  const currentTrack = musicTracks[currentMusicIndex] || musicTracks[0];
  if (!currentTrack) return;

  const text = `Focusing with ${currentTrack.author} music!`;
  const url = currentTrack.authorUrl;
  if (platform === 'twitter') {
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
  }
}

document.getElementById('copy-msg-btn').addEventListener('click', copyFocusMessage);
document.getElementById('music-copy-msg-btn').addEventListener('click', copyMusicFocusMessage);

function shareOnSocial(platform) {
  copyFocusMessage();
  const currentImg = backgroundImages[currentImageIndex];
  const text = `Focusing with ${currentImg.author}!`;
  const url = currentImg.authorUrl;
  if (platform === 'twitter') {
      const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
      window.open(shareUrl, '_blank', 'width=600,height=400');
  }
}
function shareMusicOnSocial(platform) {
  copyMusicFocusMessage();
  const currentTrack = musicTracks[currentMusicIndex];
  const text = `Focusing with ${currentTrack.author} music!`;
  const url = currentTrack.authorUrl;
  if (platform === 'twitter') {
      const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
      window.open(shareUrl, '_blank', 'width=600,height=400');
  }
}
document.getElementById('share-twitter-btn').addEventListener('click', () => shareOnSocial('twitter'));
document.getElementById('music-share-twitter-btn').addEventListener('click', () => shareMusicOnSocial('twitter'));



//* Footer links
const conditionsModal = document.getElementById('conditions-modal');
const openConditionsBtn = document.getElementById('open-conditions-btn');
const conditionsCloseBtn = document.getElementById('conditions-close-btn');
const artistsDropdownBtn = document.getElementById('artists-dropdown-btn');
const artistsDropdownMenu = document.getElementById('artists-dropdown-menu');


openConditionsBtn.addEventListener('click', () => conditionsModal.classList.remove('hidden'));
conditionsCloseBtn.addEventListener('click', () => conditionsModal.classList.add('hidden'));


const DEFAULT_FALLBACK_IMG = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80";
const backgroundImages = [
  { id: "img-1", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80", title: "Tropical Paradise Coast", author: "Sean Oulashin", authorUrl: "https://unsplash.com/@oulashin" },
  { id: "img-2", url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80", title: "Starry Night Mountain Milky Way", author: "ieszka J.", authorUrl: "https://unsplash.com/@anniespratt" },
  { id: "img-3", url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=80", title: "Misty Pine Forest Valley", author: "Bailey Zindel", authorUrl: "https://unsplash.com/@baileyzindel" },
  { id: "img-4", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80", title: "Snowy Alpine Peak Sunset", author: "Kalen Emsley", authorUrl: "https://unsplash.com/@kalenemsley" },
  { id: "img-6", url: "https://images.unsplash.com/photo-1472502516535-eeee381bb45e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", title: "Yosemite Valley River Sunset", author: "Dan Meyers", authorUrl: "https://unsplash.com/@hilesy" },
  {url: 'https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Reflection of mountain on lake braies", author: 'Francesco Ungaro', authorUrl: 'https://www.pexels.com/@francesco-ungaro/', id: 'img-7'},
{url: 'https://images.pexels.com/photos/14774085/pexels-photo-14774085.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "The sun is setting over power lines and telephone poles",author: 'Hitesh Vs', authorUrl: 'https://www.pexels.com/@hitesh-vs-390168734/', id: 'img-8'},
{url: 'https://images.pexels.com/photos/38754765/pexels-photo-38754765/free-photo-of-serene-upper-austria-sunset-over-hilly-landscape.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Serene upper austria sunset over hilly landscape",author: 'Leonhard Niederwimmer', authorUrl: 'https://www.pexels.com/@leonhard-niederwimmer-2156971331/', id: 'img-9'},
{url: 'https://images.pexels.com/photos/12365963/pexels-photo-12365963.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "A lake in mountains in winter",author: 'eberhard grossgasteiger', authorUrl: 'https://www.pexels.com/@eberhardgross/', id: 'img-10'},
{url: 'https://images.pexels.com/photos/6307488/pexels-photo-6307488.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Volcano eruption",author: 'Clive Kim', authorUrl: 'https://www.pexels.com/@clive-kim-2523249/', id: 'img-11'},
{url: 'https://images.pexels.com/photos/36081130/pexels-photo-36081130/free-photo-of-scenic-autumn-landscape-in-artvin-turkiye.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Scenic autumn landscape in artvin turkiye",author: 'Orhan Namlı', authorUrl: 'https://www.pexels.com/@orhan-namli-2158307973/', id: 'img-12'},
{url: 'https://images.pexels.com/photos/32401564/pexels-photo-32401564/free-photo-of-stunning-mountain-lake-reflection-in-autumn.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Stunning mountain lake reflection in autumn",author: 'eberhard grossgasteiger', authorUrl: 'https://www.pexels.com/@eberhardgross/', id: 'img-13'},
{url: 'https://images.pexels.com/photos/7631043/pexels-photo-7631043.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Town in desert with rock formations",author: 'Zafer Erdoğan', authorUrl: 'https://www.pexels.com/@zafer-erdogan-49915050/', id: 'img-14'},
{url: 'https://images.pexels.com/photos/9096717/pexels-photo-9096717.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Scenic view of a grass field near the mountains",author: 'Emre Kekilli', authorUrl: 'https://www.pexels.com/@emre-kekilli-85162207/', id: 'img-15'},
{url: 'https://images.pexels.com/photos/12365962/pexels-photo-12365962.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "View of a lake in mountains",author: 'eberhard grossgasteiger', authorUrl: 'https://www.pexels.com/@eberhardgross/', id: 'img-16'},
{url: 'https://images.pexels.com/photos/29474336/pexels-photo-29474336/free-photo-of-breathtaking-autumn-landscape-view-of-a-scenic-canyon.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Breathtaking autumn landscape view of a scenic canyon",author: 'Connor Scott McManus', authorUrl: 'https://www.pexels.com/@connorscottmcmanus/', id: 'img-17'},
{url: 'https://images.pexels.com/photos/11749885/pexels-photo-11749885.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "View of a valley at sunset",author: 'Eking Talampas', authorUrl: 'https://www.pexels.com/@eking-talampas-210747730/', id: 'img-18'},
{url: 'https://images.pexels.com/photos/12867667/pexels-photo-12867667.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Clouds over rural fields at dusk",author: 'Ferencz Istvan', authorUrl: 'https://www.pexels.com/@20hertz/', id: 'img-19'},
{url: 'https://images.pexels.com/photos/1750826/pexels-photo-1750826.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Grey concrete road",author: 'Rudy Kirchner', authorUrl: 'https://www.pexels.com/@rudy-kirchner-278171/', id: 'img-20'},
{url: 'https://images.pexels.com/photos/12265989/pexels-photo-12265989.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Shot of green landscape",author: 'F1lter 88', authorUrl: 'https://www.pexels.com/@f1lter-88-3830791/', id: 'img-21'},
{url: 'https://images.pexels.com/photos/4984474/pexels-photo-4984474.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Mountains at dawn",author: 'kien virak', authorUrl: 'https://www.pexels.com/@kienvirak/', id: 'img-22'},
{url: 'https://images.pexels.com/photos/8567869/pexels-photo-8567869.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Bay with orange seashore under white and gray clouds",author: 'JJ Perks', authorUrl: 'https://www.pexels.com/@jj-perks-868548/', id: 'img-23'},
{url: 'https://images.pexels.com/photos/12527038/pexels-photo-12527038.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Mountains in autumn",author: 'eberhard grossgasteiger', authorUrl: 'https://www.pexels.com/@eberhardgross/', id: 'img-24'},
{url: 'https://images.pexels.com/photos/11467016/pexels-photo-11467016.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Mountains at dawn",author: 'Monica Oprea', authorUrl: 'https://www.pexels.com/@nuptune/', id: 'img-25'},
{url: 'https://images.pexels.com/photos/34335198/pexels-photo-34335198/free-photo-of-stunning-austrian-alpine-lake-and-mountain-scene.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Stunning austrian alpine lake and mountain scene",author: 'Daniel J. Schwarz', authorUrl: 'https://www.pexels.com/@danieljschwarz/', id: 'img-26'},
{url: 'https://images.pexels.com/photos/37684417/pexels-photo-37684417/free-photo-of-scenic-spring-landscape-in-jonkoping-sweden.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Scenic spring landscape in jonkoping sweden",author: 'Efrem Efre', authorUrl: 'https://www.pexels.com/@efrem-efre-2786187/', id: 'img-27'},
{url: 'https://images.pexels.com/photos/1525085/pexels-photo-1525085.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Green mountain",author: 'Francesco Ungaro', authorUrl: 'https://www.pexels.com/@francesco-ungaro/', id: 'img-28'},
{url: 'https://images.pexels.com/photos/18686687/pexels-photo-18686687/free-photo-of-landscape.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Landscape",author: 'Efrem Efre', authorUrl: 'https://www.pexels.com/@efrem-efre-2786187/', id: 'img-29'},
{url: 'https://images.pexels.com/photos/1606327/pexels-photo-1606327.jpeg?auto=compress&w=1260&h=750&dpr=1', title: "Sunset view",author: 'Vittorio Staffolani', authorUrl: 'https://www.pexels.com/@vittoriostaffolani/', id: 'img-30'},
];

function safeJsonParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw || raw === 'undefined') return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

let tasks = safeJsonParse('PomoArt_tasks', []);
let collectedGallery = safeJsonParse('PomoArt_collected', []);
let selectedGalleryBg = safeJsonParse('PomoArt_selected_bg', 'blank');
let collectedMusic = safeJsonParse('PomoArt_collected_music', []);
let selectedMusicTrack = safeJsonParse('PomoArt_selected_music', 'random');
let completedSessions = safeJsonParse('PomoArt_completed_sessions', {});

let currentImageIndex = 0;
let currentMusicIndex = 0;
let alertTimeout = null;
let musicAlertTimeout = null;

const DURATIONS = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60
};
let currentMode = 'work';
let timeLeft = DURATIONS.work;
let timerInterval = null;
let isRunning = false;
let targetEndTime = null;
let isAudioPlaying = false;

const appBody = document.getElementById('app-body');
const bgAudio = document.getElementById('bg-audio');
const sessionAlert = document.getElementById('session-alert');
const alertStep1 = document.getElementById('alert-step-1');
const alertStep2 = document.getElementById('alert-step-2');
const alertImgTitle = document.getElementById('alert-img-title');
const alertImgAuthorName = document.getElementById('alert-img-author-name');
const alertThumbnail = document.getElementById('alert-thumbnail');
const focusingMessageText = document.getElementById('focusing-message-text');
const copiedNotification = document.getElementById('copied-notification');

const musicAlert = document.getElementById('music-alert');
const musicAlertStep1 = document.getElementById('music-alert-step-1');
const musicAlertStep2 = document.getElementById('music-alert-step-2');
const musicAlertTitle = document.getElementById('music-alert-title');
const musicAlertAuthor = document.getElementById('music-alert-author');
const musicAlertThumbnail = document.getElementById('music-alert-thumbnail');
const musicFocusingMessageText = document.getElementById('music-focusing-message-text');
const musicCopiedNotification = document.getElementById('music-copied-notification');

const openCalendarBtn = document.getElementById('open-calendar-btn');
const appDashboard = document.getElementById('app-dashboard');
const mainCalendarView = document.getElementById('main-calendar-view');
const calendarViewCloseBtn = document.getElementById('calendar-view-close-btn');
const calendarGridMain = document.getElementById('calendar-grid-main');
const calendarTotalSessionsMain = document.getElementById('calendar-total-sessions-main');

const registrationModal = document.getElementById('registration-modal');
const regForm = document.getElementById('reg-form');
const regModalTitle = document.getElementById('reg-modal-title');
const regModalDesc = document.getElementById('reg-modal-desc');

const timerDisplay = document.getElementById('timer-display');
const timerProgress = document.getElementById('timer-progress');
const timerToggleBtn = document.getElementById('timer-toggle-btn');
const timerToggleText = document.getElementById('timer-toggle-text');
const playIcon = document.getElementById('play-icon');
const modeButtons = document.querySelectorAll('.mode-btn');
const devFinishBtn = document.getElementById('dev-finish-btn');

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskListContainer = document.getElementById('task-list');
const emptyTasks = document.getElementById('empty-tasks');

const CIRCUMFERENCE = 2 * Math.PI * 44;

function saveState() {
  localStorage.setItem('PomoArt_tasks', JSON.stringify(tasks));
  localStorage.setItem('PomoArt_collected', JSON.stringify(collectedGallery));
  localStorage.setItem('PomoArt_selected_bg', JSON.stringify(selectedGalleryBg));
  localStorage.setItem('PomoArt_collected_music', JSON.stringify(collectedMusic));
  localStorage.setItem('PomoArt_selected_music', JSON.stringify(selectedMusicTrack));
  localStorage.setItem('PomoArt_completed_sessions', JSON.stringify(completedSessions));
}

function applyImageByIndex(index, isDarkOverlay = false) {
  currentImageIndex = index;
  const imgData = backgroundImages[currentImageIndex] || backgroundImages[0];
  const overlay = isDarkOverlay
    ? 'linear-gradient(rgba(15, 23, 42, 0.3), rgba(15, 23, 42, 0.5))'    //* subpage content bkg
    : 'linear-gradient(rgba(15, 23, 42, 0.1), rgba(15, 23, 42, 0.2))';  //* default timer bkg

  const testImg = new Image();
  testImg.onload = () => {
    appBody.style.backgroundImage = `${overlay}, url('${imgData.url}')`;
  };
  testImg.onerror = () => {
    appBody.style.backgroundImage = `${overlay}, url('${DEFAULT_FALLBACK_IMG}')`;
  };
  testImg.src = imgData.url;
}

function setInitialOrRandomBackground() {
  if (selectedGalleryBg === 'blank') {
    const randIdx = Math.floor(Math.random() * backgroundImages.length);
    applyImageByIndex(randIdx);
  } else {
    const foundIdx = backgroundImages.findIndex(img => img.id === selectedGalleryBg);
    if (foundIdx !== -1) {
      applyImageByIndex(foundIdx);
    } else {
      applyImageByIndex(0);
    }
  }
}

function renderCalendarGrid() {
  if (!calendarGridMain) return;
  calendarGridMain.innerHTML = '';
  let totalCount = 0;

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let d = 1; d <= daysInMonth; d++) {
    const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const count = completedSessions[dayStr] || 0;
    totalCount += count;

    const dayCell = document.createElement('div');
    dayCell.className = `p-2 rounded-xl flex flex-col items-center justify-center border transition ${count > 0 ? 'bg-white/20 border-white/50 text-white font-bold' : 'bg-white/5 border-white/20 text-white/70'}`;
    dayCell.innerHTML = `
      <span class="text-[10px] opacity-80">${d}</span>
      <span class="text-sm font-bold mt-0.5">${count > 0 ? count : '•'}</span>
    `;
    calendarGridMain.appendChild(dayCell);
  }
  if (calendarTotalSessionsMain) {
    calendarTotalSessionsMain.textContent = totalCount;
  }
}

function showView(targetView) {
  const detailView = document.getElementById('composition-detail-view');
  const overviewEl = document.getElementById('compositions-overview-container');
  const galleryView = document.getElementById('main-gallery-view');
  const musicView = document.getElementById('main-music-view');
  const compositionsView = document.getElementById('main-compositions-view');
  const hdr = document.querySelector('header');
  const ftr = document.querySelector('footer');

  if (detailView) {
    detailView.classList.add('hidden');
    detailView.classList.remove('flex');
  }
  if (overviewEl) overviewEl.classList.remove('hidden');
  if (hdr) hdr.classList.remove('hidden');
  if (ftr) ftr.classList.remove('hidden');

  if (typeof resetMusicComposeState === 'function') {
    resetMusicComposeState();
  }

  [appDashboard, mainCalendarView, galleryView, musicView, compositionsView].forEach(view => {
    if (!view) return;
    view.classList.add('hidden');
    view.classList.remove('flex');
  });

  if (targetView) {
    targetView.classList.remove('hidden');

      targetView.classList.add('flex');

  }
}

openCalendarBtn.addEventListener('click', () => {
  showView(mainCalendarView);
  renderCalendarGrid();
  applyImageByIndex(currentImageIndex, true);
});

calendarViewCloseBtn.addEventListener('click', () => {
  showView(appDashboard);
  applyImageByIndex(currentImageIndex, false);
});


//
//openCalendarBtn.addEventListener('click', () => {
//  appDashboard.classList.add('hidden');
//  mainCalendarView.classList.remove('hidden');
//  mainCalendarView.classList.add('flex');
//  renderCalendarGrid();
//  applyImageByIndex(currentImageIndex, true);
//});

//calendarViewCloseBtn.addEventListener('click', () => {
//  mainCalendarView.classList.add('hidden');
//  mainCalendarView.classList.remove('flex');
//  appDashboard.classList.remove('hidden');
//  applyImageByIndex(currentImageIndex, false);
//});

function dismissAlert() {
  sessionAlert.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
  sessionAlert.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
  if (alertTimeout) clearTimeout(alertTimeout);
}

function dismissMusicAlert() {
  musicAlert.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
  musicAlert.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
  if (musicAlertTimeout) clearTimeout(musicAlertTimeout);
}

document.getElementById('dismiss-alert-btn').addEventListener('click', dismissAlert);
document.getElementById('dismiss-music-alert-btn').addEventListener('click', dismissMusicAlert);

function showRegistrationModal(type) {
  if (type === 'music') {
    regModalTitle.textContent = "Music Collection Complete! 🎵";
    regModalDesc.textContent = "You have collected all 16 music tracks! Register for a free account to unlock unlimited storage.";
  } else {
    regModalTitle.textContent = "Gallery Limit Reached! 🖼️";
    regModalDesc.textContent = "You have collected all 18 standard background images! Register for a free account to unlock an unlimited collection.";
  }
  registrationModal.classList.remove('hidden');
}

regForm.addEventListener('submit', (e) => {
  e.preventDefault();
  registrationModal.classList.add('hidden');
  alert("Registration successful! Unlimited storage unlocked.");
});

function setMode(mode) {
  pauseTimer();
  currentMode = mode;
  timeLeft = DURATIONS[mode];
  modeButtons.forEach(btn => {
    if (btn.dataset.mode === mode) {
      btn.className = "mode-btn flex-1 py-1.5 text-sm font-semibold rounded-xl transition bg-white/80 text-slate-900 shadow-md shadow-slate-200/50";
    } else {
      btn.className = "mode-btn flex-1 py-1.5 text-sm font-semibold rounded-xl transition text-slate-800 hover:text-slate-950";
    }
  });
  updateDisplay();
}

modeButtons.forEach(btn => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const totalDuration = DURATIONS[currentMode];
  const progress = timeLeft / totalDuration;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);
  timerProgress.style.strokeDashoffset = strokeDashoffset;
  document.title = `${timerDisplay.textContent} - PomoArt`;
}

function toggleTimer() {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  targetEndTime = Date.now() + (timeLeft * 1000);
  timerToggleText.textContent = "Pause";
  playIcon.innerHTML = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';

  timerInterval = setInterval(() => {
    const remaining = Math.max(0, Math.round((targetEndTime - Date.now()) / 1000));
    timeLeft = remaining;
    updateDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      isRunning = false;
      timerToggleText.textContent = "Start Session";
      playIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
      const finishedMode = currentMode;
      playSessionAlarm();
      triggerSessionCompletion(finishedMode);
      if (finishedMode === 'work') {
        setMode('shortBreak');
      } else {
        setMode('work');
      }
    }
  }, 250);
}

function pauseTimer() {
  if (!isRunning) return;
  isRunning = false;
  clearInterval(timerInterval);
  timerToggleText.textContent = "Resume";
  playIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
}

document.addEventListener('visibilitychange', () => {
  if (isRunning && targetEndTime) {
    timeLeft = Math.max(0, Math.round((targetEndTime - Date.now()) / 1000));
    updateDisplay();
  }
});

timerToggleBtn.addEventListener('click', toggleTimer);

devFinishBtn.addEventListener('click', () => {
  pauseTimer();
  const finishedMode = currentMode;
  triggerSessionCompletion(finishedMode);
  timeLeft = 0;
  updateDisplay();
  if (finishedMode === 'work') {
    setMode('shortBreak');
  } else {
    setMode('work');
  }
});

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.unshift({ id: Date.now().toString(), text, completed: false });

  saveState();
  taskInput.value = '';
  renderTasks();
});

function toggleTask(id) {
  let wasCompleted = false;
  tasks = tasks.map(t => {
    if (t.id === id) {
      const nextCompleted = !t.completed;
      if (nextCompleted) wasCompleted = true;
      return { ...t, completed: nextCompleted };
    }
    return t;
  });
  saveState();
  renderTasks();
  if (wasCompleted) {
    triggerTaskCompletion();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveState();
  renderTasks();
}

function renderTasks() {
  taskListContainer.innerHTML = '';
  if (tasks.length === 0) {
    emptyTasks.classList.remove('hidden');
  } else {
    emptyTasks.classList.add('hidden');
    tasks.forEach(task => {
      const taskItem = document.createElement('div');
      taskItem.className = `flex items-center justify-between p-3.5 rounded-xl border transition-all ${task.completed ? 'bg-white/10 border-white/20 text-slate-500 line-through' : 'bg-white/25 border-white/35 text-slate-900 shadow-sm'}`;
      taskItem.innerHTML = `
        <div class="flex items-center space-x-3 overflow-hidden">
          <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}" class="task-checkbox w-4 h-4 accent-slate-900 rounded">
          <span class="truncate text-sm font-medium">${escapeHtml(task.text)}</span>
        </div>
        <button data-id="${task.id}" class="delete-task-btn text-white hover:text-white/60 p-1 transition">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
        </button>
      `;
      taskListContainer.appendChild(taskItem);
    });
    document.querySelectorAll('.task-checkbox').forEach(box => {
      box.addEventListener('change', (e) => toggleTask(e.target.dataset.id));
    });
    document.querySelectorAll('.delete-task-btn').forEach(btn => {
      btn.addEventListener('click', (e) => deleteTask(e.currentTarget.dataset.id));
    });
  }
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

window.addEventListener('DOMContentLoaded', () => {
  timerProgress.style.strokeDasharray = CIRCUMFERENCE;
  setInitialOrRandomBackground();
  setInitialOrRandomMusic();
  renderTasks();
  updateDisplay();
});
