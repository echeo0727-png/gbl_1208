import test from 'node:test';
import assert from 'node:assert/strict';

test('pause and ringer silence stop audio without overriding the user mute setting', async () => {
  const sounds = [];
  let firstClick;
  let toggle;
  globalThis.Audio = class {
    constructor() { this.paused = true; this.plays = 0; sounds.push(this); }
    play() { this.paused = false; this.plays++; return Promise.resolve(); }
    pause() { this.paused = true; }
  };
  globalThis.document = {
    body: { append() {}, classList: { add() {} } },
    createElement(tag) {
      const element = { append() {} };
      if (tag === 'button') toggle = element;
      return element;
    },
    addEventListener(event, fn) { firstClick = fn; }
  };
  const { initAudioControls, setAudioState, playSound } = await import('../audio.js');
  const music = sounds[2];
  setAudioState(false, true);
  initAudioControls(); firstClick(); playSound('pageTurn');
  assert.equal(music.plays, 0);
  assert.equal(sounds[1].plays, 0);
  setAudioState(false, false);
  assert.equal(music.plays, 1);
  setAudioState(false);
  assert.equal(music.plays, 1);
  playSound('pageTurn');
  setAudioState(true); setAudioState(true);
  assert(music.paused && sounds[1].paused);
  setAudioState(false, true);
  assert(music.paused);
  toggle.onclick(); // 사용자가 소리를 끈 뒤 시스템 무음을 해제한다.
  setAudioState(false, false);
  assert(music.paused);
});
