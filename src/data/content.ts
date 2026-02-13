// Data content for SIAP PUBLIK - Indonesian Public Service Portal

export interface MenuItem {
  id: string;
  label: string;
  megaMenu?: MegaMenuCategory[];
}

export interface MegaMenuCategory {
  title: string;
  description?: string;
  links: MegaMenuLink[];
}

export interface MegaMenuLink {
  label: string;
  href: string;
  description?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: 'layanan' | 'kebijakan';
  subcategory: string;
  icon: string;
  popularity: number;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  publishedAt: string;
  views: number;
  category: string;
}

export interface PopularContent {
  id: string;
  title: string;
  category: string;
  views: number;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  priority: 'high' | 'normal';
}

export interface Agenda {
  id: string;
  title: string;
  date: string;
  location: string;
}

export const menuItems: MenuItem[] = [
  { 
    id: 'beranda', 
    label: 'Beranda' 
  },
  {
    id: 'layanan',
    label: 'Layanan Publik',
    megaMenu: [
      {
        title: 'Kependudukan',
        description: 'Layanan administrasi kependudukan',
        links: [
          { label: 'Pembuatan KTP Elektronik', href: '#', description: 'Proses pembuatan dan perpanjangan e-KTP' },
          { label: 'Kartu Keluarga (KK)', href: '#', description: 'Pendaftaran dan perubahan KK' },
          { label: 'Akta Kelahiran', href: '#', description: 'Pengurusan akta kelahiran anak' },
          { label: 'Akta Kematian', href: '#', description: 'Pengurusan dokumen kematian' },
        ],
      },
      {
        title: 'Kesehatan',
        description: 'Layanan kesehatan masyarakat',
        links: [
          { label: 'BPJS Kesehatan', href: '#', description: 'Pendaftaran dan klaim BPJS' },
          { label: 'Imunisasi', href: '#', description: 'Jadwal dan lokasi imunisasi' },
          { label: 'Posyandu', href: '#', description: 'Layanan kesehatan ibu dan anak' },
          { label: 'Rumah Sakit Rujukan', href: '#', description: 'Daftar RS rujukan pemerintah' },
        ],
      },
      {
        title: 'Pendidikan',
        description: 'Layanan pendidikan nasional',
        links: [
          { label: 'Pendaftaran Sekolah', href: '#', description: 'PPDB online semua jenjang' },
          { label: 'Beasiswa', href: '#', description: 'Program beasiswa pemerintah' },
          { label: 'Ijazah & Sertifikat', href: '#', description: 'Legalisasi dokumen pendidikan' },
          { label: 'Kurikulum Merdeka', href: '#', description: 'Informasi kurikulum terbaru' },
        ],
      },
      {
        title: 'Transportasi',
        description: 'Layanan transportasi dan perizinan',
        links: [
          { label: 'SIM & STNK', href: '#', description: 'Perpanjangan dan pembuatan baru' },
          { label: 'Pajak Kendaraan', href: '#', description: 'Pembayaran pajak online' },
          { label: 'Angkutan Umum', href: '#', description: 'Rute dan jadwal transportasi' },
          { label: 'Perizinan Kendaraan', href: '#', description: 'Izin operasional kendaraan' },
        ],
      },
    ],
  },
  {
    id: 'kebijakan',
    label: 'Kebijakan',
    megaMenu: [
      {
        title: 'Ekonomi',
        description: 'Kebijakan ekonomi nasional',
        links: [
          { label: 'UMKM', href: '#', description: 'Program bantuan UMKM' },
          { label: 'Investasi', href: '#', description: 'Kebijakan investasi dalam negeri' },
          { label: 'Ekspor Impor', href: '#', description: 'Regulasi perdagangan' },
        ],
      },
      {
        title: 'Lingkungan',
        description: 'Kebijakan lingkungan hidup',
        links: [
          { label: 'Pengelolaan Sampah', href: '#', description: 'Program pengelolaan limbah' },
          { label: 'Energi Terbarukan', href: '#', description: 'Transisi energi bersih' },
          { label: 'Konservasi', href: '#', description: 'Perlindungan alam' },
        ],
      },
      {
        title: 'Digitalisasi',
        description: 'Transformasi digital nasional',
        links: [
          { label: 'E-Government', href: '#', description: 'Layanan pemerintahan digital' },
          { label: 'Literasi Digital', href: '#', description: 'Program edukasi digital' },
          { label: 'Infrastruktur IT', href: '#', description: 'Pembangunan infrastruktur' },
        ],
      },
      {
        title: 'Sosial',
        description: 'Kebijakan sosial masyarakat',
        links: [
          { label: 'Bantuan Sosial', href: '#', description: 'Program bansos pemerintah' },
          { label: 'Perlindungan Anak', href: '#', description: 'Hak dan perlindungan anak' },
          { label: 'Ketenagakerjaan', href: '#', description: 'Kebijakan tenaga kerja' },
        ],
      },
    ],
  },
  {
    id: 'informasi',
    label: 'Informasi',
    megaMenu: [
      {
        title: 'Berita',
        links: [
          { label: 'Berita Terkini', href: '#' },
          { label: 'Siaran Pers', href: '#' },
          { label: 'Galeri', href: '#' },
        ],
      },
      {
        title: 'Data Publik',
        links: [
          { label: 'Statistik Nasional', href: '#' },
          { label: 'Data Terbuka', href: '#' },
          { label: 'Laporan Tahunan', href: '#' },
        ],
      },
    ],
  },
  {
    id: 'tentang',
    label: 'Tentang Indonesia',
    megaMenu: [
      {
        title: 'Pemerintahan',
        links: [
          { label: 'Struktur Pemerintahan', href: '#' },
          { label: 'Kementerian', href: '#' },
          { label: 'Lembaga Negara', href: '#' },
        ],
      },
      {
        title: 'Wilayah',
        links: [
          { label: 'Provinsi', href: '#' },
          { label: 'Kabupaten/Kota', href: '#' },
          { label: 'Peta Indonesia', href: '#' },
        ],
      },
    ],
  },
];

export const services: Service[] = [
  { id: '1', title: 'Pembuatan KTP Elektronik', description: 'Layanan pembuatan dan perpanjangan Kartu Tanda Penduduk elektronik untuk WNI.', category: 'layanan', subcategory: 'Kependudukan', icon: 'id-card', popularity: 98 },
  { id: '2', title: 'Pendaftaran BPJS Kesehatan', description: 'Daftar sebagai peserta BPJS untuk mendapatkan jaminan kesehatan nasional.', category: 'layanan', subcategory: 'Kesehatan', icon: 'heart', popularity: 95 },
  { id: '3', title: 'PPDB Online', description: 'Pendaftaran Peserta Didik Baru secara online untuk semua jenjang pendidikan.', category: 'layanan', subcategory: 'Pendidikan', icon: 'graduation-cap', popularity: 92 },
  { id: '4', title: 'Perpanjangan SIM', description: 'Layanan perpanjangan Surat Izin Mengemudi secara online.', category: 'layanan', subcategory: 'Transportasi', icon: 'car', popularity: 88 },
  { id: '5', title: 'Kartu Keluarga Digital', description: 'Pengurusan dan perubahan data Kartu Keluarga secara digital.', category: 'layanan', subcategory: 'Kependudukan', icon: 'users', popularity: 85 },
  { id: '6', title: 'Vaksinasi COVID-19', description: 'Informasi dan pendaftaran vaksinasi COVID-19 untuk seluruh masyarakat.', category: 'layanan', subcategory: 'Kesehatan', icon: 'syringe', popularity: 82 },
  { id: '7', title: 'Beasiswa Pendidikan', description: 'Program beasiswa dari pemerintah untuk siswa berprestasi.', category: 'layanan', subcategory: 'Pendidikan', icon: 'award', popularity: 78 },
  { id: '8', title: 'Pajak Kendaraan Online', description: 'Pembayaran pajak kendaraan bermotor secara online.', category: 'layanan', subcategory: 'Transportasi', icon: 'receipt', popularity: 75 },
  { id: '9', title: 'Program Bantuan UMKM', description: 'Kebijakan bantuan modal dan pelatihan untuk pelaku UMKM.', category: 'kebijakan', subcategory: 'Ekonomi', icon: 'store', popularity: 90 },
  { id: '10', title: 'Energi Terbarukan 2025', description: 'Roadmap transisi energi menuju Indonesia berkelanjutan.', category: 'kebijakan', subcategory: 'Lingkungan', icon: 'leaf', popularity: 72 },
  { id: '11', title: 'Digitalisasi Desa', description: 'Program transformasi digital untuk pemerintahan desa.', category: 'kebijakan', subcategory: 'Digitalisasi', icon: 'wifi', popularity: 68 },
  { id: '12', title: 'Bantuan Langsung Tunai', description: 'Program bantuan sosial tunai untuk masyarakat kurang mampu.', category: 'kebijakan', subcategory: 'Sosial', icon: 'hand-coins', popularity: 94 },
];

export const announcements: Announcement[] = [
  { id: '1', title: 'Libur Nasional Hari Raya Waisak 2025', date: '12 Mei 2025', priority: 'high' },
  { id: '2', title: 'Pendaftaran CPNS 2025 Dibuka', date: '1 Juni 2025', priority: 'high' },
  { id: '3', title: 'Pemutakhiran Data NIK untuk DTKS', date: '15 Mei 2025', priority: 'normal' },
];

export const agendas: Agenda[] = [
  { id: '1', title: 'Peringatan Hari Pendidikan Nasional', date: '2 Mei 2025', location: 'Jakarta' },
  { id: '2', title: 'Festival Budaya Nusantara', date: '20 Mei 2025', location: 'Yogyakarta' },
  { id: '3', title: 'Konferensi Digitalisasi Pelayanan Publik', date: '5 Juni 2025', location: 'Bali' },
];

export const popularContent: PopularContent[] = [
  { id: '1', title: 'Cara Mengurus KTP Digital Secara Online', category: 'Kependudukan', views: 152340 },
  { id: '2', title: 'Program Bantuan UMKM 2025', category: 'Ekonomi', views: 128500 },
  { id: '3', title: 'Layanan Kesehatan Gratis BPJS', category: 'Kesehatan', views: 98200 },
  { id: '4', title: 'Jadwal dan Syarat Pendaftaran CPNS', category: 'Ketenagakerjaan', views: 87600 },
  { id: '5', title: 'Cara Bayar Pajak Kendaraan Online', category: 'Transportasi', views: 76400 },
  { id: '6', title: 'Pendaftaran Beasiswa Indonesia Maju', category: 'Pendidikan', views: 65200 },
];

export const newsItems: NewsItem[] = [
  {
    id: '1',
    title: 'Pemerintah Luncurkan Program Digitalisasi 100 Desa',
    excerpt: 'Program ini bertujuan untuk meningkatkan akses layanan publik di pedesaan melalui teknologi digital.',
    image: 'service-center',
    publishedAt: '6 Februari 2025',
    views: 12400,
    category: 'Digitalisasi',
  },
  {
    id: '2',
    title: 'Layanan BPJS Kesehatan Kini Lebih Mudah dengan Aplikasi',
    excerpt: 'Masyarakat kini dapat mengakses berbagai layanan BPJS melalui aplikasi mobile yang telah diperbarui.',
    image: 'healthcare',
    publishedAt: '5 Februari 2025',
    views: 9800,
    category: 'Kesehatan',
  },
  {
    id: '3',
    title: 'Siswa Indonesia Raih Prestasi di Olimpiade Sains Internasional',
    excerpt: 'Tim pelajar Indonesia berhasil membawa pulang 5 medali emas dari kompetisi sains tingkat dunia.',
    image: 'education',
    publishedAt: '4 Februari 2025',
    views: 8500,
    category: 'Pendidikan',
  },
  {
    id: '4',
    title: 'MRT Jakarta Perluas Jangkauan ke Wilayah Timur',
    excerpt: 'Proyek perluasan MRT fase 3 akan menghubungkan lebih banyak wilayah di Jakarta Timur.',
    image: 'transportation',
    publishedAt: '3 Februari 2025',
    views: 7200,
    category: 'Transportasi',
  },
];

export const heroSlides = [
  {
    id: '1',
    title: 'Pelayanan Terpadu untuk Masyarakat Indonesia',
    description: 'Akses ribuan layanan publik dalam satu platform yang mudah dan cepat.',
    image: 'hero-indonesia',
  },
  {
    id: '2',
    title: 'Transformasi Digital Pelayanan Publik',
    description: 'Menuju Indonesia digital dengan layanan yang efisien dan transparan.',
    image: 'service-center',
  },
  {
    id: '3',
    title: 'Bersama Membangun Indonesia Maju',
    description: 'Kolaborasi pemerintah dan masyarakat untuk masa depan yang lebih baik.',
    image: 'education',
  },
];

export const subcategories = {
  layanan: ['Kependudukan', 'Kesehatan', 'Pendidikan', 'Transportasi'],
  kebijakan: ['Ekonomi', 'Lingkungan', 'Digitalisasi', 'Sosial'],
};

// === EDIT HERE: Detail content for new pages ===
// Each key must match the id or route path used in the router.
// Update the paragraphs below to match your real content.

export const serviceDetails: Record<string, string[]> = {
  '1': [
    'Pembuatan KTP Elektronik meliputi pengajuan data kependudukan, verifikasi biodata, dan perekaman biometrik di Dukcapil setempat.',
    'Pemohon diminta menyiapkan dokumen dasar seperti KK dan surat pengantar sesuai ketentuan wilayah, lalu memantau status pengajuan secara berkala.',
  ],
  '2': [
    'Pendaftaran BPJS Kesehatan dilakukan dengan memilih kelas kepesertaan, mengisi data keluarga, dan melengkapi pembayaran iuran awal.',
    'Setelah aktivasi, peserta dapat mengakses layanan fasilitas kesehatan tingkat pertama dan rujukan sesuai prosedur yang berlaku.',
  ],
  '3': [
    'PPDB Online memfasilitasi pendaftaran sekolah melalui jalur zonasi, afirmasi, perpindahan tugas, dan prestasi sesuai jadwal daerah.',
    'Pastikan dokumen seperti kartu keluarga, rapor, dan bukti prestasi diunggah dengan format yang benar sebelum finalisasi.',
  ],
  '4': [
    'Perpanjangan SIM online mencakup verifikasi data, tes kesehatan dan psikologi, serta pembayaran PNBP secara digital.',
    'SIM baru akan diproses dan dikirim sesuai alamat yang terdaftar setelah seluruh tahapan diselesaikan.',
  ],
  '5': [
    'Kartu Keluarga Digital memungkinkan pembaruan data keluarga, penambahan anggota, dan koreksi biodata tanpa antrean panjang.',
    'Dokumen KK dapat diunduh dalam format digital setelah diverifikasi oleh petugas Dukcapil.',
  ],
  '6': [
    'Program Vaksinasi COVID-19 menyediakan jadwal, lokasi, dan pendaftaran daring sesuai kuota fasilitas kesehatan.',
    'Masyarakat dapat memilih lokasi terdekat dan membawa dokumen identitas saat hari pelaksanaan.',
  ],
  '7': [
    'Beasiswa Pendidikan ditujukan bagi siswa berprestasi dengan seleksi administrasi, akademik, dan verifikasi data.',
    'Pendaftar perlu menyiapkan nilai rapor, surat rekomendasi, serta berkas pendukung lainnya.',
  ],
  '8': [
    'Pajak Kendaraan Online memungkinkan pembayaran pajak tahunan melalui kanal e-Samsat atau mitra pembayaran.',
    'STNK dan NIK pemilik kendaraan digunakan untuk validasi sebelum transaksi dilakukan.',
  ],
  '9': [
    'Program Bantuan UMKM memberikan akses permodalan, pelatihan, dan pendampingan untuk pelaku usaha mikro kecil menengah.',
    'Proses seleksi dilakukan berbasis kelayakan usaha, legalitas, dan rencana pengembangan.',
  ],
  '10': [
    'Energi Terbarukan 2025 berfokus pada peningkatan bauran energi bersih melalui proyek PLTS, biomassa, dan hidro.',
    'Kebijakan ini mendorong insentif investasi serta kolaborasi antara pemerintah dan sektor swasta.',
  ],
  '11': [
    'Digitalisasi Desa menghadirkan konektivitas internet, pelatihan literasi digital, dan layanan publik berbasis aplikasi.',
    'Tujuannya meningkatkan efisiensi administrasi desa dan akses informasi bagi warga.',
  ],
  '12': [
    'Bantuan Langsung Tunai ditujukan untuk keluarga rentan dengan mekanisme verifikasi dan penyaluran terjadwal.',
    'Penerima manfaat dapat memantau status pencairan melalui kanal informasi resmi.',
  ],
};

export const popularDetails: Record<string, string[]> = {
  '1': [
    'Panduan ini menjelaskan langkah mengurus KTP Digital mulai dari aktivasi di Dukcapil hingga penggunaan identitas digital.',
    'Disediakan juga tips keamanan data pribadi serta cara mengakses layanan publik dengan KTP Digital.',
  ],
  '2': [
    'Program Bantuan UMKM 2025 menjelaskan skema pendanaan, syarat peserta, dan alur seleksi yang transparan.',
    'Pelaku usaha dianjurkan menyiapkan proposal singkat dan laporan usaha sederhana.',
  ],
  '3': [
    'Layanan Kesehatan Gratis BPJS merinci fasilitas yang dapat diakses, alur rujukan, serta hak dan kewajiban peserta.',
    'Informasi ini membantu peserta memaksimalkan layanan tanpa biaya tambahan.',
  ],
  '4': [
    'Jadwal dan syarat pendaftaran CPNS memuat tahapan seleksi, dokumen wajib, dan tips persiapan berkas.',
    'Pastikan mengikuti jadwal resmi agar tidak tertinggal informasi penting.',
  ],
  '5': [
    'Cara bayar pajak kendaraan online mencakup kanal pembayaran, validasi data, dan konfirmasi transaksi.',
    'Artikel ini juga menjelaskan opsi pembayaran non-tunai yang aman dan cepat.',
  ],
  '6': [
    'Pendaftaran Beasiswa Indonesia Maju berisi informasi persyaratan, tahapan seleksi, dan jadwal pengumuman.',
    'Calon penerima diimbau memeriksa kelengkapan dokumen sebelum mengirim aplikasi.',
  ],
};

export const newsDetails: Record<string, string[]> = {
  '1': [
    'Program Digitalisasi 100 Desa menargetkan penguatan infrastruktur internet dan sistem layanan publik desa.',
    'Pelaksanaan dilakukan bertahap dengan pendampingan teknis agar masyarakat dapat memanfaatkan layanan digital.',
  ],
  '2': [
    'Aplikasi BPJS Kesehatan terbaru menghadirkan fitur antrean online, status kepesertaan, dan informasi rujukan.',
    'Pembaruan ini diharapkan mempercepat akses layanan dan mengurangi waktu tunggu di fasilitas kesehatan.',
  ],
  '3': [
    'Prestasi siswa Indonesia di Olimpiade Sains Internasional menunjukkan peningkatan kualitas pembinaan sains nasional.',
    'Pemerintah berkomitmen memperluas program pembinaan agar lebih banyak siswa berprestasi.',
  ],
  '4': [
    'Perluasan MRT Jakarta ke wilayah timur membuka akses transportasi yang lebih merata bagi warga.',
    'Proyek ini juga diharapkan mengurangi kemacetan dan meningkatkan mobilitas harian.',
  ],
};

export const megaMenuDetails: Record<string, string[]> = {
  '/layanan/kependudukan/pembuatan-ktp-elektronik': [
    'Halaman ini berisi panduan lengkap pembuatan KTP Elektronik, mulai dari syarat, alur pendaftaran, hingga waktu layanan.',
    'Anda dapat melihat dokumen yang dibutuhkan dan mengetahui langkah verifikasi data sebelum perekaman.',
  ],
  '/layanan/kependudukan/kartu-keluarga-kk': [
    'Informasi Kartu Keluarga (KK) mencakup pembuatan baru, perubahan data, dan pembaruan anggota keluarga.',
    'Disediakan ringkasan syarat administrasi serta alur pengajuan yang mudah diikuti.',
  ],
  '/layanan/kependudukan/akta-kelahiran': [
    'Akta Kelahiran diperlukan untuk administrasi kependudukan dan layanan publik lainnya.',
    'Di halaman ini tersedia langkah pengurusan, dokumen pendukung, dan estimasi waktu proses.',
  ],
  '/layanan/kependudukan/akta-kematian': [
    'Akta Kematian digunakan sebagai dokumen resmi untuk pembaruan data keluarga dan keperluan administratif.',
    'Panduan ini menjelaskan prosedur pelaporan dan penerbitan dokumen di Dukcapil.',
  ],
  '/layanan/kesehatan/bpjs-kesehatan': [
    'BPJS Kesehatan memberikan perlindungan layanan kesehatan bagi seluruh peserta.',
    'Halaman ini merangkum pendaftaran, pembayaran iuran, serta alur rujukan layanan.',
  ],
  '/layanan/kesehatan/imunisasi': [
    'Imunisasi rutin membantu menjaga kesehatan anak dan mencegah penyakit menular.',
    'Anda dapat melihat jadwal imunisasi, lokasi layanan, dan persyaratan kunjungan.',
  ],
  '/layanan/kesehatan/posyandu': [
    'Posyandu menyediakan layanan kesehatan ibu dan anak di tingkat komunitas.',
    'Informasi di halaman ini mencakup jadwal posyandu, layanan yang tersedia, dan cara pendaftaran.',
  ],
  '/layanan/kesehatan/rumah-sakit-rujukan': [
    'Rumah sakit rujukan melayani pasien yang membutuhkan perawatan lanjutan.',
    'Halaman ini menampilkan daftar rujukan dan prosedur akses layanan.',
  ],
  '/layanan/pendidikan/pendaftaran-sekolah': [
    'Pendaftaran sekolah mencakup jadwal, jalur penerimaan, dan dokumen pendukung.',
    'Panduan ini membantu orang tua memahami proses PPDB online secara jelas.',
  ],
  '/layanan/pendidikan/beasiswa': [
    'Program beasiswa membantu siswa berprestasi memperoleh dukungan pendidikan.',
    'Di sini tersedia syarat, tahapan seleksi, dan jadwal pendaftaran.',
  ],
  '/layanan/pendidikan/ijazah-sertifikat': [
    'Legalisasi ijazah dan sertifikat diperlukan untuk berbagai keperluan administrasi.',
    'Halaman ini memuat prosedur legalisasi dan dokumen yang harus disiapkan.',
  ],
  '/layanan/pendidikan/kurikulum-merdeka': [
    'Kurikulum Merdeka memberikan fleksibilitas pembelajaran sesuai kebutuhan siswa.',
    'Informasi mencakup struktur kurikulum, tujuan pembelajaran, dan materi pendukung.',
  ],
  '/layanan/transportasi/sim-stnk': [
    'SIM dan STNK diperlukan untuk kendaraan bermotor di jalan raya.',
    'Panduan ini menjelaskan pembuatan baru, perpanjangan, dan layanan online.',
  ],
  '/layanan/transportasi/pajak-kendaraan': [
    'Pajak kendaraan dapat dibayar melalui kanal online untuk memudahkan masyarakat.',
    'Halaman ini berisi langkah pembayaran, validasi data, dan bukti transaksi.',
  ],
  '/layanan/transportasi/angkutan-umum': [
    'Angkutan umum menyediakan opsi transportasi bagi masyarakat di berbagai wilayah.',
    'Informasi mencakup rute, jadwal layanan, dan tarif perkiraan.',
  ],
  '/layanan/transportasi/perizinan-kendaraan': [
    'Perizinan kendaraan diperlukan untuk operasional kendaraan niaga maupun umum.',
    'Halaman ini memuat syarat perizinan dan proses pengajuan.',
  ],
  '/kebijakan/ekonomi/umkm': [
    'Kebijakan UMKM mendukung pertumbuhan usaha mikro melalui pembiayaan dan pendampingan.',
    'Anda dapat melihat program prioritas dan skema bantuan yang tersedia.',
  ],
  '/kebijakan/ekonomi/investasi': [
    'Kebijakan investasi dirancang untuk meningkatkan iklim usaha dan lapangan kerja.',
    'Halaman ini memuat regulasi utama serta insentif yang ditawarkan.',
  ],
  '/kebijakan/ekonomi/ekspor-impor': [
    'Ekspor impor mengikuti regulasi perdagangan untuk menjaga stabilitas pasar.',
    'Informasi ini membantu pelaku usaha memahami prosedur dan ketentuan perdagangan.',
  ],
  '/kebijakan/lingkungan/pengelolaan-sampah': [
    'Pengelolaan sampah berbasis 3R menjadi fokus kebijakan lingkungan hidup.',
    'Halaman ini memuat program pemilahan, daur ulang, dan edukasi masyarakat.',
  ],
  '/kebijakan/lingkungan/energi-terbarukan': [
    'Energi terbarukan mendorong pemanfaatan sumber daya ramah lingkungan.',
    'Kebijakan ini menargetkan peningkatan bauran energi bersih secara bertahap.',
  ],
  '/kebijakan/lingkungan/konservasi': [
    'Konservasi melindungi keanekaragaman hayati dan kawasan penting ekologi.',
    'Informasi mencakup program perlindungan habitat dan rehabilitasi lingkungan.',
  ],
  '/kebijakan/digitalisasi/e-government': [
    'E-Government mempercepat layanan publik melalui sistem digital terpadu.',
    'Halaman ini memuat arah kebijakan dan layanan utama yang tersedia.',
  ],
  '/kebijakan/digitalisasi/literasi-digital': [
    'Literasi digital meningkatkan kemampuan masyarakat menggunakan teknologi secara aman.',
    'Program ini mencakup pelatihan, edukasi keamanan siber, dan penggunaan aplikasi.',
  ],
  '/kebijakan/digitalisasi/infrastruktur-it': [
    'Infrastruktur IT mencakup jaringan, pusat data, dan layanan komputasi pemerintah.',
    'Kebijakan ini menargetkan pemerataan akses digital di seluruh wilayah.',
  ],
  '/kebijakan/sosial/bantuan-sosial': [
    'Bantuan sosial disalurkan untuk keluarga rentan sesuai basis data terpadu.',
    'Halaman ini menjelaskan kriteria penerima dan mekanisme penyaluran.',
  ],
  '/kebijakan/sosial/perlindungan-anak': [
    'Perlindungan anak mencakup kebijakan pencegahan kekerasan dan pemenuhan hak anak.',
    'Informasi ini memuat layanan pelaporan dan program dukungan.',
  ],
  '/kebijakan/sosial/ketenagakerjaan': [
    'Ketenagakerjaan berfokus pada peningkatan kualitas tenaga kerja dan perlindungan hak pekerja.',
    'Halaman ini berisi program pelatihan, sertifikasi, dan penempatan kerja.',
  ],
  '/informasi/berita/berita-terkini': [
    'Berita Terkini menyajikan update terbaru tentang layanan publik dan kebijakan pemerintah.',
    'Anda dapat mengikuti ringkasan informasi penting setiap hari.',
  ],
  '/informasi/berita/siaran-pers': [
    'Siaran Pers memuat pernyataan resmi pemerintah terkait isu strategis.',
    'Halaman ini menyediakan arsip rilis dan materi pendukung.',
  ],
  '/informasi/berita/galeri': [
    'Galeri menampilkan dokumentasi kegiatan pemerintah dan pelayanan publik.',
    'Konten berupa foto dan ringkasan kegiatan utama.',
  ],
  '/informasi/data-publik/statistik-nasional': [
    'Statistik Nasional menyediakan data resmi untuk analisis dan perencanaan.',
    'Halaman ini memuat indikator utama dari berbagai sektor.',
  ],
  '/informasi/data-publik/data-terbuka': [
    'Data Terbuka memungkinkan masyarakat mengakses dataset pemerintah secara transparan.',
    'Di sini Anda dapat menemukan katalog data dan panduan penggunaan.',
  ],
  '/informasi/data-publik/laporan-tahunan': [
    'Laporan Tahunan merangkum capaian program dan kinerja instansi selama satu tahun.',
    'Dokumen tersedia untuk diunduh sebagai referensi publik.',
  ],
  '/tentang/pemerintahan/struktur-pemerintahan': [
    'Struktur Pemerintahan menjelaskan susunan lembaga eksekutif, legislatif, dan yudikatif.',
    'Halaman ini membantu memahami peran masing-masing lembaga negara.',
  ],
  '/tentang/pemerintahan/kementerian': [
    'Kementerian menjalankan fungsi pemerintahan sesuai bidang tugasnya.',
    'Informasi mencakup daftar kementerian dan tugas pokoknya.',
  ],
  '/tentang/pemerintahan/lembaga-negara': [
    'Lembaga Negara berperan dalam menjaga akuntabilitas dan pelayanan publik.',
    'Halaman ini menampilkan ringkasan peran lembaga-lembaga strategis.',
  ],
  '/tentang/wilayah/provinsi': [
    'Provinsi merupakan unit administratif utama di Indonesia.',
    'Halaman ini menyediakan ringkasan informasi wilayah provinsi.',
  ],
  '/tentang/wilayah/kabupaten-kota': [
    'Kabupaten dan kota menjadi pusat layanan publik di tingkat daerah.',
    'Informasi mencakup profil singkat dan peran pemerintah daerah.',
  ],
  '/tentang/wilayah/peta-indonesia': [
    'Peta Indonesia menampilkan gambaran wilayah dan batas administratif.',
    'Halaman ini memberikan akses ke referensi peta nasional.',
  ],
};

export const footerDetails: Record<string, string[]> = {
  '/footer/layanan/kependudukan': [
    'Informasi Kependudukan di footer memuat layanan dasar seperti KK, KTP, dan dokumen pencatatan sipil.',
    'Gunakan halaman ini sebagai pintasan untuk memahami alur layanan terkait kependudukan.',
  ],
  '/footer/layanan/kesehatan': [
    'Bagian Kesehatan berisi ringkasan layanan publik yang terkait fasilitas dan program kesehatan.',
    'Konten dapat diperluas dengan tautan layanan kesehatan sesuai kebutuhan daerah.',
  ],
  '/footer/layanan/pendidikan': [
    'Bagian Pendidikan menampilkan informasi layanan pendidikan seperti pendaftaran dan beasiswa.',
    'Halaman ini membantu pengguna menemukan program prioritas di sektor pendidikan.',
  ],
  '/footer/layanan/transportasi': [
    'Bagian Transportasi memuat layanan terkait SIM, STNK, pajak kendaraan, dan rute angkutan.',
    'Silakan lengkapi dengan informasi layanan transportasi lokal.',
  ],
  '/footer/kebijakan/ekonomi': [
    'Kebijakan Ekonomi mencakup program penguatan ekonomi nasional dan dukungan usaha.',
    'Di sini dapat ditambahkan ringkasan regulasi dan program prioritas.',
  ],
  '/footer/kebijakan/lingkungan': [
    'Kebijakan Lingkungan menyoroti program pelestarian dan pengelolaan sumber daya alam.',
    'Konten dapat diisi dengan program dan target lingkungan terbaru.',
  ],
  '/footer/kebijakan/digitalisasi': [
    'Kebijakan Digitalisasi mendorong transformasi layanan publik berbasis teknologi.',
    'Bagian ini dapat memuat roadmap dan inisiatif digital pemerintah.',
  ],
  '/footer/kebijakan/sosial': [
    'Kebijakan Sosial berfokus pada perlindungan masyarakat dan penanggulangan kerentanan.',
    'Tambahkan informasi program sosial yang aktif di wilayah Anda.',
  ],
  '/footer/informasi/berita-terkini': [
    'Berita Terkini di footer menjadi akses cepat untuk informasi terbaru.',
    'Halaman ini dapat menampilkan ringkasan berita pilihan.',
  ],
  '/footer/informasi/data-publik': [
    'Data Publik memuat statistik dan dataset terbuka yang dapat diakses masyarakat.',
    'Tambahkan tautan ke portal data yang relevan.',
  ],
  '/footer/informasi/pengumuman': [
    'Pengumuman berisi informasi resmi terkait layanan publik dan agenda penting.',
    'Gunakan halaman ini untuk menyampaikan informasi terbaru kepada masyarakat.',
  ],
  '/footer/informasi/faq': [
    'FAQ berisi jawaban atas pertanyaan umum terkait layanan dan kebijakan.',
    'Silakan lengkapi dengan pertanyaan yang sering diajukan pengguna.',
  ],
};
