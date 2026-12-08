export const siteConfig = {
  brandName: 'Mommymo',
  productBrand: 'Momacy MPASI',
  tagline: 'Nutrisi kecil, Cinta yang besar.',
  heroHeadline: 'Temani Perjalanan MPASI Si Kecil dengan Nutrisi Terbaik.',
  heroDescription:
    'Mommymo hadir membantu orang tua memberikan makanan pendamping ASI yang praktis, bergizi, dan penuh cinta untuk setiap tahap tumbuh kembang si kecil.',
  siteUrl: 'https://mommymo.vercel.app',
  githubRepoUrl: 'https://github.com/giriikhsan280305-max/mommymo-website',
  whatsappNumber: '6281325188976',
  whatsappDisplay: '+62 813-2518-8976',
  isWhatsappPlaceholder: false,
  tiktokHandle: '@__mommymo',
  tiktokUrl: 'https://www.tiktok.com/@__mommymo',
  instagramHandle: '@mommymo.id (Placeholder)',
  instagramUrl: 'https://www.tiktok.com/@__mommymo',
  operatingHours: 'Senin – Sabtu, 08.00 – 16.00 WIB ',
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}
