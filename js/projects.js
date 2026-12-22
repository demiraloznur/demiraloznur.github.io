// Yeni proje eklemek için bu diziye bir kayıt ekle.
// gorsel ve linkler isteğe bağlıdır. İlk iki görselli proje açılışta süzülen pencerelerdir.
export const projects = [
  {
    id: 'olcu-studio',
    title: 'ölçü studio',
    description:
      'Okul ödevimden geliştirdiğim müşteri ve proje takip paneli. Rol tabanlı yetki, güvenli şifre saklama, arama ve filtre; 48 otomatik test.',
    tech: 'C#, ASP.NET Core MVC, SQL Server',
    gorsel: 'olcu-studio',
    alt: 'ölçü studio panelinin özet sayfası: proje sayıları, aşamalara göre dağılım ve yaklaşan tarihler',
    linkler: [{ metin: 'Kodu gör', url: 'https://github.com/demiraloznur/olcu-studio-panel' }],
  },
  {
    id: 'shadow-and-bones',
    title: 'Shadow and Bones Gym',
    description:
      'Hayali bir spor salonu için kaydırmaya bağlı animasyonlarla tek sayfalık tanıtım sitesi. Mobil uyumlu, hareket azaltma ve kontrast kontrollü.',
    tech: 'JavaScript, GSAP, Lenis',
    gorsel: 'shadow-and-bones',
    alt: 'Shadow and Bones Gym sitesinin açılışı: karanlık bir salon fotoğrafı üzerinde “Güç burada başlar” başlığı',
    linkler: [
      { metin: 'Siteyi aç', url: 'https://demiraloznur.github.io/shadow-and-bones-gym/' },
      { metin: 'Kodu gör', url: 'https://github.com/demiraloznur/shadow-and-bones-gym' },
    ],
  },
];
