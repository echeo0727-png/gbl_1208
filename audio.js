import { createButton } from './ui.js';

const sounds = {
  bookOpen: new Audio(new URL('./assets/audio/book-open-8bit.wav', import.meta.url).href),
  pageTurn: new Audio(new URL('./assets/audio/page-turn-8bit.wav', import.meta.url).href)
};

const music = new Audio(new URL('./soulprodmusic-welcome-to-korea-173264.mp3', import.meta.url).href);
music.loop = true;
music.volume = 0.3;
music.preload = 'none';
let soundEnabled = true;
let paused = false;
let silent = false;
let interacted = false;

export function setAudioState(isPaused, ringerSilent) {
  paused = isPaused;
  if (typeof ringerSilent === 'boolean') silent = ringerSilent;
  if (paused || silent || !soundEnabled) {
    music.pause();
    if (currentSound) currentSound.pause();
  } else if (interacted && music.paused) {
    music.play().catch(() => {});
  }
}

for (const sound of Object.values(sounds)) {
  sound.preload = 'auto';
  sound.volume = 0.5;
}

let currentSound;

export function playSound(name, { varyPitch = false } = {}) {
  if (!soundEnabled || paused || silent) return;
  const sound = sounds[name];
  if (currentSound) currentSound.pause();
  sound.currentTime = 0;
  sound.preservesPitch = false;
  sound.playbackRate = varyPitch ? 0.96 + Math.random() * 0.08 : 1;
  currentSound = sound;
  // 파일 로딩이나 브라우저 재생 제한으로 게임 진행이 중단되지 않게 한다.
  sound.play().catch(() => {});
}

export function initAudioControls() {
  const control = document.createElement('div');
  control.className = 'sound-control';
  const toggle = createButton('소리 끄기', () => {
    soundEnabled = !soundEnabled;
    toggle.textContent = soundEnabled ? '소리 끄기' : '소리 켜기';
    if (soundEnabled && !paused && !silent) {
      music.play().catch(() => {});
    } else {
      music.pause();
      if (currentSound) currentSound.pause();
    }
  });
  control.append(toggle);
  document.body.append(control);
  document.body.classList.add('has-sound-control');
  // 터치로 발생한 클릭과 키보드로 누른 버튼도 같은 시작 경로를 사용한다.
  document.addEventListener('click', () => {
    interacted = true;
    if (soundEnabled && !paused && !silent && music.paused) music.play().catch(() => {});
  }, { once: true });
}
