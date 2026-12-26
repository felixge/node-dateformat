import { strictEqual } from 'node:assert';
import dateFormat, { masks } from '../lib/dateformat.js';

describe('named masks', function() {
  it('treats inherited Object names as literal masks', function() {
    const date = new Date('2020-01-02T15:04:05Z');
    strictEqual(dateFormat(date, 'constructor', true), 'c+0000n5prucp+0000r');
    strictEqual(dateFormat(date, 'toString', true), 'p+0000ndpring');
  });

  it('still accepts own masks named after Object properties', function() {
    masks.constructor = 'yyyy';
    try {
      strictEqual(dateFormat(new Date('2020-01-02T15:04:05Z'), 'constructor', true), '2020');
    } finally {
      delete masks.constructor;
    }
  });
});
