import { events, history, eventSchedule, eventVariants } from './eventData.js';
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

function nextStep(life) {
  return eventSchedule
    .filter(entry => entry.year >= life.year && !life.seen.includes(entry.id) && (!entry.when || entry.when(life)))
    .sort((a, b) => a.year - b.year || a.priority - b.priority)[0];
}

export function currentEventId(life) {
  if (life.currentStep && events[life.currentStep]) return life.currentStep;
  const step = nextStep(life);
  if (step) {
    const variant = eventVariants[step.id];
    return String(variant ? variant(life) : step.id);
  }
  const variant = eventVariants[life.year];
  return String(variant ? variant(life) : life.year);
}

export function currentEvent(life) {
  const event = events[currentEventId(life)];
  return typeof event.story === 'function' ? { ...event, story: event.story(life) } : event;
}

export function availableChoices(life) {
  return currentEvent(life).choices.filter(choice => !choice.when || choice.when(life))
    .map(choice => ({ ...choice, label: typeof choice.label === 'function' ? choice.label(life) : choice.label }));
}

export function decide(life, choice) {
  const event = currentEventId(life);
  const stepId = life.currentStep || event;
  if (!life.seen.includes(stepId)) life.seen.push(stepId);
  life.currentStep = '';
  life.rice += choice.rice || 0;
  if (choice.cash) life.household.cash += choice.cash;
  if (choice.person) {
    const relation = life.relationships[choice.person];
    relation.trust = Math.max(0, relation.trust + choice.trust);
    if (choice.promise) relation[choice.promise] = true;
  }
  life.health += choice.health || 0;
  if (choice.schedule) life.scheduledFollowUp = choice.schedule;
  if (choice.residence) life.residence = choice.residence;
  if (choice.livingWith) life.livingWith = choice.livingWith;
  const result = choice.apply ? choice.apply(life) : choice.result;
  const extra = choice.reaction ? choice.reaction(life) : '';
  const resultText = extra ? result + ' ' + extra : result;
  record(life, resultText, event, choice.id);
  if (choice.death && life.health <= 0) life.death = choice.death;
  else if (life.year === 1950 && life.health <= 0) life.death = '피란 중 악화된 폐렴';
  return resultText;
}

export function advance(life) {
  if (life.death) return;
  const next = nextStep(life);
  if (!next) {
    if (life.year === 1973) {
      if (life.health >= aging.healthy) {
        life.year = aging.finalYear;
        life.death = '고령으로 인한 돌연사';
      } else {
        life.year = aging.baseYear + Math.max(0, life.health) * aging.yearsPerHealth;
        life.death = '노년기에 앓은 병';
      }
    }
    return;
  }
  life.currentStep = next.id;
  return passageOfTime(life, next.year);
}
