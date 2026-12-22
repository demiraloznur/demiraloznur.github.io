import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { ADIMLAR, EKRAN, KOD, adimIlerlemesi, beceriKur } from '../js/beceri-sahnesi.js';

const satirlar = KOD.split('\n');

test('her adım, ürettiği alanın kod satırıyla başlar', () => {
  const alanlar = ['Total', 'ByStage', 'Upcoming', 'Overdue'];
  ADIMLAR.forEach((a, i) => assert.ok(satirlar[a.satirlar[0]].trim().startsWith(`${alanlar[i]} =`)));
});

test('parçalar ekran görüntüsünün içinde', () => {
  for (const [x, y, w, h] of ADIMLAR.flatMap((a) => a.parcalar))
    assert.ok(x >= 0 && y >= 0 && x + w <= EKRAN.w && y + h <= EKRAN.h);
});

test('adımlar sırayla ilerler ve ekran öne gelmeden biter', () => {
  ADIMLAR.forEach((_, i) => {
    assert.equal(adimIlerlemesi(i, 0), 0);
    assert.equal(adimIlerlemesi(i, 0.62), 1);
  });
  assert.ok(adimIlerlemesi(0, 0.17) > adimIlerlemesi(1, 0.17));
});

test('sahne kurulur, çizilir ve sökülünce iz bırakmaz', () => {
  const { window: win } = new JSDOM(readFileSync('index.html', 'utf8'));
  const bolum = win.document.querySelector('.beceri');
  const once = bolum.outerHTML;
  const sahne = beceriKur(win, win.document);
  sahne.olc();
  sahne.ciz(0);
  assert.equal(bolum.querySelector('.kod pre').textContent, satirlar.join(''));
  assert.equal(bolum.querySelectorAll('.ekran-parca').length, 7);
  sahne.sok();
  assert.equal(bolum.outerHTML.replaceAll(' style=""', ''), once);
});
