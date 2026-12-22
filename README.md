# Öznur Demiral, portfolyo

Kişisel portfolyo sitem: saf HTML, CSS ve JavaScript. Kütüphane ve derleme adımı yok.

Canlı: https://demiraloznur.github.io

## Yapay zeka kullanımı

Bu siteyi Claude Code ile geliştirdim. İçeriği, tasarımı ve sitede nelerin yer alacağını ben belirledim; kodun yazımında yapay zekadan yararlandım. Tasarım kararları: [`docs/tasarim.md`](docs/tasarim.md)

## Geliştirme

```bash
npm install      # yalnızca geliştirme araçları
npm run dev      # http://localhost:5173
npm test         # testler
npm run lint     # HTML denetimi
```

- **Yeni proje:** `js/projects.js` dosyasındaki listeye bir kayıt ekle.
- **Renkler:** `css/style.css` başındaki `:root` bloğu.
- **CV:** `assets/oznur-demiral-cv.pdf` dosyasını değiştir; telefon numarası içermediğini kontrol et.
- **Görseller:** `npm run foto` portreyi, `npm run gorsel` proje ekranlarını üretir. Orijinal fotoğraf repoya girmez.

## Dosyalar

| Dosya | Görevi |
|---|---|
| `js/hareket.js` | Süzülen pencereler ve yolculuk çizgisi |
| `js/beceri-sahnesi.js` | Beceriler'de kodun kendi ekranını kurması |
| `js/iletisim-sahnesi.js` | Kapanıştaki kod sarmalı |
| `js/renk-gecisi.js` | Bölümler arasında yumuşak zemin rengi |
| `js/projects.js`, `js/render-projects.js` | Proje listesi ve kartların çizimi |
| `js/menu.js` | Telefondaki menü |
| `test/` | Otomatik testler |

Yazı tipi: Inter (SIL Open Font License, `assets/fonts/OFL.txt`).
