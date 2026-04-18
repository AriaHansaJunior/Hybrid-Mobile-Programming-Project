import { Injectable } from '@angular/core';

export interface ReplyItem {
  id: string;
  user: string;
  text: string;
  createdAt: string;
}

export interface CommentItem {
  id: string;
  user: string;
  text: string;
  createdAt: string;
  replies: ReplyItem[];
}

@Injectable({
  providedIn: 'root',
})
export class BeritaService {
  public beritaList: any[] = [
    {
      id: 1,
      judul:
        '8 Kebiasaan Ini Jadi Penyebab Berat Badan Susah Turun Meski Sudah Diet',
      foto: 'https://akcdn.detik.net.id/visual/2023/04/11/ilustrasi-perempuan-mengukur-lingkar-pinggang_169.jpeg?w=280&q=90',
      rating: 4.8,
      kategori: 'Gaya Hidup',
      isi: `Banyak orang yang sudah melakukan diet ketat namun berat badan tetap sulit turun. Ternyata, ada beberapa kebiasaan sehari-hari yang tanpa disadari menjadi penghambat penurunan berat badan. 
      Kebiasaan pertama adalah kurang tidur. Tidur yang cukup sangat penting untuk metabolisme tubuh. Ketika kurang tidur, hormon ghrelin (pemicu lapar) meningkat dan hormon leptin (pemicu kenyang) menurun.
      Kebiasaan kedua adalah stres berlebihan. Stres dapat meningkatkan produksi hormon kortisol yang memicu penumpukan lemak di perut. 
      Selain itu, kebiasaan melewatkan sarapan juga dapat memperlambat metabolisme tubuh. Sarapan sehat membantu memulai metabolisme di pagi hari.
      Dalam artikel lengkap ini, kami akan membahas secara detail 8 kebiasaan tersebut beserta solusi praktis untuk mengatasinya. Setiap poin dilengkapi dengan penjelasan ilmiah dan tips yang dapat langsung diterapkan dalam kehidupan sehari-hari.`,
      gambar: [
        'https://akcdn.detik.net.id/visual/2023/04/11/ilustrasi-perempuan-mengukur-lingkar-pinggang_169.jpeg?w=280&q=90',
        'https://akcdn.detik.net.id/visual/2023/04/11/ilustrasi-perempuan-mengukur-lingkar-pinggang_169.jpeg?w=280&q=90',
        'https://akcdn.detik.net.id/visual/2023/04/11/ilustrasi-perempuan-mengukur-lingkar-pinggang_169.jpeg?w=280&q=90',
        'https://akcdn.detik.net.id/visual/2023/04/11/ilustrasi-perempuan-mengukur-lingkar-pinggang_169.jpeg?w=280&q=90',
      ],
      comments: [
        {
          id: 'c1',
          user: 'Budi',
          text: 'Artikel yang sangat bermanfaat!',
          createdAt: new Date().toISOString(),
          replies: [],
        },
      ] as CommentItem[],
      ratingTotal: 4.8,
      ratingCount: 1,
      ratingAvg: 4.8,
      isFavorite: false,
    },
    {
      id: 2,
      judul: 'Kronologi Lengkap Skandal Naturalisasi Malaysia',
      foto: 'https://akcdn.detik.net.id/visual/2025/09/27/timnas-malaysia-vs-vietnam-1758939797828_169.jpeg?w=280&q=90',
      rating: 4.3,
      kategori: 'Olahraga',
      isi: `Skandal naturalisasi pemain Malaysia kembali mencuat setelah terungkapnya dokumen-dokumen rahasia yang menunjukkan pelanggaran aturan transfer pemain. Kasus ini dimulai ketika seorang pemain asal Brasil tiba-tiba muncul dalam skuad timnas Malaysia tanpa proses naturalisasi yang transparan.
      Investigasi yang dilakukan oleh komisi independen menemukan adanya ketidaksesuaian dalam dokumen kewarganegaraan. Beberapa pemain diduga mendapatkan kewarganegaraan melalui jalur khusus yang tidak sesuai dengan prosedur normal.
      Federasi Sepak Bola Malaysia telah membentuk tim khusus untuk menyelidiki kasus ini. Beberapa pejabat tinggi diduga terlibat dalam proses percepatan naturalisasi ini.`,
      gambar: [],
      comments: [
        {
          id: 'c2',
          user: 'Budi',
          text: 'Artikel yang sangat bermanfaat!',
          createdAt: new Date().toISOString(),
          replies: [],
        },
      ] as CommentItem[],
      ratingTotal: 4.3,
      ratingCount: 1,
      ratingAvg: 4.3,
      isFavorite: false,
    },
    {
      id: 3,
      judul:
        'Prediksi Timnas Indonesia vs Arab Saudi di Kualifikasi Piala Dunia',
      foto: 'https://akcdn.detik.net.id/visual/2025/03/26/timnas-indonesia-kalahkan-bahrain-1742948952941_169.jpeg?w=280&q=90',
      rating: 4.6,
      kategori: 'Olahraga',
      isi: `Timnas Indonesia akan menghadapi Arab Saudi dalam laga krusial kualifikasi Piala Dunia di Stadion Gelora Bung Karno. Pertandingan yang dijadwalkan pada minggu depan ini menjadi penentu bagi peluang Indonesia untuk melaju ke babak berikutnya.
      Analisis kekuatan kedua tim menunjukkan bahwa Arab Saudi memiliki keunggulan dalam pengalaman internasional dan organisasi pertahanan. Namun, Timnas Indonesia memiliki keunggulan bermain di kandang sendiri dengan dukungan puluhan ribu suporter.
      Pelatih Timnas Indonesia dikabarkan akan menerapkan strategi bertahan yang solid dengan serangan balik cepat. Beberapa pemain muda yang tampil gemilang di liga domestik diprediksi akan mendapatkan kesempatan tampil.`,
      gambar: [],
      comments: [] as CommentItem[],
      ratingTotal: 4.6,
      ratingCount: 1,
      ratingAvg: 4.6,
      isFavorite: false,
    },
    {
      id: 4,
      judul:
        'Ahli dari Hasto di MK: Pasal 21 UU Tipikor Perlu Dirumuskan Ulang',
      foto: 'https://akcdn.detik.net.id/visual/2025/07/25/hasto-kristiyanto-divonis-penjara-35-tahun-1753441086106_169.jpeg?w=280&q=90',
      rating: 4.8,
      kategori: 'Nasional',
      isi: `JAKARTA Sidang gugatan di Mahkamah Konstitusi (MK) menghadirkan seorang ahli hukum pidana yang berpendapat bahwa Pasal 21 Undang-Undang Tindak Pidana Korupsi (Tipikor) bersifat multitafsir dan perlu direvisi. Pasal tersebut mengatur tentang perbuatan menghalangi proses penyidikan atau 'obstruction of justice'.
    Menurut Prof. Budi Santoso, ahli yang dihadirkan oleh pihak Hasto Kristiyanto, rumusan pasal saat ini terlalu luas atau dikenal sebagai 'pasal karet'. "Frasa 'merintangi secara langsung atau tidak langsung' dapat menimbulkan ketidakpastian hukum dan berpotensi mengkriminalisasi tindakan yang tidak memiliki niat jahat," paparnya di hadapan majelis hakim. Ia menyarankan agar ada batasan yang lebih jelas mengenai tindakan apa saja yang dapat dikategorikan sebagai upaya merintangi penyidikan.`,
      gambar: [],
      comments: [] as CommentItem[],
      ratingTotal: 4.3,
      ratingCount: 1,
      ratingAvg: 4.3,
      isFavorite: false,
    },
    {
      id: 5,
      judul:
        'Zulhas Ungkap RI Mulai Gunakan Bensin Campur Etanol 10 Persen 2026',
      foto: 'https://akcdn.detik.net.id/visual/2022/06/22/zulhas-didemo-pedagang-di-kemendag-1_169.jpeg?w=650&q=90',
      rating: 4.8,
      kategori: 'Ekonomi',
      isi: `JAKARTA Menteri Perdagangan Zulkifli Hasan mengumumkan rencana ambisius pemerintah untuk transisi energi di sektor transportasi. Mulai tahun 2026, Indonesia akan secara bertahap memperkenalkan bahan bakar bensin dengan campuran etanol 10% (E10) di seluruh SPBU nasional.
    "Ini adalah langkah strategis untuk mengurangi ketergantungan kita pada impor minyak mentah dan menekan emisi karbon," ujar Zulhas dalam sebuah konferensi pers. Program ini diharapkan dapat menyerap produksi etanol dari tebu dalam negeri, sehingga memberikan nilai tambah bagi para petani. Pemerintah kini tengah menyusun peta jalan dan regulasi teknis untuk memastikan semua kendaraan kompatibel dan proses transisi berjalan lancar tanpa membebani masyarakat.`,
      gambar: [],
      comments: [] as CommentItem[],
      ratingTotal: 4.3,
      ratingCount: 1,
      ratingAvg: 4.3,
      isFavorite: false,
    },
    {
      id: 6,
      judul: 'Badan Gizi Blak-blakan Alasan Susu untuk MBG Masih Impor',
      foto: 'https://akcdn.detik.net.id/visual/2025/01/10/murid-sd-di-jaktim-dapat-susu-stroberi-dengan-kadar-gula-13-gram_169.jpeg?w=650&q=90',
      rating: 4.8,
      kategori: 'Ekonomi',
      isi: `JAKARTA  Badan Gizi Nasional akhirnya buka suara terkait kebijakan impor susu untuk program Makan Bergizi Gratis 
    (MBG) yang akan segera diimplementasikan. Kepala Badan Gizi, Dr. Pratama Putra, menyatakan bahwa keputusan ini diambil setelah 
    pertimbangan matang terkait kapasitas produksi nasional dan standar nutrisi yang ketat.
    "Kebutuhan susu untuk jutaan anak sekolah setiap harinya sangat besar dan harus konsisten. Saat ini, produksi susu segar dalam 
    negeri belum sepenuhnya mampu memenuhi kuantitas tersebut tanpa mengganggu pasokan pasar umum," 
    jelas Dr. Pratama di Jakarta, Rabu (15/10/2025). Ia menambahkan, susu yang diimpor telah melalui proses fortifikasi vitamin 
    dan mineral spesifik yang disesuaikan untuk tumbuh kembang anak, sebuah standar yang sedang terus didorong untuk diadopsi oleh
    produsen lokal.`,
      gambar: [],
      comments: [] as CommentItem[],
      ratingTotal: 4.3,
      ratingCount: 1,
      ratingAvg: 4.3,
      isFavorite: false,
    },
    {
      id: 7,
      judul:
        'Cuaca Makin Anomali, ini 7 Herbal Buat Obat Batuk dan Pilek yang Ampuh',
      foto: 'https://akcdn.detik.net.id/visual/2025/08/25/ilustrasi-air-rebusan-daun-sirih-1756108492995_169.jpeg?w=650&q=80',
      rating: 4.8,
      kategori: 'Gaya Hidup',
      isi: `SURABAYA Pergantian cuaca yang tidak menentu belakangan ini menyebabkan banyak warga, terutama di Surabaya, 
    terserang batuk dan pilek. Di tengah kondisi ini, pengobatan herbal kembali menjadi pilihan populer untuk meredakan 
    gejala secara alami.
    Berikut adalah beberapa dari tujuh herbal yang terbukti ampuh: Jahe, dikenal memiliki sifat anti-inflamasi untuk meredakan 
    radang tenggorokan; Kencur, yang efektif mengencerkan dahak; serta Madu, yang berfungsi sebagai antibakteri alami. Selain itu, 
    daun mint, kunyit, bawang putih, dan lemon juga masuk dalam daftar karena khasiatnya yang telah teruji secara turun-temurun. 
    Meski demikian, para ahli kesehatan tetap menyarankan untuk berkonsultasi dengan dokter jika gejala tidak kunjung membaik.`,
      gambar: [],
      comments: [] as CommentItem[],
      ratingTotal: 4.3,
      ratingCount: 1,
      ratingAvg: 4.3,
      isFavorite: false,
    },
    {
      id: 8,
      judul:
        'Ratusan Siswa SMPN 1 Cisarua Keracunan MBG, Kepala Dapur Buka Suara',
      foto: 'https://akcdn.detik.net.id/visual/2025/10/14/penanganan-korban-diduga-keracunan-mbg-di-cisarua-1760439451469_169.jpeg?w=280&q=90',
      rating: 4.8,
      kategori: 'Nasional',
      isi: `BOGOR Pasca insiden keracunan yang menimpa ratusan siswa SMPN 1 Cisarua diduga akibat program Makan 
    Bergizi Gratis (MBG), kepala dapur sekolah, Ibu Susi, akhirnya angkat bicara. Dalam keterangannya, ia menyampaikan 
    permohonan maaf yang mendalam kepada seluruh siswa dan orang tua.
    "Kami sangat terpukul dengan kejadian ini. Selama ini kami selalu mengikuti standar operasional prosedur (SOP) kebersihan yang 
    ketat, mulai dari penerimaan bahan baku hingga penyajian," ujar Ibu Susi dengan mata berkaca-kaca. Pihaknya kini telah menyerahkan 
    seluruh sampel makanan dari hari kejadian kepada Dinas Kesehatan untuk diperiksa di laboratorium. Kegiatan dapur sekolah dihentikan 
    sementara hingga proses investigasi selesai.`,
      gambar: [],
      comments: [] as CommentItem[],
      ratingTotal: 4.3,
      ratingCount: 1,
      ratingAvg: 4.3,
      isFavorite: false,
    },
    {
      id: 9,
      judul: 'Toyota Heran BBM Pertamina Mengandung Etanol 3,5 Persen Ribut',
      foto: 'https://akcdn.detik.net.id/visual/2025/10/09/ekspor-toyota-capai-3-juta-unit-1760001360406_169.jpeg?w=280&q=90',
      rating: 4.8,
      kategori: 'Otomotif',
      isi: `JAKARTA PT Toyota-Astra Motor (TAM) menanggapi kehebohan di masyarakat terkait kandungan bioetanol 
    sebesar 3,5% pada beberapa jenis BBM Pertamina. Pihak Toyota menyatakan bahwa kadar tersebut masih sangat aman dan 
    tidak akan berdampak negatif pada mesin mobil keluaran modern.Direktur Pemasaran TAM, Anton Jimmi Suwandy, menjelaskan, 
    "Hampir semua mobil Toyota yang diproduksi dalam 10 tahun terakhir sudah dirancang untuk kompatibel dengan bahan bakar 
    campuran etanol hingga 10% atau E10. Jadi, kadar 3,5% itu sangat aman dan tidak perlu dikhawatirkan." Ia menambahkan bahwa 
    standar ini sudah umum diterapkan di banyak negara lain. Pihaknya justru heran mengapa isu ini menjadi perdebatan besar di 
    kalangan konsumen.`,
      gambar: [],
      comments: [] as CommentItem[],
      ratingTotal: 4.3,
      ratingCount: 1,
      ratingAvg: 4.3,
      isFavorite: false,
    },
    {
      id: 10,
      judul: 'ETLE Makin Masif, Tilang Manual di Jalan Kini Tinggal 5 Persen',
      foto: 'https://akcdn.detik.net.id/visual/2022/04/01/pemberlakuan-tilang-elektronik-di-tol-1_169.jpeg?w=280&q=90',
      rating: 4.8,
      kategori: 'Otomotif',
      isi: `JAKARTA Korps Lalu Lintas (Korlantas) Polri mengonfirmasi bahwa penerapan tilang elektronik atau Electronic 
    Traffic Law Enforcement (ETLE) telah mencakup hampir 95% dari total penindakan pelanggaran lalu lintas di kota-kota besar 
    Indonesia. Hal ini secara drastis mengurangi praktik tilang manual di tempat."Fokus kami adalah penegakan hukum berbasis 
    teknologi yang lebih transparan dan akuntabel," ujar Dirgakkum Korlantas Polri, Brigjen Pol. Raden Slamet. Tilang manual 
    yang tersisa 5% kini hanya diberlakukan untuk pelanggaran berat yang berpotensi menyebabkan kecelakaan fatal dan tidak 
    tertangkap kamera, seperti balap liar atau penggunaan knalpot bising yang ekstrem. Kebijakan ini bertujuan untuk meminimalisir 
    interaksi langsung petugas dan pelanggar, sekaligus mengurangi potensi pungutan liar.`,
      gambar: [],
      comments: [] as CommentItem[],
      ratingTotal: 4.3,
      ratingCount: 1,
      ratingAvg: 4.3,
      isFavorite: false,
    },
  ];

  constructor() {}

  getAllBerita() {
    return this.beritaList;
  }

  getBeritaById(id: number) {
    return this.beritaList.find((berita) => berita.id === +id);
  }

  addRating(beritaId: number, rating: number) {
    const berita = this.getBeritaById(beritaId);
    if (berita) {
      berita.ratingTotal += rating;
      berita.ratingCount++;
      berita.ratingAvg = berita.ratingTotal / berita.ratingCount;
    }
  }
  addComment(beritaId: number, komentar: string) {
    const berita = this.getBeritaById(beritaId);
    if (!berita) return;

    if (!Array.isArray(berita.comments)) berita.comments = [];

    const userName = localStorage.getItem('userName') || 'Anonim';

    berita.comments.push({
      id: `c_${Date.now()}`,
      user: userName,
      text: komentar,
      createdAt: new Date().toISOString(),
      replies: [],
    });
  }

  addReply(beritaId: number, parentCommentId: string, replyText: string) {
    const berita = this.getBeritaById(beritaId);
    if (!berita) return;

    if (!Array.isArray(berita.comments)) berita.comments = [];

    const parent = berita.comments.find((c: any) => c.id === parentCommentId);
    if (!parent) return;

    if (!Array.isArray(parent.replies)) parent.replies = [];

    const userName = localStorage.getItem('userName') || 'Anonim';

    parent.replies.push({
      id: `r_${Date.now()}`,
      user: userName,
      text: replyText,
      createdAt: new Date().toISOString(),
    });
  }

  getFav() {
    return this.beritaList.filter((berita) => berita.isFavorite === true);
  }
}
