import { periods, beginPeriod, goals, changeGoal, goalProgress, activities, takeTurn, billOptions, finishPeriod } from '../planning.js';
import { guarantee, study } from '../activityData.js';
import { page, text, button } from '../view.js';

function optionButton(option, select) {
  const hint = option.locked ? option.hint + ' · ' + option.locked : option.hint;
  button(option.label, select, hint).disabled = Boolean(option.locked);
}

function nextBillAdvice(h) {
  if (h.debt === 0) return '약값을 모두 털었다. 다음 계획에서는 남은 돈으로 가족의 양식을 사 둘 수 있다.';
  if (h.guaranteed) return `순이가 ${h.debt}칸을 보증했다. 다음 계획에서 품삯을 모아 보증금을 갚을 수 있다.`;
  return '당장 갚지 못해 외상으로 넘겼지만 연수의 치료는 이어졌다. 다음 계획에서 품삯을 모아 밀린 약값을 갚을 수 있다.';
}

export function showPlanning(life, news, next) {
  const chapter = periods[life.year];
  const period = life.planningPeriod ??= beginPeriod(life.year);
  const h = life.household;
  function render(note = '') {
    const settling = !period.remaining;
    page(life, '생활 계획 · ' + (settling ? '마무리' : '남은 행동 ' + period.remaining + '회'), chapter.title);
    document.querySelector('.page').classList.add('planning');
    if (!note) {
      news.forEach(line => text('p', line, 'context'));
      text('p', chapter.intro);
      if (life.year === 1926) text('p', `완납에는 돈 ${h.debt}칸이 든다. 순이의 약속과 신뢰 ${guarantee.trust}가 있으면 ${guarantee.deposit}칸만 먼저 내고 보증을 부탁할 수 있다.`, 'context');
    }
    if (note) text('p', note);
    text('p', '돈 ' + h.cash + '칸 · 쌀 ' + life.rice + '되 · 건강 ' + life.health + ' · 문해력 ' + h.literacy + '/' + study.requiredLiteracy, 'context');
    text('p', (h.guaranteed ? '순이가 보증한 약값 ' : '남은 약값 ') + h.debt + '칸 · 순이와의 신뢰 ' + life.relationships.suni.trust, 'context');

    const label = text('label', '이번 삶의 목표 ', 'goal-picker');
    const select = document.createElement('select');
    for (const [id, name] of Object.entries({ '': '지금은 정하지 않기', ...goals })) {
      select.add(new Option(name, id));
    }
    select.value = h.goal;
    label.append(select);
    const progress = text('p', goalProgress(h), 'goal-progress');
    select.onchange = () => {
      changeGoal(life, select.value);
      progress.textContent = goalProgress(h);
    };

    if (settling) {
      if (life.year === 1926) {
        text('p', '약방에서 외상 장부를 펼쳤다. 연수의 약값을 어떻게 할까?');
        for (const bill of billOptions(life)) {
          optionButton(bill, () => {
            const { goalNote } = finishPeriod(life, bill);
            page(life, '생활 계획 · 정산', chapter.title);
            text('p', bill.label + ' · 남은 돈 ' + h.cash + '칸 · 남은 빚 ' + h.debt + '칸');
            text('p', nextBillAdvice(h));
            if (goalNote) text('p', goalNote, 'context');
            button('다음 장 넘기기', next);
          });
        }
      } else {
        button('한 해 정산하기', () => {
          const { debtNote, goalNote } = finishPeriod(life);
          page(life, '생활 계획 · 정산', chapter.title);
          text('p', '남은 돈 ' + h.cash + '칸 · 남은 쌀 ' + life.rice + '되 · 남은 빚 ' + h.debt + '칸');
          if (debtNote) text('p', debtNote);
          if (goalNote) text('p', goalNote, 'context');
          if (!debtNote && !goalNote) text('p', '정해진 목표 없이 그해 살림을 갈무리했다.');
          button('다음 장 넘기기', next);
        });
      }
      return;
    }

    for (const action of activities(life, period)) {
      optionButton(action, () => {
        const result = takeTurn(life, period, action);
        render(result + ' ' + action.hint);
      });
    }
    button('남은 시간 보내기', () => {
      period.remaining = 0;
      render('남은 시간은 평소처럼 집안일을 하며 보냈다.');
    });
  }
  render();
}
