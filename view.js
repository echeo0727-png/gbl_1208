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
  document.querySelector('.page').classList.remove('planning');
  $('chapter').textContent = chapter;
  $('heading').textContent = title;
  $('year').textContent = life.year;
  $('age').textContent = (life.year - 1908) + '세';
  $('stage').textContent = stage(life.year);
  $('marker').style.left = Math.min(100, (life.year - 1908) / 110 * 100) + '%';
  $('passage').replaceChildren();
  $('actions').replaceChildren();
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
