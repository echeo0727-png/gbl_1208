import { activityResults, periods, goals, work as wages, study, help, rest as recovery, letterPay, food, guarantee } from './activityData.js';
import { difficultyAt } from './stageData.js';
import { record } from './state.js';
export { periods, goals } from './activityData.js';
export { newHousehold } from './state.js';

export function changeGoal(life, goal) {
  const h = life.household;
  if (h.goal === goal) return;
  const previous = h.goal;
  h.goal = goal;
  const note = goal ? '‘' + goals[goal] + '’을 마음에 두었다.' : '당분간 목표를 내려놓기로 했다.';
  record(life, (previous ? '‘' + goals[previous] + '’을 돌아보고 ' : '') + note);
}

export function goalProgress(h) {
  if (h.goal === 'care') {
    if (h.debt === 0) return '약값을 모두 갚았다.';
    return (h.guaranteed ? '순이 보증 · ' : '') + '남은 빚 ' + h.debt + '칸';
  }
  if (h.goal === 'letter') {
    if (h.wrote) return '첫 대서 품삯을 받았다.';
    return h.literacy >= study.requiredLiteracy ? '대서 준비를 마쳤다.' : '야학 ' + h.literacy + '/' + study.requiredLiteracy + '회';
  }
  return '';
}

export function goalOutcome(life) {
  const h = life.household;
  if (h.goal === 'care') {
    if (h.debt === 0) return '약값을 모두 갚았다.';
    if (h.guaranteed) return '순이가 보증한 빚 ' + h.debt + '칸이 남아 다음 기회에 갚아야 한다.';
    return life.year === 1929
      ? '끝내 다 갚지 못한 약값 ' + h.debt + '칸이 남았다.'
      : '밀린 약값 ' + h.debt + '칸을 다음 시기로 미뤘다.';
  }
  if (h.goal === 'letter') {
    if (h.wrote) return '첫 대서 품삯을 받았다.';
    if (h.literacy >= study.requiredLiteracy) {
      return life.year === 1929
        ? '글을 배워 준비했으나 첫 대서 일감은 넘겼다.'
        : '대서 준비를 마쳤다.';
    }
    return life.year === 1929
      ? '공부를 채우지 못해 첫 대서 기회를 놓쳤다.'
      : '야학 ' + h.literacy + '/' + study.requiredLiteracy + '회를 마쳤다.';
  }
  return '';
}

export function beginPeriod(year) {
  return { remaining: difficultyAt(year).turns, worked: false };
}

export function activities(life, period) {
  const h = life.household;
  const work = {
    label: '장터에서 품일하기', hint: `돈 +${wages.pay} · 건강 −${wages.healthCost} · 이 기간 한 번`,
    locked: period.worked ? '이번 일감은 마쳤다.' : life.health < wages.healthCost && '먼저 쉬어야 한다.',
    apply() {
      period.worked = true;
      h.cash += wages.pay;
      life.health -= wages.healthCost;
      if (life.occupation !== '대서 일꾼') life.occupation = '장터 품팔이';
      return activityResults.work;
    }
  };
  const rest = {
    label: '아랫목에서 쉬기', hint: `건강 +${recovery.gain} · 건강 ${recovery.maxHealth}까지 회복`,
    locked: life.health >= recovery.maxHealth && '충분히 쉬었다.',
    apply() { life.health = Math.min(recovery.maxHealth, life.health + recovery.gain); return activityResults.rest; }
  };
  if (life.year === 1926) return [work, {
    label: '야학에서 공부하기', hint: `돈 −${study.cost} · 문해력 +${study.gain} · 문해력 ${study.requiredLiteracy}부터 대서 가능`,
    locked: h.literacy >= study.requiredLiteracy ? '두 수업을 마쳤다.' : h.cash < study.cost && '수업료 한 칸이 필요하다.',
    apply() {
      h.cash -= study.cost;
      h.literacy += study.gain;
      return h.literacy === 1 ? activityResults.firstStudy : activityResults.laterStudy;
    }
  }, {
    label: '순이네 일손 돕기', hint: `함께 먹을 쌀 −${help.riceCost}되 · 신뢰 +${help.trustGain} · 도움 약속`,
    locked: life.relationships.suni.promisedGuarantee ? '순이와 일을 마쳤다.' : life.rice < help.riceCost && '함께 먹을 쌀 한 되가 필요하다.',
    apply() {
      life.rice -= help.riceCost; life.relationships.suni.trust += help.trustGain; life.relationships.suni.promisedGuarantee = true;
      return activityResults.help;
    }
  }, rest];
  return [{
    label: '벗의 가족에게 편지 써 주기', hint: `문해력 ${study.requiredLiteracy} 필요 · 품삯 +${letterPay}칸`,
    locked: h.wrote ? '편지를 이미 건넸다.' : h.literacy < study.requiredLiteracy && '야학 두 차례의 배움이 필요하다.',
    apply() {
      h.cash += letterPay; h.wrote = true;
      life.occupation = '대서 일꾼';
      return activityResults.letter;
    }
  }, work, h.debt === 0 ? {
    label: '가족의 양식 사 두기', hint: `돈 −${food.cost} · 쌀 +${food.rice}되`,
    locked: h.cash < food.cost && '돈 한 칸이 필요하다.',
    apply() {
      h.cash -= food.cost; life.rice += food.rice;
      return activityResults.buyFood;
    }
  } : {
    label: h.guaranteed ? '순이에게 보증금 갚기' : '밀린 약값 갚기', hint: '남은 빚 ' + h.debt + '칸 정산',
    locked: h.cash < h.debt && '남은 빚만큼 돈이 필요하다.',
    apply() {
      h.cash -= h.debt; h.debt = 0;
      return h.guaranteed ? activityResults.releaseGuarantee : activityResults.repay;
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
    { label: '약값 직접 완납', hint: `돈 ${h.debt}칸 지급`, locked: h.cash < h.debt && '돈 세 칸이 필요하다.',
      apply() { h.cash -= h.debt; h.debt = 0; return activityResults.payNow; } },
    { label: '순이에게 보증 부탁', hint: `돈 ${guarantee.deposit}칸 지급 · 남은 빚 ${h.debt-guarantee.deposit}칸`,
      locked: (!life.relationships.suni.promisedGuarantee || life.relationships.suni.trust < guarantee.trust) ? '순이의 약속과 신뢰 2가 필요하다.' : h.cash < guarantee.deposit && '직접 낼 돈 한 칸이 필요하다.',
      apply() { h.cash -= guarantee.deposit; h.debt -= guarantee.deposit; h.guaranteed = true; return activityResults.guaranteed; } },
    { label: '상환을 미루기', hint: `미지급 약값 ${h.debt}칸을 다음 시기로 넘긴다.`,
      apply() { return activityResults.defer; } }
  ];
}

export function finishPeriod(life, bill) {
  delete life.planningPeriod;
  if (!life.seen.includes(String(life.year))) life.seen.push(String(life.year));
  life.currentStep = '';
  if (bill) record(life, bill.apply());
  const h = life.household;
  let debtNote = '';
  if (life.year === 1929 && h.debt > 0) {
    const label = h.guaranteed ? '순이가 보증한 약값' : '연수의 약값';
    debtNote = '그해 장이 끝나도 ' + label + ' ' + h.debt + '칸은 남아 있었다.';
    record(life, debtNote);
  }
  let goalNote = '';
  if (h.goal) {
    goalNote = '그해의 목표는 ‘' + goals[h.goal] + '’이었다. ' + goalOutcome(life);
    record(life, goalNote);
  }
  return { debtNote, goalNote };
}
