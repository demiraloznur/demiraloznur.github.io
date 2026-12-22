// Bölümler arasındaki sert renk sınırı yerine sayfanın zemini kaydırdıkça iki pudra tonu arasında değişir.
// Açılış ile Projeler arasındaki sınır bilerek kalır: portre o çizginin arkasından çıkar.
import { ara, ilerleme, yumusat } from './hareket.js';

const ACIK = [244, 235, 234]; // --zemin
const KOYU = [234, 215, 215]; // --zemin-2

// t: 0 açık, 1 koyu
export const karisim = (t) => `rgb(${ACIK.map((v, i) => ara(v, KOYU[i], t).toFixed(1)).join(' ')})`;

export function initRenkGecisi(win = window, doc = document) {
  const kok = doc.documentElement;
  const [projeler, yolculuk, beceriler, iletisim] =
    ['projeler', 'yolculuk', 'beceriler', 'iletisim'].map((id) => doc.getElementById(id));

  function boya() {
    const vh = win.innerHeight;
    const ust = (e) => e.getBoundingClientRect().top;
    // Bölümün başı ekranın alt kısmından ortasının üstüne çıkarken renk değişir.
    const gelis = (e) => yumusat(ilerleme(vh * 0.8 - ust(e), 0, vh * 0.5));
    const t = 1 - gelis(yolculuk) + gelis(beceriler) - gelis(iletisim);
    kok.style.setProperty('--akan', karisim(t));
    kok.style.setProperty('--bar', karisim(t * ilerleme(220 - ust(projeler), 0, 150)));
  }

  let bekliyor = false;
  const iste = () => {
    if (bekliyor) return;
    bekliyor = true;
    win.requestAnimationFrame(() => { bekliyor = false; boya(); });
  };
  kok.classList.add('renk-akar');
  boya();
  win.addEventListener('scroll', iste, { passive: true });
  win.addEventListener('resize', iste);
  win.addEventListener('load', iste);
}
