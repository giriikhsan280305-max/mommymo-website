import type { BlogCategory, BlogPost, NotionBlock } from '../types';

export const blogCategories: BlogCategory[] = [
  'Edukasi MPASI',
  'Resep MPASI',
  'Nutrisi Bayi',
  'Tekstur Makanan',
  'Jadwal Makan',
  'Keamanan Pangan',
  'Tips Parenting',
];

export const demoArticles: BlogPost[] = [
  {
    id: 'demo-1',
    title: 'Panduan Lengkap Memulai MPASI 6 Bulan Pertama yang Aman & Bergizi',
    slug: 'panduan-lengkap-memulai-mpasi-6-bulan-pertama',
    status: 'Published',
    date: '2026-11-28',
    updatedDate: '2026-12-01',
    category: 'Edukasi MPASI',
    tags: ['Edukasi MPASI', 'Nutrisi Bayi'],
    excerpt:
      'Kenali tanda bayi siap MPASI, prinsip menu lengkap 4 komponen, serta cara membangun suasana makan positif sejak suapan pertama.',
    coverImage:
      'https://images.unsplash.com/photo-1594824813583-9b168673f8e6?q=80&w=1200&auto=format&fit=crop',
    readingTime: '5 menit baca',
    author: 'Tim Edukasi Mommymo',
  },
  {
    id: 'demo-2',
    title: '3 Resep MPASI Praktis Tinggi Protein untuk Ibu Bekerja',
    slug: 'resep-mpasi-praktis-tinggi-protein-ibu-bekerja',
    status: 'Published',
    date: '2026-11-25',
    updatedDate: '2026-11-29',
    category: 'Resep MPASI',
    tags: ['Resep MPASI', 'Nutrisi Bayi'],
    excerpt:
      'Sibuk bekerja bukan halangan menyajikan MPASI bergizi. Simak 3 resep praktis berbasis ikan salmon, daging sapi, dan ayam kampung.',
    coverImage:
      'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=1200&auto=format&fit=crop',
    readingTime: '6 menit baca',
    author: 'Tim Dapur Momacy',
  },
  {
    id: 'demo-3',
    title: 'Mengenal Pentingnya Zat Besi, Protein Hewani & Lemak Tambahan pada Bayi',
    slug: 'pentingnya-zat-besi-protein-hewani-lemak-tambahan',
    status: 'Published',
    date: '2026-11-22',
    updatedDate: '2026-11-24',
    category: 'Nutrisi Bayi',
    tags: ['Nutrisi Bayi', 'Edukasi MPASI'],
    excerpt:
      'Mengapa protein hewani dan lemak tambahan menjadi prioritas di masa MPASI? Pelajari peran masing-masing zat gizi dalam tumbuh kembang bayi.',
    coverImage:
      'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop',
    readingTime: '5 menit baca',
    author: 'Tim Edukasi Mommymo',
  },
  {
    id: 'demo-4',
    title: 'Tahapan Tekstur MPASI Usia 6–12 Bulan: Kapan Harus Naik Tekstur?',
    slug: 'tahapan-tekstur-mpasi-6-sampai-12-bulan',
    status: 'Published',
    date: '2026-11-18',
    updatedDate: '2026-11-20',
    category: 'Tekstur Makanan',
    tags: ['Tekstur Makanan', 'Edukasi MPASI'],
    excerpt:
      'Jangan terlambat menaikkan tekstur MPASI! Pelajari transisi dari bubur saring halus, makanan cincang, hingga finger food sesuai usia.',
    coverImage:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop',
    readingTime: '4 menit baca',
    author: 'Tim Edukasi Mommymo',
  },
  {
    id: 'demo-5',
    title: 'Menyusun Jadwal Makan Bayi 6–12 Bulan & Penerapan Feeding Rules',
    slug: 'menyusun-jadwal-makan-bayi-dan-feeding-rules',
    status: 'Published',
    date: '2026-11-14',
    updatedDate: '2026-11-16',
    category: 'Jadwal Makan',
    tags: ['Jadwal Makan', 'Tips Parenting'],
    excerpt:
      'Atur jarak antara jam minum ASI dan jam makan utama agar bayi merasa lapar di waktu yang tepat dan makan lebih lahap.',
    coverImage:
      'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop',
    readingTime: '4 menit baca',
    author: 'Tim Edukasi Mommymo',
  },
  {
    id: 'demo-6',
    title: 'Panduan Keamanan Pangan MPASI: Cara Memasak, Menyimpan & Menghangatkan',
    slug: 'panduan-keamanan-pangan-memasak-menyimpan-mpasi',
    status: 'Published',
    date: '2026-11-10',
    updatedDate: '2026-11-12',
    category: 'Keamanan Pangan',
    tags: ['Keamanan Pangan', 'Edukasi MPASI'],
    excerpt:
      'Cara higienis menyiapkan MPASI di rumah, aturan suhu penyimpanan di freezer, serta batas waktu makanan di suhu ruang.',
    coverImage:
      'https://images.unsplash.com/photo-1594824813583-9b168673f8e6?q=80&w=1200&auto=format&fit=crop',
    readingTime: '5 menit baca',
    author: 'Tim Dapur Momacy',
  },
  {
    id: 'demo-7',
    title: 'Menghadapi Bayi Gerakan Tutup Mulut (GTM) dengan Tenang dan Penuh Empati',
    slug: 'menghadapi-bayi-gtm-dengan-tenang-dan-empati',
    status: 'Published',
    date: '2026-11-05',
    updatedDate: '2026-11-08',
    category: 'Tips Parenting',
    tags: ['Tips Parenting', 'Jadwal Makan'],
    excerpt:
      'GTM sering membuat orang tua cemas. Pahami penyebab umum anak menolak makan dan langkah lembut membangun kembali semangat makannya.',
    coverImage:
      'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop',
    readingTime: '6 menit baca',
    author: 'Tim Edukasi Mommymo',
  },
];

export const demoArticleBlocks: Record<string, NotionBlock[]> = {
  'panduan-lengkap-memulai-mpasi-6-bulan-pertama': [
    {
      id: 'a1-1',
      type: 'heading_2',
      content: 'Tanda Kesiapan Bayi Memulai MPASI',
    },
    {
      id: 'a1-2',
      type: 'paragraph',
      content:
        'Memasuki usia 6 bulan (180 hari), kebutuhan energi dan mikronutrien seperti zat besi meningkat sehingga ASI saja tidak lagi mencukupi. Sebelum menyuapkan makanan pertama, pastikan si kecil sudah menunjukkan tanda kesiapan fisik yang jelas.',
    },
    {
      id: 'a1-3',
      type: 'bulleted_list_item',
      content: 'Kepala sudah tegak stabil dan dapat duduk dengan sedikit sandaran atau kursi makan bayi.',
    },
    {
      id: 'a1-4',
      type: 'bulleted_list_item',
      content: 'Refleks menjulurkan lidah (extrusion reflex) mulai berkurang sehingga makanan tidak terus didorong keluar.',
    },
    {
      id: 'a1-5',
      type: 'bulleted_list_item',
      content: 'Menunjukkan ketertarikan saat melihat orang tua makan dan membuka mulut ketika didekati sendok.',
    },
    {
      id: 'a1-6',
      type: 'heading_2',
      content: 'Prinsip Menu Lengkap MPASI Seimbang',
    },
    {
      id: 'a1-7',
      type: 'paragraph',
      content:
        'Sejak hari pertama MPASI, bayi dianjurkan langsung mengenal menu lengkap yang mengandung karbohidrat, protein hewani, sedikit sayur atau buah, serta lemak tambahan. Memberikan menu tunggal terlalu lama berisiko membuat bayi kekurangan zat gizi mikro.',
    },
    {
      id: 'a1-8',
      type: 'quote',
      content:
        'Nutrisi kecil di setiap sendoknya adalah fondasi besar bagi kesehatan dan rasa aman si kecil saat mengenal dunia rasa.',
    },
    {
      id: 'a1-9',
      type: 'heading_3',
      content: 'Contoh Porsi Awal di Usia 6 Bulan',
    },
    {
      id: 'a1-10',
      type: 'numbered_list_item',
      content: 'Mulai dengan 2–3 sendok makan per sesi makan, diberikan 2 kali sehari.',
    },
    {
      id: 'a1-11',
      type: 'numbered_list_item',
      content: 'Tingkatkan porsi secara bertahap sesuai sinyal lapar dan kenyang bayi hingga mencapai sekitar setengah mangkuk (125 ml).',
    },
    {
      id: 'a1-12',
      type: 'numbered_list_item',
      content: 'Perkenalkan satu per satu bahan pangan berpotensi alergen (telur, ikan, susu) sambil mengamati reaksi selama 2–3 hari.',
    },
    {
      id: 'a1-13',
      type: 'heading_2',
      content: 'Membangun Suasana Makan Tanpa Tekanan',
    },
    {
      id: 'a1-14',
      type: 'paragraph',
      content:
        'Hindari memaksa, menakut-nakuti, atau menyalakan gawai agar anak mau makan. Ajak si kecil duduk di kursi makan, lakukan kontak mata, dan biarkan ia mengeksplorasi tekstur dengan sendok maupun tangannya sendiri.',
    },
  ],
  'resep-mpasi-praktis-tinggi-protein-ibu-bekerja': [
    {
      id: 'a2-1',
      type: 'heading_2',
      content: 'Strategi Menyiapkan MPASI untuk Ibu Bekerja',
    },
    {
      id: 'a2-2',
      type: 'paragraph',
      content:
        'Bagi ibu bekerja, manajemen waktu di pagi hari menjadi kunci utama. Anda dapat menyiapkan bahan protein yang sudah dicuci bersih per porsi di freezer atau memilih menu siap kukus seperti Momacy MPASI untuk hari-hari sibuk.',
    },
    {
      id: 'a2-3',
      type: 'heading_2',
      content: 'Resep 1: Puree Salmon Labu Kuning (6+ Bulan)',
    },
    {
      id: 'a2-4',
      type: 'bulleted_list_item',
      content: 'Bahan: 40 g fillet salmon tanpa duri, 50 g labu kuning potong dadu, 2 sdm nasi putih, 1 sdt olive oil.',
    },
    {
      id: 'a2-5',
      type: 'bulleted_list_item',
      content: 'Cara buat: Kukus salmon dan labu hingga empuk (±12 menit), haluskan bersama nasi hangat dengan saringan kawat, lalu aduk bersama olive oil.',
    },
    {
      id: 'a2-6',
      type: 'heading_2',
      content: 'Resep 2: Tim Daging Sapi Wortel Keju (8+ Bulan)',
    },
    {
      id: 'a2-7',
      type: 'bulleted_list_item',
      content: 'Bahan: 45 g daging sapi giling, 3 sdm beras, 30 g wortel parut, 1 potong keju cheddar, 1 sdt unsalted butter.',
    },
    {
      id: 'a2-8',
      type: 'bulleted_list_item',
      content: 'Cara buat: Tumis bawang putih dengan butter, masukkan daging sapi hingga berubah warna, lalu masak bersama beras, air kaldu, dan wortel hingga menjadi tim lembek. Tambahkan keju sebelum diangkat.',
    },
    {
      id: 'a2-9',
      type: 'heading_2',
      content: 'Resep 3: Stick Perkedel Ikan Kembung (9+ Bulan)',
    },
    {
      id: 'a2-10',
      type: 'paragraph',
      content:
        'Campurkan 100 g kentang kukus halus, 50 g daging ikan kembung kukus suwir bebas duri, 1 butir telur kocok, dan irisan daun bawang. Bentuk memanjang seukuran jari lalu panggang di teflon anti lengket hingga matang kecokelatan.',
    },
  ],
  'pentingnya-zat-besi-protein-hewani-lemak-tambahan': [
    {
      id: 'a3-1',
      type: 'heading_2',
      content: 'Mengapa Protein Hewani Menjadi Prioritas Utama?',
    },
    {
      id: 'a3-2',
      type: 'paragraph',
      content:
        'Protein hewani mengandung asam amino esensial lengkap yang jauh lebih mudah diserap tubuh bayi dibandingkan protein nabati. Kecukupan protein hewani setiap hari mendukung pertumbuhan massa otot, sistem kekebalan tubuh, dan perkembangan otak.',
    },
    {
      id: 'a3-3',
      type: 'heading_2',
      content: 'Peran Zat Besi di Masa Emas Bayi',
    },
    {
      id: 'a3-4',
      type: 'paragraph',
      content:
        'Cadangan zat besi bawaan lahir mulai menipis saat bayi berusia sekitar 6 bulan. Kekurangan zat besi dapat memengaruhi konsentrasi, daya tahan tubuh, dan pertumbuhan si kecil. Sumber zat besi heme terbaik berasal dari hati ayam, daging sapi merah, dan ikan.',
    },
    {
      id: 'a3-5',
      type: 'heading_2',
      content: 'Jangan Lupakan Lemak Tambahan',
    },
    {
      id: 'a3-6',
      type: 'bulleted_list_item',
      content: 'Lemak menyumbang kalori padat agar berat badan bayi naik sesuai kurva pertumbuhan.',
    },
    {
      id: 'a3-7',
      type: 'bulleted_list_item',
      content: 'Membantu penyerapan vitamin larut lemak seperti vitamin A, D, E, dan K.',
    },
    {
      id: 'a3-8',
      type: 'bulleted_list_item',
      content: 'Pilihan sehat: minyak zaitun (EVOO), mentega tawar (unsalted butter), santan segar, minyak kelapa murni, dan minyak kanola.',
    },
  ],
  'tahapan-tekstur-mpasi-6-sampai-12-bulan': [
    {
      id: 'a4-1',
      type: 'heading_2',
      content: 'Mengapa Tekstur Harus Dinaikkan Secara Bertahap?',
    },
    {
      id: 'a4-2',
      type: 'paragraph',
      content:
        'Mengunyah bukan hanya soal menelan makanan, melainkan latihan penting bagi otot rahang, lidah, dan koordinasi mulut yang kelak berpengaruh pada kemampuan bicara anak. Terlalu lama memberi makanan cair dapat membuat bayi sulit beradaptasi dengan makanan padat.',
    },
    {
      id: 'a4-3',
      type: 'heading_3',
      content: 'Usia 6–8 Bulan: Halus dan Kental (Puree / Mashed)',
    },
    {
      id: 'a4-4',
      type: 'paragraph',
      content:
        'Makanan disaring atau dilumatkan hingga teksturnya kental dan tidak langsung jatuh tumpah saat sendok dimiringkan. Hindari menambahkan air terlalu banyak agar kepadatan kalori tidak berkurang.',
    },
    {
      id: 'a4-5',
      type: 'heading_3',
      content: 'Usia 9–11 Bulan: Cincang Halus hingga Kasar & Finger Food',
    },
    {
      id: 'a4-6',
      type: 'paragraph',
      content:
        'Bayi mulai menggerakkan rahang ke samping untuk mengunyah dengan gusi. Berikan nasi tim lembek, lauk cincang, serta camilan finger food seukuran genggaman yang mudah lumer di mulut.',
    },
    {
      id: 'a4-7',
      type: 'heading_3',
      content: 'Usia 12+ Bulan: Makanan Keluarga',
    },
    {
      id: 'a4-8',
      type: 'paragraph',
      content:
        'Anak sudah dapat menikmati menu keluarga yang dipotong kecil seukuran gigitan, dengan bumbu ringan dan tidak terlalu pedas atau asin.',
    },
  ],
  'menyusun-jadwal-makan-bayi-dan-feeding-rules': [
    {
      id: 'a5-1',
      type: 'heading_2',
      content: 'Prinsip Dasar Feeding Rules',
    },
    {
      id: 'a5-2',
      type: 'paragraph',
      content:
        'Aturan makan (feeding rules) membantu bayi mengenali rasa lapar dan kenyang secara alami. Terapkan jadwal makan yang teratur setiap hari agar tubuh anak membentuk ritme pencernaan yang sehat.',
    },
    {
      id: 'a5-3',
      type: 'bulleted_list_item',
      content: 'Terjadwal: 3 kali makan utama dan 2 kali selingan/snack (untuk usia 8–9 bulan ke atas), serta beri jeda 2–3 jam tanpa susu atau camilan sebelum jam makan utama.',
    },
    {
      id: 'a5-4',
      type: 'bulleted_list_item',
      content: 'Lingkungan netral: makan di meja makan tanpa TV, HP, atau mainan yang mengalihkan fokus.',
    },
    {
      id: 'a5-5',
      type: 'bulleted_list_item',
      content: 'Durasi maksimal 30 menit: bila dalam 10–15 menit bayi terus menolak dan tidak ada tanda lapar, akhiri sesi makan dengan tenang tanpa memaksa.',
    },
    {
      id: 'a5-6',
      type: 'heading_2',
      content: 'Contoh Jadwal Harian Bayi 8 Bulan',
    },
    {
      id: 'a5-7',
      type: 'numbered_list_item',
      content: '06.00 — ASI / Susu pagi',
    },
    {
      id: 'a5-8',
      type: 'numbered_list_item',
      content: '08.00 — Sarapan MPASI utama',
    },
    {
      id: 'a5-9',
      type: 'numbered_list_item',
      content: '10.00 — Snack pagi (buah lunak atau finger food)',
    },
    {
      id: 'a5-10',
      type: 'numbered_list_item',
      content: '12.30 — Makan siang MPASI utama',
    },
    {
      id: 'a5-11',
      type: 'numbered_list_item',
      content: '15.00 — ASI / Snack sore',
    },
    {
      id: 'a5-12',
      type: 'numbered_list_item',
      content: '17.30 — Makan malam MPASI utama',
    },
  ],
  'panduan-keamanan-pangan-memasak-menyimpan-mpasi': [
    {
      id: 'a6-1',
      type: 'heading_2',
      content: 'Kebersihan Sebelum dan Selama Memasak',
    },
    {
      id: 'a6-2',
      type: 'paragraph',
      content:
        'Sistem pencernaan bayi masih sangat sensitif terhadap kontaminasi bakteri. Pastikan seluruh peralatan masak, talenan, wadah saji, dan tangan pengolah dicuci bersih dengan air mengalir dan sabun sebelum mulai menyiapkan MPASI.',
    },
    {
      id: 'a6-3',
      type: 'bulleted_list_item',
      content: 'Pisahkan talenan untuk bahan mentah (daging/ikan) dan bahan matang atau buah.',
    },
    {
      id: 'a6-4',
      type: 'bulleted_list_item',
      content: 'Masak daging, ayam, ikan, dan telur hingga matang sempurna.',
    },
    {
      id: 'a6-5',
      type: 'heading_2',
      content: 'Aturan Penyimpanan dan Penghangatan',
    },
    {
      id: 'a6-6',
      type: 'paragraph',
      content:
        'Jika menyiapkan MPASI dalam beberapa porsi, bagi langsung ke wadah kecil seukuran satu kali makan agar tidak perlu menghangatkan seluruh stok berulang kali.',
    },
    {
      id: 'a6-7',
      type: 'quote',
      content:
        'Makanan MPASI yang sudah dihangatkan dan tersisa setelah disentuh sendok bayi sebaiknya tidak disimpan atau dihangatkan kembali.',
    },
  ],
  'menghadapi-bayi-gtm-dengan-tenang-dan-empati': [
    {
      id: 'a7-1',
      type: 'heading_2',
      content: 'Memahami Akar Penyebab Anak GTM',
    },
    {
      id: 'a7-2',
      type: 'paragraph',
      content:
        'Gerakan Tutup Mulut (GTM) bukanlah bentuk pembangkangan bayi, melainkan cara bayi berkomunikasi bahwa ada sesuatu yang tidak nyaman baginya—mulai dari tumbuh gigi, belum lapar karena baru minum susu, bosan tekstur, atau kondisi tubuh kurang fit.',
    },
    {
      id: 'a7-3',
      type: 'heading_2',
      content: 'Langkah Lembut Mengatasi Fase GTM',
    },
    {
      id: 'a7-4',
      type: 'bulleted_list_item',
      content: 'Evaluasi jadwal minum susu: pastikan tidak terlalu dekat dengan jam makan utama.',
    },
    {
      id: 'a7-5',
      type: 'bulleted_list_item',
      content: 'Variasikan suhu, warna, dan tekstur makanan—misalnya menaburkan kremesan gurih atau mengganti bentuk finger food.',
    },
    {
      id: 'a7-6',
      type: 'bulleted_list_item',
      content: 'Jaga emosi orang tua tetap tenang karena bayi sangat peka merasakan ketegangan saat makan.',
    },
    {
      id: 'a7-7',
      type: 'heading_2',
      content: 'Kapan Perlu Berkonsultasi ke Dokter?',
    },
    {
      id: 'a7-8',
      type: 'paragraph',
      content:
        'Bila GTM berlangsung lebih dari 2 minggu disertai penurunan berat badan, demam, atau anak tampak lemas, segera konsultasikan dengan dokter spesialis anak untuk evaluasi lebih lanjut.',
    },
  ],
};
