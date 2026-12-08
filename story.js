import { newHousehold } from './planning.js';
export function newLife(name = '') {
  return { name, year: 1908, rice: 2, trust: 1, health: 2, household: newHousehold(), records: [], death: '' };
}

export const birth = {
  title: '논두렁 너머의 첫 울음',
  paragraphs: [
    '1908년, 논과 낮은 산 사이에 있는 초가에서 당신이 태어났다. 남의 논을 부치는 부모의 첫아이다.',
    '아버지는 일손을 멈추고 흙 묻은 손을 씻었다. 어머니가 비워 둔 아랫목 한 자리가 당신의 첫 세상이 되었다.'
  ],
  quote: '“여보, 볕 드는 쪽으로 아이를 좀 뉘어 줘요.”'
};

const history = [
  [1910, '나라의 주권을 빼앗겼다는 소식이 마을에 닿았다.'],
  [1919, '3·1운동이 일어나고 장터에도 만세 소리가 번졌다.'],
  [1929, '광주에서 시작된 학생들의 항일운동 소식이 전해졌다.'],
  [1937, '중일전쟁이 일어났다.'],
  [1945, '광복을 맞았다.'],
  [1948, '대한민국 정부가 수립되었다.'],
  [1950, '6·25전쟁이 일어났다.'],
  [1960, '4·19혁명 소식이 라디오에서 흘러나왔다.']
];

export function newsBetween(from, to) {
  return history.filter(([year]) => from < year && year <= to)
    .map(([year, text]) => year + '년 · ' + text);
}

export function stage(year) {
  const age = year - 1908;
  if (age < 13) return '유년기';
  if (age < 20) return '청소년기';
  if (age < 40) return '청년기';
  if (age < 65) return '중년기';
  return '노년기';
}

const events = {
  1916: {
    title: '장날 아침의 두 약속',
    story: '어머니는 장터에서 빈 광주리를 거두면 쌀 두 되를 준다고 했다. 길을 나서려는데 소꿉친구 순이가 찾아왔다. 밤새 새어 든 빗물에 순이네 볏짚이 젖었다. 장터와 순이네 집은 반대 방향이다.',
    choices: [
      { id: 'market', label: '어머니와 장터에 간다', hint: '쌀 두 되를 받는다. 순이는 혼자 짚을 걷어야 한다.', rice: 2, trust: -1,
        result: '광주리를 돌려주고 쌀 두 되를 받아 왔다. 해 질 무렵 순이네를 지나니 아직도 아이 혼자 짚을 널고 있었다.' },
      { id: 'straw', label: '순이와 젖은 짚을 걷는다', hint: '품삯을 포기하고 집에서 쌀 한 되를 가져가 나눠 먹는다.', rice: -1, trust: 1,
        result: '둘은 젖은 짚을 처마 밑으로 옮기고 한 솥의 밥을 나눴다. 순이는 다음에 좋은 일거리가 생기면 꼭 함께 가자고 했다.' }
    ]
  },
  marketOffer: {
    title: '장터에서 다시 부른 이름',
    story: '예전에 광주리를 돌려주었던 쌀가게에서 심부름을 맡긴다. 일을 마치면 품삯을 받을 수 있다. 길 건너에서는 만세를 부르다 흩어진 이들이 서로를 찾고 있다.',
    choices: [
      { id: 'deliver', label: '가게의 쌀자루를 나른다', hint: '해가 질 때까지 일하면 쌀 두 되가 남는다.', rice: 2, health: -1,
        result: '가게 문이 닫힐 때까지 쌀자루를 날랐다. 품삯으로 받은 쌀 두 되를 집의 쌀독에 부었다. 며칠 동안 어깨를 들기 어려웠다.' },
      { id: 'relief', label: '쌀 한 되를 내어 부상자들의 죽을 쑨다', hint: '품삯을 놓치고 집의 쌀을 쓴다.', rice: -1, trust: 1,
        result: '만세운동에서 다친 이들에게 죽을 나누었다. 솥을 걷으러 온 순이가 그 곁에 앉아 마지막 그릇까지 닦았다.' }
    ]
  },
  friendOffer: {
    title: '순이가 비워 둔 옆자리',
    story: '젖은 짚을 함께 걷었던 순이는 약속을 기억했다. 장터가 어수선한 아침, 일손을 구하는 식당과 만세운동 부상자들의 밥을 짓는 집에 함께 가 보자고 한다. 한 곳에만 갈 시간이 있다.',
    choices: [
      { id: 'kitchen', label: '순이와 식당 일을 맡는다', hint: '하루 동안 부엌일을 하고 쌀 두 되를 받는다.', rice: 2,
        result: '둘은 장터 식당에서 그릇을 씻었다. 순이가 미리 자리를 맡아 준 덕에 집으로 쌀 두 되를 들고 돌아갔다.' },
      { id: 'cook', label: '부상자들을 위한 밥을 짓는다', hint: '품삯 없이 일하고, 남은 쌀 한 되를 보탠다.', rice: -1, trust: 1,
        result: '순이와 함께 만세운동에서 다친 이들의 끼니를 마련했다. 집의 쌀독은 비었지만 두 사람은 그날 이후 서로에게 어려운 부탁도 할 수 있었다.' }
    ]
  },
  1921: {
    title: '공책 한 권의 값',
    story: '어느새 아래로 동생이 넷이다. 맏동생은 글을 배우고 싶어 한다. 순이는 자기 공책의 뒷장을 만지작거리고, 어머니는 쌀독을 열어 본다.',
    choices: [
      { id: 'notebook', label: '공책과 연필을 사 준다', hint: '쌀 두 되와 바꾸어 동생의 공부를 돕는다.', rice: -2,
        when: life => life.rice >= 2,
        result: '쌀 두 되가 새 공책과 연필 한 자루로 바뀌었다. 맏동생은 첫 장에 식구들의 이름부터 연습했다.' },
      { id: 'lessons', label: '순이와 번갈아 동생을 가르친다', hint: '순이에게 시간을 부탁하고 저녁 품일을 쉰다.', when: life => life.trust >= 2, trust: 1,
        result: '순이는 공책을 반으로 나눴다. 두 친구가 번갈아 읽어 준 덕에 동생은 제 이름을 쓰게 되었다.' },
      { id: 'sand', label: '마당에 글자를 그려 준다', hint: '쌀을 아끼고 일을 마친 뒤 시간을 낸다.',
        result: '일을 마치고 마당에 앉아 동생과 흙바닥에 글자를 썼다. 종이가 없어도 동생은 제 이름의 모양을 기억했다.' },
      { id: 'wages', label: '동생과 함께 품일을 간다', hint: '쌀 두 되를 벌고 공부는 뒤로 미룬다.', rice: 2, health: -1,
        result: '동생과 종일 품을 팔아 쌀 두 되를 받았다. 식구들의 끼니는 이어졌고 공책 살 일은 다음 장날로 미뤘다.' }
    ]
  },
  1937: {
    title: '도장이 찍힌 장부',
    story: '면에서 전쟁에 쓸 곡식을 더 거두려 한다. 각 집의 남은 쌀을 장부에 적어 주면 몫을 떼어 주겠다고 한다. 이웃들은 이미 한 차례 곡식을 냈다.',
    choices: [
      { id: 'ledger', label: '이웃들의 남은 쌀을 조사해 넘긴다', hint: '대가로 쌀 세 되를 받는다. 기록된 집은 쌀을 더 내게 된다.', rice: 3, trust: -1,
        result: '전쟁에 쓸 곡식을 더 걷도록 이웃의 재고를 면에 보고하고 쌀 세 되를 받았다. 장부에 오른 집들은 남겨 둔 양식까지 내주었다.' },
      { id: 'field', label: '장부를 돌려주고 논으로 간다', hint: '조사 대가를 포기하고 집안 농사를 맡는다.',
        result: '장부를 돌려주고 집안 논으로 돌아왔다. 약속된 쌀은 받지 못했고 그해 식구들은 수확 때까지 죽을 끓였다.' }
    ]
  },
  1950: {
    title: '강을 건너는 식구들',
    story: '전쟁으로 피란길에 올랐다. 기침이 깊어지는 사이, 가족은 강 건너 묵을 곳을 찾았다. 건너편에 남은 이웃의 짐은 아직 길가에 있다.',
    choices: [
      { id: 'cart', label: '쌀을 내고 가족과 짐수레를 탄다', hint: '쌀 두 되를 내고 몸을 쉬게 한다.', when: life => life.rice >= 2, rice: -2, health: 1,
        result: '쌀 두 되를 주고 짐수레 한쪽을 빌렸다. 식구들이 젖은 옷을 말리는 동안 오랜만에 누워 쉴 수 있었다.' },
      { id: 'walk', label: '가족과 걸어서 건넌다', hint: '짐을 길에 두고 식구들과 함께 묵을 곳으로 간다.',
        result: '살림살이를 길에 남기고 가족과 강을 건넜다. 작은 방에서 식구들이 돌아가며 따뜻한 아랫목을 내주었다.' },
      { id: 'return', label: '이웃의 짐을 가지러 되돌아간다', hint: '비를 맞으며 한 번 더 걷는다. 앓던 기침이 악화될 수 있다.', health: -2, trust: 1,
        result: '빗속에서 이웃의 짐을 옮겼다. 이웃은 이불을 되찾았지만 몸에는 심한 열이 올랐다.' }
    ]
  },
  1973: {
    title: '겨울 문턱의 아랫목',
    story: '예순다섯이 되던 해, 예전처럼 오래 걷기 어려워졌다. 동생이 해 질 무렵 찾아와 겨울 동안 함께 살자고 한다.',
    choices: [
      { id: 'family', label: '동생 집으로 살림을 옮긴다', hint: '살던 집을 떠나 돌봄을 나눈다.', health: 1,
        result: '동생 집으로 이불 한 채를 옮겼다. 함께 지은 저녁밥을 가운데 두고 어린 시절 이야기를 나누는 날이 늘었다.' },
      { id: 'home', label: '익숙한 집에 남는다', hint: '살던 곳을 지키고 겨울 살림을 직접 꾸린다.',
        result: '손때 묻은 문고리와 작은 부엌을 지켰다. 혼자 불을 때고 밥을 지으며 이 집의 계절을 오래 지켜보았다.' }
    ]
  }
};

export function currentEvent(life) {
  if (life.year === 1919) return events[life.trust >= 2 ? 'friendOffer' : 'marketOffer'];
  return events[life.year];
}

export function availableChoices(life) {
  return currentEvent(life).choices.filter(choice => !choice.when || choice.when(life));
}

export function decide(life, choice) {
  life.rice += choice.rice || 0;
  life.trust = Math.max(0, life.trust + (choice.trust || 0));
  life.health += choice.health || 0;
  life.records.push({ year: life.year, text: choice.result });
  if (life.year === 1950 && life.health <= 0) life.death = '피란 중 악화된 폐렴';
}

export function advance(life) {
  if (life.death) return;
  if (life.year === 1973) {
    if (life.health >= 3) {
      life.year = 2018;
      life.death = '고령으로 인한 돌연사';
    } else {
      life.year = 1981 + Math.max(0, life.health) * 7;
      life.death = '노년기에 앓은 병';
    }
    return;
  }
  life.year = [1916, 1919, 1921, 1926, 1929, 1937, 1950, 1973].find(year => year > life.year);
}
