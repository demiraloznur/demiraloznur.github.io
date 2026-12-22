import { initMenu } from './menu.js';
import { projects } from './projects.js';
import { renderProjects } from './render-projects.js';
import { initHareket } from './hareket.js';
import { beceriKur } from './beceri-sahnesi.js';
import { iletisimKur } from './iletisim-sahnesi.js';
import { initRenkGecisi } from './renk-gecisi.js';

initMenu(document.querySelector('.menu-dugmesi'), document.getElementById('menu'));
renderProjects(projects, document.getElementById('proje-listesi'));
// Pencereler proje kartlarına yerleştiği için kartlardan sonra başlar.
initHareket(window, document, [beceriKur, iletisimKur]);
initRenkGecisi();

// Büyük ad ekrandan çıkınca üst barda küçük ad belirir; böylece ad aynı anda iki kez görünmez.
const marka = document.querySelector('.marka');
new IntersectionObserver(([g]) => marka.classList.toggle('gorunur', !g.isIntersecting), { rootMargin: '-64px 0px 0px' })
  .observe(document.querySelector('.acilis h1 span:last-child'));
