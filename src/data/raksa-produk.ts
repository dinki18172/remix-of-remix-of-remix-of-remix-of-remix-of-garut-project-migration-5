import { NEMPO_WA_URL } from "@/lib/contact";
import fotoTas from "@/assets/raksa-produk-tas.webp";
import fotoPot from "@/assets/raksa-produk-pot.webp";
import fotoBuku from "@/assets/raksa-produk-buku.webp";
import fotoTatakan from "@/assets/raksa-produk-tatakan.webp";
import fotoKursi from "@/assets/raksa-produk-kursi.webp";
import fotoKompos from "@/assets/raksa-produk-kompos.webp";

export type BahanProduk = { nama: string; takaran: string };

export type ProdukDaurUlang = {
  id: string;
  nama: string;
  bahan: string;
  ringkas: string;
  foto: string;
  fotoAlt: string;
  hargaRp: number | null;
  /** Bahan penyusun produk; takaran adalah gambaran, bukan janji stok. */
  komposisi: BahanProduk[];
  /** Langkah pembuatan, dipakai sebagai materi edukasi. */
  proses: string[];
  /** Penjelasan singkat mengapa produk ini layak dipilah. */
  edukasi: string;
  /** Fakta "tahu tidak" yang bisa dibagikan warga. */
  fakta: string;
};

/** Produk contoh; harga null berarti belum ditetapkan pemilik dan ditanyakan lewat WhatsApp. */
export const PRODUK_DAUR_ULANG: ProdukDaurUlang[] = [
  {
    id: "tas-anyaman",
    nama: "Tas Kopi — Saku Bumi",
    bahan: "Bungkus kopi saset",
    ringkas: "Anyaman warna-warni untuk teman ke pasar atau membawa bekal. Ide hadiah dengan cerita tentang kehidupan kedua kemasan kopi.",
    foto: fotoTas,
    fotoAlt: "Tas anyaman warna-warni dari bungkus kopi saset bekas",
    hargaRp: null,
    komposisi: [
      { nama: "Bungkus kopi saset bekas", takaran: "± 40 lembar" },
      { nama: "Benang nilon", takaran: "1 gulung kecil" },
      { nama: "Kain furing bekas", takaran: "1 potong" },
      { nama: "Resleting dari tas lama", takaran: "1 buah" },
    ],
    proses: [
      "Saset dikumpulkan, dibuang ampasnya, lalu dicuci dan dijemur sampai benar-benar kering.",
      "Setiap saset disetrika di antara kertas agar pipih dan mudah dianyam.",
      "Saset dianyam menjadi lembaran, kemudian dijahit dengan furing dan resleting.",
    ],
    edukasi: "Bungkus kopi saset terbuat dari lapisan plastik dan aluminium yang sulit dipisahkan, sehingga hampir selalu berakhir di tempat pembuangan. Menganyamnya berarti memberi umur kedua pada kemasan yang tidak diterima jalur daur ulang biasa.",
    fakta: "Saset kopi tidak masuk bank sampah karena lapisannya campuran; kumpulkan dan keringkan supaya bisa diolah jadi anyaman.",
  },
  {
    id: "pot-botol",
    nama: "Pot Mini — Kebun Jendela",
    bahan: "Botol plastik PET",
    ringkas: "Botol bekas menjadi rumah kecil untuk sukulen dan bibit. Pilihan ceria untuk sudut meja, ambang jendela, atau hadiah pencinta tanaman.",
    foto: fotoPot,
    fotoAlt: "Tiga pot tanaman kecil dari potongan botol plastik bekas berisi sukulen",
    hargaRp: null,
    komposisi: [
      { nama: "Botol plastik PET 600 ml", takaran: "1–2 buah" },
      { nama: "Kerikil kecil", takaran: "1 genggam" },
      { nama: "Cat bebas timbal", takaran: "sedikit" },
      { nama: "Tali rami", takaran: "± 30 cm" },
    ],
    proses: [
      "Botol dicuci, label dan lemnya dilepas, lalu dipotong sesuai tinggi yang diinginkan.",
      "Potongan bawah dilubangi kecil-kerikil sebagai jalan air agar akar tidak busuk.",
      "Permukaan dicat atau dibiarkan bening, kemudian digantung dengan tali rami.",
    ],
    edukasi: "Botol PET adalah salah satu plastik yang paling bernilai di bank sampah, tetapi pakai ulang lebih dulu menghemat energi daur ulang. Pot botol juga mengajak warga memisahkan botol dari sampah campuran sebelum dibuang.",
    fakta: "Botol PET bisa diolah berkali-kali menjadi serat dan botol baru — asalkan tidak tercampur sampah basah.",
  },
  {
    id: "buku-kertas",
    nama: "Jurnal — Lembar Kedua",
    bahan: "Kertas & kardus bekas",
    ringkas: "Jurnal bersampul tekstur serat dan aksen daun kering. Tempat menyimpan sketsa, catatan harian, dan ide yang layak tumbuh.",
    foto: fotoBuku,
    fotoAlt: "Buku catatan bersampul kertas daur ulang dengan hiasan daun kering",
    hargaRp: null,
    komposisi: [
      { nama: "Kertas HVS bekas satu sisi", takaran: "± 60 lembar" },
      { nama: "Kardus bekas", takaran: "2 potong" },
      { nama: "Kain perca atau pita", takaran: "1 potong kecil" },
      { nama: "Lem kertas", takaran: "secukupnya" },
    ],
    proses: [
      "Kertas bekas dikumpulkan yang masih kosong satu sisinya, lalu dipotong seragam.",
      "Lembaran ditumpuk dan dijahit atau dilem di bagian punggung.",
      "Sampul dibuat dari kardus yang dibungkus kertas serat dan dihias daun kering.",
    ],
    edukasi: "Serat kertas hanya bisa didaur ulang beberapa kali sebelum memendek dan tidak kuat lagi. Memakai ulang sisi yang masih kosong adalah langkah paling hemat, dan memisahkan kertas dari sampah basah membuatnya tetap layak diolah.",
    fakta: "Satu ton kertas daur ulang diperkirakan menyelamatkan sekitar 17 pohon — jadi tiap halaman kedua berarti.",
  },
  {
    id: "tatakan-tutup-botol",
    nama: "Tatakan — Konfeti Bumi",
    bahan: "Tutup botol plastik",
    ringkas: "Bintik warna dari tutup botol memberi karakter pada meja kopi. Konsep set empat tatakan; isi paket dikonfirmasi saat pemesanan.",
    foto: fotoTatakan,
    fotoAlt: "Empat tatakan gelas bulat bermotif bintik warna dari tutup botol plastik",
    hargaRp: null,
    komposisi: [
      { nama: "Tutup botol plastik assorted", takaran: "± 60 buah" },
      { nama: "Benang nilon tebal", takaran: "2 meter" },
      { nama: "Alas kain perca", takaran: "4 lingkaran" },
    ],
    proses: [
      "Tutup botol dipilah menurut warna dan dibersihkan dari sisa minuman.",
      "Setiap tutup dilubangi kecil, lalu dirangkai rapat menjadi lingkatan padat.",
      "Lingkatan dijahit di atas alas kain perca agar tidak bergeser di meja.",
    ],
    edukasi: "Tutup botol biasanya terpisah dari botolan, ukurannya kecil, dan sering lolos dari mesin sortir sehingga tersangkut di laut dan selokan. Memisahkannya sejak di rumah membuat satu bahan kecil itu tidak hilang.",
    fakta: "Tutup botol plastik sering lebih kecil dari lubang mesin sortir; kumpulkan sendiri, jangan campur dengan botolnya.",
  },
  {
    id: "kursi-ecobrick",
    nama: "Bangku Mini — Pojok Bumi",
    bahan: "Botol berisi plastik kemasan",
    ringkas: "Konsep bangku ecobrick dengan bantalan kain perca untuk sudut kreatif. Ukuran, kekuatan, dan kesesuaian pemakaian perlu dikonfirmasi tim sebelum dibeli.",
    foto: fotoKursi,
    fotoAlt: "Kursi kecil dari rangkaian botol ecobrick dengan bantalan kain",
    hargaRp: null,
    komposisi: [
      { nama: "Botol PET 1,5 liter", takaran: "± 30 buah" },
      { nama: "Plastik kemasan bersih & kering", takaran: "sekitar 2 kg" },
      { nama: "Kain perca untuk bantalan", takaran: "2 potong" },
      { nama: "Tali atau cable tie", takaran: "± 20 buah" },
    ],
    proses: [
      "Plastik kemasan dicuci, dikeringkan, lalu digunting kecil agar mudah dipadatkan.",
      "Isi dimasukkan sedikit demi sedikit dan ditumbuk sampai botol benar-benar keras.",
      "Botol-botol dirangkai menjadi dudukan, lalu diberi bantalan kain perca.",
    ],
    edukasi: "Ecobrick menampung plastik yang tidak diterima bank sampah, seperti bungkus berlapis dan styrofoam tipis. Kuncinya plastik harus bersih dan kering agar tidak membusuk di dalam botol, dan kepadatan menentukan kekuatannya.",
    fakta: "Ecobrick tidak terurai, jadi isinya tidak boleh sampah basah; botol yang lembap akan berbau dan mudah penyok.",
  },
  {
    id: "kompos",
    nama: "Kompos — Pulang ke Tanah",
    bahan: "Sisa dapur & daun kering",
    ringkas: "Olahan organik untuk melengkapi kebun rumahan. Tanyakan kematangan kompos, ukuran kemasan, dan cara penggunaan yang sesuai dengan tanaman Anda.",
    foto: fotoKompos,
    fotoAlt: "Kantong kertas berisi kompos gelap dengan sekop kayu kecil",
    hargaRp: null,
    komposisi: [
      { nama: "Sisa sayur dan buah", takaran: "bagian hijau" },
      { nama: "Daun kering & serbuk kayu", takaran: "bagian cokelat" },
      { nama: "Tanah dan sekam", takaran: "sedikit" },
    ],
    proses: [
      "Sisa dapur dipotong kecil, lalu dicampur bagian hijau dan bagian cokelat.",
      "Tumpukan dibalik setiap beberapa hari dan dijaga tetap lembap, bukan becek.",
      "Setelah matang dan berwarna gelap, kompos diayak lalu dikemas.",
    ],
    edukasi: "Sampah organik adalah bagian terbesar dari timbunan rumah tangga. Saat tertimbun tanpa udara, ia menghasilkan gas metana; dipisah dan dikomposkan, sampah ini kembali menjadi tanah alih-alih menjadi emisi.",
    fakta: "Satu timbunan sampah organik yang tertutup rapat menghasilkan bau dan air lindi — kompos menghindari keduanya.",
  },
];

export function labelHargaProduk(hargaRp: number | null) {
  return hargaRp === null ? "Harga via WhatsApp" : `Rp ${hargaRp.toLocaleString("id-ID")}`;
}

/** Bahan penyusun dirangkai jadi satu baris pendek untuk kartu. */
export function ringkasKomposisi(produk: Pick<ProdukDaurUlang, "komposisi">) {
  return produk.komposisi.map((b) => b.nama).join(" · ");
}

export function beliProdukWaUrl(produk: Pick<ProdukDaurUlang, "nama" | "hargaRp">, jumlah: number) {
  const banyak = Math.min(99, Math.max(1, Math.floor(jumlah) || 1));
  const text = [
    "Halo Raksa Bumi Garut, saya ingin membeli produk daur ulang:",
    `- Produk: ${produk.nama}`,
    `- Jumlah: ${banyak}`,
    produk.hargaRp === null ? "Mohon info harga dan ketersediaannya." : `- Harga tertera: ${labelHargaProduk(produk.hargaRp)} per buah. Mohon info ketersediaannya.`,
  ].join("\n");
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(text)}`;
}

export function tanyaEdukasiWaUrl(produk: Pick<ProdukDaurUlang, "nama">) {
  const text = [
    "Halo Raksa Bumi Garut, saya ingin belajar membuat produk daur ulang:",
    `- Produk: ${produk.nama}`,
    "Boleh dibagikan bahan, alat, dan langkah pembuatannya?",
  ].join("\n");
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(text)}`;
}
