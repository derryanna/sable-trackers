import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createFakeST, deferred } from './fakes/st.mjs';
import { createRuntime } from '../src/run.js';
import { createDrawer } from '../src/ui/drawer.js';
import { cleanMessage } from '../src/clean.js';

function setup(t) {
  const fake = createFakeST(), runtime = createRuntime(fake.getContext);
  runtime.start(); t.after(() => runtime.dispose());
  return { ...fake, runtime };
}
const digest = f => f.calls.prompts.findLast(call => call[0] === 'sable_trackers')[1];
const list = [{ pattern: 'a breath she did not know', example: 'a breath' }];

// SPEC §39
const picture = src => `The door opens. <img data-iig-instruction='{"prompt":"a hall, day > night"}' src="${src}">`;
async function answerAfter(f, change) {
  const wait = deferred(); f.respond(() => wait.promise);
  const id = f.add(picture('[IMG:GEN]')); await f.emit('MESSAGE_RECEIVED', id, 'normal');
  change(f.ctx.chat[id]);
  wait.resolve('<sable_state>{"world":{"location":"Hall"}}</sable_state>');
  await f.runtime.idle(); await new Promise(resolve => setTimeout(resolve, 0));
  return f.ctx.chatMetadata.sableTrackers;
}
test('a picture finished during the request does not throw the answer away', async t => {
  const store = await answerAfter(setup(t), message => { message.mes = picture('/user/images/hall.png'); });
  assert.equal(store.lastRun.ok, true); assert.equal(store.ring[0].state.world.location, 'Hall');
});
test('a changed text still does', async t => {
  const store = await answerAfter(setup(t), message => { message.mes = message.mes.replace('opens', 'closes'); });
  assert.equal(store.lastRun.ok, false); assert.equal(store.ring.length, 0);
});
test('a picture written after the run does not ask the side model again', async t => {
  const f = setup(t), id = f.add(picture('[IMG:GEN]'));
  await f.runtime.run(id); f.ctx.chat[id].mes = picture('/user/images/hall.png'); await f.runtime.run(id);
  assert.equal(f.calls.requests.length, 1);
});
test('picture tags leave nothing behind for the side model, prose with quotes stays', () => {
  assert.equal(cleanMessage(picture('/user/images/hall.png')), 'The door opens.');
  assert.equal(cleanMessage('A [IMG:GEN:{"prompt":"x"}] B'), 'A B');
  assert.equal(cleanMessage('It\'s "yes". <i>Go</i>, don\'t'), 'It\'s "yes". Go , don\'t');
  assert.equal(cleanMessage('<img alt="broken> tail'), 'tail');
});

// SPEC §40
test('an external ban list goes into the prompt, is not asked for, and an empty one gives the section back', async t => {
  const f = setup(t);
  assert.equal(f.runtime.setExternalSection('banlist', list, { source: 'echo' }), true);
  assert.ok(digest(f).includes('a breath she did not know')); assert.equal(f.runtime.usesExternal('banlist'), true);
  const id = f.add(); await f.runtime.run(id, { force: true });
  assert.ok(!f.runtime.snapshot().log[0].requestedSections.includes('banlist'));
  assert.equal(f.ctx.chatMetadata.sableTrackers.ring[0].state.banlist, undefined, 'nothing is saved');
  f.runtime.setExternalSection('banlist', []);
  assert.ok(!digest(f).includes('a breath')); assert.equal(f.runtime.usesExternal('banlist'), false);
  await f.runtime.run(id, { force: true });
  assert.ok(f.runtime.snapshot().log[0].requestedSections.includes('banlist'));
});
test('usesExternal is false whenever the list is not in the prompt', t => {
  const f = setup(t); f.runtime.setExternalSection('banlist', list);
  f.runtime.setMode('banlist', 'show', false); assert.equal(f.runtime.usesExternal('banlist'), false);
  f.runtime.setMode('banlist', 'inject', false); assert.equal(f.runtime.usesExternal('banlist'), true);
  f.runtime.updateSettings({ enabled: false }); assert.equal(f.runtime.usesExternal('banlist'), false);
});
test('the same list again publishes nothing; bad input is refused', t => {
  const f = setup(t); f.runtime.setExternalSection('banlist', list, { source: 'echo' });
  const before = f.calls.prompts.length;
  assert.equal(f.runtime.setExternalSection('banlist', structuredClone(list), { source: 'echo' }), true);
  assert.equal(f.calls.prompts.length, before);
  assert.equal(f.runtime.setExternalSection('world', []), false); assert.equal(f.runtime.setExternalSection('banlist', 'x'), false);
});
test('the owner hears when that changes', t => {
  const dom = new JSDOM(''), old = [globalThis.document, globalThis.CustomEvent];
  [globalThis.document, globalThis.CustomEvent] = [dom.window.document, dom.window.CustomEvent];
  t.after(() => { [globalThis.document, globalThis.CustomEvent] = old; dom.window.close(); });
  const f = setup(t); let heard = 0; dom.window.document.addEventListener('sable-trackers:external', () => heard++);
  f.runtime.setExternalSection('banlist', list); f.runtime.publish(); assert.equal(heard, 1);
  f.runtime.setMode('banlist', 'off', false); assert.equal(heard, 2);
});
test('the card shows the external list, says where it is from and hides its pencil', t => {
  const f = setup(t), dom = new JSDOM('<body></body>', { pretendToBeVisual: true });
  const ui = createDrawer(f.runtime, { document: dom.window.document }); t.after(() => { ui.dispose(); dom.window.close(); });
  const card = () => dom.window.document.querySelector('[data-section="banlist"]');
  f.runtime.setExternalSection('banlist', list);
  assert.match(card().textContent, /a breath she did not know.*Sable Echo/s); assert.equal(card().querySelector('[data-control="edit"]').hidden, true);
  f.runtime.setExternalSection('banlist', []);
  assert.doesNotMatch(card().textContent, /Sable Echo/); assert.equal(card().querySelector('[data-control="edit"]').hidden, false);
});
