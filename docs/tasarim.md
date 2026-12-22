# Portfolyo sitesi: tasarım kararları

Tarih: 22 Aralık 2026 · Yayın adresi: `https://demiraloznur.github.io`

## Amaç

İşverenin ilk ekranda beni ve işlerimi birlikte görmesi, CV'ye ve iletişime kolayca ulaşması.
Yapay zeka kullanımı sitede değil, README'de belirtilir.

## Yaklaşımlar

Üç hareketli taslak denendi:

| Taslak | Sonuç |
|---|---|
| 1. Sahne: portrenin çevresinde süzülen proje pencereleri | **Seçildi** |
| 2. Masa: sürüklenebilen nesneler, yatay yolculuk çizgisi | Yalnızca yolculuk çizgisi alındı |
| 3. Renk geçişleri: tam ekran renkli slaytlar | Elendi; içeriğe ulaşmak uzun sürüyor |

## Renkler: Pudra

| Görev | Renk |
|---|---|
| Zemin | `#F4EBEA` |
| İkinci zemin | `#EAD7D7` |
| Yazı | `#3A2A30` |
| Vurgu (zemin ve çizgi) | `#A04C63` |
| Vurgu (ikinci zemindeki küçük yazı) | `#8A3C53` |

Tek vurgu rengi kullanılır. Renkler yalnızca `css/style.css` içindeki `:root` bloğunda tanımlıdır.

## Akış

1. **Açılış:** ad, portre, iki proje penceresi
2. **Projeler:** pencereler kaydırdıkça kendi kartlarına yerleşir
3. **Yolculuk:** kaydırdıkça çizilen çizgi (geniş ekranda yatay, telefonda dikey)
4. **Beceriler:** CV ile aynı gruplar; yanında ölçü studio'nun kodu kaydırdıkça kendi ekranını kurar (yalnızca geniş ekranda)
5. **İletişim ve CV:** büyük harfli kapanış; yanında basamakları kod satırı olan sarmal akar. Site kodunun bağlantısı GitHub'ın altındadır

## Beceriler sahnesi

| Taslak | Sonuç |
|---|---|
| Süzülen kod pencereleri | Elendi; bir şey anlatmıyor, listeyle dikkat yarışına giriyor |
| Üç kod penceresinden deste | Elendi; art arda koyu pencereler ağır |
| Koddan ekrana | **Seçildi**; kodun neye dönüştüğünü gösteriyor |

Gösterilen kod gerçektir: ölçü studio, `DashboardSummary.cs`.

## Kapanış

Denenip elenenler: büyüyen renkli panel, portrenin geri dönmesi (tekrar), tek çizgi, yatay kod akışı, düz dökülen satırlar.
**Seçilen:** DNA sarmalı biçiminde akan kod. Satırlar projelerden alıntıdır; hız ayarları `js/iletisim-sahnesi.js` başındadır.

Sayfanın sonundaki `{ başa dön }` bağlantısı sarmalın parantezlerinden gelir. Elenenler: alttan bakan portre, dalga biçiminde ok.

Bölümler arasındaki renk sınırı yumuşaktır; yalnızca açılış ile Projeler arasındaki çizgi kalır, çünkü portre onun arkasından çıkar.

## Hareket kuralları

- Yazılar oynamaz; hareket görsellerde ve çizgidedir.
- Hareket azaltma tercihi açıksa bütün içerik hareketsiz görünür. JavaScript kapalıysa proje kartlarının yerini GitHub profilinin bağlantısı alır.
- Kütüphane ve derleme adımı yoktur.

## Kaçınılacaklar

- Kişisel bilgilerin, orijinal fotoğrafın ve kaynak dosyaların repoya girmesi
- Kalp, süs, yuvarlak hatlı yazı gibi pembeyi "tatlı" gösterecek öğeler
- Kendim anlatamayacağım bir iddia
