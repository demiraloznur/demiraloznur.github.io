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
      'Hayali bir spor salonu için 3D tanıtım sitesi. Sayfayı kaydırdıkça dumbbell parçalarına ayrılıyor; program sayfaları, ders saatleri ve üç adımlı üyelik akışı var.',
    tech: 'JavaScript, Three.js, GSAP, Blender',
    gorsel: 'shadow-and-bones',
    alt: 'Shadow and Bones Gym sitesinin açılışı: siyah zeminde 3D bir dumbbell ve yanında “Ağırlığı sen seç” başlığı',
    linkler: [
      { metin: 'Siteyi aç', url: 'https://demiraloznur.github.io/shadow-and-bones-gym/' },
      { metin: 'Kodu gör', url: 'https://github.com/demiraloznur/shadow-and-bones-gym' },
    ],
  },
];
