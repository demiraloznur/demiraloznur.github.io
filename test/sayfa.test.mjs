import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { projects } from '../js/projects.js';

const doc = new JSDOM(readFileSync('index.html', 'utf8')).window.document;
const css = readFileSync('css/style.css', 'utf8');
const renk = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));

function kontrast(a, b) {
  const isik = (h) => {
    const [r, g, m] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * m;
  };
  const [k, y] = [isik(a), isik(b)].sort((p, q) => p - q);
  return (y + 0.05) / (k + 0.05);
}

test('yazı renkleri zeminlerinde okunabilir (WCAG AA, en az 4,5)', () => {
  const ciftler = [
    ['yazi', 'zemin'], ['yazi', 'zemin-2'], ['yazi-2', 'zemin'], ['yazi-2', 'zemin-2'],
    ['vurgu-koyu', 'zemin'], ['vurgu-koyu', 'zemin-2'],
  ];
  for (const [y, z] of ciftler) {
    const k = kontrast(renk[y], renk[z]);
    assert.ok(k >= 4.5, `${y} / ${z}: ${k.toFixed(2)}`);
  }
  assert.ok(kontrast('#ffffff', renk.vurgu) >= 4.5);
  for (const y of ['zemin', 'kod-sozcuk', 'kod-tur']) assert.ok(kontrast(renk[y], renk['kod-zemin']) >= 4.5, y);
});

test('sayfa içi bağlantıların hedefi var', () => {
  for (const a of doc.querySelectorAll('a[href^="#"]'))
    assert.ok(doc.getElementById(a.getAttribute('href').slice(1)), a.getAttribute('href'));
});

test('yerel dosyalar mevcut (görsel, stil, betik, CV)', () => {
  const yollar = [...doc.querySelectorAll('[src], link[href], a[download]')]
    .map((e) => e.getAttribute('src') ?? e.getAttribute('href'))
    .filter((y) => !/^https?:/.test(y));
  assert.ok(yollar.length > 5);
  for (const y of yollar) assert.ok(existsSync(y), y);
});

test('süzülen her pencerenin yerleşeceği bir proje kartı var', () => {
  const idler = projects.filter((p) => p.gorsel).map((p) => p.id);
  for (const p of doc.querySelectorAll('.pencere')) assert.ok(idler.includes(p.dataset.hedef), p.dataset.hedef);
});

test('sayfada tek h1 var', () => {
  assert.equal(doc.querySelectorAll('h1').length, 1);
});
