// Sitenin hareketleri: açılıştaki pencerelerin proje kartlarına yerleşmesi, yolculuk çizgisi
// ve dışarıdan verilen ek parçalar (beceri-sahnesi.js, iletisim-sahnesi.js).
// Yalnızca geniş ekranda ve hareket azaltma kapalıyken çalışır; diğer durumda sayfa CSS ile durağan kalır.
export const KOSUL = '(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)';

export const sinirla = (v, alt = 0, ust = 1) => Math.min(ust, Math.max(alt, v));
export const yumusat = (p) => p * p * (3 - 2 * p);
export const ara = (a, b, p) => a + (b - a) * p;

// Kaydırma konumunun [bas, son] aralığındaki yeri: 0 ile 1 arası.
export function ilerleme(konum, bas, son) {
  if (son <= bas) return konum >= son ? 1 : 0;
  return sinirla((konum - bas) / (son - bas));
}

// Pencerenin p anındaki yeri: 0'da kendi yerinde, 1'de tam yuvanın üstünde.
export function pencereKonumu(ev, yuva, p) {
  const e = yumusat(p);
  return {
    x: ara(0, yuva.x - ev.x, e),
    y: ara(0, yuva.y - ev.y, e),
    olcek: ara(1, yuva.w / ev.w, e),
  };
}

function sahneKur(win, doc) {
  const sahne = doc.querySelector('.sahne');
  const ciftler = [...sahne.querySelectorAll('.pencere')]
    .map((pencere, i) => ({
      pencere,
      ic: pencere.firstElementChild,
      yuva: sahne.querySelector(`[data-yuva="${pencere.dataset.hedef}"]`),
      yon: i % 2 ? -1 : 1,
      faz: i * 1.9,
    }))
    .filter((c) => c.yuva);

  const baslik = sahne.querySelector('#projeler-baslik');
  let fare = 0;
  let fareYumusak = 0;

  function olc() {
    const s = sahne.getBoundingClientRect();
    for (const c of ciftler) {
      const y = c.yuva.getBoundingClientRect();
      c.ev = { x: c.pencere.offsetLeft, y: c.pencere.offsetTop, w: c.pencere.offsetWidth };
      c.hedef = { x: y.left - s.left, y: y.top - s.top, w: y.width };
      // Kartın ortası ekranın ortasının biraz altına geldiğinde pencere yerine oturmuş olur.
      c.son = y.top + win.scrollY + y.height / 2 - win.innerHeight * 0.64;
    }
  }

  function ciz(zaman) {
    fareYumusak += (fare - fareYumusak) * 0.06;
    for (const c of ciftler) {
      const p = ilerleme(win.scrollY, 0, c.son);
      const vardi = p === 1;
      // Pencereler üstünden geçerken okunmayan başlık, onlar geçtikten sonra belirir.
      if (c === ciftler[0]) baslik.style.opacity = ilerleme(p, 0.72, 0.92);
      c.yuva.classList.toggle('dolu', vardi);
      c.pencere.classList.toggle('vardi', vardi);
      if (vardi) continue;
      const k = pencereKonumu(c.ev, c.hedef, p);
      const serbest = 1 - yumusat(p);
      const sallanma = Math.sin(zaman / 1500 + c.faz) * 9 * serbest;
      const kayma = fareYumusak * 30 * c.yon * serbest;
      c.pencere.style.transform = `translate(${k.x + kayma}px, ${k.y + sallanma}px) scale(${k.olcek})`;
      c.ic.style.transform =
        `perspective(1100px) rotateY(${12 * c.yon * serbest}deg) rotateZ(${-2 * c.yon * serbest}deg)`;
    }
  }

  const fareOku = (e) => { fare = e.clientX / win.innerWidth - 0.5; };
  win.addEventListener('pointermove', fareOku, { passive: true });

  return {
    olc,
    ciz,
    sok() {
      win.removeEventListener('pointermove', fareOku);
      baslik.style.opacity = '';
      for (const c of ciftler) {
        c.pencere.style.transform = c.ic.style.transform = '';
        c.pencere.classList.remove('vardi');
        c.yuva.classList.remove('dolu');
      }
    },
  };
}

function yolculukKur(win, doc) {
  const bolum = doc.querySelector('.yolculuk');
  const serit = bolum.querySelector('.serit');
  const cizgi = bolum.querySelector('.cizgi');
  let mesafe = 0;
  let bas = 0;

  // Klavyeyle ekran dışındaki bir bağlantıya gelinirse şerit oraya kaydırılır.
  function odak(e) {
    const durak = e.target.closest('li');
    if (!durak || !mesafe) return;
    const p = sinirla((durak.offsetLeft - win.innerWidth * 0.3) / mesafe);
    // Tarayıcı odaktan sonra kendi kaydırmasını yapar; bizimki bir kare sonra son sözü söyler.
    win.requestAnimationFrame(() => win.scrollTo({ top: bas + p * mesafe, behavior: 'instant' }));
  }
  serit.addEventListener('focusin', odak);

  return {
    olc() {
      bolum.style.height = '';
      mesafe = Math.max(0, serit.scrollWidth - win.innerWidth);
      bolum.style.height = `${win.innerHeight + mesafe}px`;
      bas = bolum.getBoundingClientRect().top + win.scrollY;
    },
    ciz() {
      // Gizli taşmaya odaklanınca tarayıcı kabı kendisi kaydırabilir; konumu yalnızca biz belirleriz.
      serit.parentElement.scrollLeft = 0;
      const p = ilerleme(win.scrollY, bas, bas + mesafe);
      serit.style.transform = `translateX(${-p * mesafe}px)`;
      cizgi.style.clipPath = `inset(-20px ${ara(78, 0, p)}% -20px 0)`;
    },
    sok() {
      serit.removeEventListener('focusin', odak);
      bolum.style.height = serit.style.transform = cizgi.style.clipPath = '';
    },
  };
}

export function initHareket(win = window, doc = document, ekler = []) {
  const sorgu = win.matchMedia(KOSUL);
  let durdur = null;

  function baslat() {
    doc.documentElement.classList.add('hareketli');
    // Sıra önemli: her bölümün yüksekliği altındakilerin yerini değiştirir, üsttekileri değiştirmez.
    const parcalar = [sahneKur, yolculukKur, ...ekler].map((kur) => kur(win, doc));
    const olc = () => parcalar.forEach((p) => p.olc());
    let kare = 0;
    const dongu = (t) => {
      parcalar.forEach((p) => p.ciz(t));
      kare = win.requestAnimationFrame(dongu);
    };
    olc();
    win.addEventListener('resize', olc);
    win.addEventListener('load', olc);
    doc.fonts?.ready.then(olc);
    kare = win.requestAnimationFrame(dongu);
    return () => {
      win.cancelAnimationFrame(kare);
      win.removeEventListener('resize', olc);
      win.removeEventListener('load', olc);
      parcalar.forEach((p) => p.sok());
      doc.documentElement.classList.remove('hareketli');
    };
  }

  const guncelle = () => {
    durdur?.();
    durdur = sorgu.matches ? baslat() : null;
  };
  sorgu.addEventListener('change', guncelle);
  guncelle();
}
