// Beceriler bölümünün sahnesi: ölçü studio'nun özet hesabı kaydırdıkça kendi ekranını kurar.
// Kod, projedeki DashboardSummary.cs dosyasından alıntıdır; yalnızca satır sonları pencereye göre bölündü.
import { ara, ilerleme, sinirla, yumusat } from './hareket.js';

export const KOD = `return new DashboardSummary
{
    Total = list.Count,
    ByStage = Enum.GetValues<ProjectStage>()
        .ToDictionary(s => s, s => list.Count(p => p.Stage == s)),
    Upcoming = open
        .Where(p => p.EndDate!.Value.Date >= day
            && p.EndDate.Value.Date <= day.AddDays(UpcomingDays))
        .OrderBy(p => p.EndDate)
        .ToList(),
    Overdue = open
        .Where(p => p.EndDate!.Value.Date < day)
        .OrderBy(p => p.EndDate)
        .ToList()
};`;

// Ekran görüntüsünün ölçüsü; parçaların yeri [x, y, genişlik, yükseklik] olarak buna göre verilir.
export const EKRAN = { src: 'assets/img/olcu-studio-1200.webp', w: 1200, h: 750 };

// Her adım: yanan kod satırları (ilk, son) ve o satırların ekranda ürettiği parçalar.
export const ADIMLAR = [
  { satirlar: [2, 2], parcalar: [[270, 126, 214, 92]] },
  { satirlar: [3, 4], parcalar: [[494, 126, 213, 92], [270, 232, 436, 266]] },
  { satirlar: [5, 9], parcalar: [[718, 126, 213, 92], [720, 232, 436, 154]] },
  { satirlar: [10, 13], parcalar: [[942, 126, 214, 92], [720, 386, 436, 112]] },
];

const UZUNLUK = 1.6; // Bölümün ekranda sabit kaldığı mesafe (ekran yüksekliği cinsinden)
const ADIM_BASI = 0.03;
const ADIM_ARASI = 0.135;
const ADIM_SURESI = 0.15;
const KUCUK = 0.64; // Ekranın öne gelmeden önceki ölçeği

// Adımın p anındaki yeri: 0'da parçalar kodun yanında, 1'de ekrandaki yerinde.
export function adimIlerlemesi(i, p) {
  const bas = ADIM_BASI + i * ADIM_ARASI;
  return ilerleme(p, bas, bas + ADIM_SURESI);
}

const RENKLI = /\b(return|new)\b|\b(DashboardSummary|ProjectStage|Enum)\b/g;

function el(doc, etiket, sinif, ...icerik) {
  const e = doc.createElement(etiket);
  if (sinif) e.className = sinif;
  e.append(...icerik);
  return e;
}

function kodSatiri(doc, metin) {
  const satir = el(doc, 'span', 'kod-satir');
  let son = 0;
  for (const m of metin.matchAll(RENKLI)) {
    satir.append(metin.slice(son, m.index), el(doc, 'span', m[1] ? 'kod-sozcuk' : 'kod-tur', m[0]));
    son = m.index + m[0].length;
  }
  satir.append(metin.slice(son));
  return satir;
}

function resim(doc) {
  const img = el(doc, 'img');
  img.src = EKRAN.src;
  img.alt = '';
  return img;
}

function parcaKur(doc, [x, y, w, h]) {
  const img = resim(doc);
  Object.assign(img.style, {
    width: `${(EKRAN.w / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%`,
  });
  const parca = el(doc, 'div', 'ekran-parca', img);
  Object.assign(parca.style, {
    left: `${(x / EKRAN.w) * 100}%`, top: `${(y / EKRAN.h) * 100}%`,
    width: `${(w / EKRAN.w) * 100}%`, height: `${(h / EKRAN.h) * 100}%`,
  });
  return { el: parca, x: x / EKRAN.w, y: y / EKRAN.h };
}

export function beceriKur(win, doc) {
  const bolum = doc.querySelector('.beceri');
  const ic = bolum.querySelector('.beceri-ic');
  const sahne = bolum.querySelector('.beceri-sahne');
  const cizgi = bolum.querySelector('.beceriler');

  const satirlar = KOD.split('\n').map((s) => kodSatiri(doc, s));
  const kod = el(doc, 'div', 'kod', el(doc, 'p', 'kod-ad', 'DashboardSummary.cs'), el(doc, 'pre', null, ...satirlar));
  const adimlar = ADIMLAR.map((a) => ({
    satirlar: satirlar.slice(a.satirlar[0], a.satirlar[1] + 1),
    parcalar: a.parcalar.map((p) => parcaKur(doc, p)),
  }));
  const ekranIc = el(doc, 'div', 'ekran-ic', resim(doc), el(doc, 'div', 'ekran-ortu'),
    ...adimlar.flatMap((a) => a.parcalar.map((p) => p.el)));
  const ekran = el(doc, 'div', 'ekran', ekranIc);
  sahne.replaceChildren(kod, ekran);

  let o = null; // Ölçüler
  let p = null;
  let g = 0;
  let fare = 0;
  let fareYumusak = 0;
  const fareOku = (e) => { fare = e.clientX / win.innerWidth - 0.5; };
  win.addEventListener('pointermove', fareOku, { passive: true });

  return {
    olc() {
      const vh = win.innerHeight;
      const yukseklik = ic.offsetHeight;
      // Liste ekrandan uzunsa bölüm, sonu görünecek şekilde sabitlenir.
      const ust = Math.min(0, vh - yukseklik);
      ic.style.top = `${ust}px`;
      bolum.style.height = `${yukseklik + UZUNLUK * vh}px`;
      const w = sahne.clientWidth;
      const h = sahne.clientHeight;
      const kodH = kod.offsetHeight;
      const ekranH = (w * EKRAN.h) / EKRAN.w;
      o = {
        vh, w, h, kodH, ekranH,
        bas: bolum.getBoundingClientRect().top + win.scrollY,
        ust,
        kodY: Math.max(0, h / 2 - (kodH + ekranH * 0.5) / 2),
        satirY: adimlar.map((a) => a.satirlar[0].offsetTop),
      };
    },
    ciz(zaman) {
      const { vh, w, h, kodH, ekranH, bas, ust, kodY, satirY } = o;
      const y = win.scrollY;
      const sabit = bas - ust;
      const hedefP = ilerleme(y, sabit, sabit + UZUNLUK * vh);
      const hedefG = ilerleme(y, bas - vh * 0.95, bas);
      // Bölüm ekranda değilken çizilmez; yeniden görününce doğrudan doğru yerden başlar.
      if (y < bas - vh || y > bas + ic.offsetHeight + UZUNLUK * vh) {
        p = null;
        return;
      }
      const hiz = p === null ? 1 : 0.14;
      p = ara(p ?? 0, hedefP, hiz);
      g = ara(g, hedefG, hiz);
      fareYumusak += (fare - fareYumusak) * 0.06;

      const disarda = 1 - yumusat(g);
      const one = yumusat(ilerleme(p, 0.62, 0.92)); // Ekranın öne gelişi
      const serbest = 1 - one;

      kod.style.transform =
        `translate(${fareYumusak * 14 + disarda * w * 0.35 - one * w * 0.02}px, ${ara(kodY + disarda * h * 0.4, kodY * 0.4, one)}px) ` +
        `perspective(1200px) rotateY(${ara(-4, 9, one) - disarda * 14}deg) scale(${ara(1, 0.86, one)})`;

      const olcek = ara(KUCUK, 1, one);
      const x = w * 0.36 * serbest + fareYumusak * 26 * serbest + disarda * w * 0.3;
      const basY = Math.min(kodY + kodH - 24, h - ekranH * KUCUK - 14);
      const sonY = h - ekranH - Math.max(0, (h - ekranH) * 0.28);
      const ekranY = ara(basY, sonY, one) + Math.sin(zaman / 1700) * 6 * serbest + disarda * h * 0.5;
      ekran.style.transform = `translate(${x}px, ${ekranY}px) scale(${olcek})`;
      ekranIc.style.transform = `perspective(1100px) rotateY(${-11 * serbest}deg) rotateZ(${2 * serbest}deg)`;

      adimlar.forEach((adim, i) => {
        const q = adimIlerlemesi(i, p);
        for (const s of adim.satirlar) s.classList.toggle('yanik', q > 0 && q < 1);
        adim.parcalar.forEach((parca, j) => {
          // Parça kendi kod satırının yanından kalkıp ekrandaki yerine iner.
          const u = yumusat(sinirla(q * 1.25 - j * 0.25));
          const dx = ((w * 0.5 - x) / olcek - parca.x * w) * (1 - u);
          const dy = ((satirY[i] + kodY - ekranY) / olcek - parca.y * ekranH) * (1 - u);
          parca.el.style.opacity = sinirla(u * 5);
          parca.el.style.transform = `translate(${dx}px, ${dy}px) scale(${ara(0.5, 1, u)})`;
        });
      });
      cizgi.style.setProperty('--dolu', sinirla(p / 0.6));
    },
    sok() {
      win.removeEventListener('pointermove', fareOku);
      sahne.replaceChildren();
      bolum.style.height = ic.style.top = '';
      cizgi.style.removeProperty('--dolu');
    },
  };
}
