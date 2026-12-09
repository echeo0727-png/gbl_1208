import test from 'node:test';
import assert from 'node:assert/strict';
import { bootOnestore } from '../onestore.js';
import { setPlayer, trackLife, saveProgress, loadProgress } from '../save.js';
import { newLife } from '../state.js';
import { beginPeriod, activities, takeTurn, finishPeriod } from '../planning.js';

function fixture(info = { playerId: 'player-a', ringerSilent: true }) {
  const calls = [];
  const listeners = {};
  const sdk = {
    on(event, handler) { listeners[event] = handler; calls.push(event); },
    onBackPressed(handler) { this.back = handler; calls.push('back'); },
    async initializeAsync() { calls.push('init'); return info; },
    setLoadingProgress(value) { calls.push(value); },
    async startGameAsync() { calls.push('sdk-start'); }
  };
  const game = {
    configure(value) { calls.push(['configure', value]); },
    async load(progress) { progress(0); progress(50); progress(100); },
    pause(...state) { calls.push(['state', ...state]); },
    start() { calls.push('game-start'); },
    save() { calls.push('save'); },
    back() { return false; }
  };
  return { sdk, game, calls, listeners };
}

test('registers lifecycle before init and starts only after loading and SDK start', async () => {
  const f = fixture();
  await bootOnestore(f.sdk, f.game);
  assert.deepEqual(f.calls.slice(0, 5), ['pause', 'resume', 'exit', 'back', 'init']);
  assert.deepEqual(f.calls.filter(v => typeof v === 'number'), [0, 50, 100]);
  assert(f.calls.indexOf(100) < f.calls.indexOf('sdk-start'));
  assert(f.calls.indexOf('sdk-start') < f.calls.indexOf('game-start'));
  assert.deepEqual(f.calls.at(-2), ['state', false, true]);
  f.listeners.pause(); f.listeners.pause();
  assert.deepEqual(f.calls.slice(-2), [['state', true, true], ['state', true, true]]);
  f.listeners.resume({ ringerSilent: false }); f.listeners.resume({});
  assert.deepEqual(f.calls.slice(-2), [['state', false, false], ['state', false, false]]);
  assert.equal(f.sdk.back(), false);
  f.game.back = () => true;
  assert.equal(f.sdk.back(), true);
  f.listeners.exit();
  assert.equal(f.calls.at(-1), 'save');
});

test('events arriving during loading are retained until game start', async () => {
  const f = fixture();
  f.game.load = async progress => {
    progress(0);
    f.listeners.pause();
    f.listeners.resume({ ringerSilent: false });
    f.listeners.pause();
    progress(100);
  };
  await bootOnestore(f.sdk, f.game);
  assert.deepEqual(f.calls.at(-2), ['state', true, false]);
});

test('unsupported browser and missing SDK start without SDK loading/start calls', async () => {
  for (const missing of [false, true]) {
    const f = fixture({ err: 'Platform Not Supported' });
    await bootOnestore(missing ? null : f.sdk, f.game);
    assert(!f.calls.includes('sdk-start'));
    assert(!f.calls.includes(100));
    assert.equal(f.calls.at(-1), 'game-start');
    assert(f.calls.some(v => Array.isArray(v) && v[0] === 'configure' && !v[1].playerId));
  }
});

test('init/start failure falls back once, but broken game assets never start', async () => {
  const warn = console.warn;
  console.warn = () => {};
  try {
    for (const method of ['initializeAsync', 'startGameAsync']) {
      const f = fixture();
      f.sdk[method] = async () => { throw new Error('network'); };
      await bootOnestore(f.sdk, f.game);
      assert.equal(f.calls.filter(v => v === 'game-start').length, 1);
      assert(f.calls.some(v => Array.isArray(v) && v[0] === 'configure' && !v[1].playerId));
    }
    const f = fixture();
    f.game.load = async () => { throw new Error('assets'); };
    await assert.rejects(bootOnestore(f.sdk, f.game), /assets/);
    assert(!f.calls.includes('game-start'));
    assert(!f.calls.includes('sdk-start'));
  } finally { console.warn = warn; }
});

test('exit snapshot isolates players and retains consumed planning actions', () => {
  const storage = new Map();
  globalThis.localStorage = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value)
  };
  const life = newLife('가경이');
  life.year = 1926; life.currentStep = '1926';
  life.planningPeriod = beginPeriod(life.year);
  takeTurn(life, life.planningPeriod, activities(life, life.planningPeriod)[0]);
  setPlayer('player-a'); trackLife(life); saveProgress();
  const restored = loadProgress();
  assert.deepEqual(restored, life);
  assert.equal(restored.planningPeriod.remaining, 2);
  assert(activities(restored, restored.planningPeriod)[0].locked);
  setPlayer('player-b'); assert.equal(loadProgress(), null);
  setPlayer(null); saveProgress(); assert.equal(loadProgress(), null);
  assert.equal(storage.size, 1);
  finishPeriod(restored);
  assert.equal(restored.currentStep, '');
  assert.equal(restored.planningPeriod, undefined);
  assert(restored.seen.includes('1926'));
  setPlayer('player-a'); life.debugStage = 'test'; saveProgress();
  assert.equal(loadProgress().debugStage, undefined);
});
