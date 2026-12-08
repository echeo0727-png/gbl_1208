import { aging, birthYear } from './config.js';
import { difficultyAt } from './stageData.js';
import { stage } from './story.js';
import { drawCover } from './cover.js';

const $ = id => document.getElementById(id);

export function text(tag, value, className) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (className) element.className = className;
  $('passage').append(element);
  return element;
}

export function page(life, chapter, title) {
  $('protagonist').textContent = life.name ? life.name + ' · ' : '';
  document.querySelector('.page').classList.remove('planning', 'start');
  $('chapter').textContent = life.debugStage ? '디버그 · ' + chapter : chapter;
  $('heading').textContent = title;
  $('year').textContent = life.year;
  $('age').textContent = (life.year - birthYear) + '세';
  const difficulty = difficultyAt(life.year, life.liberated);
  $('stage').textContent = stage(life.year) + ' · ' + (difficulty?.label ?? '에필로그');
  $('marker').style.left = Math.min(100, (life.year - birthYear) / (aging.finalYear - birthYear) * 100) + '%';
  $('passage').replaceChildren();
  $('actions').replaceChildren();
  if (life.debugStage) {
    const h = life.household;
    text('p', `테스트 직업 · ${life.occupation} ｜ 돈 ${h.cash}칸 · 쌀 ${life.rice}되 · 건강 ${life.health} · 문해력 ${h.literacy} · 순이 신뢰 ${life.relationships.suni.trust}`, 'context');
  }
  drawCover(life.year);
}

export function button(label, action, hint) {
  const item = document.createElement('button');
  item.type = 'button';
  item.textContent = label;
  if (hint) {
    const small = document.createElement('small');
    small.textContent = hint;
    item.append(small);
  } else item.className = 'primary';
  item.onclick = () => {
    action();
    $('heading').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
  $('actions').append(item);
  return item;
}
