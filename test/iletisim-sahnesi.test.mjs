import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { BASAMAKLAR, basamakDurusu, iletisimKur } from '../js/iletisim-sahnesi.js';
import { karisim } from '../js/renk-gecisi.js';

test('basamak yazısı hiçbir açıda ters dönmez', () => {
  for (let aci = 0; aci < 7; aci += 0.05) assert.ok(Math.abs(basamakDurusu(aci).yuz) <= Math.PI / 2);
});

test('basamak karşıdan görünür, yandan görünmez', () => {
  assert.equal(basamakDurusu(0).gorunurluk, 1);
  assert.equal(basamakDurusu(Math.PI / 2).gorunurluk, 0);
});

test('zemin renginin uçları paletteki iki pudra tonu', () => {
  const css = readFileSync('css/style.css', 'utf8');
  const renk = (ad) => css.match(new RegExp(`--${ad}: #(\\w{6})`))[1].match(/../g).map((h) => parseInt(h, 16));
  assert.deepEqual(karisim(0).match(/[\d.]+/g).map(Number), renk('zemin'));
  assert.deepEqual(karisim(1).match(/[\d.]+/g).map(Number), renk('zemin-2'));
});

test('zemin rengi akarken açılış açık renkte kalır', () => {
  assert.match(readFileSync('css/style.css', 'utf8'), /\.renk-akar \.acilis \{ background: var\(--zemin\); \}/);
});

test('sarmal kurulur, çizilir ve sökülünce iz bırakmaz', () => {
  const { window: win } = new JSDOM(readFileSync('index.html', 'utf8'));
  const kap = win.document.querySelector('.iletisim-sahne');
  Object.defineProperty(kap, 'clientHeight', { value: 800 });
  Object.defineProperty(kap, 'clientWidth', { value: 700 });
  const sahne = iletisimKur(win, win.document);
  sahne.olc();
  sahne.ciz(0);
  sahne.ciz(16);
  assert.deepEqual([...kap.querySelectorAll('.basamak:not(.basamak--ara) .basamak-yazi')].map((e) => e.textContent), BASAMAKLAR);
  for (const b of kap.querySelectorAll('.basamak')) assert.ok(!/NaN|undefined/.test(b.outerHTML));
  sahne.sok();
  assert.equal(kap.childElementCount, 0);
});

test('sayfanın sonundaki bağlantı sayfanın başına götürür', () => {
  const { document: doc } = new JSDOM(readFileSync('index.html', 'utf8')).window;
  const baglanti = doc.querySelector('.alt-bilgi .basa-don');
  assert.equal(doc.querySelector(baglanti.getAttribute('href')), doc.querySelector('main section'));
});
