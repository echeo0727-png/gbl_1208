import { events, history, eventYears, eventVariants } from './eventData.js';
import { aging, birthYear } from './config.js';
import { stageData } from './stageData.js';
import { record } from './state.js';
export { newLife } from './state.js';
export { birth } from './eventData.js';

function passageOfTime(life, nextYear) {
  const previous = life.year;
  const notices = [];
  for (const stage of stageData) {
    if (previous < stage.start && stage.start <= nextYear) {
      notices.push([stage.start, stage.label + '에 들어섰다.']);
    }
  }
  for (const [year, text, event] of history) {
    if (previous < year && year <= nextYear) {
      if (event === 'liberation') life.liberated = true;
      notices.push([year, text]);
    }
  }
  life.year = nextYear;
  return notices.sort(([a], [b]) => a - b).map(([year, text]) => year + '년 · ' + text);
}

export function stage(year) {
  const age = year - birthYear;
  if (age < 13) return '유년기';
  if (age < 20) return '청소년기';
  if (age < 40) return '청년기';
  if (age < 65) return '중년기';
  return '노년기';
}

export function currentEvent(life) {
  const variant = eventVariants[life.year];
  return events[variant ? variant(life) : life.year];
}

export function availableChoices(life) {
  return currentEvent(life).choices.filter(choice => !choice.when || choice.when(life));
}

export function decide(life, choice) {
  life.rice += choice.rice || 0;
  if (choice.person) {
    const relation = life.relationships[choice.person];
    relation.trust = Math.max(0, relation.trust + choice.trust);
    if (choice.promise) relation[choice.promise] = true;
  }
  life.health += choice.health || 0;
  record(life, choice.result);
  if (life.year === 1950 && life.health <= 0) life.death = '피란 중 악화된 폐렴';
}

export function advance(life) {
  if (life.death) return;
  if (life.year === 1973) {
    if (life.health >= aging.healthy) {
      life.year = aging.finalYear;
      life.death = '고령으로 인한 돌연사';
    } else {
      life.year = aging.baseYear + Math.max(0, life.health) * aging.yearsPerHealth;
      life.death = '노년기에 앓은 병';
    }
    return;
  }
  return passageOfTime(life, eventYears.find(year => year > life.year));
}
