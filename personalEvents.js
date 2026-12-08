import { partner, dating, together, separated, siblingStudied } from './personalState.js';

const livingTogether = life => life.livingWith === `${partner(life).name}와 함께`;

function leave(life) {
  life.personal.movePending = false;
  life.residence = '읍내 숙소';
  life.livingWith = '홀로 지냄';
  return '제안받은 읍내 자리에 다음 달부터 나가기로 하고 숙소를 정했다. 어머니에게 고향 가게를 통해 안부를 전하기로 했다. 기술을 다 익힌 사람으로 취급받지는 않았다.';
}

function stay(life) {
  life.personal.movePending = false;
  return '읍내 자리는 사양하고 고향에서 배우던 일을 이어 가기로 했다. 이번에 맡지 못한 일은 다른 사람에게 돌아갔다.';
}

function marry(life) {
  const love = life.personal.love;
  love.status = 'married';
  love.marriagePlan = '';
  love.residence = life.residence;
  life.livingWith = `${partner(life).name}와 함께`;
  return `${partner(life).name}도 각자의 일을 이어 가고 집안일을 나누자는 안에 동의했다. 가까운 사람들과 작은 혼례를 치르고 두 사람의 물건과 작업 도구를 나란히 놓았다.`;
}

function endRelationship(life, reason) {
  const love = life.personal.love;
  love.status = 'ended';
  love.contact = false;
  love.breakup = reason;
  love.marriagePlan = '';
}

export const personalEvents = {
  career1925: {
    title: '내가 배우고 싶은 일',
    story: '식구들 일을 돕는 사이에도 내 일을 배울 길을 찾았다. 야학 선생은 공부를 이어 보라 하고, 최 사장은 가게 일을 가르쳐 주겠다고 한다. 장터에는 짐을 나르며 일을 익힐 자리도 있다.',
    choices: [
      { id: 'study', label: '공부를 이어 갈 길을 찾는다', hint: '학교와 야학에서 배움의 기회를 찾는다. 문해력은 실제 수업으로 쌓는다.', apply(life) { life.personal.career = '학업'; return '공부를 이어 가고 싶다고 가족에게 말했다. 수업료와 배울 시간은 앞으로 마련해야 했다.'; } },
      { id: 'shop', label: '최 사장의 가게에서 일을 배운다', hint: '상점 견습의 길을 택한다. 품삯은 실제 일을 해야 받는다.', apply(life) { life.personal.career = '상점 견습'; return '최 사장은 물건을 정리하는 일부터 함께 해 보자고 했다. 가게 일을 배우기로 했다.'; } },
      { id: 'market', label: '장터에서 일을 익힌다', hint: '운반과 품일을 배우며 내 자리를 찾는다.', apply(life) { life.personal.career = '장터 일'; return '장터에서 짐 묶는 법과 일을 구하는 곳을 배우기로 했다.'; } }
    ]
  },
  firstMeeting1925: {
    title: '일이 끝나도 돌아가지 않은 사람',
    story(life) {
      const p = partner(life);
      const place = life.personal.career === '학업' ? '학교' : life.personal.career === '상점 견습' ? '최 사장의 가게' : '장터';
      const job = life.personal.career === '학업' ? (life.name === '태웅이' ? '인쇄물 납품' : '책걸상 수리') : life.personal.career === '상점 견습' ? p.delivery : (life.name === '태웅이' ? '인쇄물 운반' : '목재 운반');
      return `${place}에서 ${job}을 하던 ${p.name}와 처음 말을 섞었다. ${p.name}는 ${p.dream}를 꿈꾼다고 했다. “너는 무슨 일을 하며 살고 싶어?” 일이 끝났는데도 서로 돌아서지 않았다.`;
    },
    choices: [
      { id: 'dream', label: '함께 걸으며 내 꿈을 말한다', hint: '늦게 귀가하는 대신 서로의 꿈을 듣는다.', apply(life) { Object.assign(life.personal.love, { status: 'inTouch', contact: true, memory: '함께 걷던 길에서 나눈 꿈' }); return `${partner(life).name}에게 ${life.personal.career}의 길을 생각한다고 말했다. 다음 장날 다시 보기로 했다. 늦게 돌아오니 어머니가 내 몫의 물까지 길어 놓고 기다리고 있었다.`; } },
      { id: 'help', label: '남은 일을 도우며 만드는 것을 구경한다', hint: '상대의 일과 다음 일하는 날을 알게 된다.', apply(life) { Object.assign(life.personal.love, { status: 'inTouch', contact: true, memory: '작업 도구를 함께 정리하던 저녁' }); return `${partner(life).name}와 작업 도구를 정리하고 다음 일하는 날을 들었다. 집에 돌아오니 연수가 내 몫의 마당 청소를 했다고 말했다.`; } },
      { id: 'home', label: '식구들이 기다린다며 돌아간다', hint: '인사만 나누고 다음 만남은 약속하지 않는다.', apply(life) { life.personal.love.status = 'acquainted'; return `${partner(life).name}와 인사를 나눈 뒤 집으로 돌아왔다. 다시 만나자는 약속은 하지 않았다.`; } }
    ]
  },
  courtship1927: {
    title: '다음 만남을 약속하는 마음',
    story: life => `${partner(life).name}와 여러 번 안부를 나누었다. ${life.personal.love.memory}를 떠올리며 상대가 먼저 말했다. “나는 너를 만나러 오는 날이 좋아. 너도 같은 마음이야?”`,
    choices: [
      { id: 'date', label: '나도 같은 마음이라고 말한다', hint: '서로 마음을 확인하고 교제를 시작한다.', apply(life) { life.personal.love.status = 'dating'; return `${partner(life).name}에게 나도 만나기를 기다렸다고 말했다. 서로 연인으로 만나되 각자의 일도 소중히 하기로 했다.`; } },
      { id: 'friends', label: '좋은 지인으로 지내고 싶다고 말한다', hint: '연애 약속은 하지 않는다.', apply(life) { life.personal.love.status = 'acquainted'; life.personal.love.contact = false; return '상대는 내 뜻을 받아들였다. 인사를 나누는 사이로 지내며 연애 약속은 하지 않았다.'; } }
    ]
  },
  departure1927: {
    title: '이번에는 내 이름으로 떠나고 싶다',
    story(life) {
      const offer = { '학업': '읍내의 수업 자리', '상점 견습': '읍내 상점의 견습 자리', '장터 일': '숙식이 딸린 읍내 운반 일자리' }[life.personal.career];
      return `${offer}를 제안받았다. 어머니는 동생들을 누가 돌볼지 물었다.` + (dating(life) ? ` ${partner(life).name}는 “같이 가자는 말인지, 기다려 달라는 말인지 먼저 말해 줘”라고 했다.` : ' 이번에는 내가 살 곳과 가족에게 맡길 일을 스스로 정해야 한다.');
    },
    choices: [
      { id: 'alone', label: '혼자 떠나고 연락할 방법을 정한다', hint: '읍내에 거처를 정한다. 교제를 자동으로 끝내지는 않는다.', apply: leave },
      { id: 'stay', label: '고향에서 배우던 일을 이어 간다', hint: '이번 제안은 사양한다.', apply: stay },
      { id: 'discuss', label: life => dating(life) ? '돌봄을 의논하고 동행을 제안한다' : '가족과 돌봄을 나눌 방법을 의논한다', hint: '상대와 가족의 응답을 들은 뒤 출발 여부를 다시 정한다.', apply(life) { life.personal.movePending = true; life.personal.care = '어머니가 낮의 돌봄을, 연수가 저녁 심부름을 맡기로 의논함'; return '어머니는 낮에는 동생들을 보겠다고 했고 연수는 저녁 심부름을 맡겠다고 했다.' + (dating(life) ? ` ${partner(life).name}는 “지금 배우는 일을 버리고 갈 수는 없어”라며 동행을 거절했다. 혼자 갈지 남을지는 내가 다시 정하기로 했다.` : '내가 떠난 뒤 늘어날 일도 함께 헤아렸다. 출발 여부는 다시 정하기로 했다.'); } }
    ]
  },
  departureDecision1927: {
    title: '응답을 들은 뒤의 결정', story: '각자의 사정을 들었다. 누구도 대신 떠나거나 남아 줄 수 없다. 제안받은 자리에 답할 날이 왔다.',
    choices: [
      { id: 'alone', label: '혼자 떠난다', hint: '가족과 의논한 연락 방법을 지킨다.', apply: leave },
      { id: 'stay', label: '이번에는 고향에 남는다', hint: '읍내 자리를 사양한다.', apply: stay }
    ]
  },
  missedMeeting1930: {
    title: '약속한 날, 그 사람은 오지 않았다',
    story(life) { return `장날에 고향에서 ${partner(life).name}와 만나기로 했지만 해가 져도 오지 않았다. 뒤늦게 찾아온 상대는 학생항일운동 소식 뒤 연락이 끊긴 지인의 가족을 찾았다고 말했다. “네게 말하면 가지 말라고 할까 봐 겁이 났어.”`; },
    choices: [
      { id: 'help', label: '함께 돕되 다음에는 먼저 알려 달라고 한다', hint: '오늘 맡을 수 있었던 일감을 포기하고 함께 찾아간다.', apply(life) { life.personal.love.contact = true; return `${partner(life).name}와 학생 지인의 어머니를 찾아가 연락받을 곳을 전했다. 그날 내 일감은 다른 사람이 맡았다. 앞으로 늦어지면 고향 가게에 먼저 말을 남기기로 했다.`; } },
      { id: 'listen', label: '돕기는 어렵지만 사정을 듣는다', hint: '서로 연락할 방법을 의논한다.', apply(life) { life.personal.love.contact = true; return '내 일을 비우기는 어렵다고 말했다. 상대는 고개를 끄덕였고, 다음에는 고향 가게에 먼저 기별을 남기기로 했다.'; } },
      { id: 'pause', label: '기다림이 힘들었다며 관계를 잠시 멈춘다', hint: '다음 만남을 잡지 않는다.', apply(life) { Object.assign(life.personal.love, {status: 'paused', contact: false, breakup: '연락 없이 기다린 날'}); return '사정을 들었지만 기다리는 동안 힘들었다고 말했다. 두 사람은 다음 만남을 잡지 않고 각자의 일터로 돌아갔다.'; } }
    ]
  },
  marriage1932: {
    title: '혼례보다 먼저 정할 것',
    story: life => `가족은 한집살이를 바라지만 ${partner(life).name}는 ${partner(life).work}을 계속하고 싶어 한다. “같이 살면 내 일은 어떻게 되는 거야?” ${life.personal.care || '가족의 돌봄을 누가 맡을지도 아직 정하지 않았다.'}`,
    choices: [
      { id: 'share', label: '각자의 일과 집안일을 나눌 거처를 제안한다', hint: '상대의 일터를 유지할 수 있는 고향 거처를 의논한다.', apply(life) { life.residence = '고향 일터 근처 작은 집'; life.personal.care = '각자의 일을 마친 뒤 집안일과 부모 돌봄을 나눔'; return marry(life); } },
      { id: 'family', label: '고향 가족과 함께 살자고 제안한다', hint: '상대가 맡을 돌봄과 일할 시간을 의논한다.', apply(life) { life.personal.love.marriagePlan = 'refused'; return `${partner(life).name}는 낮에 가족을 돌보면 자기 일을 계속하기 어렵다며 거절했다. 혼인은 정하지 못했고 다른 안을 의논하기로 했다.`; } },
      { id: 'wait', label: '각자의 일을 자리 잡게 한 뒤 다시 의논한다', hint: '내년에 혼인 의사를 다시 묻는다.', apply(life) { life.personal.love.marriagePlan = 'wait'; return '서로 일을 먼저 자리 잡게 하고 내년에 다시 이야기하기로 했다. 상대는 기다림이 혼인 약속 자체는 아니라고 말했다.'; } },
      { id: 'end', label: '원하는 삶이 다르다는 것을 인정한다', hint: '교제를 마치고 각자의 생활을 이어 간다.', apply(life) { endRelationship(life, '서로 다른 거처와 일의 계획'); return '서로의 일을 바꾸라고 요구하지 않기로 했다. 교제를 끝내고 각자의 거처로 돌아갔다.'; } }
    ]
  },
  marriageReply1932: {
    title: '함께 살 다른 방법', story: '가족과 한집에 사는 안은 받아들여지지 않았다. 상대의 일을 지키면서 함께 살 방법을 다시 생각한다.',
    choices: [
      { id: 'share', label: '일터 가까이 따로 살며 돌봄을 나누자고 한다', hint: '새 거처와 분담을 함께 정한다.', apply(life) { life.residence = '고향 일터 근처 작은 집'; life.personal.care = '각자의 일을 마친 뒤 집안일과 부모 돌봄을 나눔'; return marry(life); } },
      { id: 'wait', label: '혼인을 미루고 내년에 다시 의논한다', hint: '지금은 교제를 이어 간다.', apply(life) { life.personal.love.marriagePlan = 'wait'; return '상대도 내년에 다시 의논하자고 했다. 지금의 거처와 일은 그대로 두었다.'; } }
    ]
  },
  marriageAgain1933: {
    title: '미뤄 둔 약속을 다시 묻다', story: '혼인을 다시 의논하기로 한 해가 되었다. 상대는 함께 살 마음은 있지만 자기 일을 포기하는 혼인은 어렵다고 말했다.',
    choices: [
      { id: 'share', label: '각자의 일을 지킬 거처와 분담에 합의한다', hint: '고향 일터 근처에서 함께 살기로 한다.', apply(life) { life.residence = '고향 일터 근처 작은 집'; life.personal.care = '각자의 일을 마친 뒤 집안일과 부모 돌봄을 나눔'; return marry(life); } },
      { id: 'unmarried', label: '혼인하지 않고 교제를 이어 간다', hint: '서로의 의사를 확인하고 각자의 거처를 유지한다.', apply(life) { life.personal.love.marriagePlan = ''; return '상대도 지금의 생활을 유지하며 만나고 싶다고 했다. 혼인하지 않고 교제를 이어 갔다.'; } },
      { id: 'end', label: '서로 다른 길을 가기로 한다', hint: '혼인 약속과 교제를 마친다.', apply(life) { endRelationship(life, '혼인을 미룬 뒤 달라진 계획'); return '기다린 시간이 잘못은 아니었다고 서로 말했다. 교제를 마치고 각자의 생활로 돌아갔다.'; } }
    ]
  },
  sibling1935: {
    title: '네가 원하는 삶도 물어봤어야 했다',
    story(life) { return `연수는 ${siblingStudied(life) ? '배운 글로 편지를 써 주는 일부터 해 보고' : '함께 품일하며 익힌 일을 하며 따로 살고'} 싶다고 했다. “고마운 것과 여기서 계속 사는 건 다른 일이야.” ${life.personal.care || '가족은 연수가 앞으로도 집안일을 도울 것으로 생각하고 있었다.'}`; },
    choices: [
      { id: 'support', label: '뜻을 받아들이고 돌봄과 연락 방법을 정한다', hint: '연수가 따로 살 곳과 가족 분담을 의논한다.', apply(life) { life.personal.sibling.response = 'support'; life.personal.sibling.residence = '읍내 셋방'; life.personal.care = '어머니는 낮의 돌봄, 나는 귀가한 날의 집안일, 연수는 장날 심부름을 맡음'; return '연수는 읍내 셋방으로 가기로 했다. 어머니는 낮의 돌봄을, 나는 귀가한 날의 집안일을, 연수는 장날 심부름을 맡기로 동의했다. 안부는 고향 가게를 통해 전하기로 했다.'; } },
      { id: 'delay', label: '필요한 도움을 말하고 출발을 늦춰 달라고 한다', hint: '연수의 응답을 듣는다.', apply(life) { life.personal.sibling.response = 'delay'; return '이번 겨울까지만 집안일을 나눠 달라고 부탁했다. 연수는 내년에는 떠나겠다는 조건으로 동의했다. 그때 돌봄을 다시 나누기로 했다.'; } },
      { id: 'demand', label: '그동안 도운 일을 말하며 남아 달라고 요구한다', hint: '지원받은 일이 연수의 선택을 대신하지는 않는다.', apply(life) { life.personal.sibling.response = 'demand'; life.personal.sibling.residence = '읍내 셋방'; return '연수는 도움은 고맙지만 남으라는 요구는 받아들이기 어렵다고 했다. 읍내 셋방으로 떠났고, 다음 안부 편지에는 일과 거처만 짧게 적었다.'; } }
    ]
  },
  siblingDeparture1936: {
    title: '연수가 떠나기로 한 봄', story: '출발을 늦춰 준 연수가 짐을 쌌다. “이번에는 약속대로 가려고 해.” 지난해 부탁을 다시 꺼내 붙잡을 수는 없다.',
    choices: [
      { id: 'help', label: '짐을 함께 챙기고 새 분담을 정한다', hint: '동생의 출발을 돕는다.', apply(life) { life.personal.sibling.residence = '읍내 셋방'; life.personal.care = '어머니와 남은 식구들이 일하는 시간을 나눠 돌봄'; return '연수의 짐을 챙겨 주고 어머니와 남은 식구들이 돌봄 시간을 나눴다. 연수는 읍내 주소를 남겼다.'; } },
      { id: 'farewell', label: '서운하지만 약속한 출발을 받아들인다', hint: '연수의 새 거처를 확인한다.', apply(life) { life.personal.sibling.residence = '읍내 셋방'; return '서운한 마음을 숨기지는 않았지만 길을 막지 않았다. 연수는 읍내 주소를 남기고 떠났다.'; } }
    ]
  },
  marriedWork1936: {
    title: '두 사람의 일이 겹친 날', story: life => `${partner(life).name}의 일감과 집안 돌봄이 겹쳤다. 함께 살며 정한 약속을 다시 꺼냈다. ${life.personal.care}`,
    choices: [
      { id: 'takeTurn', label: '이번에는 내가 돌봄을 맡는다', hint: '오늘 내 일할 시간을 줄이고 상대의 일을 지킨다.', apply() { return '오늘 내 일을 줄여 집안 돌봄을 맡았다. 상대는 다음번에는 자신이 시간을 내겠다고 했다.'; } },
      { id: 'share', label: '일하는 시간을 엇갈리게 나눈다', hint: '둘 다 일정을 조정한다.', apply() { return '상대도 일정을 바꾸는 데 동의했다. 오전과 오후로 돌봄을 나눠 각자의 일을 이어 갔다.'; } }
    ]
  },
  reunionVisit1939: {
    title: '고향 가게에서 온 기별', story: life => `최 사장의 가게에서 하루 일을 도와 달라는 기별이 왔다. ${partner(life).name}도 ${partner(life).delivery} 때문에 그날 온다고 했다. 오래전 헤어진 뒤로 만나지 못한 사람이다.`,
    choices: [
      { id: 'visit', label: '가게에 들러 일을 돕는다', hint: '같은 날 같은 장소를 방문한다.', apply(life) { life.personal.reunionVisit = true; return '최 사장의 가게를 찾아가 일을 거들었다. 일을 마칠 무렵 익숙한 얼굴과 마주쳤다.'; } },
      { id: 'skip', label: '지금의 일정을 지킨다', hint: '이번에는 방문하지 않는다.', apply() { return '지금 맡은 일을 비우기 어려워 가게에는 가지 않았다. 옛사람을 만났다는 이야기는 내 삶에 남지 않았다.'; } }
    ]
  },
  reunion1939: {
    title: '다시 만났지만 예전으로 돌아가지는 않는다',
    story: life => `${partner(life).name}는 ${partner(life).work}을 이어 왔다고 말했다. “그때는 ${life.personal.love.breakup} 때문에 멀어졌지. 나도 내 일을 어떻게 지킬지 몰랐어.” 두 사람은 각자 혼인하거나 다른 연인을 만나지는 않았다고 안부를 나눴다.`,
    choices: [
      { id: 'explain', label: '지난 이별에서 말하지 못한 사정을 이야기한다', hint: '서로가 기억하는 이별을 듣는다.', apply(life) { return `나는 그때 가족과 내 일 사이에서 망설였다고 말했다. ${partner(life).name}는 “네 침묵을 내 일을 포기하라는 뜻으로 들었어”라고 했다. 서로 다른 기억을 들었지만 재결합을 약속하지는 않았다.`; } },
      { id: 'greet', label: '지금의 생활을 존중하며 안부만 나눈다', hint: '각자의 생활로 돌아간다.', apply() { return '오래 일해 온 서로의 손을 보며 안부를 나눴다. 다시 만나자는 약속 없이 각자의 일터로 돌아갔다.'; } },
      { id: 'ask', label: '다시 만나 볼 의향이 있는지 묻는다', hint: '상대의 현재 마음을 듣는다.', apply(life) { const love = life.personal.love; if (love.breakup === '서로 다른 거처와 일의 계획') return `${partner(life).name}는 “지금도 내가 지키려는 일은 같아. 다시 시작하고 싶지는 않아”라고 했다. 그 뜻을 받아들였다.`; love.status = 'dating'; love.contact = true; love.reunited = true; return `${partner(life).name}도 천천히 다시 만나 보고 싶다고 했다. 각자의 일과 거처를 바꾸기 전에 반드시 의논하기로 했다.`; } }
    ]
  },
  wartime1944: {
    title: '기다리겠다는 말 대신',
    story: life => `${life.occupation}을 해 온 내게 다른 고장의 일자리 제안이 왔다. ${partner(life).name}는 지금의 일터와 돌보는 식구를 떠나기 어렵다고 했다. “언제 돌아올지 모르는 사람을 무작정 기다리라고 하지는 마.”`,
    choices: [
      { id: 'letters', label: '떨어져 지내되 연락과 재논의 시점을 정한다', hint: '혼인·교제는 유지하고 서로의 거처를 확인한다.', apply(life) { life.residence = '타지 일터 숙소'; life.livingWith = '홀로 지냄'; life.personal.love.contact = true; return `${partner(life).name}도 떨어져 지내는 안에 동의했다. 나는 타지 일터 숙소로, 상대는 기존 일터에 남았다. 고향 가게를 통해 안부를 전하고 다음 해에 함께 살 방법을 다시 의논하기로 했다.`; } },
      { id: 'stay', label: '이번 일자리를 포기하고 함께 남자고 제안한다', hint: '내가 받은 제안을 사양하고 상대의 뜻을 듣는다.', apply(life) { life.personal.love.contact = true; return `${partner(life).name}도 함께 남고 싶다고 했다. 내가 받은 타지 일자리 제안을 사양하고 각자의 일을 이어 갔다. 거처를 옮기거나 상대의 일을 그만두게 하지는 않았다.`; } },
      { id: 'apart', label: '관계를 계속할 수 있을지 솔직히 의논한다', hint: '교제와 혼인은 구분해 이야기한다.', apply(life) { const love = life.personal.love; life.residence = '타지 일터 숙소'; life.livingWith = '홀로 지냄'; if (love.status === 'married') { love.status = 'separated'; love.contact = true; return '서로 별거에 동의했다. 혼인을 끝낸 것으로 단정하지 않고 각자의 거처에서 지내며 다음 해에 다시 의논하기로 했다.'; } endRelationship(life, '전시의 서로 다른 생활 계획'); return '상대도 서로 기다리라는 약속을 거두자고 했다. 교제를 마치고 나는 타지 일터 숙소로 갔다.'; } }
    ]
  },
  letter1945: {
    title: '그 뒤의 주소',
    story: life => livingTogether(life) ? `광복 뒤 ${partner(life).name}와 집에 앉아 앞으로의 일을 이야기했다. 각자의 일을 지키며 함께 남기로 한 약속을 떠올렸다.` : `광복 뒤 고향 가게를 통해 ${partner(life).name}의 기별이 왔다. 지금도 ${life.personal.love.residence}에서 지낸다고 하며 만날 수 있는 날도 알려 왔다. 작년에 연락하고 다시 의논하기로 한 약속을 떠올렸다.`,
    choices: [
      { id: 'reply', label: life => livingTogether(life) ? '지금의 사정과 앞으로의 뜻을 이야기한다' : '지금 사는 곳과 내 뜻을 답장한다', hint: '각자의 일을 돌아보고 뜻을 전한다.', apply(life) { return livingTogether(life) ? '같은 집에서 각자의 일을 이어 가며 돌봄을 나눌 방법을 다시 의논했다.' : '내 주소와 지금의 사정을 답장했다. 같이 살 문제는 서로의 일을 더 살핀 뒤 정하기로 했다.'; } },
      { id: 'visit', label: life => livingTogether(life) ? '서로 시간을 내어 지난 이야기를 듣는다' : '상대가 제안한 날에 찾아가 이야기한다', hint: '시간을 내어 서로의 이야기를 듣는다.', apply(life) { if (livingTogether(life)) return '일을 마친 저녁, 함께 살아온 날들을 돌아보았다. 서로에게 고마웠던 일과 서운했던 일을 들었다.'; return `${partner(life).name}가 알려 준 날에 찾아갔다. 살아온 일을 듣고 각자의 거처로 돌아갔다.` + (life.personal.love.status === 'separated' ? ' 별거를 끝내기로 합의한 것은 아니었다.' : ' 연락을 이어 가기로 한 약속을 다시 확인했다.'); } }
    ]
  }
};

export const personalSchedule = [
  { id: 'career1925', year: 1925, priority: 3 },
  { id: 'firstMeeting1925', year: 1925, priority: 4, when: life => Boolean(life.personal.career) },
  { id: 'courtship1927', year: 1927, priority: 2, when: life => life.personal.love.alive && life.personal.love.status === 'inTouch' },
  { id: 'departure1927', year: 1927, priority: 3, when: life => Boolean(life.personal.career) },
  { id: 'departureDecision1927', year: 1927, priority: 4, when: life => life.personal.movePending },
  { id: 'missedMeeting1930', year: 1930, priority: 3, when: dating },
  { id: 'marriage1932', year: 1932, priority: 3, when: dating },
  { id: 'marriageReply1932', year: 1932, priority: 4, when: life => dating(life) && life.personal.love.marriagePlan === 'refused' },
  { id: 'marriageAgain1933', year: 1933, priority: 3, when: life => dating(life) && life.personal.love.marriagePlan === 'wait' },
  { id: 'sibling1935', year: 1935, priority: 3, when: life => life.personal.sibling.alive && life.records.some(r => r.event === '1921') },
  { id: 'siblingDeparture1936', year: 1936, priority: 2, when: life => life.personal.sibling.alive && life.personal.sibling.response === 'delay' },
  { id: 'marriedWork1936', year: 1936, priority: 3, when: life => life.personal.love.alive && life.personal.love.status === 'married' },
  { id: 'reunionVisit1939', year: 1939, priority: 3, when: separated },
  { id: 'reunion1939', year: 1939, priority: 4, when: life => separated(life) && life.personal.reunionVisit },
  { id: 'wartime1944', year: 1944, priority: 3, when: together },
  { id: 'letter1945', year: 1945, priority: 3, when: life => life.personal.love.alive && life.personal.love.contact && ['dating', 'married', 'separated'].includes(life.personal.love.status) && life.seen.includes('wartime1944') }
];
