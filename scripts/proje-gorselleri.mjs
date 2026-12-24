// Yan klasörlerdeki proje repolarının ekran görüntülerinden web görselleri üretir.
import sharp from 'sharp';

const KAYNAKLAR = {
  'olcu-studio': '../olcu-studio-panel/docs/ekran-goruntuleri/ozet.png',
  'shadow-and-bones': '../shadow-and-bones-gym-3d/docs/gorseller/hero.jpg',
};

for (const [ad, yol] of Object.entries(KAYNAKLAR))
  for (const w of [640, 1200])
    await sharp(yol).resize({ width: w }).webp({ quality: 84 }).toFile(`assets/img/${ad}-${w}.webp`);
console.log('Proje görselleri üretildi → assets/img');
