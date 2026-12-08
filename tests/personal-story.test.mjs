import test from 'node:test';
import assert from 'node:assert/strict';
import { newLife, advance, currentEventId, currentEvent, availableChoices, decide } from '../story.js';
import { periods, beginPeriod, activities, takeTurn, billOptions, finishPeriod } from '../planning.js';
import { personalEvents, personalSchedule } from '../personalEvents.js';
import { partner, siblingMemory } from '../personalState.js';
import { newDebugLife } from '../debugStart.js';

const baseChoices = { '1916': 'market', marketOffer: 'relief', '1921': 'sand', '1924': 'recuperate', career1925: 'study', firstMeeting1925: 'dream', courtship1927: 'date', departure1927: 'stay', missedMeeting1930: 'listen', marriage1932: 'share', sibling1935: 'support', '1937': 'field', winter1937: 'conserveWinter', '1950': 'walk', '1973': 'stayTogether', wartime1944: 'letters' };

function choose(life, id) {
  const choices = availableChoices(life);
  assert(choices.length >= 2 && choices.length <= 4, `${currentEventId(life)}: ${choices.length} choices`);
  const choice = choices.find(c => c.id === id);
  assert(choice, `${currentEventId(life)} has no ${id}`);
  const text = decide(life, choice);
  assert.equal(typeof text, 'string');
  assert(!text.includes('undefined'));
  return text;
}

function settle(life, route = 'skip') {
  const period = beginPeriod(life.year);
  const actions = {
    study: life.year === 1926 ? [0, 1, 1] : [0, 2],
    family: life.year === 1926 ? [0, 2, 3] : [1, 2],
    guarantee: life.year === 1926 ? [0, 1, 2] : [1, 2],
    skip: []
  }[route];
  for (const index of actions) {
    const action = activities(life, period)[index];
    assert(!action.locked, `${life.year}: ${action.label}: ${action.locked}`);
    takeTurn(life, period, action);
  }
  const bill = life.year === 1926 ? billOptions(life)[{study:2, family:0, guarantee:1, skip:2}[route]] : undefined;
  finishPeriod(life, bill);
}

function run({name='가경이', choices={}, route='skip', stop=Infinity}={}) {
  const life = newLife(name), visited=[], snapshots={}, news=[];
  const selected = {...baseChoices, ...choices};
  for (let n=0; n<80; n++) {
    news.push(...(advance(life) || []));
    if (life.death || life.year >= stop) return {life, visited, snapshots, news};
    const id = life.currentStep;
    assert(!visited.includes(id), `repeated step ${id}`);
    visited.push(id);
    if (periods[id]) { settle(life,route); snapshots[id]=structuredClone(life); }
    else {
      assert.equal(typeof currentEvent(life).story,'string');
      const choiceId = selected[id] || selected[currentEventId(life)] || availableChoices(life)[0].id;
      choose(life,choiceId);
    }
  }
  assert.fail('Life did not terminate');
}

for (const name of ['가경이','태웅이']) {
  test(`${name}: marriage, separation, liberation and biography records`, () => {
    const {life,visited,news} = run({name, choices:{departure1927:'discuss',departureDecision1927:'alone',marriage1932:'family',marriageReply1932:'wait',marriageAgain1933:'share',wartime1944:'apart'}});
    for (const id of ['career1925','firstMeeting1925','courtship1927','departure1927','departureDecision1927','missedMeeting1930','marriage1932','marriageReply1932','marriageAgain1933','sibling1935','marriedWork1936','wartime1944','letter1945']) assert(visited.includes(id),id);
    assert(!visited.includes('reunion1939'));
    assert.equal(life.personal.love.status,'separated');
    assert(life.records.some(r=>r.event==='marriageAgain1933' && r.text.includes('동의')));
    assert(life.records.some(r=>r.event==='wartime1944' && r.text.includes('혼인을 끝낸 것으로 단정하지')));
    assert.equal(news.filter(n=>n.includes('광복을 맞았다')).length,1);
    assert.equal(news.filter(n=>n.includes('학생들의 항일운동')).length,1);
    assert(life.records.some(r=>r.year===1973 && r.text.includes('내 뜻을 먼저')));
    const newGame = newLife(name);
    assert.equal(newGame.personal.love.status,'unmet'); assert.equal(newGame.personal.career,'');
    assert.equal(newGame.records.length,0); assert.equal(newGame.year,1908);
    assert.notEqual(newGame.personal.love,life.personal.love);
  });
}

test('No romance still reaches old age and sibling independence', () => {
  const {life,visited}=run({choices:{firstMeeting1925:'home',sibling1935:'demand'}});
  for(const id of ['courtship1927','missedMeeting1930','marriage1932','reunion1939','wartime1944','letter1945']) assert(!visited.includes(id),id);
  assert(visited.includes('departure1927')); assert(visited.includes('sibling1935'));
  assert(life.death); assert.equal(life.personal.love.status,'acquainted');
  assert(life.records.some(r=>r.year===1973 && r.text.includes('남으라는 말은 무거웠어')));
});

test('Rejecting courtship does not invent a breakup or reunion', () => {
  const {visited}=run({choices:{courtship1927:'friends'}});
  assert(!visited.includes('reunionVisit1939')); assert(!visited.includes('marriage1932'));
});

test('A pause can lead to a mutually agreed reunion', () => {
  const {life,visited}=run({choices:{missedMeeting1930:'pause',reunionVisit1939:'visit',reunion1939:'ask'}});
  assert(visited.includes('reunion1939')); assert(!visited.includes('marriage1932'));
  assert(life.personal.love.reunited); assert.equal(life.personal.love.status,'dating');
  assert(visited.includes('wartime1944')); assert(visited.includes('letter1945'));
});

test('Partner can refuse reunion; skipping visit prevents the reunion', () => {
  const refused=run({choices:{marriage1932:'end',reunionVisit1939:'visit',reunion1939:'ask'}});
  assert.equal(refused.life.personal.love.status,'ended'); assert(!refused.visited.includes('wartime1944'));
  assert(refused.life.records.some(r=>r.event==='reunion1939' && r.text.includes('시작하고 싶지는 않아')));
  const skipped=run({choices:{marriage1932:'end',reunionVisit1939:'skip'}});
  assert(!skipped.visited.includes('reunion1939'));
});

test('Dating and marriage have different wartime separation results', () => {
  const {life,visited}=run({choices:{marriage1932:'wait',marriageAgain1933:'unmarried',wartime1944:'apart'}});
  assert.equal(life.personal.love.status,'ended'); assert(!visited.includes('letter1945'));
  assert(life.records.some(r=>r.event==='wartime1944' && r.text.includes('교제를 마치고')));
});

test('Sibling path, delayed departure and remembered response follow choices', () => {
  const study=run({choices:{sibling1935:'delay'}});
  assert(study.visited.includes('siblingDeparture1936'));
  assert.equal(study.life.personal.sibling.residence,'읍내 셋방');
  assert(siblingMemory(study.life).includes('내가 정한'));
  const life=newLife('태웅이'); life.year=1935; life.currentStep='sibling1935';
  life.records.push({event:'1921',choice:'wages'});
  assert(currentEvent(life).story.includes('품일')); assert(!currentEvent(life).story.includes('배운 글'));
});

test('Three career paths produce one appropriate first meeting for either protagonist', () => {
  for(const name of ['가경이','태웅이']) for(const [choice,location] of [['study','학교'],['shop','가게'],['market','장터']]) {
    const life=newLife(name); life.year=1925; life.currentStep='career1925'; choose(life,choice);
    advance(life); assert.equal(life.currentStep,'firstMeeting1925');
    const story=currentEvent(life).story;
    assert(story.includes(location)); assert(story.includes(partner(life).name));
    choose(life,'help'); assert.equal(life.personal.love.status,'inTouch');
    assert.equal(life.records.filter(r=>r.event==='firstMeeting1925').length,1);
  }
});

for(const [route,expected] of [['study',[0,0,2,3]],['family',[1,0,0,4]],['guarantee',[1,0,1,2]]]) {
  test(`Existing ${route} resource route is unchanged`,()=>{
    const {snapshots}=run({route});
    const first=snapshots['1926'],last=snapshots['1929'];
    assert(first && last);
    assert.deepEqual([last.household.cash,last.household.debt,last.household.literacy,last.rice],expected);
    assert.equal(last.currentStep,'');
  });
}

test('Early death stops new events and elderly ending still terminates', () => {
  const {life,visited}=run({choices:{marketOffer:'deliver','1921':'wages','1924':'pushThrough'}});
  assert.equal(life.year,1924); assert(life.death); assert(!visited.includes('career1925'));
  const count=life.records.length; advance(life); assert.equal(life.records.length,count);
  const long=run({route:'family', choices:{'1950':'cart'}}).life; assert.equal(long.year,2020); assert.equal(long.death,'고령으로 인한 돌연사');
});

test('Debug and skipped years do not fabricate prior relationships', () => {
  for(const stage of [1,2,3,4]) {
    const life=newDebugLife('?stage='+stage);
    assert.equal(life.personal.love.status,'unmet');
    if(periods[life.year]) settle(life);
    for(let i=0;i<50 && !life.death;i++) {
      advance(life); if(life.death) break;
      assert(life.year>=1926);
      if(periods[life.currentStep]) settle(life);
      else choose(life,availableChoices(life)[0].id);
    }
    assert(life.death); assert(!life.records.some(r=>r.event==='firstMeeting1925'));
  }
});

test('Dead relatives cannot enter new personal events', () => {
  const life=newLife('가경이'); life.personal.love.status='dating'; life.personal.love.alive=false;
  life.personal.sibling.alive=false;
  for(const step of personalSchedule.filter(s=>/courtship|missedMeeting|marriage|sibling|marriedWork|reunion|wartime|letter1945/.test(s.id))) {
    assert(!step.when(life),step.id);
  }
});

test('All personal branches return text and keep 2–4 options', () => {
  for(const [id,event] of Object.entries(personalEvents)) for(const option of event.choices) {
    const life=newLife('가경이'); life.year=personalSchedule.find(s=>s.id===id).year; life.currentStep=id;
    life.personal.career='학업'; life.personal.love.status='dating';
    life.personal.love.breakup='연락 없이 기다린 날';
    life.records.push({event:'1921',choice:'sand'});
    choose(life,option.id);
  }
});
