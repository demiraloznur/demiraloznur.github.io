// İletişim bölümünün sahnesi: basamakları kod satırı olan, yukarıdan aşağı akan bir sarmal.
import { ara, ilerleme, sinirla, yumusat } from './hareket.js';

// Satırlar projelerden alıntı: ölçü studio (C#, SQL) ve Shadow and Bones Gym (JavaScript).
export const BASAMAKLAR = [
  'return user.IsAdmin', 'SELECT Projects.*', "ease: 'none'", 'project.CustomerId == user.Id',
  'JOIN Users', 'gsap.to(follower)', '.OrderBy(p => p.EndDate)', 'FROM Projects', 'scene.add(model)',
  'Total = list.Count', 'WHERE ProjectId = @id', 'camera.position.set(x, y, eye)',
  'string Hash(string password)', 'ON DELETE CASCADE', 'scrub: SMOOTH_SECONDS', 'Upcoming = open',
  'PRIMARY KEY', 'antialias: true',
];

// Hız ayarları
const AKIS = 15; // Dururken aşağı akış (piksel/saniye)
const DONUS = 1 / 16000; // Sarmalın kendi dönüşü (radyan/milisaniye)
const KAYDIRMA_ETKISI = 0.06; // Kaydırmanın akışa katkısı
const EN_COK_KAYDIRMA = 30; // Kare başına hesaba katılan en büyük kaydırma (piksel)

const KIVRIM = 6.6; // Sahne boyunca dönülen açı (radyan)
const RENKLI = /('[^']*')|\b(return|string|true|SELECT|FROM|JOIN|WHERE|ON|DELETE|CASCADE|PRIMARY|KEY)\b|([=<>{}():]+)/g;

// Basamağın açısına göre görünüşü. Yazının yüzü hep öne bakar, böylece ters okunmaz.
export function basamakDurusu(aci) {
  const c = Math.cos(aci);
  const z = Math.sin(aci);
  return { c, z, yuz: Math.atan2(c < 0 ? -z : z, Math.abs(c)), gorunurluk: sinirla((Math.abs(c) - 0.22) / 0.3) };
}

function el(doc, etiket, sinif, ...icerik) {
  const e = doc.createElement(etiket);
  if (sinif) e.className = sinif;
  e.append(...icerik);
  return e;
}

function renklendir(doc, metin) {
  const parcalar = [];
  let son = 0;
  for (const m of metin.matchAll(RENKLI)) {
    const sinif = m[1] ? 'sarmal-metin' : m[2] ? 'sarmal-sozcuk' : 'sarmal-isaret';
    parcalar.push(metin.slice(son, m.index), el(doc, 'span', sinif, m[0]));
    son = m.index + m[0].length;
  }
  return [...parcalar, metin.slice(son)];
}

export function iletisimKur(win, doc) {
  const bolum = doc.querySelector('.iletisim');
  const sahne = bolum.querySelector('.iletisim-sahne');
  // Her kod satırının ardından yalnızca iki noktadan oluşan bir ara basamak gelir; sarmalın kolları kopmaz.
  const basamaklar = BASAMAKLAR.flatMap((m) => [m, '']).map((metin) => {
    const sol = el(doc, 'b');
    const sag = el(doc, 'b');
    const yazi = el(doc, 'span', 'basamak-yazi', ...renklendir(doc, metin));
    return { metin, sol, sag, yazi, yon: 0, kok: el(doc, 'div', metin ? 'basamak' : 'basamak basamak--ara', sol, yazi, sag) };
  });
  sahne.replaceChildren(...basamaklar.map((b) => b.kok));

  let o = null; // Ölçüler
  let akis = 0;
  let hiz = 0;
  let sonZaman = null;
  let sonY = win.scrollY;

  return {
    olc() {
      const w = sahne.clientWidth;
      const h = sahne.clientHeight;
      o = {
        w, h,
        vh: win.innerHeight,
        bas: bolum.getBoundingClientRect().top + win.scrollY,
        aralik: Math.max((h * 1.14) / basamaklar.length, 17),
        r: Math.min(w * 0.36, 290),
      };
    },
    ciz(zaman) {
      const { w, h, vh, bas, aralik, r } = o;
      const dt = Math.min(50, zaman - (sonZaman ?? zaman));
      sonZaman = zaman;
      const kaydirma = Math.min(Math.abs(win.scrollY - sonY), EN_COK_KAYDIRMA);
      sonY = win.scrollY;
      hiz = ara(hiz, kaydirma * KAYDIRMA_ETKISI, 0.05);

      const ust = bas - win.scrollY;
      if (ust > vh * 1.1 || !h) return;
      akis += (AKIS * dt) / 1000 + (hiz * dt) / 16.7;

      const boy = aralik * basamaklar.length;
      basamaklar.forEach((b, i) => {
        const y = ((i * aralik + akis) % boy) - aralik;
        const { c, z, yuz, gorunurluk } = basamakDurusu((y / h) * KIVRIM + zaman * DONUS);
        // Soldaki işaret hep {, sağdaki hep } kalır.
        const yon = c < 0 ? -1 : 1;
        if (b.metin && b.yon !== yon) {
          b.yon = yon;
          b.sol.textContent = yon > 0 ? '{' : '}';
          b.sag.textContent = yon > 0 ? '}' : '{';
        }
        b.kok.style.transform = `translate(${w * 0.52}px, ${y}px)`;
        b.yazi.style.transform = `translate(-50%, -50%) perspective(900px) rotateY(${yuz}rad)`;
        b.yazi.style.opacity = gorunurluk;
        b.sol.style.transform = `translate(-50%, -50%) translateX(${-r * c}px) scale(${1 + 0.35 * z})`;
        b.sag.style.transform = `translate(-50%, -50%) translateX(${r * c}px) scale(${1 - 0.35 * z})`;
        b.sol.style.opacity = 0.72 + 0.28 * z;
        b.sag.style.opacity = 0.72 - 0.28 * z;
      });

      // Sarmal bölüme girerken yukarıdan aşağı açılır, uçlarda silinir.
      const alt = 100 * yumusat(ilerleme(vh * 0.95 - ust, 0, vh * 0.75));
      sahne.style.maskImage =
        `linear-gradient(180deg, transparent 0, #000 ${Math.min(16, alt / 2)}%, #000 ${Math.max(0, alt - 20)}%, transparent ${alt}%)`;
    },
    sok() {
      sahne.replaceChildren();
      sahne.style.maskImage = '';
    },
  };
}
