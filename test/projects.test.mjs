import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { renderProjects } from '../js/render-projects.js';
import { projects } from '../js/projects.js';

function kur(list) {
  const { window } = new JSDOM('<div id="liste"><p>eski</p></div>');
  const kap = window.document.getElementById('liste');
  renderProjects(list, kap, window.document);
  return kap;
}

const tam = {
  id: 'ornek',
  title: 'Örnek',
  description: 'Açıklama',
  tech: 'HTML',
  gorsel: 'ornek',
  alt: 'Örnek ekran',
  linkler: [{ metin: 'Kodu gör', url: 'https://github.com/demiraloznur/ornek' }],
};

test('tam kayıt: görsel ve link yazılır; eski içerik silinir', () => {
  const kap = kur([tam]);
  assert.equal(kap.querySelectorAll('article').length, 1);
  assert.doesNotMatch(kap.textContent, /eski/);
  assert.equal(kap.querySelector('img').alt, 'Örnek ekran');
  assert.ok(kap.querySelector('[data-yuva="ornek"]'));
  const a = kap.querySelector('a');
  assert.equal(a.getAttribute('href'), tam.linkler[0].url);
  assert.equal(a.rel, 'noopener');
});

test('eksik alanlı kayıt bozulmaz: görsel ve link çizilmez', () => {
  const kap = kur([{ id: 'x', title: 'Taslak', description: 'Açıklama' }]);
  for (const s of ['img', 'a', '.proje-teknoloji']) assert.equal(kap.querySelector(s), null);
});

test('başlık HTML olarak yorumlanmaz', () => {
  const kap = kur([{ ...tam, title: '<script>alert(1)</script>' }]);
  assert.equal(kap.querySelector('script'), null);
  assert.match(kap.textContent, /<script>alert\(1\)<\/script>/);
});

test('projects.js: her görselin iki boyutu var, açıklaması yazılmış, linkler https', () => {
  for (const p of projects) {
    if (p.gorsel) {
      assert.ok(p.alt, `${p.id}: alt metni yok`);
      for (const w of [640, 1200]) assert.ok(existsSync(`assets/img/${p.gorsel}-${w}.webp`), `${p.id}-${w}`);
    }
    for (const l of p.linkler ?? []) assert.match(l.url, /^https:\/\//);
  }
});
