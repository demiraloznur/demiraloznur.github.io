import { test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';

for (const [w, h] of [[600, 750], [1200, 1500]]) {
  test(`portre ${w}px: doğru boyutta, saydam zeminli, konum bilgisi yok`, async () => {
    const m = await sharp(`assets/img/oznur-${w}.webp`).metadata();
    assert.deepEqual([m.width, m.height, m.hasAlpha], [w, h, true]);
    assert.equal(m.exif, undefined);
  });
}
