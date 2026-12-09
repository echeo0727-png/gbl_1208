import { newLife } from './story.js';
import { showStart } from './scenes/StartScene.js';
import { newDebugLife } from './debugStart.js';
import { history, events } from './eventData.js';
import { periods } from './activityData.js';
import { page, text, button } from './view.js';
import { showCurrentPlay, showPlay } from './scenes/PlayScene.js';
import { showResult } from './scenes/ResultScene.js';
import { initAudioControls } from './audio.js';
import { loadProgress, trackLife } from './save.js';

function startGame(name, saved) {
  const life = saved ?? newDebugLife(location.search) ?? newLife(name);
  trackLife(life);
  const finishGame = finalAction => showResult(life, () => startGame(life.name), finalAction);
  if (saved) {
    if (life.death) finishGame();
    else if (life.year === 1908) showStart(life, () => showPlay(life, finishGame));
    else if (life.currentStep) showCurrentPlay(life, finishGame);
    else showPlay(life, finishGame);
    return;
  }
  if (life.debugStage) {
    const news = history.filter(([year]) => year === life.year)
      .map(([year, message]) => year + '년 · ' + message);
    if (periods[life.year] || events[life.year]) {
      showCurrentPlay(life, finishGame, news);
    } else {
      page(life, '디버그 시작', life.liberated ? '광복을 맞은 날' : '성인기의 시작');
      news.forEach(message => text('p', message, 'context'));
      button('다음 사건으로', () => showPlay(life, finishGame));
    }
    return;
  }
  showStart(life, () => showPlay(life, finishGame, 'bookOpen'));
}

export function start() {
  initAudioControls();
  startGame(undefined, newDebugLife(location.search) ? null : loadProgress());
}
