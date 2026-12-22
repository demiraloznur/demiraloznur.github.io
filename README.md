# Öznur Demiral | Portfolyo

Projelerimi, eğitim ve staj yolculuğumu ve becerilerimi anlatan kişisel sitem. Kütüphane kullanmadan, HTML, CSS ve JavaScript ile yapıldı.

**[Siteyi aç: demiraloznur.github.io](https://demiraloznur.github.io)**

![Sitenin baştan sona kaydırılışı: açılış, projeler, yolculuk, beceriler ve iletişim](docs/onizleme.webp)

## Sitede neler var?

- **Açılış:** Portrenin iki yanında süzülen proje pencereleri, kaydırdıkça Projeler bölümündeki yerlerine oturur.
- **Yolculuk:** Eğitim, staj ve sertifikalar, kaydırdıkça çizilen bir çizginin üzerinde ilerler.
- **Beceriler:** [ölçü studio](https://github.com/demiraloznur/olcu-studio-panel) projemden gerçek bir C# kodu, satır satır kendi ekranını kurar.
- **İletişim:** Basamakları projelerimden alınmış kod satırları olan bir sarmal akar.

## Nasıl çalışıyor?

- **Hareket:** Animasyonlar hazır bir kütüphaneden gelmez. Kaydırma konumu 0 ile 1 arasında bir ilerlemeye çevrilir, her sahne kendini bu değere göre çizer.
- **Telefon:** Dar ekranda sahneler kurulmaz, aynı içerik sade ve dikey bir düzende görünür.
- **Erişilebilirlik:** Cihazında "hareketi azalt" ayarı açık olanlar siteyi hareketsiz görür. Yazı renklerinin kontrastı testlerle denetlenir (WCAG AA).
- **Gizlilik:** Yazı tipi sitenin kendi dosyalarından yüklenir, ziyaretçiyi izleyen bir araç yoktur.

Renkleri, denenen taslakları ve elenme nedenlerini [tasarım notlarında](docs/tasarim.md) topladım.

## Yapay zeka kullanımı

Bu siteyi Claude Code ile geliştirdim. İçeriği, tasarımı ve sitede nelerin yer alacağını ben belirledim; kodun yazımında yapay zekadan yararlandım.

## Bilgisayarında çalıştır

[Node.js](https://nodejs.org) yalnızca geliştirme araçları için gerekir.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # otomatik testler
npm run lint     # HTML denetimi
```

<details>
<summary>Dosya yapısı</summary>

| Dosya | Görevi |
|---|---|
| `index.html`, `css/style.css` | Sayfa ve görünüm; renkler `:root` bloğunda |
| `js/projects.js` | Proje listesi; yeni proje buraya eklenir |
| `js/render-projects.js` | Proje kartlarının çizimi |
| `js/hareket.js` | Süzülen pencereler ve yolculuk çizgisi |
| `js/beceri-sahnesi.js` | Kendi ekranını kuran kod |
| `js/iletisim-sahnesi.js` | Kapanıştaki kod sarmalı |
| `js/renk-gecisi.js` | Bölümler arasında yumuşak zemin rengi |
| `js/menu.js` | Telefondaki menü |
| `scripts/` | Görselleri ve yazı tipini hazırlayan araçlar |
| `test/` | Otomatik testler |

</details>

## İletişim

[LinkedIn](https://www.linkedin.com/in/%C3%B6znur-demiral-27ba5334b) · [demiraloznur0@gmail.com](mailto:demiraloznur0@gmail.com)

Yazı tipi: Inter, [SIL Open Font License](assets/fonts/OFL.txt).
