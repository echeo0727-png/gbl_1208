import { birth } from '../story.js';
import { page, text, button } from '../view.js';

export function showStart(life, onPlay) {
  page(life, '출생 장면', birth.title);
  birth.paragraphs.forEach(paragraph => text('p', paragraph));
  text('blockquote', birth.quote);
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
