import { periods } from '../planning.js';
import { showPlanning } from './planning.js';
import { stage, currentEvent, availableChoices, decide, advance, newsBetween } from '../story.js';
import { page, text, button } from '../view.js';

function status(life) {
  const trust = ['서먹함', '알고 지냄', '믿고 의지함', '속마음을 나눔'][Math.min(life.trust, 3)];
  text('p', '남은 쌀 ' + life.rice + '되 · 순이와의 관계 ' + trust, 'context');
}

export function showPlay(life, onResult) {
  const previous = life.year;
  advance(life);
  if (life.death) {
    onResult();
    return;
  }
  if (periods[life.year]) {
    showPlanning(life, newsBetween(previous, life.year), () => showPlay(life, onResult));
    return;
  }
  const event = currentEvent(life);
  page(life, stage(life.year) + '의 선택', event.title);
  newsBetween(previous, life.year).forEach(line => text('p', line, 'context'));
  text('p', event.story);
  status(life);
  availableChoices(life).forEach(choice => button(choice.label, () => {
    decide(life, choice);
    page(life, '선택의 결과', choice.label);
    text('p', choice.result);
    status(life);
    button(life.death ? '생애 마치기' : '다음 장 넘기기', () => showPlay(life, onResult));
  }, choice.hint));
}
