import { periods } from '../planning.js';
import { showPlanning } from './planning.js';
import { stage, currentEvent, availableChoices, decide, advance } from '../story.js';
import { page, text, button } from '../view.js';
import { playSound } from '../audio.js';
import { personalSummary } from '../personalState.js';

function status(life) {
  const trust = ['서먹함', '알고 지냄', '믿고 의지함', '속마음을 나눔'][Math.min(life.relationships.suni.trust, 3)];
  text('p', '남은 쌀 ' + life.rice + '되 · 순이와의 관계 ' + trust, 'context');
  if (life.personal.career || life.personal.love.status !== 'unmet') text('p', personalSummary(life), 'context');
}

export function showPlay(life, onResult, sound = 'pageTurn') {
  const news = advance(life);
  if (life.death) {
    onResult();
    return;
  }
  playSound(sound, { varyPitch: sound === 'pageTurn' });
  showCurrentPlay(life, onResult, news);
}

export function showCurrentPlay(life, onResult, news = []) {
  if (periods[life.currentStep || life.year] && !life.seen.includes(String(life.year))) {
    showPlanning(life, news, () => showPlay(life, onResult));
    return;
  }
  const event = currentEvent(life);
  page(life, stage(life.year) + '의 선택', event.title);
  news.forEach(line => text('p', line, 'context'));
  text('p', event.story);
  status(life);
  availableChoices(life).forEach(choice => button(choice.label, () => {
    const result = decide(life, choice);
    if (life.death) {
      onResult(result);
      return;
    }
    page(life, '선택의 결과', choice.label);
    text('p', result);
    if (choice.residence || choice.livingWith) {
      text('p', `거처 · ${life.residence} · 동거 상태 · ${life.livingWith}`, 'context');
    }
    status(life);
    button('다음 장 넘기기', () => showPlay(life, onResult));
  }, choice.hint));
}
