import { birthYear } from '../config.js';
import { page, text, button } from '../view.js';

export function showResult(life, onRestart, finalAction) {
  page(life, '생애의 끝', '마지막 장을 덮으며');
  if (finalAction) text('p', finalAction);
  text('p', life.year + '년, ' + (life.year - birthYear) + '세에 생을 마쳤다.');
  text('p', '사망 원인 · ' + life.death, 'context');
  button('나의 전기 읽기', () => biography(life, onRestart));
}

function biography(life, onRestart) {
  page(life, '개인 전기', life.name + '의 생애');
  text('p', birthYear + '년 — ' + life.year + '년', 'context');
  text('p', '남의 논을 부치던 부모의 맏이로 태어났다.');
  for (const record of life.records) text('p', record.year + '년, ' + record.text);
  text('p', life.year + '년, ' + (life.year - birthYear) + '세에 생을 마쳤다.');
  text('p', '사망 원인 · ' + life.death, 'context');
  button('다시 하기', onRestart);
}
