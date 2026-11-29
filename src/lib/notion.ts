import { Client } from '@notionhq/client';

// Helper untuk membaca env baik di Astro (import.meta.env) maupun Node (process.env)
function getEnv(key: string): string {
  // @ts-ignore
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
    // @ts-ignore
    return import.meta.env[key];
  }
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key] as string;
  }
  return '';
}

export function getNotionClient() {
  const token = getEnv('NOTION_TOKEN') || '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';
  return new Client({ auth: token });
}

export const notion = getNotionClient();

/**
 * Tipe Data Artikel Blog
 */
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  status: 'Published' | 'Draft';
  date: string;
  tags: string[];
  excerpt: string;
  coverImage: string;
  readingTime: string;
  author: string;
}

/**
 * Tipe Data Notion Block untuk Render Konten
 */
export interface NotionBlock {
  id: string;
  type: string;
  content: string;
  caption?: string;
  language?: string;
}

/**
 * Fungsi slugify untuk membuat URL ramah SEO, lowercase, bersih, tanpa spasi/simbol aneh
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Ganti spasi dengan tanda dash (-)
    .replace(/[^\w\-]+/g, '') // Hapus karakter non-alfanumerik
    .replace(/\-\-+/g, '-') // Ganti dash beruntun dengan single dash
    .replace(/^-+/, '') // Hapus dash di awal
    .replace(/-+$/, ''); // Hapus dash di akhir
}

/**
 * Menghitung estimasi waktu membaca (rata-rata 200 kata/menit)
 */
export function calculateReadingTime(text: string): string {
  const wordsPerMinute = 200;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} menit baca`;
}

/**
 * Data Artikel Contoh (Fallback) saat Notion API belum dikonfigurasi
 * Memastikan website langsung jalan tanpa error di localhost!
 */
const fallbackPosts: BlogPost[] = [
  {
    id: 'fallback-1',
    title: 'Panduan Lengkap MPASI 6 Bulan Pertama: Menu Bergizi Anti GTM',
    slug: 'panduan-lengkap-mpasi-6-bulan-pertama',
    status: 'Published',
    date: '2026-11-01',
    tags: ['Tips MPASI', 'Asupan Gizi Anak'],
    excerpt: 'Memasuki usia 6 bulan, kebutuhan nutrisi si kecil meningkat. Simak panduan tekstur, jadwal makan, serta tips agar si kecil lahap makan tanpa drama GTM.',
    coverImage: 'https://images.unsplash.com/photo-1594824813583-9b168673f8e6?q=80&w=1200&auto=format&fit=crop',
    readingTime: '4 menit baca',
    author: 'Tim Ahli Gizi Mommymo',
  },
  {
    id: 'fallback-2',
    title: '5 Variasi Makanan Balita Praktis & Lezat dengan Sentuhan Kremesan Gurih',
    slug: '5-variasi-makanan-balita-praktis-dan-lezat',
    status: 'Published',
    date: '2026-11-04',
    tags: ['Variasi Makanan Balita', 'Resep Sehat'],
    excerpt: 'Si kecil mulai bosan dengan menu nasi biasa? Coba 5 kreasi menu balita kaya nutrisi yang dipadukan dengan taburan Kremesan Momacy yang renyah dan bergizi.',
    coverImage: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=1200&auto=format&fit=crop',
    readingTime: '5 menit baca',
    author: 'Bunda Sarah - Mommymo',
  },
  {
    id: 'fallback-3',
    title: 'Pentingnya Asupan Protein & Kalsium untuk Optimalkan Tumbuh Kembang Anak',
    slug: 'pentingnya-asupan-protein-dan-kalsium-anak',
    status: 'Published',
    date: '2026-11-07',
    tags: ['Asupan Gizi Anak', 'Tips MPASI'],
    excerpt: 'Masa emas 1000 hari pertama anak sangat ditentukan oleh kecukupan protein hewani. Kenali sumber protein terbaik dan trik menyajikannya agar anak suka.',
    coverImage: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop',
    readingTime: '3 menit baca',
    author: 'dr. Spesialis Anak Rekan Mommymo',
  },
  {
    id: 'fallback-4',
    title: 'Solusi Jitu Menghadapi Anak GTM (Gerakan Tutup Mulut) Tanpa Emosi',
    slug: 'solusi-jitu-menghadapi-anak-gtm',
    status: 'Published',
    date: '2026-11-08',
    tags: ['Tips MPASI', 'Variasi Makanan Balita'],
    excerpt: 'Drama makan anak bikin bunda stres? Pahami akar penyebab anak menolak makanan dan strategi feeding rules yang ramah anak dengan cita rasa menggugah selera.',
    coverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop',
    readingTime: '6 menit baca',
    author: 'Tim Ahli Gizi Mommymo',
  },
];

const fallbackBlocks: Record<string, NotionBlock[]> = {
  'panduan-lengkap-mpasi-6-bulan-pertama': [
    {
      id: 'b1',
      type: 'heading_2',
      content: 'Kenapa MPASI 6 Bulan Sangat Krusial?',
    },
    {
      id: 'b2',
      type: 'paragraph',
      content: 'Pada usia 6 bulan, cadangan zat besi dan nutrisi dalam ASI mulai menurun, sementara kebutuhan kalori dan mikronutrien si kecil meningkat pesat. Makanan Pendamping ASI (MPASI) menjadi jembatan utama untuk memenuhi kebutuhan ini.',
    },
    {
      id: 'b3',
      type: 'quote',
      content: 'Kunci keberhasilan MPASI bukan hanya sekadar anak kenyang, melainkan pembentukan kebiasaan makan yang sehat, menyenangkan, dan kaya gizi sejak suapan pertama.',
    },
    {
      id: 'b4',
      type: 'heading_3',
      content: 'Komposisi Menu 4 Bintang dalam Semangkuk MPASI',
    },
    {
      id: 'b5',
      type: 'bulleted_list_item',
      content: 'Karbohidrat utama: Beras putih, beras merah, kentang, atau oatmeal halus.',
    },
    {
      id: 'b6',
      type: 'bulleted_list_item',
      content: 'Protein Hewani (Prioritas Utama): Daging ayam kampung, daging sapi, hati ayam, telur, dan ikan kembung.',
    },
    {
      id: 'b7',
      type: 'bulleted_list_item',
      content: 'Lemak Tambahan: Minyak kelapa, butter tanpa garam (unsalted butter), atau santan segar.',
    },
    {
      id: 'b8',
      type: 'bulleted_list_item',
      content: 'Sayur & Buah: Cukup sebagai perkenalan serat dalam porsi kecil.',
    },
    {
      id: 'b9',
      type: 'image',
      content: 'https://images.unsplash.com/photo-1594824813583-9b168673f8e6?q=80&w=1200&auto=format&fit=crop',
      caption: 'Penyajian MPASI bernutrisi seimbang untuk bayi usia 6 bulan',
    },
    {
      id: 'b10',
      type: 'heading_2',
      content: 'Trik Bikin Makan Lebih Lahap dengan Kremesan Momacy',
    },
    {
      id: 'b11',
      type: 'paragraph',
      content: 'Saat si kecil mulai bosan dengan bubur halus dan mulai naik tekstur, menambahkan taburan bertekstur krispi lembut seperti Kremesan Momacy dapat memicu sensorik mengunyah mereka. Dibuat tanpa MSG berlebih dan higienis, sangat cocok untuk menemani bubur atau nasi tim si kecil.',
    },
  ],
  '5-variasi-makanan-balita-praktis-dan-lezat': [
    {
      id: 'b20',
      type: 'heading_2',
      content: 'Variasi Menu Balita: Menjaga Nafsu Makan Tetap Tinggi',
    },
    {
      id: 'b21',
      type: 'paragraph',
      content: 'Balita usia 1-5 tahun sangat eksploratif terhadap rasa dan tekstur makanan. Menu yang monoton seringkali menjadi pemicu utama GTM.',
    },
    {
      id: 'b22',
      type: 'numbered_list_item',
      content: 'Nasi Kepal Salmon Gurih dengan Taburan Kremesan Momacy',
    },
    {
      id: 'b23',
      type: 'numbered_list_item',
      content: 'Sup Ayam Jagung Manis Hangat dengan Telur Puyuh',
    },
    {
      id: 'b24',
      type: 'numbered_list_item',
      content: 'Perkedel Kentang Daging Sapi Cincang',
    },
    {
      id: 'b25',
      type: 'numbered_list_item',
      content: 'Omelet Sayur Keju Lumer',
    },
    {
      id: 'b26',
      type: 'numbered_list_item',
      content: 'Nasi Tim Ayam Kaldu Tulang Sapi (Bone Broth)',
    },
    {
      id: 'b27',
      type: 'image',
      content: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=1200&auto=format&fit=crop',
      caption: 'Variasi menu lezat dan praktis untuk balita tercinta',
    },
  ],
  'pentingnya-asupan-protein-dan-kalsium-anak': [
    {
      id: 'b30',
      type: 'heading_2',
      content: 'Peran Kunci Protein Hewani untuk Cegah Stunting',
    },
    {
      id: 'b31',
      type: 'paragraph',
      content: 'Riset kesehatan menunjukkan bahwa konsumsi protein hewani secara konsisten memiliki korelasi kuat dalam mencegah gagal tumbuh (stunting) pada anak balita.',
    },
    {
      id: 'b32',
      type: 'quote',
      content: 'Asam amino esensial dalam protein hewani lebih mudah diserap oleh pencernaan anak dibandingkan protein nabati.',
    },
  ],
  'solusi-jitu-menghadapi-anak-gtm': [
    {
      id: 'b40',
      type: 'heading_2',
      content: 'Mengenal Penyebab Gerakan Tutup Mulut (GTM)',
    },
    {
      id: 'b41',
      type: 'paragraph',
      content: 'Anak menolak makan biasanya disebabkan oleh: tumbuh gigi, rasa kenyang karena susu di waktu dekat, tekstur yang terlalu kasar atau terlalu cair, atau kelelahan.',
    },
    {
      id: 'b42',
      type: 'heading_3',
      content: 'Langkah Bijak Mengatasi GTM',
    },
    {
      id: 'b43',
      type: 'bulleted_list_item',
      content: 'Buat jadwal makan yang konsisten (maksimal 30 menit per sesi).',
    },
    {
      id: 'b44',
      type: 'bulleted_list_item',
      content: 'Hindari distraksi seperti gadget atau televisi saat jam makan.',
    },
    {
      id: 'b45',
      type: 'bulleted_list_item',
      content: 'Sajikan makanan dengan tampilan menarik dan taburan kriuk lezat seperti Kremesan Momacy.',
    },
  ],
};

/**
 * Mengambil semua artikel yang sudah berstatus 'Published' dari Notion Database
 */
export async function getAllPosts(): Promise<BlogPost[]> {
  const token = getEnv('NOTION_TOKEN') || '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';
  const dbId = getEnv('NOTION_DATABASE_ID') || '425e8681ca3180908f9ce1e495650c60';

  // Jika credential Notion belum ada, gunakan fallback data
  if (!token || !dbId) {
    return fallbackPosts;
  }

  try {
    const client = getNotionClient();
    const response = await client.databases.query({
      database_id: dbId,
      filter: {
        property: 'Status',
        status: {
          equals: 'Selesai',
        },
      },
      sorts: [
        {
          property: 'Tanggal',
          direction: 'descending',
        },
      ],
    });

    if (!response.results || response.results.length === 0) {
      return fallbackPosts;
    }

    const posts: BlogPost[] = response.results.map((page: any) => {
      const props = page.properties;

      // Ambil Title
      const rawTitle = props.Title?.title?.[0]?.plain_text || 'Tanpa Judul';

      // Ambil Slug (jika kosong, generate dari title)
      const rawSlug = props.Slug?.rich_text?.[0]?.plain_text || slugify(rawTitle);

      // Ambil Status
      const status = props.Status?.status?.name || props.Status?.select?.name || 'Published';

      // Ambil Tanggal (support property 'Tanggal' atau 'Date')
      const date = props.Tanggal?.date?.start || props.Date?.date?.start || new Date().toISOString().split('T')[0];

      // Ambil Tags
      const tags = props.Tags?.multi_select?.map((t: any) => t.name) || ['Tips MPASI'];

      // Ambil Excerpt
      const excerpt = props.Excerpt?.rich_text?.[0]?.plain_text || 'Artikel informatif seputar nutrisi dan kesehatan balita persembahan Mommymo.';

      // Ambil Cover Image
      let coverImage = 'https://images.unsplash.com/photo-1594824813583-9b168673f8e6?q=80&w=1200&auto=format&fit=crop';
      if (page.cover) {
        coverImage = page.cover.type === 'external' ? page.cover.external.url : page.cover.file?.url;
      } else if (props.Cover?.files?.[0]) {
        const fileObj = props.Cover.files[0];
        coverImage = fileObj.type === 'external' ? fileObj.external.url : fileObj.file?.url;
      }

      return {
        id: page.id,
        title: rawTitle,
        slug: rawSlug,
        status: status as 'Published' | 'Draft',
        date,
        tags,
        excerpt,
        coverImage,
        readingTime: calculateReadingTime(excerpt + ' ' + rawTitle + ' artikel blog mommymo mpasi gizi anak'),
        author: 'Tim Ahli Gizi Mommymo',
      };
    });

    return posts;
  } catch (error) {
    console.warn('Gagal fetch dari Notion API, beralih ke data fallback:', error);
    return fallbackPosts;
  }
}

/**
 * Mengambil satu artikel berdasarkan slug
 */
export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug || slugify(p.slug) === slugify(slug));
}

/**
 * Mengambil konten blocks dari sebuah halaman Notion
 */
export async function getPostBlocks(pageId: string, slug?: string): Promise<NotionBlock[]> {
  const token = getEnv('NOTION_TOKEN') || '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';
  const dbId = getEnv('NOTION_DATABASE_ID') || '425e8681ca3180908f9ce1e495650c60';

  // Jika pakai fallback
  if (!token || !dbId || pageId.startsWith('fallback-')) {
    if (slug && fallbackBlocks[slug]) {
      return fallbackBlocks[slug];
    }
    return fallbackBlocks['panduan-lengkap-mpasi-6-bulan-pertama'];
  }

  try {
    const client = getNotionClient();
    const blocksResponse = await client.blocks.children.list({
      block_id: pageId,
      page_size: 100,
    });

    const blocks: NotionBlock[] = [];

    for (const block of blocksResponse.results as any[]) {
      const type = block.type;
      let content = '';
      let caption = '';
      let language = '';

      if (type === 'paragraph') {
        content = block.paragraph.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'heading_1') {
        content = block.heading_1.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'heading_2') {
        content = block.heading_2.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'heading_3') {
        content = block.heading_3.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'bulleted_list_item') {
        content = block.bulleted_list_item.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'numbered_list_item') {
        content = block.numbered_list_item.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'quote') {
        content = block.quote.rich_text?.map((t: any) => t.plain_text).join('') || '';
      } else if (type === 'code') {
        content = block.code.rich_text?.map((t: any) => t.plain_text).join('') || '';
        language = block.code.language || '';
      } else if (type === 'image') {
        content = block.image.type === 'external' ? block.image.external.url : block.image.file?.url;
        caption = block.image.caption?.map((t: any) => t.plain_text).join('') || '';
      }

      if (content) {
        blocks.push({
          id: block.id,
          type,
          content,
          caption,
          language,
        });
      }
    }

    return blocks.length > 0 ? blocks : (slug && fallbackBlocks[slug]) || fallbackBlocks['panduan-lengkap-mpasi-6-bulan-pertama'];
  } catch (error) {
    console.warn(`Gagal mengambil block konten untuk pageId: ${pageId}`, error);
    return (slug && fallbackBlocks[slug]) || fallbackBlocks['panduan-lengkap-mpasi-6-bulan-pertama'];
  }
}

/**
 * Mengambil artikel terkait berdasarkan tag yang sama
 */
export async function getRelatedPosts(currentSlug: string, tags: string[], limit = 3): Promise<BlogPost[]> {
  const allPosts = await getAllPosts();
  return allPosts
    .filter((post) => post.slug !== currentSlug)
    .filter((post) => post.tags.some((tag) => tags.includes(tag)))
    .slice(0, limit);
}

