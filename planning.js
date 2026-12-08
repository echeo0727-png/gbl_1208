// 1926년과 1929년에만 쓰는 생활 계획. 쌀·건강·순이와의 관계는 생애 상태를 그대로 쓴다.
export const periods = {
  1926: { title: '연수의 약값과 나의 공부', turns: 3,
    intro: '연수가 먹은 약의 외상값이 세 칸 남았다. 수중에는 돈 한 칸. 저녁에 문을 여는 야학은 두 번 배우면 짧은 편지를 쓸 수 있다고 한다.' },
  1929: { title: '첫 품삯을 어디에 쓸까', turns: 2,
    intro: '학생항일운동 소식이 닿은 뒤, 수업에 나오지 못한 벗의 가족이 찾아왔다. 안부를 편지로 보내고 싶다며 글을 써 줄 사람을 찾는다.' }
};

export const goals = { care: '연수의 약값 갚기', letter: '글로 첫 품삯 받기' };

export function newHousehold() {
  return { cash: 1, literacy: 0, debt: 3, promised: false, guaranteed: false, wrote: false, goal: '' };
}

function record(life, text) {
  life.records.push({ year: life.year, text });
}

export function changeGoal(life, goal) {
  const h = life.household;
  if (h.goal === goal) return;
  const previous = h.goal;
  h.goal = goal;
  const note = goal ? '‘' + goals[goal] + '’을 마음에 두었다.' : '당분간 목표를 내려놓기로 했다.';
  record(life, (previous ? '‘' + goals[previous] + '’을 돌아보고 ' : '') + note);
}

export function goalProgress(h) {
  if (h.goal === 'care') return h.debt === 0 ? '약값을 모두 갚았다.' : '남은 빚 ' + h.debt + '칸';
  if (h.goal === 'letter') {
    if (h.wrote) return '첫 대서 품삯을 받았다.';
    return h.literacy === 2 ? '대서 준비를 마쳤다.' : '야학 ' + h.literacy + '/2회';
  }
  return '';
}

export function beginPeriod(year) {
  return { remaining: periods[year].turns, worked: false };
}

export function activities(life, period) {
  const h = life.household;
  const work = {
    label: '장터에서 품일하기', hint: '돈 +2 · 건강 −1 · 이 기간 한 번',
    locked: period.worked ? '이번 일감은 마쳤다.' : life.health < 1 && '먼저 쉬어야 한다.',
    apply() {
      period.worked = true;
      h.cash += 2;
      life.health--;
      return '장터의 짐을 나르고 품삯 두 칸을 받았다. 하루 품을 팔고 나니 몸이 무거웠다.';
    }
  };
  const rest = {
    label: '아랫목에서 쉬기', hint: '건강 +1 · 건강 3까지 회복',
    locked: life.health >= 3 && '충분히 쉬었다.',
    apply() { life.health++; return '하루 일손을 놓고 쉬어 기운을 조금 되찾았다.'; }
  };
  if (life.year === 1926) return [work, {
    label: '야학에서 공부하기', hint: '돈 −1 · 문해력 +1 · 두 번 배우면 대서 가능',
    locked: h.literacy >= 2 ? '두 수업을 마쳤다.' : h.cash < 1 && '수업료 한 칸이 필요하다.',
    apply() {
      h.cash--;
      h.literacy++;
      return h.literacy === 1 ? '야학에서 짧은 편지를 소리 내어 읽었다.' : '두 번째 수업에서 한 통을 끝까지 썼다. 이제 남의 편지를 대신 써 줄 수 있다.';
    }
  }, {
    label: '순이네 일손 돕기', hint: '함께 먹을 쌀 −1되 · 신뢰 +1 · 도움 약속',
    locked: h.promised ? '순이와 일을 마쳤다.' : life.rice < 1 && '함께 먹을 쌀 한 되가 필요하다.',
    apply() {
      life.rice--; life.trust++; h.promised = true;
      return '함께 밥을 먹고 일을 끝낸 덕에 순이는 어머니 곁에 일찍 돌아갔다. 약값이 모자라면 함께 가 주겠다고 했다.';
    }
  }, rest];
  return [{
    label: '벗의 가족에게 편지 써 주기', hint: '문해력 2 필요 · 품삯 +2칸',
    locked: h.wrote ? '편지를 이미 건넸다.' : h.literacy < 2 && '야학 두 차례의 배움이 필요하다.',
    apply() {
      h.cash += 2; h.wrote = true;
      return '야학에서 배운 글로 벗의 가족이 부르는 안부를 받아 적고 첫 대서 품삯 두 칸을 받았다.';
    }
  }, work, h.debt === 0 ? {
    label: '가족의 양식 사 두기', hint: '돈 −1 · 쌀 +2되',
    locked: h.cash < 1 && '돈 한 칸이 필요하다.',
    apply() {
      h.cash--; life.rice += 2;
      return '약값을 정리한 뒤 남은 돈 한 칸으로 집의 쌀독에 두 되를 보탰다.';
    }
  } : {
    label: h.guaranteed ? '순이에게 보증금 갚기' : '밀린 약값 갚기', hint: '남은 빚 ' + h.debt + '칸 정산',
    locked: h.cash < h.debt && '남은 빚만큼 돈이 필요하다.',
    apply() {
      h.cash -= h.debt; h.debt = 0;
      return h.guaranteed ? '남아 있던 두 칸을 갚고 순이의 보증을 풀었다.' : '마련한 돈으로 연수의 밀린 약값을 모두 갚았다.';
    }
  }, rest];
}

export function takeTurn(life, period, action) {
  if (!period.remaining || action.locked) return;
  period.remaining--;
  const note = action.apply();
  record(life, note);
  return note;
}

export function billOptions(life) {
  const h = life.household;
  return [
    { label: '약값 직접 완납', hint: '돈 3칸 지급', locked: h.cash < 3 && '돈 세 칸이 필요하다.',
      apply() { h.cash -= 3; h.debt = 0; return '연수의 약값 세 칸을 모두 냈다. 가족은 다음 장날까지 외상 걱정을 덜었다.'; } },
    { label: '순이에게 보증 부탁', hint: '돈 1칸 지급 · 남은 빚 2칸',
      locked: (!h.promised || life.trust < 2) ? '순이의 약속과 신뢰 2가 필요하다.' : h.cash < 1 && '직접 낼 돈 한 칸이 필요하다.',
      apply() { h.cash--; h.debt = 2; h.guaranteed = true; return '약값 한 칸을 내고 순이가 남은 두 칸의 보증을 섰다.'; } },
    { label: '상환을 미루기', hint: '미지급 약값 3칸을 다음 시기로 넘긴다.',
      apply() { return '연수의 약값 세 칸을 뒤에 마련하겠다고 했다. 식구들은 외상을 더 안고 살았다.'; } }
  ];
}

export function finishPeriod(life, bill) {
  if (bill) record(life, bill.apply());
  const h = life.household;
  if (life.year === 1929 && h.debt > 0) {
    const bill = h.guaranteed ? '순이가 보증한 약값' : '연수의 약값';
    record(life, '그해 장이 끝나도 ' + bill + ' ' + h.debt + '칸은 남아 있었다.');
  }
  if (h.goal) record(life, '그해의 목표는 ‘' + goals[h.goal] + '’이었다. ' + goalProgress(h));
}
