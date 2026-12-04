import { Bike, Droplets, Fish, Footprints, HandHeart, Leaf, Mountain, Recycle, School, Sprout, Store, TreePine, Users, Waves, type LucideIcon } from "lucide-react";

type Kartu = { Icon: LucideIcon; judul: string; isi: string };
export type DetailProgram = {
  kutipan: string;
  artiKutipan: string;
  judulAlasan: string;
  alasan: Kartu[];
  judulFokus: string;
  fokus: { nama: string; sub: string; peran: string }[];
  judulAlur: string;
  alur: { judul: string; isi: string }[];
  bawa: string[];
  catatanBawa: string;
  jalur: Kartu[];
};

export const DETAIL_PROGRAM: Record<string, DetailProgram> = {
  "raksa-leuweung": {
    kutipan: "Leuweung ruksak, cai beak, manusa balangsak.",
    artiKutipan: "Hutan rusak, air habis, manusia sengsara — pepatah Sunda tentang hulu.",
    judulAlasan: "Kenapa hulu Garut penting",
    alasan: [
      { Icon: Droplets, judul: "Menjaga mata air", isi: "Akar pohon menahan air hujan agar meresap dan mengalir pelan ke Cimanuk." },
      { Icon: Mountain, judul: "Menahan longsor", isi: "Tutupan pohon di lereng mengikat tanah saat musim hujan." },
      { Icon: Sprout, judul: "Ekonomi petani", isi: "Pohon buah penaung memberi hasil tanpa membuka lahan baru." },
    ],
    judulFokus: "Bibit yang kami tanam",
    fokus: [
      { nama: "Rasamala", sub: "Altingia excelsa", peran: "Pohon asli hutan pegunungan Jawa Barat, tajuk tinggi peneduh hulu." },
      { nama: "Puspa", sub: "Schima wallichii", peran: "Tahan lahan kritis dan membantu memulihkan tanah terbuka." },
      { nama: "Alpukat", sub: "Persea americana", peran: "Pohon buah penaung yang dirawat petani dan memberi hasil panen." },
    ],
    judulAlur: "Satu hari di lereng",
    alur: [
      { judul: "Kumpul & arahan", isi: "Perkenalan lokasi, keselamatan, dan cara tanam bersama pendamping petani." },
      { judul: "Gali & tanam", isi: "Lubang tanam, bibit, dan ajir bambu dipasang berkelompok." },
      { judul: "Tandai & data", isi: "Titik pohon dicatat dan diberi tanda adopsi untuk pemantauan." },
      { judul: "Rawat bersama", isi: "Petani lokal merawat bibit; kabar pertumbuhan dibagikan ke mitra." },
    ],
    bawa: ["Sepatu yang nyaman untuk tanah lereng", "Topi, jas hujan, dan baju ganti", "Botol minum isi ulang", "Bekal tanpa kemasan sekali pakai"],
    catatanBawa: "Bibit, ajir, dan alat tanam disiapkan tim di lokasi.",
    jalur: [
      { Icon: TreePine, judul: "Relawan tanam", isi: "Ikut turun langsung di kegiatan penanaman berikutnya." },
      { Icon: Sprout, judul: "Adopsi pohon", isi: "Perorangan, keluarga, atau kelas mengadopsi pohon dengan tanda nama." },
      { Icon: Mountain, judul: "Mitra & CSR", isi: "Perusahaan atau komunitas mendukung satu kawasan tanam bersama." },
    ],
  },
  "raksa-cai": {
    kutipan: "Cai téh hirup.",
    artiKutipan: "Air adalah kehidupan — sungai dan situ yang bersih menghidupi kampung di sepanjang alirannya.",
    judulAlasan: "Kenapa sungai & situ perlu dijaga",
    alasan: [
      { Icon: Droplets, judul: "Sumber air warga", isi: "Cimanuk dan anak sungainya mengairi sawah dan kebutuhan rumah tangga." },
      { Icon: Waves, judul: "Mencegah banjir", isi: "Aliran yang bebas sampah dan tanah yang menyerap air mengurangi genangan." },
      { Icon: Fish, judul: "Rumah ikan & satwa", isi: "Air jernih dan tepian hijau menjadi tempat hidup ikan dan burung air." },
    ],
    judulFokus: "Yang kami kerjakan",
    fokus: [
      { nama: "Bersih bantaran", sub: "Sungai & situ", peran: "Mengangkat sampah dari tepian dan aliran, lalu dipilah untuk didaur ulang." },
      { nama: "Lubang biopori", sub: "Resapan air", peran: "Lubang resapan di permukiman agar air hujan masuk ke tanah, bukan ke selokan." },
      { nama: "Edukasi bantaran", sub: "Warga & anak", peran: "Ajakan berhenti membuang sampah ke sungai lewat cerita dan permainan." },
    ],
    judulAlur: "Satu pagi di bantaran",
    alur: [
      { judul: "Kumpul & arahan", isi: "Pembagian kelompok, titik kerja, dan aturan keselamatan di dekat air." },
      { judul: "Sisir tepian", isi: "Sampah diangkat dari bantaran dengan penjepit dan karung guna ulang." },
      { judul: "Pilah & timbang", isi: "Sampah dipisahkan per jenis; yang bisa didaur ulang dibawa ke Jual Sampah." },
      { judul: "Buat biopori", isi: "Warga dan relawan membuat lubang resapan di sekitar permukiman." },
    ],
    bawa: ["Sepatu bot atau sandal gunung", "Baju lengan panjang yang boleh kotor", "Botol minum isi ulang", "Baju ganti"],
    catatanBawa: "Sarung tangan, penjepit, karung, dan alat biopori disiapkan tim.",
    jalur: [
      { Icon: HandHeart, judul: "Relawan bantaran", isi: "Ikut kegiatan bersih sungai atau situ berikutnya." },
      { Icon: Users, judul: "Komunitas & RW", isi: "Ajukan bantaran di lingkunganmu untuk aksi bersama warga." },
      { Icon: Waves, judul: "Mitra & CSR", isi: "Dukung satu segmen sungai agar dirawat secara berkala." },
    ],
  },
  "raksa-basisir": {
    kutipan: "Laut lain tempat runtah.",
    artiKutipan: "Laut bukan tempat sampah — pesisir selatan Garut dijaga bersama warga dan pengunjung.",
    judulAlasan: "Kenapa pesisir selatan perlu dijaga",
    alasan: [
      { Icon: Waves, judul: "Pantai tetap indah", isi: "Santolo, Sayang Heulang, dan Rancabuaya menjadi tujuan wisata warga dan tamu." },
      { Icon: Fish, judul: "Laut sehat", isi: "Plastik yang terbawa ombak membahayakan ikan, penyu, dan biota laut." },
      { Icon: Store, judul: "Nafkah nelayan", isi: "Pesisir bersih menjaga hasil tangkapan dan usaha wisata warga." },
    ],
    judulFokus: "Yang kami kerjakan",
    fokus: [
      { nama: "Sisir pantai", sub: "Bersih pesisir", peran: "Menyusuri garis pantai dan mengangkat sampah kiriman ombak." },
      { nama: "Pilah plastik", sub: "Daur ulang", peran: "Plastik dari pantai dipilah agar bisa didaur ulang, bukan dibakar." },
      { nama: "Vegetasi pantai", sub: "Penahan abrasi", peran: "Menanam tanaman pantai bersama pemuda pesisir untuk menahan pasir." },
    ],
    judulAlur: "Satu pagi di pesisir",
    alur: [
      { judul: "Kumpul & arahan", isi: "Pembagian jalur pantai dan aturan aman saat dekat ombak." },
      { judul: "Sisir garis pantai", isi: "Kelompok menyusuri pantai dan mengangkat sampah." },
      { judul: "Pilah bersama", isi: "Sampah dipisahkan per jenis; plastik daur ulang dikumpulkan." },
      { judul: "Tanam & berbagi", isi: "Penanaman vegetasi pantai dan obrolan bersama warga pesisir." },
    ],
    bawa: ["Topi dan tabir surya", "Sandal yang aman di pasir dan karang", "Botol minum isi ulang", "Baju ganti"],
    catatanBawa: "Karung guna ulang, penjepit, dan sarung tangan disiapkan tim.",
    jalur: [
      { Icon: HandHeart, judul: "Relawan pesisir", isi: "Ikut aksi bersih pantai berikutnya di pesisir selatan." },
      { Icon: Users, judul: "Pengelola wisata", isi: "Ajak pengunjung pantai ikut menjaga kebersihan bersama." },
      { Icon: Waves, judul: "Mitra & CSR", isi: "Dukung aksi pesisir dan penanaman vegetasi pantai." },
    ],
  },
  "raksa-runtah": {
    kutipan: "Runtah dipilah, jadi berkah.",
    artiKutipan: "Sampah yang dipilah punya nilai — dari pasar, sekolah, sampai acara publik.",
    judulAlasan: "Kenapa memilah dari sumbernya",
    alasan: [
      { Icon: Recycle, judul: "Bisa didaur ulang", isi: "Sampah bersih dan terpilah bisa diolah kembali, bukan berakhir di TPA." },
      { Icon: Leaf, judul: "Organik jadi kompos", isi: "Sisa sayur dan makanan bisa menjadi pupuk untuk kebun warga." },
      { Icon: Store, judul: "Bernilai ekonomi", isi: "Sampah terpilah bisa dijual lewat menu Jual Sampah Raksa Bumi." },
    ],
    judulFokus: "Tiga alur pilah",
    fokus: [
      { nama: "Organik", sub: "Sisa makanan & daun", peran: "Diolah menjadi kompos untuk kebun sekolah dan warga." },
      { nama: "Daur ulang", sub: "Plastik, kertas, logam, kaca", peran: "Dikumpulkan bersih dan kering lalu disalurkan ke pendaur ulang." },
      { nama: "Residu", sub: "Sisa yang tak bisa diolah", peran: "Dipisahkan agar tidak mencemari sampah yang bisa didaur ulang." },
    ],
    judulAlur: "Satu acara minim sampah",
    alur: [
      { judul: "Pasang stasiun pilah", isi: "Tempat sampah tiga alur dipasang di titik ramai." },
      { judul: "Dampingi pengunjung", isi: "Relawan membantu pengunjung membuang sampah ke alur yang benar." },
      { judul: "Tukar plastik", isi: "Plastik terpilah bisa ditukar dengan bibit pohon." },
      { judul: "Salurkan", isi: "Sampah terpilah dikirim ke pengomposan dan pendaur ulang." },
    ],
    bawa: ["Semangat mengajak orang lain", "Botol minum isi ulang", "Pakaian nyaman untuk berdiri lama", "Tas belanja guna ulang"],
    catatanBawa: "Tempat sampah pilah, papan edukasi, dan sarung tangan disiapkan tim.",
    jalur: [
      { Icon: HandHeart, judul: "Relawan pilah", isi: "Jadi pendamping di stasiun pilah pada acara berikutnya." },
      { Icon: School, judul: "Sekolah & pasar", isi: "Ajukan program pilah sampah di sekolah atau pasar." },
      { Icon: Store, judul: "Penyelenggara acara", isi: "Jadikan acaramu minim sampah bersama Raksa Bumi." },
    ],
  },
  "jejak-plogging": {
    kutipan: "Leumpang bari mungut.",
    artiKutipan: "Berjalan sambil memungut sampah — olahraga yang sekaligus merawat jalur wisata Garut.",
    judulAlasan: "Kenapa plogging",
    alasan: [
      { Icon: Footprints, judul: "Sehat bersama", isi: "Jalan santai di udara segar sambil bergerak, jongkok, dan memungut." },
      { Icon: Mountain, judul: "Jalur wisata bersih", isi: "Rute wisata yang bersih membuat pengunjung betah dan kembali lagi." },
      { Icon: Users, judul: "Seru dan mudah", isi: "Cocok untuk keluarga, komunitas lari, dan rombongan kantor." },
    ],
    judulFokus: "Gaya plogging",
    fokus: [
      { nama: "Jalan santai", sub: "Keluarga & pemula", peran: "Rute ringan dengan banyak berhenti untuk memungut sampah." },
      { nama: "Lari pagi", sub: "Komunitas lari", peran: "Lari ringan sambil membawa kantong pungut di jalur kota." },
      { nama: "Gowes bersih", sub: "Komunitas sepeda", peran: "Menyusuri jalur wisata dengan titik berhenti untuk memungut." },
    ],
    judulAlur: "Satu pagi plogging",
    alur: [
      { judul: "Pemanasan", isi: "Peregangan bersama dan pembagian kantong pungut." },
      { judul: "Jalan & pungut", isi: "Menyusuri rute sambil memungut sampah di kiri-kanan jalur." },
      { judul: "Pilah di titik akhir", isi: "Hasil pungutan dipilah dan yang bisa didaur ulang dikumpulkan." },
      { judul: "Rehat bersama", isi: "Minum, foto bersama, dan berbagi cerita jalur." },
    ],
    bawa: ["Sepatu olahraga", "Topi dan tabir surya", "Botol minum isi ulang", "Handuk kecil"],
    catatanBawa: "Kantong pungut, penjepit, dan sarung tangan disiapkan tim.",
    jalur: [
      { Icon: Footprints, judul: "Ikut plogging", isi: "Daftar untuk jadwal plogging berikutnya." },
      { Icon: Bike, judul: "Komunitas olahraga", isi: "Ajak komunitas lari atau sepedamu plogging bersama." },
      { Icon: Users, judul: "Kantor & CSR", isi: "Jadikan plogging kegiatan kebersamaan tim yang berdampak." },
    ],
  },
};
