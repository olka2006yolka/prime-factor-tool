import test from 'node:test';
import assert from 'node:assert/strict';
import { factors, formatReport, isPrime, parseInteger, report } from '../src/primes.ts';
import { main, parseCli } from '../src/cli.ts';

test('small primes', () => {
  for (const value of [2, 3, 5, 7, 11, 13, 97]) {
    assert.equal(isPrime(value), true);
  }
  for (const value of [0, 1, 4, 9, 21, 100]) {
    assert.equal(isPrime(value), false);
  }
});

test('factors include endpoints', () => {
  assert.deepEqual(factors(1), [1]);
  assert.deepEqual(factors(12), [1, 2, 3, 4, 6, 12]);
  assert.deepEqual(factors(97), [1, 97]);
});

test('report can omit factors', () => {
  const full = report(12, true);
  assert.deepEqual(full, { value: 12, prime: false, factors: [1, 2, 3, 4, 6, 12] });
  const brief = report(12, false);
  assert.deepEqual(brief.factors, []);
});

test('formatReport text and json', () => {
  assert.equal(formatReport(report(97, true), false), '97: prime; factors 1, 97');
  assert.equal(formatReport(report(12, true), true), '{"value":12,"prime":false,"factors":[1,2,3,4,6,12]}');
});

test('parseInteger rejects signed and unsafe input', () => {
  assert.equal(parseInteger('97'), 97);
  assert.throws(() => parseInteger('-1'), RangeError);
  assert.throws(() => parseInteger('1.5'), RangeError);
  assert.throws(() => parseInteger('9007199254740992'), RangeError);
});

test('parseCli handles flags in any order', () => {
  const options = parseCli(['97', '--factors', '--json']);
  assert.deepEqual(options, { value: 97, factors: true, json: true, help: false });
  assert.equal(parseCli(['--help']).help, true);
});

test('main reports errors', () => {
  assert.equal(main(['97']), 0);
  assert.equal(main(['--bad']), 2);
});
