export interface MegaMenuLink {
  label: string
  href: string
  description?: string
}

export interface MegaMenuCategory {
  title: string
  description?: string
  links: MegaMenuLink[]
}

export interface MenuItem {
  id: string
  label: string
  href?: string
  megaMenu?: MegaMenuCategory[]
}

export const menuItems: MenuItem[] = [
  {
    id: 'beranda',
    label: 'Beranda',
    href: '/',
  },
  {
    id: 'layanan',
    label: 'Layanan Publik',
    megaMenu: [
      {
        title: 'Kependudukan',
        description: 'Layanan administrasi kependudukan',
        links: [
          {
            label: 'Pembuatan KTP Elektronik',
            href: '/layanan/kependudukan/pembuatan-ktp-elektronik',
            description: 'Proses pembuatan dan perpanjangan e-KTP',
          },
          {
            label: 'Kartu Keluarga (KK)',
            href: '/layanan/kependudukan/kartu-keluarga-kk',
            description: 'Pendaftaran dan perubahan KK',
          },
          {
            label: 'Akta Kelahiran',
            href: '/layanan/kependudukan/akta-kelahiran',
            description: 'Pengurusan akta kelahiran anak',
          },
          {
            label: 'Akta Kematian',
            href: '/layanan/kependudukan/akta-kematian',
            description: 'Pengurusan dokumen kematian',
          },
        ],
      },
      {
        title: 'Kesehatan',
        description: 'Layanan kesehatan masyarakat',
        links: [
          {
            label: 'BPJS Kesehatan',
            href: '/layanan/kesehatan/bpjs-kesehatan',
            description: 'Pendaftaran dan klaim BPJS',
          },
          {
            label: 'Imunisasi',
            href: '/layanan/kesehatan/imunisasi',
            description: 'Jadwal dan lokasi imunisasi',
          },
          {
            label: 'Posyandu',
            href: '/layanan/kesehatan/posyandu',
            description: 'Layanan kesehatan ibu dan anak',
          },
          {
            label: 'Rumah Sakit Rujukan',
            href: '/layanan/kesehatan/rumah-sakit-rujukan',
            description: 'Daftar RS rujukan pemerintah',
          },
        ],
      },
      {
        title: 'Pendidikan',
        description: 'Layanan pendidikan nasional',
        links: [
          {
            label: 'Pendaftaran Sekolah',
            href: '/layanan/pendidikan/pendaftaran-sekolah',
            description: 'PPDB online semua jenjang',
          },
          {
            label: 'Beasiswa',
            href: '/layanan/pendidikan/beasiswa',
            description: 'Program beasiswa pemerintah',
          },
          {
            label: 'Ijazah & Sertifikat',
            href: '/layanan/pendidikan/ijazah-sertifikat',
            description: 'Legalisasi dokumen pendidikan',
          },
          {
            label: 'Kurikulum Merdeka',
            href: '/layanan/pendidikan/kurikulum-merdeka',
            description: 'Informasi kurikulum terbaru',
          },
        ],
      },
      {
        title: 'Transportasi',
        description: 'Layanan transportasi dan perizinan',
        links: [
          {
            label: 'SIM & STNK',
            href: '/layanan/transportasi/sim-stnk',
            description: 'Perpanjangan dan pembuatan baru',
          },
          {
            label: 'Pajak Kendaraan',
            href: '/layanan/transportasi/pajak-kendaraan',
            description: 'Pembayaran pajak online',
          },
          {
            label: 'Angkutan Umum',
            href: '/layanan/transportasi/angkutan-umum',
            description: 'Rute dan jadwal transportasi',
          },
          {
            label: 'Perizinan Kendaraan',
            href: '/layanan/transportasi/perizinan-kendaraan',
            description: 'Izin operasional kendaraan',
          },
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
          {
            label: 'UMKM',
            href: '/kebijakan/ekonomi/umkm',
            description: 'Program bantuan UMKM',
          },
          {
            label: 'Investasi',
            href: '/kebijakan/ekonomi/investasi',
            description: 'Kebijakan investasi dalam negeri',
          },
          {
            label: 'Ekspor Impor',
            href: '/kebijakan/ekonomi/ekspor-impor',
            description: 'Regulasi perdagangan',
          },
        ],
      },
      {
        title: 'Lingkungan',
        description: 'Kebijakan lingkungan hidup',
        links: [
          {
            label: 'Pengelolaan Sampah',
            href: '/kebijakan/lingkungan/pengelolaan-sampah',
            description: 'Program pengelolaan limbah',
          },
          {
            label: 'Energi Terbarukan',
            href: '/kebijakan/lingkungan/energi-terbarukan',
            description: 'Transisi energi bersih',
          },
          {
            label: 'Konservasi',
            href: '/kebijakan/lingkungan/konservasi',
            description: 'Perlindungan alam',
          },
        ],
      },
      {
        title: 'Digitalisasi',
        description: 'Transformasi digital nasional',
        links: [
          {
            label: 'E-Government',
            href: '/kebijakan/digitalisasi/e-government',
            description: 'Layanan pemerintahan digital',
          },
          {
            label: 'Literasi Digital',
            href: '/kebijakan/digitalisasi/literasi-digital',
            description: 'Program edukasi digital',
          },
          {
            label: 'Infrastruktur IT',
            href: '/kebijakan/digitalisasi/infrastruktur-it',
            description: 'Pembangunan infrastruktur',
          },
        ],
      },
      {
        title: 'Sosial',
        description: 'Kebijakan sosial masyarakat',
        links: [
          {
            label: 'Bantuan Sosial',
            href: '/kebijakan/sosial/bantuan-sosial',
            description: 'Program bansos pemerintah',
          },
          {
            label: 'Perlindungan Anak',
            href: '/kebijakan/sosial/perlindungan-anak',
            description: 'Hak dan perlindungan anak',
          },
          {
            label: 'Ketenagakerjaan',
            href: '/kebijakan/sosial/ketenagakerjaan',
            description: 'Kebijakan tenaga kerja',
          },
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
          {
            label: 'Berita Terkini',
            href: '/informasi/berita/berita-terkini',
          },
          {
            label: 'Siaran Pers',
            href: '/informasi/berita/siaran-pers',
          },
          {
            label: 'Galeri',
            href: '/informasi/berita/galeri',
          },
        ],
      },
      {
        title: 'Data Publik',
        links: [
          {
            label: 'Statistik Nasional',
            href: '/informasi/data-publik/statistik-nasional',
          },
          {
            label: 'Data Terbuka',
            href: '/informasi/data-publik/data-terbuka',
          },
          {
            label: 'Laporan Tahunan',
            href: '/informasi/data-publik/laporan-tahunan',
          },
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
          {
            label: 'Struktur Pemerintahan',
            href: '/tentang/pemerintahan/struktur-pemerintahan',
          },
          {
            label: 'Kementerian',
            href: '/tentang/pemerintahan/kementerian',
          },
          {
            label: 'Lembaga Negara',
            href: '/tentang/pemerintahan/lembaga-negara',
          },
        ],
      },
      {
        title: 'Wilayah',
        links: [
          {
            label: 'Provinsi',
            href: '/tentang/wilayah/provinsi',
          },
          {
            label: 'Kabupaten/Kota',
            href: '/tentang/wilayah/kabupaten-kota',
          },
          {
            label: 'Peta Indonesia',
            href: '/tentang/wilayah/peta-indonesia',
          },
        ],
      },
    ],
  },
]
