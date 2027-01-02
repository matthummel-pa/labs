import test from 'node:test';
import assert from 'node:assert/strict';
import { clean, compare, summary, DEFAULTS } from '../src/lib/restaurant-cost.js';

const total = (input, id) => Math.round(compare(input).find((r) => r.id === id).total);

test('default totals match hand-worked sums', () => {
  assert.equal(total({}, 'popmenu'), 159 * 36);
  assert.equal(total({}, 'squarespace'), 29 * 36);
  assert.equal(total({}, 'candle'), Math.round(59.99 * 3 + (16.99 + 87) * 36));
  assert.equal(total({}, 'candle-setup'), Math.round(1450 + 59.99 * 3 + (16.99 + 87) * 36));
  assert.equal(total({}, 'custom'), Math.round(5000 + (16.99 + 87) * 36));
});

test('Popmenu is charged per location; a site you own is not', () => {
  assert.equal(total({ locations: 3 }, 'popmenu'), 159 * 36 * 3);
  assert.equal(total({ locations: 3 }, 'candle'), total({}, 'candle'));
});

test('ordering cost is added to every option except Popmenu, which has its own add-on field', () => {
  assert.equal(total({ ordering: 50 }, 'popmenu'), total({}, 'popmenu'));
  for (const id of ['squarespace', 'candle', 'candle-setup', 'custom']) assert.equal(total({ ordering: 50 }, id) - total({}, id), 1800);
  assert.equal(total({ addons: 50 }, 'popmenu') - total({}, 'popmenu'), 1800);
});

test('bad input from a link falls back or is clamped', () => {
  assert.deepEqual(clean({ plan: 'constructor', billing: 'x', hosting: 'abc', upkeep: '', locations: '-4' }), { ...DEFAULTS, locations: 1 });
  assert.equal(clean({ custom: '1e99' }).custom, 200000);
  assert.equal(clean({ upkeep: '0' }).upkeep, 0);
});

test('the summary names the cheapest option and reports a loss as a loss', () => {
  assert.match(summary(compare({})).low, /^Squarespace Core/);
  assert.match(summary(compare({ upkeep: 180 })).versus, /more than Popmenu Starter/);
  assert.match(summary(compare({ plan: 'premier' })).versus, /less than Popmenu Premier/);
});
