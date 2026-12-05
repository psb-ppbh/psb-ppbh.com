export interface LembagaFormal {
  id: string;
  jenjang: string;
  nama: string;
  kepalaSekolah: string;
  deskripsi: string;
  domainUrl?: string;
  jurusan?: string[];
  logoType: 'kemenag' | 'kemendikbud';
}

export interface KomplekAsrama {
  id: number;
  nama: string;
  kategori: 'Putra' | 'Putri' | 'Putra & Putri';
  kriteriaJenjang: string;
}

export interface JadwalSeleksi {
  lembaga: string;
  gelombang1: {
    pendaftaran: string;
    tes: string;
    pengumuman: string;
  };
  gelombang2: {
    pendaftaran: string;
    tes: string;
    pengumuman: string;
  };
}

export const YAYASAN_INFO = {
  nama: "Yayasan Pondok Pesantren Bidayatul Hidayah",
  singkatan: "YPPBH",
  headerTitle: "PSB-YPPBH",
  domainResmi: "psb-yppbh.com",
  domainAdmin: "dash.psb-yppbh.com",
  pendiri: "KH. Moh. Yahdi Mathlab (Alm)",
  ketuaYayasan: "KH. Agus Salim Yahdi",
  tahunBerdiri: 1948,
  pengasuh: ["Kiai Nur Hasan"],
  alamat: "Jl. Pesantren, Mojogeneng, Kec. Jatirejo, Kab. Mojokerto - Kode Pos 61373",
  teleponWA: "081252304644",
  teleponWAFormatted: "0812 5230 4644",
  teleponWA1: "081252304644",
  teleponWA1Formatted: "0812 5230 4644",
  teleponWA2: "081515440717",
  teleponWA2Formatted: "0815 1544 0717",
  emailResmi: "cs@psb-yppbh.com",
  instagram: "@ponpes_bidayatulhidayah",
  instagramUrl: "https://instagram.com/ponpes_bidayatulhidayah",
  jamBuka: "Setiap Hari 07.30 s/d 16.00 WIB (Hari Jum'at LIBUR)",
  tahunAjaran: "2027/2028",
  tglBukaPendaftaran: "01 Maret 2027",
  biayaPendaftaran: "Rp 200.000",
  logoUrl: "/logo-ppbh.png",
  fotoKegiatanUrl: "/foto-kegiatan.webp",
};

export const LEMBAGA_FORMAL: LembagaFormal[] = [
  {
    id: 'ra',
    jenjang: 'RA / TK',
    nama: 'RA Tsamrotut Tufulliyah',
    kepalaSekolah: 'Anik Afidah, S.Ag.',
    deskripsi: 'Pendidikan anak usia dini berbasis pembiasaan akhlaqul karimah, hafalan surat pendek, dan keislaman sejak dini.',
    logoType: 'kemenag',
  },
  {
    id: 'mi',
    jenjang: 'MI',
    nama: 'MI Salafiyah Bidayatul Hidayah',
    kepalaSekolah: 'H. Imron Hamzah, M.Pd.',
    domainUrl: 'https://mi-bidayatulhidayah.sch.id',
    deskripsi: 'Madrasah Ibtidaiyah terpadu gabungan kurikulum kementerian agama dan kurikulum khas pesantren salafiyah.',
    logoType: 'kemenag',
  },
  {
    id: 'mts',
    jenjang: 'MTs',
    nama: 'MTs Salafiyah Bidayatul Hidayah',
    kepalaSekolah: 'Moch. Machim, M.Pd.',
    domainUrl: 'https://mojogenengmtssalafiyah.sch.id',
    deskripsi: 'Madrasah Tsanawiyah unggulan pencetak generasi berprestasi akademis dan kuat dalam pemahaman ilmu agama.',
    logoType: 'kemenag',
  },
  {
    id: 'ma',
    jenjang: 'MA',
    nama: 'MA Bidayatul Hidayah',
    kepalaSekolah: 'Nahar Wibowo, M.Pd.',
    domainUrl: 'https://mabidamojogeneng.sch.id',
    deskripsi: 'Madrasah Aliyah persiapan perguruan tinggi terkemuka dengan basis ilmu keagamaan yang kokoh.',
    logoType: 'kemenag',
  },
  {
    id: 'smk',
    jenjang: 'SMK',
    nama: 'SMK Bidayatul Hidayah',
    kepalaSekolah: 'Achmad Basyro, S.Pd.',
    domainUrl: 'https://smkbidayatulhidayah.sch.id',
    jurusan: ['Desain Komunikasi Visual (DKV)'],
    deskripsi: 'Sekolah Menengah Kejuruan berwawasan teknologi Desain Komunikasi Visual (DKV), multimedia modern, dan kewirausahaan bernuansa pesantren.',
    logoType: 'kemendikbud',
  },
];

export const LEMBAGA_NON_FORMAL = [
  'Madin Tuhfatul Mubtadi\'in',
  'Madrasah Aliyah Diniyah',
  'Unit Roudlotul Qur\'an',
  'Robithoh',
];

export const KOMPLEK_ASRAMA: KomplekAsrama[] = [
  { id: 1, nama: 'Asrama Al Ghozali', kategori: 'Putra', kriteriaJenjang: 'Jenjang MTs ke atas' },
  { id: 2, nama: 'Asrama As Shomadiyah', kategori: 'Putri', kriteriaJenjang: 'Jenjang MTs ke atas' },
  { id: 3, nama: 'Asrama As Syifaiyah', kategori: 'Putra', kriteriaJenjang: 'Jenjang MTs ke atas' },
  { id: 4, nama: 'Asrama Ahlul Quro\'', kategori: 'Putri', kriteriaJenjang: 'Jenjang MI sampai jenjang atas' },
  { id: 5, nama: 'Asrama Al Khodijah', kategori: 'Putri', kriteriaJenjang: 'Jenjang MTs ke atas' },
  { id: 6, nama: 'Asrama Ar Ruhamaiyah Putra', kategori: 'Putra', kriteriaJenjang: 'Jenjang MTs ke atas' },
  { id: 7, nama: 'Asrama Ar Ruhamaiyah Putri', kategori: 'Putri', kriteriaJenjang: 'Jenjang MTs ke atas' },
  { id: 8, nama: 'Asrama Al Mathlabi', kategori: 'Putri', kriteriaJenjang: 'Jenjang MI ke atas' },
  { id: 9, nama: 'Asrama Baitul Qur\'an', kategori: 'Putra', kriteriaJenjang: 'Jenjang MTs ke atas' },
  { id: 10, nama: 'Asrama Darul Qur\'an', kategori: 'Putra', kriteriaJenjang: 'Jenjang MTs ke atas' },
  { id: 11, nama: 'Asrama Al Qurthuby Putra', kategori: 'Putra', kriteriaJenjang: 'Jenjang MI ke atas' },
  { id: 12, nama: 'Asrama Al Qurthuby Putri', kategori: 'Putri', kriteriaJenjang: 'Jenjang MI ke atas' },
  { id: 13, nama: 'Asrama Darus Salam', kategori: 'Putra', kriteriaJenjang: 'Jenjang MTs ke atas' },
  { id: 14, nama: 'Asrama Hidayatus Sibyan', kategori: 'Putra', kriteriaJenjang: 'Khusus Asrama Anak-anak Putra (Hanya MI)' },
  { id: 15, nama: 'Asrama Kanzul Haq', kategori: 'Putri', kriteriaJenjang: 'Jenjang MI ke atas' },
];

export const KEGIATAN_SANTRI = [
  'Ubudiyah & Sholat Berjamaah',
  'Kajian Kitab Kuning Salaf',
  'Tahfidzul Qur\'an 30 Juz',
  'Bahtsul Masa\'il',
  'English Speech & Conversation',
  'Language Class (Arab & Inggris)',
  'Khitobah 3 Bahasa',
  'Muhadatsah & Muhadloroh',
];

export const EKSTRAKURIKULER = [
  'Seni Hadrah Banjari',
  'Jurnalistik & Media',
  'Kaligrafi Islam',
  'Desain Grafis & Multimedia',
  'Kajian Kitab & Falakiyah',
  'Vokal & Tilawatil Qur\'an',
  'Pencak Silat Pagar Nusa',
  'English Club',
  'Seni Qiro\'ah & Pidato',
];

export const SYARAT_PENDAFTARAN = [
  'Membayar Biaya Pendaftaran Rp 200.000',
  'Mengisi Formulir Pendaftaran Siswa Baru (Online / Offline)',
  'Fotocopy Ijazah & SKHUN (3 lembar)',
  'Pas Foto 3x4 Hitam Putih (3 lembar)',
  'Fotocopy Akte Kelahiran (3 lembar)',
  'Fotocopy NISN (3 lembar)',
  'Fotocopy Kartu Keluarga / KK (3 lembar)',
  'Fotocopy KTP Ayah dan Ibu (3 lembar)',
];

export const JADWAL_SELEKSI: JadwalSeleksi[] = [
  {
    lembaga: 'MTs Salafiyah Bidayatul Hidayah',
    gelombang1: {
      pendaftaran: '01 Maret - 12 Juni 2027',
      tes: '13 Juni 2027',
      pengumuman: '14 Juni 2027',
    },
    gelombang2: {
      pendaftaran: '13 Juni - 03 Juli 2027',
      tes: '04 Juli 2027',
      pengumuman: '05 Juli 2027',
    },
  },
  {
    lembaga: 'MA & SMK Bidayatul Hidayah',
    gelombang1: {
      pendaftaran: '01 Maret - 13 Juni 2027',
      tes: '14 Juni 2027',
      pengumuman: '15 Juni 2027',
    },
    gelombang2: {
      pendaftaran: '14 Juni - 04 Juli 2027',
      tes: '05 Juli 2027',
      pengumuman: '06 Juli 2027',
    },
  },
];

export const MATERI_TES = {
  tulis: ['Bahasa Indonesia', 'Matematika', 'Bahasa Inggris'],
  lisan: ['Baca Al-Qur\'an / Jilid', 'Ilmu Pengetahuan Agama (IPA)'],
  ketentuan: [
    'Peserta tes wajib memakai Seragam Pramuka sekolah asal',
    'Tes dilaksanakan pukul 07.00 WIB tepat di Komplek YPPBH Mojogeneng',
    'Biaya pendaftaran yang sudah dibayarkan tidak dapat dikembalikan',
  ],
};

export const LINI_MASA_HISTORY = [
  {
    tahun: '1948',
    badge: 'Awal Pendirian',
    judul: 'Rintisan Oleh KH. Moh. Yahdi Mathlab',
    deskripsi: 'Pondok Pesantren Bidayatul Hidayah didirikan di Desa Mojogeneng, Jatirejo, Mojokerto oleh ulama alim & Hafidh Al-Qur\'an KH. Moh. Yahdi Mathlab.'
  },
  {
    tahun: '1980-an',
    badge: 'Pengembangan Unit',
    judul: 'Pendirian Madrasah & Sekolah Formal',
    deskripsi: 'Pengembangan jenjang pendidikan formal RA, MI Salafiyah, MTs Salafiyah, MA, dan SMK Bidayatul Hidayah untuk memadukan ilmu keagamaan dan keilmuan umum.'
  },
  {
    tahun: '2000-an',
    badge: 'Peluasan Asrama',
    judul: 'Pertumbuhan 15 Komplek Asrama',
    deskripsi: 'Pengembangan fasilitas hunian santri hingga menaungi 15 komplek asrama putra & putri berbasis pesantren.'
  },
  {
    tahun: '2020-an',
    badge: 'Awal Pendirian SMK',
    judul: 'Rintisan Oleh KH. Agus Salim Yahdi',
    deskripsi: 'Pencanangan Pendirian Lembaga SMK DKV. Pengembangan berawal dari amanat para orang tua siswa dan wali santri, serta dukungan seluruh jajaran Yayasan Bidayatul Hidayah hingga pada tahun 2025 SMK DKV resmi mulai beroperasi menyelenggarakan pendidikan Sekolah Menengah Kejuruan .. Alhamdulillah..'
  },
  {
    tahun: '2027',
    badge: 'Era Digital',
    judul: 'Peluncuran PSB Terpadu Single Gateway',
    deskripsi: 'Transformasi layanan informasi & pendaftaran siswa baru secara online terpadu 1 pintu melalui psb-yppbh.com.'
  }
];

export const ARTIKEL_PESANTREN = [
  {
    slug: 'pendaftaran-siswa-baru-2027',
    judul: 'Penerimaan Siswa Baru TP 2027/2028 Resmi Dibuka Murni Sekolah Formal',
    tanggal: '01 Maret 2027',
    kategori: 'Pengumuman',
    ringkasan: 'Yayasan Pondok Pesantren Bidayatul Hidayah Mojogeneng resmi membuka pendaftaran siswa baru online terpadu untuk jenjang RA, MI, MTs, MA, dan SMK.'
  },
  {
    slug: '15-komplek-asrama-ppbh',
    judul: 'Mengenal 15 Komplek Asrama Fasilitas Bermukim Santri YPPBH',
    tanggal: '15 Februari 2027',
    kategori: 'Fasilitas',
    ringkasan: 'Ulasan fasilitas hunian santri putra dan putri di Mojogeneng dengan kriteria jenjang MI hingga MTs/MA/SMK ke atas.'
  }
];
