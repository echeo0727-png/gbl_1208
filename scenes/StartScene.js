import { birth } from '../story.js';
import { page, text, button } from '../view.js';

export function showStart(life, onPlay) {
  page(life, '출생 장면', birth.title);
  document.querySelector('.page').classList.add('start');
  birth.paragraphs.forEach(paragraph => text('p', paragraph));
  text('blockquote', birth.quote);
  const guide = life.name
    ? `${life.name}의 생애를 1908년 출생부터 다시 연다.`
    : '1908년 가난한 농민의 맏이로 시작한다. 함께 살아갈 주인공을 고른다.';
  text('p', guide, 'context');
  if (life.name) {
    button('첫 장 넘기기', onPlay);
    return;
  }
  for (const [name, gender] of [['가경이', '여자아이'], ['태웅이', '남자아이']]) {
    button(name + '로 시작', () => {
      life.name = name;
      onPlay();
    }, gender);
  }
}
