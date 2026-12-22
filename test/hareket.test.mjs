import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ilerleme, yumusat, pencereKonumu } from '../js/hareket.js';

test('ilerleme 0 ile 1 arasında kalır', () => {
  assert.equal(ilerleme(-50, 0, 100), 0);
  assert.equal(ilerleme(25, 0, 100), 0.25);
  assert.equal(ilerleme(500, 0, 100), 1);
});

test('ilerleme: sıfır uzunlukta aralık NaN üretmez', () => {
  assert.equal(ilerleme(0, 100, 100), 0);
  assert.equal(ilerleme(100, 100, 100), 1);
});

test('yumuşatma uçları değiştirmez', () => {
  assert.equal(yumusat(0), 0);
  assert.equal(yumusat(1), 1);
});

test('pencere başta kendi yerinde, sonda tam yuvanın üstünde', () => {
  const ev = { x: 40, y: 400, w: 300 };
  const yuva = { x: 60, y: 1200, w: 600 };
  assert.deepEqual(pencereKonumu(ev, yuva, 0), { x: 0, y: 0, olcek: 1 });
  assert.deepEqual(pencereKonumu(ev, yuva, 1), { x: 20, y: 800, olcek: 2 });
});
