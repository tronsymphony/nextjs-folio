import assert from 'node:assert/strict';
import test from 'node:test';
import { trackConversion } from '../src/lib/conversions.js';

test('conversion tracking runs only in a browser with production analytics', () => {
  const previous = process.env.NODE_ENV;
  const calls = [];
  try {
    process.env.NODE_ENV = 'production';
    trackConversion('pricing_view');
    globalThis.window = {};
    trackConversion('pricing_view');
    window.gtag = (...args) => calls.push(args);
    process.env.NODE_ENV = 'development';
    trackConversion('pricing_view');
    process.env.NODE_ENV = 'production';
    trackConversion('generate_lead', { form_source: 'review' });
    assert.deepEqual(calls, [['event', 'generate_lead', { form_source: 'review' }]]);
  } finally {
    delete globalThis.window;
    if (previous === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previous;
  }
});
