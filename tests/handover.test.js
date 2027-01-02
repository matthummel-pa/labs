import test from 'node:test';
import assert from 'node:assert/strict';
import { buildChecklist, toHtml, toMarkdown, clean, stillDone, PLATFORMS, FEATURES, AFTERCARE } from '../src/lib/handover.js';

const ids = (o) => buildChecklist(o).flatMap((s) => s.items.map((i) => i.id));
const keys = Object.keys(FEATURES);

test('every combination has unique ids, no empty section and exactly five client tasks', () => {
  for (const platform of Object.keys(PLATFORMS)) for (const aftercare of Object.keys(AFTERCARE)) for (let m = 0; m < 2 ** keys.length; m++) {
    const o = { platform, aftercare, features: keys.filter((_, i) => m & (1 << i)) };
    const all = ids(o);
    assert.equal(new Set(all).size, all.length);
    for (const s of buildChecklist(o)) assert.ok(s.items.length > 0, s.title);
    assert.equal(all.filter((i) => i.startsWith('task-')).length, 5);
  }
});

test('the answers change the list', () => {
  assert.ok(ids({ platform: 'static', features: [] }).includes('care-rollback'));
  assert.ok(!ids({ platform: 'static', features: [] }).includes('care-plugins'));
  assert.ok(ids({ features: ['shop'] }).includes('live-shop'));
  assert.ok(!ids({ features: [] }).includes('live-forms'));
});

test('a typed site name cannot add markup', () => {
  const site = '<img src=x onerror=alert(1)>';
  assert.ok(!toHtml({ site }).includes('<img'));
  assert.equal(toMarkdown({ site }).split('\n')[0], '# Website handover: \\<img src=x onerror=alert(1)\\>');
  assert.equal(clean({ site: 'a'.repeat(500) }).site.length, 80);
});

test('ticked items stay ticked in both exports', () => {
  const done = new Set(['own-domain']);
  assert.match(toHtml({}, done), /data-id="own-domain" checked/);
  assert.match(toMarkdown({}, done), /- \[x\] The domain is registered/);
});

test('a tick is cleared when its wording changes, and kept when it does not', () => {
  const done = new Set(['own-domain', 'care-updates']);
  assert.deepEqual([...stillDone(done, { platform: 'blocks' }, { platform: 'static' })], ['own-domain']);
  assert.deepEqual([...stillDone(done, { platform: 'blocks' }, { platform: 'builder' })], [...done]);
});
