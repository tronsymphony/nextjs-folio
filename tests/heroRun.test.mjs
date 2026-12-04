import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SCENARIOS, runOf } from '../src/components/home-product/runScenarios.js';

// The homepage hero says clean orders go through and messy ones are held, with reasons. Keep that true.
for (const s of SCENARIOS) {
  test(`${s.id}: the clean order passes every check`, () => {
    const run = runOf(s, false);
    assert.equal(run.checked.held, false, JSON.stringify(run.holds));
    assert.ok(run.checks.every((c) => c.ok));
    assert.ok(run.checked.total > 0);
  });
  test(`${s.id}: the messy order is held with a reason`, () => {
    const run = runOf(s, true);
    assert.equal(run.checked.held, true);
    assert.ok(run.checks.some((c) => !c.ok && c.reason));
  });
}
