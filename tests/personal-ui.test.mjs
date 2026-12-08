import test from 'node:test';
import assert from 'node:assert/strict';

// 실제 장면 모듈의 클릭 경로를 검증한다. 배치·오디오 재생은 모의 처리한다.
class Element {
  constructor(tag='div') {
    this.tagName=tag; this.children=[]; this.style={}; this.attributes={};
    this.classList={add(){},remove(){}};
  }
  set textContent(value) { this.value=String(value); this.children=[]; }
  get textContent() { return (this.value||'') + this.children.map(child=>child.textContent||'').join(''); }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.value=''; this.children=children; }
  setAttribute(name,value) { this.attributes[name]=value; }
  addEventListener() {}
  focus() {}
  add(option) { this.append(option); }
  click() { if(!this.disabled) this.onclick(); }
  getContext() { return new Proxy({}, {get:()=>()=>{}}); }
}

const elements={};
for(const id of ['protagonist','passage','actions','chapter','heading','year','age','stage','marker','print','phaser']) elements[id]=new Element();
elements.print.width=920; elements.print.height=560;
const page=new Element();
globalThis.document={body:new Element('body'),getElementById:id=>elements[id],createElement:tag=>new Element(tag),querySelector:selector=>selector==='.page'?page:elements[selector.slice(1)],addEventListener(){}};
globalThis.window={scrollTo(){}};
globalThis.location={search:''};
globalThis.Option=class extends Element {constructor(label,value){super('option');this.textContent=label;this.value=value;}};
globalThis.Audio=class {constructor(){this.paused=true;}pause(){this.paused=true;}play(){this.paused=false;return Promise.resolve();}};

function click(label) {
  const button=elements.actions.children.find(item=>item.textContent.startsWith(label));
  assert(button,`Missing button ${label} under ${elements.heading.textContent}`);
  button.click();
}

test('Actual game UI reaches the new stories, biography, and same-character restart',async()=>{
  await import('../game.js');
  click('태웅이로 시작');
  click('어머니와 장터'); click('다음 장');
  click('쌀 한 되를 내어 부상자'); click('다음 장');
  click('마당에 글자'); click('다음 장');
  assert.equal(elements.heading.textContent,'내가 배우고 싶은 일');
  click('공부를'); click('다음 장');
  assert.equal(elements.heading.textContent,'일이 끝나도 돌아가지 않은 사람');
  assert(elements.passage.textContent.includes('가경이'));
  click('함께 걸으며'); click('다음 장');
  const headings=[];
  for(let n=0;n<80;n++) {
    const title=elements.heading.textContent; headings.push(title);
    if(title==='마지막 장을 덮으며') break;
    const buttons=elements.actions.children;
    const skip=buttons.find(b=>b.textContent.startsWith('남은 시간'));
    const defer=buttons.find(b=>b.textContent.startsWith('상환을 미루기'));
    const target=skip||defer||buttons.find(b=>!b.disabled);
    assert(target,`No action under ${title}`); target.click();
  }
  for(const title of ['다음 만남을 약속하는 마음','이번에는 내 이름으로 떠나고 싶다','약속한 날, 그 사람은 오지 않았다','혼례보다 먼저 정할 것','네가 원하는 삶도 물어봤어야 했다','기다리겠다는 말 대신','그 뒤의 주소','마지막 장을 덮으며']) assert(headings.includes(title),title);
  click('나의 전기 읽기');
  assert.equal(elements.heading.textContent,'태웅이의 생애');
  assert(elements.passage.textContent.includes('작은 혼례'));
  assert(elements.passage.textContent.includes('내 뜻을 먼저'));
  click('다시 하기');
  assert(elements.passage.textContent.includes('태웅이의 생애를 1908년'));
  click('첫 장 넘기기');
  assert.equal(elements.heading.textContent,'장날 아침의 두 약속');
  assert(!elements.passage.textContent.includes('혼인'));
  assert(!elements.passage.textContent.includes('진로'));
});
