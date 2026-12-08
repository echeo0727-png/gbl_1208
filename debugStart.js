import { newLife } from './state.js';
import { stageData } from './stageData.js';
import { events, history } from './eventData.js';

const liberationYear = history.find(([, , event]) => event === 'liberation')[0];
const presets = [
  { year: 1926, occupation: '집안일', health: 2, literacy: 0, debt: 3, cash: 1, wrote: false },
  { year: stageData[1].start, occupation: '장터 품팔이', health: 1, literacy: 2, debt: 3, cash: 1, wrote: false },
  { year: stageData[2].start, occupation: '대서 일꾼', health: 1, literacy: 2, debt: 0, cash: 0, wrote: true },
  { year: liberationYear, occupation: '대서 일꾼', health: 1, literacy: 2, debt: 0, cash: 0, wrote: true }
];

const stageSeen = {
  1: ['1916', '1919', '1921', '1924'],
  2: ['1916', '1919', '1921', '1924', '1926'],
  3: ['1916', '1919', '1921', '1924', '1926', '1929', 'letterOffer1932', 'letterWork1934', 'petition1937'],
  4: ['1916', '1919', '1921', '1924', '1926', '1929', 'letterOffer1932', 'letterWork1934', 'petition1937', '1937', 'winter1937']
};

export function newDebugLife(search) {
  const query = new URLSearchParams(search);
  const stage = query.get('stage');
  if (query.getAll('stage').length !== 1 || !/^[1-4]$/.test(stage)) return;
  const preset = presets[Number(stage) - 1];
  const life = newLife('가경이');
  life.debugStage = stage;
  life.year = preset.year;
  life.occupation = preset.occupation;
  life.health = preset.health;
  life.rice = 3;
  life.liberated = stage === '4';
  life.seen = [...stageSeen[stage]];
  Object.assign(life.household, {
    cash: preset.cash, literacy: preset.literacy, debt: preset.debt, wrote: preset.wrote
  });
  life.records.push(
    { year: 1916, event: '1916', choice: 'market', text: events[1916].choices.find(c => c.id === 'market').result },
    { year: 1919, event: 'marketOffer', choice: 'relief', text: events.marketOffer.choices.find(c => c.id === 'relief').result },
    { year: 1921, event: '1921', choice: 'sand', text: events[1921].choices.find(c => c.id === 'sand').result }
  );
  if (stage !== '1') life.records.push({ year: 1926, text: '장터에서 품을 팔고 야학에서 두 번 공부했다. 약값 상환은 미뤘다.' });
  if (preset.wrote) life.records.push({ year: 1929, text: '벗의 편지를 대신 쓰고 밀린 약값을 모두 갚았다.' });
  if (life.liberated) life.records.push({ year: 1937, event: '1937', choice: 'field', text: events[1937].choices.find(c => c.id === 'field').result });
  return life;
}
