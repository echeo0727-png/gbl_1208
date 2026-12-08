import { personalEvents, personalSchedule } from './personalEvents.js';
import { siblingMemory } from './personalState.js';

export const birth = {
  title: '논두렁 너머의 첫 울음',
  paragraphs: [
    '1908년, 논과 낮은 산 사이에 있는 초가에서 당신이 태어났다. 남의 논을 부치는 부모의 첫아이다.',
    '아버지는 일손을 멈추고 흙 묻은 손을 씻었다. 어머니가 비워 둔 아랫목 한 자리가 당신의 첫 세상이 되었다.'
  ],
  quote: '“여보, 볕 드는 쪽으로 아이를 좀 뉘어 줘요.”'
};

export const history = [
  [1910, '나라의 주권을 빼앗겼다는 소식이 마을에 닿았다.'],
  [1919, '3·1운동이 일어나고 장터에도 만세 소리가 번졌다.'],
  [1929, '광주에서 시작된 학생들의 항일운동 소식이 전해졌다.'],
  [1937, '중일전쟁이 일어났다.'],
  [1945, '광복을 맞았다.', 'liberation'],
  [1948, '대한민국 정부가 수립되었다.'],
  [1950, '6·25전쟁이 일어났다.'],
  [1960, '4·19혁명 소식이 라디오에서 흘러나왔다.']
];

const taughtTogether = life => life.records.some(r => r.event === '1921' && r.choice === 'lessons');

export const events = {
  ...personalEvents,
  1916: {
    title: '장날 아침의 두 약속',
    story: '어머니는 장터에서 빈 광주리를 거두면 쌀 두 되를 준다고 했다. 길을 나서려는데 소꿉친구 순이가 찾아왔다. 밤새 새어 든 빗물에 순이네 볏짚이 젖었다. 장터와 순이네 집은 반대 방향이다.',
    choices: [
      { id: 'market', label: '어머니와 장터에 간다', hint: '쌀 두 되를 받는다. 순이는 혼자 짚을 걷어야 한다.', rice: 2, person: 'suni', trust: -1,
        result: '광주리를 돌려주고 쌀 두 되를 받아 왔다. 해 질 무렵 순이네를 지나니 아직도 아이 혼자 짚을 널고 있었다.' },
      { id: 'straw', label: '순이와 젖은 짚을 걷는다', hint: '품삯을 포기하고 집에서 쌀 한 되를 가져가 나눠 먹는다.', rice: -1, person: 'suni', trust: 1, promise: 'promisedWork',
        result: '둘은 젖은 짚을 처마 밑으로 옮기고 한 솥의 밥을 나눴다. 순이는 다음에 좋은 일거리가 생기면 꼭 함께 가자고 했다.' }
    ]
  },
  marketOffer: {
    title: '장터에서 다시 부른 이름',
    story: '예전에 광주리를 돌려주었던 쌀가게에서 심부름을 맡긴다. 일을 마치면 품삯을 받을 수 있다. 길 건너에서는 만세를 부르다 흩어진 이들이 서로를 찾고 있다.',
    choices: [
      { id: 'deliver', label: '가게의 쌀자루를 나른다', hint: '해가 질 때까지 일하면 쌀 두 되가 남는다.', rice: 2, health: -1,
        result: '가게 문이 닫힐 때까지 쌀자루를 날랐다. 품삯으로 받은 쌀 두 되를 집의 쌀독에 부었다. 며칠 동안 어깨를 들기 어려웠다.' },
      { id: 'relief', label: '쌀 한 되를 내어 부상자들의 죽을 쑨다', hint: '품삯을 놓치고 집의 쌀을 쓴다.', rice: -1, person: 'suni', trust: 1,
        result: '만세운동에서 다친 이들에게 죽을 나누었다. 솥을 걷으러 온 순이가 그 곁에 앉아 마지막 그릇까지 닦았다.' }
    ]
  },
  friendOffer: {
    title: '순이가 비워 둔 옆자리',
    story: '젖은 짚을 함께 걷었던 순이는 약속을 기억했다. 장터가 어수선한 아침, 일손을 구하는 식당과 만세운동 부상자들의 밥을 짓는 집에 함께 가 보자고 한다. 한 곳에만 갈 시간이 있다.',
    choices: [
      { id: 'kitchen', label: '순이와 식당 일을 맡는다', hint: '하루 동안 부엌일을 하고 쌀 두 되를 받는다.', rice: 2,
        result: '둘은 장터 식당에서 그릇을 씻었다. 순이가 미리 자리를 맡아 준 덕에 집으로 쌀 두 되를 들고 돌아갔다.' },
      { id: 'cook', label: '부상자들을 위한 밥을 짓는다', hint: '품삯 없이 일하고, 남은 쌀 한 되를 보탠다.', rice: -1, person: 'suni', trust: 1,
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
      { id: 'lessons', label: '순이와 번갈아 동생을 가르친다', hint: '순이에게 시간을 부탁하고 저녁 품일을 쉰다.', when: life => life.relationships.suni.trust >= 2, person: 'suni', trust: 1,
        result: '순이는 공책을 반으로 나눴다. 두 친구가 번갈아 읽어 준 덕에 동생은 제 이름을 쓰게 되었다.' },
      { id: 'sand', label: '마당에 글자를 그려 준다', hint: '쌀을 아끼고 일을 마친 뒤 시간을 낸다.',
        result: '일을 마치고 마당에 앉아 동생과 흙바닥에 글자를 썼다. 종이가 없어도 동생은 제 이름의 모양을 기억했다.' },
      { id: 'wages', label: '동생과 함께 품일을 간다', hint: '쌀 두 되를 벌고 공부는 뒤로 미룬다.', rice: 2, health: -1,
        result: '동생과 종일 품을 팔아 쌀 두 되를 받았다. 식구들의 끼니는 이어졌고 공책 살 일은 다음 장날로 미뤘다.' }
    ]
  },
  1924: {
    title: '찬바람 끝의 열병',
    story: '해마다 품을 팔며 지친 몸에 늦가을 열병이 찾아왔다. 읍내 의원이 다녀갔지만 며칠만 쉬어도 하루 끼니가 빠듯하다.',
    choices: [
      { id: 'pushThrough', label: '열을 참고 나루터 일감을 맡는다', hint: '건강이 낮을 때 무리하면 생명을 잃을 수 있다.', health: -1, death: '과로 끝에 악화된 열병',
        result: '열이 오른 채 찬물 가에서 짐을 나르다 끝내 자리에서 일어나지 못했다.' },
      { id: 'recuperate', label: '이웃에 양해를 구하고 아랫목에서 쉰다', hint: '품삯을 포기하고 기운을 되찾는다. 건강 +1', health: 1,
        result: '며칠 동안 앓아누워 열이 내릴 때까지 기다렸다. 집안 일손은 줄었지만 목숨은 건졌다.' }
    ]
  },
  letterOffer1932: {
    title: '면에서 전해진 대서 의뢰',
    story: '1929년에 편지를 대신 써 주었던 벗의 집안에서 다시 기별이 왔다. 이태 뒤 가을, 면내 호적과 세금 서류를 정리할 대서 일꾼을 구한다고 한다.',
    choices: [
      { id: 'acceptFollowUp', label: '이태 뒤 의뢰를 맡기로 약조한다', hint: '1934년에 예정된 대서 일을 맡는다.', schedule: 'letterWork1934',
        result: '약속 날짜를 적어 두고 이태 뒤 가을에 다시 만나기로 했다.' },
      { id: 'declineFollowUp', label: '집안 사정으로 의뢰를 사양한다', hint: '예정된 일을 맡지 않고 다음 시기로 넘어간다.',
        result: '집안 농사와 식구들 돌볼 일을 이유로 정중히 사양했다.' }
    ]
  },
  letterWork1934: {
    title: '약조한 가을의 대서 일감',
    story: '약속한 1934년 가을이 왔다. 장터 한쪽 평상에 벼루를 펴고 마을 사람들의 서류와 안부 편지를 대신 적었다.',
    choices: [
      { id: 'workForRice', label: '품삯을 쌀로 바꿔 집에 들인다', hint: '쌀 +2되 · 건강 −1', rice: 2, health: -1,
        result: '해 질 무렵까지 붓을 놀린 품삯으로 쌀 두 되를 받아 집에 들였다.' },
      { id: 'workForCash', label: '무리를 줄여 가벼운 서류만 맡는다', hint: '돈 +1칸 · 건강 변화 없음', cash: 1,
        result: '짧은 진정서 몇 통만 써 주고 돈 한 칸을 받아 몸을 아꼈다.' }
    ]
  },
  petition1937: {
    title: '전시령 앞의 청원서',
    story: '면에서 곡식 조사 소식이 돌기 직전, 글을 아는 이를 찾던 이웃이 밤중에 찾아와 사정 호소문을 대신 써 달라고 청한다.',
    choices: [
      { id: 'writePetition', label: '이웃의 사정을 적은 청원서를 써 준다', hint: '첫 대서 품삯으로 얻은 믿음이 이어진다. 순이 신뢰 +1', person: 'suni', trust: 1,
        result: '밤새 사정을 정리해 면에 낼 청원서를 써 주었다. 이웃들은 고마움을 잊지 않았다.' },
      { id: 'refusePetition', label: '뒤탈을 염려해 붓을 들지 않는다', hint: '후속 의뢰를 넘기고 몸을 사린다.',
        result: '시국이 험하다는 이유로 청원서 부탁을 정중히 물렸다.' }
    ]
  },
  1937: {
    title: '도장이 찍힌 장부',
    story(life) {
      let line = '면에서 전쟁에 쓸 곡식을 더 거두려 한다. 각 집의 남은 쌀을 장부에 적어 주면 몫을 떼어 주겠다고 한다. 이웃들은 이미 한 차례 곡식을 냈다.';
      if (life.occupation === '대서 일꾼') line += ' 글을 읽고 쓸 줄 아는 당신에게도 별도로 장부 정리 부탁이 들어왔다.';
      if (taughtTogether(life)) line += ' 예전에 공책을 반으로 나눠 동생을 함께 가르치던 순이가 먼저 찾아와 말을 꺼낸다.';
      return line;
    },
    choices: [
      { id: 'draftPetition', label: '대서 솜씨로 장부 사정을 알리는 탄원서를 써 준다', hint: '대서 일꾼 경험이 있을 때만 가능하다. 조사 대가는 받지 않는다.',
        when: life => life.occupation === '대서 일꾼', person: 'suni', trust: 1,
        result: '장부 숫자를 그대로 넘기는 대신 이웃들의 형편을 적은 탄원서를 써서 면에 올렸다. 조사 대가는 없었지만 순이네는 큰 숨을 돌렸다.',
        reaction: life => taughtTogether(life) ? '순이는 공책을 나눠 쓰며 동생의 이름을 함께 가르치던 날을 떠올리며 고마워했다.' : '' },
      { id: 'ledger', label: '이웃들의 남은 쌀을 조사해 넘긴다', hint: '대가로 쌀 세 되를 받는다. 기록된 집은 쌀을 더 내게 된다.', rice: 3, person: 'suni', trust: -1,
        result: '전쟁에 쓸 곡식을 더 걷도록 이웃의 재고를 면에 보고하고 쌀 세 되를 받았다. 장부에 오른 집들은 남겨 둔 양식까지 내주었다.',
        reaction: life => taughtTogether(life) ? '순이는 공책을 반으로 나눠 동생을 함께 가르치던 날을 꺼내며 왜 장부에 우리 집 이름을 적었는지 물었다.' : '' },
      { id: 'field', label: '장부를 돌려주고 논으로 간다', hint: '조사 대가를 포기하고 집안 농사를 맡는다.',
        result: '장부를 돌려주고 집안 논으로 돌아왔다. 약속된 쌀은 받지 못했고 그해 식구들은 수확 때까지 죽을 끓였다.',
        reaction: life => taughtTogether(life) ? '순이는 함께 공책을 나눠 쓰며 동생을 가르치던 때처럼 어려운 일 앞에서 손을 잡아 준 데 마음을 놓았다.' : '' }
    ]
  },
  winter1937: {
    title: '그해 겨울의 헛간',
    story: '장부 일이 지난 뒤 찬 바람이 불어왔다. 남은 양식과 땔감을 헤아리며 겨울을 날 채비를 한다.',
    choices: [
      { id: 'conserveWinter', label: '남은 나물과 죽으로 겨울을 버틴다', hint: '쌀을 아끼고 조용히 겨울을 넘긴다.',
        result: '쌀독 뚜껑을 아껴 열며 나물죽으로 길고 추운 겨울을 넘겼다.' },
      { id: 'tradeWinter', label: '쌀 한 되로 땔감과 약재를 바꾼다', hint: '쌀 −1되 · 건강 +1', when: life => life.rice >= 1, rice: -1, health: 1,
        result: '쌀 한 되를 내어 장작과 따뜻한 약재를 들여 겨울 동안 몸을 추슬렀다.' }
    ]
  },
  1950: {
    title: '강을 건너는 식구들',
    story: '전쟁으로 피란길에 올랐다. 기침이 깊어지는 사이, 가족은 강 건너 묵을 곳을 찾았다. 건너편에 남은 이웃의 짐은 아직 길가에 있다.',
    choices: [
      { id: 'cart', label: '쌀을 내고 가족과 짐수레를 탄다', hint: '쌀 두 되를 내고 몸을 쉬게 한다.', when: life => life.rice >= 2, rice: -2, health: 1,
        residence: '강 건너 피란처', livingWith: '가족과 함께',
        result: '쌀 두 되를 주고 짐수레 한쪽을 빌렸다. 식구들이 젖은 옷을 말리는 동안 오랜만에 누워 쉴 수 있었다.' },
      { id: 'walk', label: '가족과 걸어서 건넌다', hint: '짐을 길에 두고 식구들과 함께 묵을 곳으로 간다.',
        residence: '강 건너 작은 방', livingWith: '가족과 함께',
        result: '살림살이를 길에 남기고 가족과 강을 건넜다. 작은 방에서 식구들이 돌아가며 따뜻한 아랫목을 내주었다.' },
      { id: 'return', label: '이웃의 짐을 가지러 되돌아간다', hint: '비를 맞으며 한 번 더 걷는다. 앓던 기침이 악화될 수 있다.', health: -2, person: 'suni', trust: 1,
        residence: '나루터 임시 거처', livingWith: '식구들과 떨어져 홀로 지냄',
        result: '빗속에서 이웃의 짐을 옮겼다. 이웃은 이불을 되찾았지만 몸에는 심한 열이 올랐다.' }
    ]
  },
  1973: {
    title: '겨울 문턱의 아랫목',
    story(life) {
      if (life.livingWith === '가족과 함께') {
        return `피란 뒤 자리 잡은 ${life.residence}에서 식구들과 함께 살아왔다. 예순다섯이 되던 해, 예전처럼 오래 걷기 어려워지자 함께 사는 동생이 큰방 아랫목을 내주겠다고 한다. ${siblingMemory(life)}`;
      }
      return `피란길에 식구들과 떨어져 ${life.residence}에서 지내 왔다. 예순다섯이 되던 해, 예전처럼 오래 걷기 어려워지자 소식을 들은 동생이 찾아와 겨울 동안 함께 살자고 한다. ${siblingMemory(life)}`;
    },
    choices: [
      { id: 'stayTogether', label: '식구들과 한솥밥을 이어 간다', hint: '함께 살아온 거처에서 돌봄을 나눈다.',
        when: life => life.livingWith === '가족과 함께', health: 1, livingWith: '가족과 함께',
        result: '큰방 아랫목에 이불을 펴고 식구들과 함께 지낸 세월의 이야기를 나누는 날이 늘었다.' },
      { id: 'separateRoom', label: '작은 곁방으로 물러나 혼자 지낸다', hint: '가까이 머물되 겨울 살림은 직접 꾸린다.',
        when: life => life.livingWith === '가족과 함께', livingWith: '곁방에서 홀로 지냄',
        result: '식구들 곁의 작은 곁방에 불을 지피며 조용히 겨울 살림을 꾸렸다.' },
      { id: 'family', label: '동생 집으로 살림을 옮긴다', hint: '살던 거처를 떠나 동생 식구와 함께 산다.',
        when: life => life.livingWith !== '가족과 함께', health: 1, residence: '동생 집', livingWith: '동생 식구와 동거',
        result: '동생 집으로 이불 한 채를 옮겼다. 함께 지은 저녁밥을 가운데 두고 어린 시절 이야기를 나누는 날이 늘었다.' },
      { id: 'home', label: '익숙한 거처에 남는다', hint: '살던 곳을 지키고 겨울 살림을 직접 꾸린다.',
        when: life => life.livingWith !== '가족과 함께',
        result: '손때 묻은 문고리와 작은 부엌을 지켰다. 혼자 불을 때고 밥을 지으며 이 집의 계절을 오래 지켜보았다.' }
    ]
  }
};

// 노년에 직접 들은 동생의 기억도 선택과 함께 전기에 남긴다.
for (const choice of events[1973].choices) choice.reaction = siblingMemory;

export const eventSchedule = [
  ...personalSchedule,
  { id: '1916', year: 1916, priority: 3 },
  { id: '1919', year: 1919, priority: 3 },
  { id: '1921', year: 1921, priority: 3 },
  { id: '1924', year: 1924, priority: 3, when: life => life.health <= 1 },
  { id: '1926', year: 1926, priority: 3 },
  { id: '1929', year: 1929, priority: 3 },
  { id: 'letterOffer1932', year: 1932, priority: 2, when: life => life.household.wrote },
  { id: 'letterWork1934', year: 1934, priority: 2, when: life => life.scheduledFollowUp === 'letterWork1934' },
  { id: 'petition1937', year: 1937, priority: 2, when: life => life.household.wrote },
  { id: '1937', year: 1937, priority: 3 },
  { id: 'winter1937', year: 1937, priority: 4 },
  { id: '1950', year: 1950, priority: 3 },
  { id: '1973', year: 1973, priority: 3 }
];

export const eventVariants = {
  1919: life => life.relationships.suni.promisedWork && life.relationships.suni.trust >= 2 ? 'friendOffer' : 'marketOffer'
};
