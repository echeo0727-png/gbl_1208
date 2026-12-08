export function newPersonalState() {
  return {
    career: '', care: '', movePending: false, reunionVisit: false,
    love: { status: 'unmet', alive: true, contact: false, memory: '', breakup: '', marriagePlan: '', reunited: false, residence: '고향' },
    sibling: { alive: true, response: '', residence: '고향 초가' }
  };
}

export function partner(life) {
  return life.name === '태웅이'
    ? { name: '가경이', work: '인쇄 일', dream: '자기 손으로 책을 찍는 일터', delivery: '포장지 납품' }
    : { name: '태웅이', work: '목수 일', dream: '고향의 작업장', delivery: '진열대 수리' };
}

export const dating = life => life.personal.love.alive && life.personal.love.status === 'dating';
export const together = life => life.personal.love.alive && ['dating', 'married'].includes(life.personal.love.status);
export const separated = life => life.personal.love.alive && ['paused', 'ended'].includes(life.personal.love.status);

export function siblingStudied(life) {
  return life.records.some(r => r.event === '1921' && ['notebook', 'lessons', 'sand'].includes(r.choice));
}

export function siblingMemory(life) {
  return {
    support: '연수는 “내 뜻을 먼저 물어봐 줬던 날을 기억해”라고 했다.',
    delay: '연수는 “그때 출발을 늦춘 건 내가 정한 일이었어. 이제 서로 돌보며 살자”고 했다.',
    demand: '연수는 “도움을 받은 건 고맙지만, 남으라는 말은 무거웠어”라고 했다.'
  }[life.personal.sibling.response] || '';
}

export function personalSummary(life) {
  const labels = { unmet: '', acquainted: '알게 된 사이', inTouch: '만남을 이어 가는 사이', dating: '교제 중', paused: '교제 중단', ended: '이별', married: '혼인', separated: '혼인 유지 · 별거', widowed: '사별' };
  const love = life.personal.love;
  return [life.personal.career && `진로 · ${life.personal.career}`, labels[love.status] && `${partner(life).name} · ${labels[love.status]}`, `거처 · ${life.residence}`, `함께 사는 사람 · ${life.livingWith}`].filter(Boolean).join(' ｜ ');
}
