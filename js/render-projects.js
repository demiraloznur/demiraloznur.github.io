// Proje kartlarını veriden üretir. Metinler yalnızca textContent ile yazılır.
function el(doc, etiket, sinif, metin) {
  const e = doc.createElement(etiket);
  if (sinif) e.className = sinif;
  if (metin != null) e.textContent = metin;
  return e;
}

function gorsel(doc, p) {
  const yuva = el(doc, 'div', 'yuva');
  yuva.dataset.yuva = p.id;
  const img = el(doc, 'img');
  img.src = `assets/img/${p.gorsel}-1200.webp`;
  img.srcset = `assets/img/${p.gorsel}-640.webp 640w, assets/img/${p.gorsel}-1200.webp 1200w`;
  img.sizes = '(max-width: 760px) 92vw, 45vw';
  img.width = 1200;
  img.height = 750;
  img.alt = p.alt ?? '';
  yuva.append(img);
  return yuva;
}

function linkler(doc, p) {
  const kap = el(doc, 'p', 'proje-linkler');
  for (const { metin, url } of p.linkler) {
    const a = el(doc, 'a', null, metin);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', `${p.title}: ${metin} (yeni sekmede açılır)`);
    kap.append(a);
  }
  return kap;
}

function kart(doc, p) {
  const art = el(doc, 'article', 'proje');
  if (p.gorsel) art.append(gorsel(doc, p));
  const govde = el(doc, 'div', 'proje-govde');
  govde.append(el(doc, 'h3', null, p.title), el(doc, 'p', null, p.description));
  if (p.tech) govde.append(el(doc, 'p', 'proje-teknoloji', p.tech));
  if (p.linkler?.length) govde.append(linkler(doc, p));
  art.append(govde);
  return art;
}

export function renderProjects(list, container, doc = document) {
  container.replaceChildren(...list.map((p) => kart(doc, p)));
}
