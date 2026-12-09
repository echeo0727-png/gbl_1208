import { bootOnestore } from './onestore.js';
import { setPlayer, saveProgress } from './save.js';

let game;
let audio;
let cover;
let paused = false;
let silent;

function pause(isPaused, ringerSilent) {
  paused = isPaused;
  silent = ringerSilent;
  document.body.inert = paused;
  document.querySelectorAll('dialog[open]').forEach(dialog => { dialog.inert = paused; });
  audio?.setAudioState(paused, silent);
  cover?.pauseCover(paused);
}

function loadPhaser() {
  return new Promise(resolve => {
    const script = document.createElement('script');
    script.id = 'phaser';
    script.src = 'https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.min.js';
    // Phaser를 불러오지 못하면 기존 Canvas 판화를 사용한다.
    script.onload = script.onerror = resolve;
    document.head.append(script);
  });
}

async function boot() {
  let sdk;
  try {
    const { createSDK } = await import('https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js');
    sdk = createSDK();
  } catch (error) {
    console.warn('원스토어 SDK를 불러오지 못했습니다.', error);
  }
  await bootOnestore(sdk, {
    configure(info) {
      setPlayer(info.playerId);
      for (const side of ['top', 'right', 'bottom', 'left']) {
        document.documentElement.style.setProperty('--safe-' + side, Math.max(0, info.safeArea?.[side] ?? 0) + 'px');
      }
    },
    async load(progress) {
      progress(0);
      await loadPhaser();
      progress(50);
      game = await import('./game.js');
      audio = await import('./audio.js');
      cover = await import('./cover.js');
      // 시작 화면은 코드로 그리는 판화와 텍스트다. 음악은 사용자 조작 후 로딩한다.
      progress(100);
    },
    start() {
      game.start();
      pause(paused, silent);
      document.getElementById('boot').remove();
    },
    pause,
    save: saveProgress,
    back() {
      const dialog = document.querySelector('dialog[open]');
      if (!dialog) return false;
      dialog.close();
      return true;
    }
  });
}

boot().catch(error => {
  console.error('게임 로딩 실패', error);
  document.getElementById('boot-message').textContent = '책을 불러오지 못했습니다. 연결을 확인하고 다시 열어 주세요.';
});
