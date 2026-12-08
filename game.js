import { newLife } from './story.js';
import { showStart } from './scenes/start.js';
import { showPlay } from './scenes/play.js';
import { showResult } from './scenes/result.js';

function startGame(name) {
  const life = newLife(name);
  const finishGame = () => showResult(life, () => startGame(life.name));
  showStart(life, () => showPlay(life, finishGame));
}

startGame();
