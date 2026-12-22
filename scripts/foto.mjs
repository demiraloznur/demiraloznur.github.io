// Portreyi gri duvardan ayırıp saydam zeminli web görselleri üretir (assets/img/).
// Her şey bu bilgisayarda çalışır: fotoğraf hiçbir servise gönderilmez, orijinali repoya girmez.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const KAYNAK = 'kaynaklar/foto-cevrilmis.png'; // iPhone HEIC dosyasının Windows ile PNG'ye çevrilmiş hâli
const KESIT = { left: 162, top: 713, width: 1900, height: 2375 };
const EN = 1200;
const [ALT, UST] = [26, 62]; // duvar rengine uzaklık: ALT'ın altı duvar, UST'ün üstü kişi, arası yarı saydam

const { data, info } = await sharp(KAYNAK).rotate().extract(KESIT).resize({ width: EN })
  .sharpen({ sigma: 0.6 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const BOY = info.height;
const N = EN * BOY;

// Duvar tek renk değil; her satırda sol ve sağ kenardan örnek alıp arasını dolduruyoruz.
const ortanca = (a) => a.sort((x, y) => x - y)[a.length >> 1];
const ornek = (y, x0, x1) => [0, 1, 2].map((c) => {
  const a = [];
  for (let yy = Math.max(0, y - 12); yy < Math.min(BOY, y + 12); yy += 4)
    for (let x = x0; x < x1; x += 4) a.push(data[(yy * EN + x) * 3 + c]);
  return ortanca(a);
});
const sol = [], sag = [];
for (let y = 0; y < BOY; y++) { sol.push(ornek(y, 2, 70)); sag.push(ornek(y, EN - 70, EN - 2)); }
const duvar = (x, y, c) => sol[y][c] * (1 - x / EN) + sag[y][c] * (x / EN);

const fark = new Float32Array(N);
for (let y = 0; y < BOY; y++) for (let x = 0; x < EN; x++) {
  let t = 0;
  for (let c = 0; c < 3; c++) t += (data[(y * EN + x) * 3 + c] - duvar(x, y, c)) ** 2;
  fark[y * EN + x] = Math.sqrt(t);
}

// k'dan başlayıp koşulu sağlayan bitişik pikselleri gezer.
function yay(baslangic, uygun, isaret) {
  const yigin = [];
  const ekle = (n) => { if (!isaret[n] && uygun(n)) { isaret[n] = 1; yigin.push(n); } };
  baslangic.forEach(ekle);
  let adet = 0;
  while (yigin.length) {
    const k = yigin.pop(); adet++;
    const x = k % EN;
    if (x > 0) ekle(k - 1);
    if (x < EN - 1) ekle(k + 1);
    if (k >= EN) ekle(k - EN);
    if (k < N - EN) ekle(k + EN);
  }
  return adet;
}

// Duvar: üst ve yan kenarlardan başlayan dolgu.
const zemin = new Uint8Array(N);
const kenar = [];
for (let x = 0; x < EN; x++) kenar.push(x);
for (let y = 0; y < BOY * 0.8; y++) kenar.push(y * EN, y * EN + EN - 1);
yay(kenar, (k) => fark[k] < UST, zemin);

// Saç telleri arasında kapalı kalmış duvar parçaları: dolgu oraya ulaşamaz.
// Kenara yakın ve duvar gibi nötr gri olan pikselleri de zemine kat (ten ve saç sıcak renklidir).
const YAKINLIK = 70;
let sinir = [];
const uzaklik = new Uint8Array(N);
for (let k = 0; k < N; k++) if (zemin[k]) sinir.push(k);
for (let adim = 1; adim <= YAKINLIK; adim++) {
  const yeni = [];
  for (const k of sinir) for (const n of [k - 1, k + 1, k - EN, k + EN])
    if (n >= 0 && n < N && !zemin[n] && !uzaklik[n]) { uzaklik[n] = adim; yeni.push(n); }
  sinir = yeni;
}
for (let k = 0; k < N; k++)
  if (uzaklik[k] && fark[k] < UST * 1.25 && data[k * 3] - data[k * 3 + 2] < 16) zemin[k] = 1;

const saydamlik = new Float32Array(N);
for (let k = 0; k < N; k++) saydamlik[k] = zemin[k] ? Math.min(1, Math.max(0, (fark[k] - ALT) / (UST - ALT))) : 1;

// Kişiye bağlı olmayan küçük lekeleri sil.
const kisi = new Uint8Array(N);
yay([(BOY * 0.75 | 0) * EN + (EN * 0.45 | 0)], (k) => saydamlik[k] > 0.12, kisi);

const cikti = Buffer.alloc(N * 4);
for (let k = 0; k < N; k++) {
  const x = k % EN, y = k / EN | 0;
  const a = kisi[k] ? saydamlik[k] : 0;
  for (let c = 0; c < 3; c++) {
    let v = data[k * 3 + c];
    if (a > 0.05 && a < 1) v = (v - duvar(x, y, c) * (1 - a)) / a; // kenardaki duvar rengini çıkar
    cikti[k * 4 + c] = Math.max(0, Math.min(255, v));
  }
  cikti[k * 4 + 3] = a * 255;
}

await mkdir('assets/img', { recursive: true });
const kesik = () => sharp(cikti, { raw: { width: EN, height: BOY, channels: 4 } });
await Promise.all([600, 1200].map((w) =>
  kesik().resize({ width: w }).webp({ quality: 84, alphaQuality: 90 }).toFile(`assets/img/oznur-${w}.webp`)));
console.log('Portre üretildi → assets/img');
