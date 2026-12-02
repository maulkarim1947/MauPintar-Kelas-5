import React from "react";

interface QuestionVisualAidProps {
  subjectId: string;
  questionNumber: number;
}

interface VisualData {
  title: string;
  kind: "table" | "svg";
  headers?: string[];
  rows?: string[][];
  svgType?:
    | "triangle-equilateral"
    | "square"
    | "rectangle"
    | "hexagon"
    | "kite"
    | "trapezoid"
    | "compare-rects"
    | "food-chain"
    | "water-cycle"
    | "rhythm-checker"
    | "zigzag-run";
}

function getVisualForQuestion(subjectId: string, qNum: number): VisualData | null {
  if (subjectId === "pancasila") {
    if (qNum >= 1 && qNum <= 4) {
      return {
        title: "Tabel Ringkas Kronologi Bacaan Sidang BPUPKI",
        kind: "table",
        headers: ["Tanggal", "Peristiwa", "Tokoh / Panitia"],
        rows: [
          ["29 Mei 1945", "Usulan 5 asas dasar negara", "Mohammad Yamin"],
          ["31 Mei 1945", "Usulan paham integralistik", "Prof. Dr. Soepomo"],
          ["1 Juni 1945", "Pidato nama 'Pancasila'", "Ir. Soekarno"],
          ["22 Juni 1945", "Rumusan Piagam Jakarta", "Panitia Sembilan"],
          ["18 Agustus 1945", "Penetapan resmi dasar negara", "PPKI"],
        ],
      };
    }
    if (qNum >= 15 && qNum <= 20) {
      return {
        title: "Ilustrasi Klasifikasi Norma di Masyarakat",
        kind: "table",
        headers: ["Norma", "Sumber", "Bentuk Sanksi"],
        rows: [
          ["Agama", "Ajaran Tuhan / Kitab Suci", "Dosa (pahala & sanksi Tuhan)"],
          ["Kesusilaan", "Hati nurani pribadi", "Rasa malu, menyesal, bersalah"],
          ["Kesopanan", "Tata krama pergaulan", "Teguran & dicela warga"],
          ["Hukum", "Peraturan tertulis negara", "Tegas: denda atau penjara"],
        ],
      };
    }
    if (qNum >= 26 && qNum <= 29) {
      return {
        title: "Tabel Keragaman Rumah Adat & Wilayah Administratif NKRI",
        kind: "table",
        headers: ["Rumah Adat / Daerah", "Asal Provinsi / Wilayah", "Ciri Khas Budaya"],
        rows: [
          ["Rumah Joglo", "Jawa Timur & Jawa Tengah", "Atap tajug berundak & tiang soko guru"],
          ["Rumah Gadang", "Sumatra Barat (Minangkabau)", "Atap gonjong runcing seperti tanduk kerbau"],
          ["Rumah Tongkonan", "Sulawesi Selatan (Toraja)", "Atap melengkung menyerupai perahu"],
          ["Rumah Honai", "Papua Pegunungan", "Atap jerami bulat hangat tanpa jendela"],
        ],
      };
    }
  }

  if (subjectId === "inggris") {
    if (qNum >= 1 && qNum <= 4) {
      return {
        title: "Shopping List Illustration (Mrs. Rina)",
        kind: "table",
        headers: ["Item", "Quantity / Measure", "Detail"],
        rows: [
          ["Mangoes", "2 kilos", "Rp20.000 / kilo"],
          ["Bananas", "1 bunch", "Fresh market fruit"],
          ["Water", "1 glass", "Liquid (Uncountable)"],
          ["Sugar", "2 spoons", "Sweetener (Uncountable)"],
        ],
      };
    }
    if (qNum === 27 || qNum === 28) {
      return {
        title: "Height & School Supply Comparison Table (Units 7–8)",
        kind: "table",
        headers: ["Name / Item", "Height / Price", "Notes"],
        rows: [
          ["Bagas", "152 cm", "Student in Class 5A"],
          ["Rani", "145 cm", "Student in Class 5A"],
          ["Backpack", "Rp120.000", "Blue school bag"],
          ["Ruler", "Rp8.000", "Plastic 30 cm"],
          ["Eraser", "Rp3.000", "White rubber"],
        ],
      };
    }
    if (qNum >= 23 && qNum <= 26) {
      return {
        title: "Street & Object Position Reference",
        kind: "table",
        headers: ["Posisi Gambar", "Keterangan Lokasi"],
        rows: [
          ["[Bank] — [Mosque] — [School]", "Masjid berada di antara Bank & Sekolah"],
          ["[Library]   || Jalan ||   [Market]", "Perpustakaan berhadapan seberang jalan dengan Pasar"],
          ["[Cabinet ( Spoon )]", "Sendok berada di dalam lemari"],
        ],
      };
    }
  }

  if (subjectId === "ipas") {
    if (qNum >= 1 && qNum <= 4) {
      return {
        title: "Tabel Alur Kegiatan Ekonomi Pesisir Sidoarjo",
        kind: "table",
        headers: ["Tahap", "Pelaku di Bacaan", "Aktivitas"],
        rows: [
          ["Tahap 1", "Petambak & Perajin Lokal", "Mengolah udang menjadi kerupuk udang"],
          ["Tahap 2", "Pedagang", "Menyalurkan barang ke berbagai toko"],
          ["Tahap 3", "Masyarakat", "Membeli dan memakan bandeng asap"],
        ],
      };
    }
    if (qNum >= 11 && qNum <= 13) {
      return {
        title: "Tabel Pengamatan Percobaan Cahaya, Bunyi & Magnet (Bab 1 & 3)",
        kind: "table",
        headers: ["Percobaan IPA", "Hasil Pengamatan di Kelas", "Kesimpulan Sifat"],
        rows: [
          ["Pensil di Gelas Berisi Air", "Pensil tampak patah atau membengkok", "Cahaya melewati udara lalu air (beda kerapatan)"],
          ["Dinding Bioskop Diberi Karpet", "Suara film terdengar jernih tanpa gema ganda", "Meredam pantulan bunyi hampir bersamaan"],
          ["Dua Kutub Utara Didekatkan", "Kedua magnet saling menjauh / mendorong", "Kutub magnet yang senama selalu tolak-menolak"],
        ],
      };
    }
    if (qNum === 17 || qNum === 18) {
      return {
        title: "Ilustrasi Rantai Makanan Ekosistem Sawah",
        kind: "svg",
        svgType: "food-chain",
      };
    }
    if (qNum >= 25 && qNum <= 29) {
      return {
        title: "Diagram Alur 4 Tahap Siklus Air",
        kind: "svg",
        svgType: "water-cycle",
      };
    }
  }

  if (subjectId === "matematika") {
    if (qNum >= 1 && qNum <= 4) {
      return {
        title: "Tabel Data Penjualan & Pita Koperasi 'Maju Jaya'",
        kind: "table",
        headers: ["Data Koperasi", "Nilai / Ukuran"],
        rows: [
          ["Pendapatan Bulan 1", "Rp47.850"],
          ["Pendapatan Bulan 2", "Rp54.289"],
          ["Panjang Pita Merah", "12 meter"],
          ["Panjang Pita Biru", "18 meter"],
        ],
      };
    }
    if (qNum === 21) return { title: "Ilustrasi Segitiga Sama Sisi (s = 15 cm)", kind: "svg", svgType: "triangle-equilateral" };
    if (qNum === 22) return { title: "Ilustrasi Taman Persegi (Keliling = 36 m)", kind: "svg", svgType: "square" };
    if (qNum === 23) return { title: "Ilustrasi Persegi Panjang (p = 12 cm, l = 8 cm)", kind: "svg", svgType: "rectangle" };
    if (qNum === 24) {
      return {
        title: "Tabel Penjualan Buku Tulis Koperasi Siswa SD Sidoarjo",
        kind: "table",
        headers: ["Hari", "Jumlah Buku Terjual", "Keterangan"],
        rows: [
          ["Senin", "15 buku", "Awal pekan sekolah"],
          ["Selasa", "20 buku", "Latihan menulis serentak"],
          ["Rabu", "12 buku", "Hari biasa"],
          ["Kamis", "25 buku", "Penjualan tertinggi minggu ini"],
          ["Jumat", "18 buku", "Jumat berkah koperasi"],
        ],
      };
    }
    if (qNum === 26) {
      return {
        title: "Tabel Piktogram Hasil Panen Bandeng Tambak Sidoarjo (1 Ikon Ikan = 10 kg)",
        kind: "table",
        headers: ["Nama Tambak", "Simbol Gambar Ikan (1 Ikan = 10 kg)", "Total Panen"],
        rows: [
          ["Tambak A", "🐟 🐟 🐟 🐟  (4 simbol)", "4 × 10 = 40 kg"],
          ["Tambak B", "🐟 🐟 🐟 🐟 🐟 🐟  (6 simbol)", "6 × 10 = ? kg"],
          ["Tambak C", "🐟 🐟 🐟  (3 simbol)", "3 × 10 = ? kg"],
        ],
      };
    }
    if (qNum === 27) return { title: "Ilustrasi Segitiga (alas = 10 cm, tinggi = 6 cm)", kind: "svg", svgType: "triangle-equilateral" };
    if (qNum === 28) return { title: "Ilustrasi Layang-Layang (d1 = 8 cm, d2 = 12 cm)", kind: "svg", svgType: "kite" };
    if (qNum === 29) return { title: "Ilustrasi Trapesium (a = 6 cm, b = 10 cm, t = 5 cm)", kind: "svg", svgType: "trapezoid" };
    if (qNum === 30) return { title: "Ilustrasi Perbandingan 2 Bangun Berkeliling 16 cm", kind: "svg", svgType: "compare-rects" };
  }

  if (subjectId === "btq") {
    if (qNum >= 5 && qNum <= 8) {
      return {
        title: "Tabel Peta Pertemuan Mim Sukun (مْ)",
        kind: "table",
        headers: ["Huruf Setelah مْ", "Cara Membaca"],
        rows: [
          ["ب (Ba)", "Samar di bibir disertai dengung 2 harakat"],
          ["م (Mim)", "Melebur dengan huruf mim berikutnya + dengung"],
          ["26 huruf selain م & ب", "Jelas di bibir tanpa dengung"],
        ],
      };
    }
    if (qNum >= 23 && qNum <= 25) {
      return {
        title: "Tabel Huruf Qalqalah (ق ط ب ج د) & Panjang Bacaan Mad",
        kind: "table",
        headers: ["Hukum Tajwid", "Ketentuan / Huruf", "Panjang / Posisi Bacaan"],
        rows: [
          ["Qalqalah Sughra", "5 huruf (ق ط ب ج د) mati asli di tengah kata", "Pantulan ringan (contoh: يَقْطَعُونَ)"],
          ["Qalqalah Kubra", "5 huruf (ق ط ب ج د) mati karena waqaf di akhir", "Pantulan lebih kuat (contoh: قُلْ هُوَ اللَّهُ أَحَدٌ)"],
          ["Mad Thabi'i", "Alif sesudah fathah, Ya sukun kasrah, Waw damah", "Dibaca panjang tepat 2 harakat"],
          ["Mad Wajib Muttashil", "Mad Thabi'i bertemu hamzah (ء) dalam 1 kata", "Dibaca panjang 4 hingga 5 harakat"],
        ],
      };
    }
  }

  if (subjectId === "pjok") {
    if (qNum === 24 || qNum === 25) {
      return {
        title: "Tabel Gerakan Senam Lantai, Irama & Kesehatan Diri",
        kind: "table",
        headers: ["Jenis Gerakan / Materi", "Sikap Tubuh & Tumpuan", "Manfaat Utama"],
        rows: [
          ["Guling Depan", "Dagu tempel dada, tumpuan telapak tangan & tengkuk", "Kelincahan tubuh & kelenturan punggung"],
          ["Sikap Lilin", "Kedua kaki rapat lurus ke atas, tangan topang pinggang", "Kekuatan otot perut & keseimbangan"],
          ["Gerak Berirama", "Langkah kaki & ayunan lengan ikuti irama/musik", "Kebugaran jantung & keluwesan gerak"],
        ],
      };
    }
    if (qNum === 29 || qNum === 30) {
      return {
        title: "Ilustrasi Lintasan Lari Zigzag Melewati Kerucut Pembatas",
        kind: "svg",
        svgType: "zigzag-run",
      };
    }
  }

  if (subjectId === "jawa") {
    if (qNum >= 14 && qNum <= 17) {
      return {
        title: "Tabel Unsur Pawarta 5W + 1H (Basa Jawa)",
        kind: "table",
        headers: ["Unsur 5W + 1H", "Tembung Pitakon Jawa", "Isi Kang Digoleki"],
        rows: [
          ["What", "Apa", "Prastawa apa kang lagi dumadi"],
          ["Who", "Sapa", "Paraga kang melu ing kedadeyan"],
          ["Where", "Ing ngendi", "Papan panggonan kedadeyane prastawa"],
          ["How", "Kepriye", "Urutan lan proses dumadine kedadeyan"],
        ],
      };
    }
    if (qNum === 9 || qNum === 10) {
      return {
        title: "Tabel Tuladha Undha-Usuk Basa Jawa (Ngoko — Krama Alus)",
        kind: "table",
        headers: ["Basa Ngoko", "Basa Krama Lugu", "Basa Krama Alus"],
        rows: [
          ["mangan", "nedha", "dhahar"],
          ["teka", "dugi", "rawuh"],
          ["omah", "griya", "dalem"],
          ["ngombe", "nginum", "ngunjuk"],
        ],
      };
    }
    if (qNum === 25 || qNum === 29) {
      return {
        title: "Tabel Paugeran Tembang Pocung & Sandhangan Aksara Jawa",
        kind: "table",
        headers: ["Aspek Wulangan 4 & 6", "Aturan / Jeneng", "Wujud / Contoh"],
        rows: [
          ["Guru Gatra Pocung", "Cacahing larik saben sapada", "4 gatra (larik)"],
          ["Guru Wilangan & Lagu", "Wanda lan swara pungkasan larik", "12u – 6a – 8i – 12a"],
          ["Sandhangan Wulu & Suku", "Sandhangan swara 'i' lan 'u'", "Wulu = i (siti); Suku = u (buku)"],
          ["Sandhangan Layar & Cecak", "Panyigeg wanda mati -r lan -ng", "Layar = -r (pasar); Cecak = -ng (layang)"],
        ],
      };
    }
  }

  if (subjectId === "indonesia") {
    if (qNum >= 15 && qNum <= 17) {
      return {
        title: "Tabel Peran Tim Pembuat & Bagian Buku (Bab 2 Kemendikbud)",
        kind: "table",
        headers: ["Pihak / Bagian Buku", "Peran / Fungsi Baku"],
        rows: [
          ["Penulis", "Menulis dan merangkai naskah isi cerita atau materi"],
          ["Penerbit", "Menerbitkan, mencetak, dan mendistribusikan buku"],
          ["Daftar Isi", "Memuat urutan judul bab beserta nomor halamannya"],
          ["Glosarium", "Daftar istilah penting beserta definisi ringkasnya"],
        ],
      };
    }
    if (qNum === 25) {
      return {
        title: "Tabel Perbandingan Singkatan & Akronim (Bab 5)",
        kind: "table",
        headers: ["Bentuk Kata", "Cara Pembentukan", "Contoh Resmi"],
        rows: [
          ["Singkatan", "Pemendekan huruf awal (dibaca per huruf)", "SD, NKRI, KTP, UUD"],
          ["Akronim", "Gabungan suku kata dibaca satu kata utuh", "Pemilu, Puskesmas, Posyandu"],
        ],
      };
    }
    if (qNum === 24) {
      return {
        title: "Tabel Pola Kaidah Awalan me- pada Kata Dasar Lain (EYD V)",
        kind: "table",
        headers: ["Kata Dasar", "Kaidah Awalan me-", "Hasil Bentukan"],
        rows: [
          ["kunci (k + vokal)", "Huruf k luluh menjadi ng-", "mengunci"],
          ["tari (t + vokal)", "Huruf t luluh menjadi n-", "menari"],
          ["sirna (s + vokal)", "Huruf s luluh menjadi ny-", "menyirna"],
          ["bom (1 suku kata)", "Awalan me- menjadi menge-", "mengebom"],
        ],
      };
    }
  }

  if (subjectId === "pai") {
    if (qNum >= 5 && qNum <= 7) {
      return {
        title: "Tabel Ringkasan Surah Al-Ma'un (Ayat 1, 3, dan 4)",
        kind: "table",
        headers: ["Ayat", "Lafaz Arab", "Pokok Kandungan"],
        rows: [
          ["Ayat 1", "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ", "Tahukah kamu orang yang mendustakan agama?"],
          ["Ayat 3", "وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ", "Tidak menganjurkan memberi makan orang miskin"],
          ["Ayat 4", "فَوَيْلٌ لِّلْمُصَلِّينَ", "Maka celakalah bagi orang-orang yang salat"],
        ],
      };
    }
    if (qNum >= 20 && qNum <= 23) {
      return {
        title: "Tabel Contoh Puasa Sunah dalam Ajaran Islam",
        kind: "table",
        headers: ["Nama Puasa Sunah", "Waktu Pelaksanaan"],
        rows: [
          ["Puasa Senin dan Kamis", "Setiap hari Senin dan Kamis dalam sepekan"],
          ["Puasa Asyura", "Setiap tanggal 10 bulan Muharam Hijriah"],
          ["Puasa Tasu'a", "Setiap tanggal 9 bulan Muharam Hijriah"],
        ],
      };
    }
    if (qNum === 30) {
      return {
        title: "Tabel Keteladanan Empat Sahabat Khulafaur Rasyidin",
        kind: "table",
        headers: ["Nama Khalifah", "Gelar Mulia", "Jasa Besar Bagi Umat"],
        rows: [
          ["Abu Bakar", "Ash-Shiddiq (Pembenar)", "Menghimpun lembaran awal Al-Qur'an"],
          ["Umar bin Khattab", "Al-Faruq (Pemisah Hak-Batil)", "Menetapkan kalender Hijriah & keadilan tegas"],
          ["Utsman bin Affan", "Dzun Nurain", "Pembukuan mushaf standar Al-Qur'an"],
          ["Ali bin Abi Thalib", "Babul Ilmi (Pintu Ilmu)", "Ilmuwan cerdas & pembela setia Rasulullah"],
        ],
      };
    }
  }

  if (subjectId === "senirupa") {
    if (qNum === 19) {
      return {
        title: "Ilustrasi Pola Papan Catur Hitam-Putih",
        kind: "svg",
        svgType: "rhythm-checker",
      };
    }
    if (qNum === 26 || qNum === 28) {
      return {
        title: "Tabel Kerajinan Makrame & Anyaman Nusantara (Unit 4–5)",
        kind: "table",
        headers: ["Teknik Kriya", "Istilah / Komponen", "Fungsi & Contoh"],
        rows: [
          ["Seni Makrame", "Simpul kepala, tunggal, ganda", "Simpul kepala = ikatan awal tali pada gantungan"],
          ["Seni Anyaman", "Lungsi (tegak) & Pakan (melintang)", "Membuat tikar pandan, bakul bambu, & kipas"],
        ],
      };
    }
  }

  if (subjectId === "senimusik") {
    if (qNum >= 5 && qNum <= 8) {
      return {
        title: "Tabel Pembagian Jenis Suara Manusia Dewasa",
        kind: "table",
        headers: ["Kelompok Penyanyi", "Wilayah Suara", "Sebutan Suara"],
        rows: [
          ["Wanita Dewasa", "Sedang", "Mezosopran"],
          ["Pria Dewasa", "Sedang", "Bariton"],
          ["Pria Dewasa", "Rendah", "Bas"],
        ],
      };
    }
    if (qNum === 15 || qNum === 16) {
      return {
        title: "Tabel Nilai Ketukan Notasi Balok pada Birama 4/4",
        kind: "table",
        headers: ["Jenis Not Balok", "Nilai Ketukan", "Perbandingan Panjang"],
        rows: [
          ["Not Penuh (Whole)", "4 ketukan", "Mengisi 1 birama 4/4 penuh"],
          ["Not Setengah (Half)", "2 ketukan", "Setengah dari durasi not penuh"],
          ["Not Seperempat (Quarter)", "1 ketukan", "Seperempat dari durasi not penuh"],
          ["Not Seperdelapan (Eighth)", "1/2 ketukan", "Memiliki 1 bendera di tangkai not"],
        ],
      };
    }
  }

  if (subjectId === "senitari") {
    if (qNum >= 6 && qNum <= 8) {
      return {
        title: "Tabel Unsur Pendukung Pementasan Tari Tradisi",
        kind: "table",
        headers: ["Unsur Pendukung", "Peran Utama di Panggung"],
        rows: [
          ["Musik Iringan", "Mengatur tempo gerak, ritme, dan suasana tari"],
          ["Properti Tari", "Benda yang dimainkan penari (kipas, sampur, piring)"],
          ["Tata Rias & Busana", "Memperjelas ekspresi karakter & estetika budaya"],
        ],
      };
    }
    if (qNum >= 16 && qNum <= 18) {
      return {
        title: "Tabel Bentuk Desain Kelompok dalam Tari Tradisi",
        kind: "table",
        headers: ["Nama Desain Kelompok", "Pola Gerak & Posisi Penari"],
        rows: [
          ["Serempak (Unison)", "Gerakan sama persis pada hitungan bersamaan"],
          ["Berimbang (Balanced)", "Bobot jumlah penari kanan-kiri seimbang"],
          ["Selang-seling (Alternate/Canon)", "Gerakan dilakukan bergantian susul-menyusul"],
        ],
      };
    }
  }

  if (subjectId === "seniteater") {
    if (qNum === 6 || qNum === 7) {
      return {
        title: "Tabel Aktivitas Latihan Dasar Seni Teater Kelas 5 SD",
        kind: "table",
        headers: ["Aktivitas Latihan", "Kegiatan Utama Siswa"],
        rows: [
          ["Cermin Ajaib", "Menirukan mimik dan gerak pasangan dengan cermat"],
          ["Kelompok Binatang", "Menirukan gerak dan suara aneka hewan"],
          ["Modifikasi Permainan", "Mengubah dan menyepakati aturan main tradisional"],
        ],
      };
    }
    if (qNum >= 21 && qNum <= 24) {
      return {
        title: "Tabel Penokohan & Bagian Awal-Akhir Naskah Drama",
        kind: "table",
        headers: ["Istilah Naskah / Tokoh", "Keterangan Baku"],
        rows: [
          ["Protagonis", "Tokoh utama berwatak baik dan teladan"],
          ["Antagonis", "Tokoh penentang yang memicu konflik"],
          ["Tritagonis", "Tokoh penengah yang mendamaikan masalah"],
          ["Prolog / Epilog", "Pengantar pembuka cerita / penutup pesan moral"],
        ],
      };
    }
  }

  if (subjectId === "koding") {
    if (qNum === 7 || qNum === 8) {
      return {
        title: "Tabel 4 Pilar Berpikir Komputasional (Computational Thinking)",
        kind: "table",
        headers: ["Pilar", "Penjelasan Singkat"],
        rows: [
          ["Dekomposisi", "Memecah masalah besar menjadi bagian kecil"],
          ["Pengenalan Pola", "Menemukan kesamaan ciri atau kejadian berulang"],
          ["Abstraksi", "Menyaring informasi inti dan mengabaikan detail tak perlu"],
          ["Algoritma", "Menyusun langkah penyelesaian secara runtut"],
        ],
      };
    }
    if (qNum >= 17 && qNum <= 19) {
      return {
        title: "Tabel Perbandingan Contoh Kata Sandi Digital",
        kind: "table",
        headers: ["Contoh Kata Sandi", "Komposisi Karakter", "Tingkat Keamanan"],
        rows: [
          ["12345678", "Hanya angka berurutan", "Sangat Lemah"],
          ["bimakelas5", "Huruf kecil & angka umum", "Lemah"],
          ["Bima#Sda5!92", "Huruf besar-kecil, angka, simbol", "Kuat & Aman"],
        ],
      };
    }
  }

  return null;
}

export const QuestionVisualAid: React.FC<QuestionVisualAidProps> = ({
  subjectId,
  questionNumber,
}) => {
  const visual = getVisualForQuestion(subjectId, questionNumber);
  if (!visual) return null;

  return (
    <div className="p-4 bg-[#F7EEDF] border-2 border-[#5C3A1E] space-y-3">
      <p className="text-xs font-bold text-[#5C3A1E]">{visual.title}</p>

      {visual.kind === "table" && visual.headers && visual.rows && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse bg-[#FFFDF8] border-2 border-[#2E2720] text-xs">
            <thead>
              <tr className="bg-[#E5E0D3] border-b-2 border-[#2E2720]">
                {visual.headers.map((h, i) => (
                  <th key={i} className="py-2 px-3 font-bold text-[#1E1B16] border-r border-[#C9BFA9] last:border-r-0">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-[#E5E0D3] last:border-b-0">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="py-2 px-3 text-[#1E1B16] border-r border-[#E5E0D3] last:border-r-0">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {visual.kind === "svg" && (
        <div className="bg-[#FFFDF8] border-2 border-[#2E2720] p-3 flex justify-center">
          {visual.svgType === "triangle-equilateral" && (
            <svg viewBox="0 0 260 140" className="w-60 h-32">
              {questionNumber === 27 ? (
                <>
                  <polygon points="110,36 42,114 218,114" fill="#E9F7EE" stroke="#179E4C" strokeWidth="3" />
                  <line x1="110" y1="36" x2="110" y2="114" stroke="#5C3A1E" strokeWidth="2" strokeDasharray="4 4" />
                  <text x="130" y="131" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E1B16">
                    alas = 10 cm
                  </text>
                  <text x="118" y="84" fontSize="11" fontWeight="700" fill="#5C3A1E">t = 6 cm</text>
                </>
              ) : (
                <>
                  <polygon points="130,18 55,118 205,118" fill="#E9F7EE" stroke="#179E4C" strokeWidth="3" />
                  <line x1="130" y1="18" x2="130" y2="118" stroke="#5C3A1E" strokeWidth="2" strokeDasharray="4 4" />
                  <text x="130" y="133" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E1B16">
                    sisi = 15 cm
                  </text>
                </>
              )}
            </svg>
          )}

          {visual.svgType === "square" && (
            <svg viewBox="0 0 220 130" className="w-52 h-32">
              <rect x="65" y="16" width="90" height="90" fill="#E9F7EE" stroke="#179E4C" strokeWidth="3" />
              <text x="110" y="65" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E1B16">K = 36 m</text>
              <text x="110" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5C3A1E">4 sisi sama panjang</text>
            </svg>
          )}

          {visual.svgType === "rectangle" && (
            <svg viewBox="0 0 260 130" className="w-60 h-32">
              <rect x="45" y="24" width="170" height="75" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
              <text x="130" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E1B16">p = 12 cm</text>
              <text x="225" y="65" fontSize="12" fontWeight="700" fill="#1E1B16">l = 8</text>
            </svg>
          )}

          {visual.svgType === "hexagon" && (
            <svg viewBox="0 0 220 130" className="w-52 h-32">
              <polygon points="110,14 156,38 156,88 110,112 64,88 64,38" fill="#EEF2FF" stroke="#6366F1" strokeWidth="3" />
              <text x="110" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E1B16">6 sisi × 7 cm</text>
            </svg>
          )}

          {visual.svgType === "kite" && (
            <svg viewBox="0 0 240 145" className="w-56 h-32">
              <polygon points="120,10 158,48 120,126 82,48" fill="#E9F7EE" stroke="#179E4C" strokeWidth="3" />
              <line x1="120" y1="10" x2="120" y2="126" stroke="#C83232" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="82" y1="48" x2="158" y2="48" stroke="#1B75BC" strokeWidth="2" strokeDasharray="4 4" />
              <text x="165" y="52" fontSize="11" fontWeight="700" fill="#1B75BC">d1 = 8 cm</text>
              <text x="126" y="102" fontSize="11" fontWeight="700" fill="#C83232">d2 = 12 cm</text>
            </svg>
          )}

          {visual.svgType === "trapezoid" && (
            <svg viewBox="0 0 260 135" className="w-60 h-32">
              <polygon points="80,26 180,26 215,102 45,102" fill="#FEF3C7" stroke="#8C5A32" strokeWidth="3" />
              <line x1="80" y1="26" x2="80" y2="102" stroke="#C83232" strokeWidth="2" strokeDasharray="4 4" />
              <text x="130" y="19" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E1B16">a = 6 cm</text>
              <text x="130" y="120" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E1B16">b = 10 cm</text>
              <text x="88" y="68" fontSize="11" fontWeight="700" fill="#C83232">t = 5 cm</text>
            </svg>
          )}

          {visual.svgType === "compare-rects" && (
            <svg viewBox="0 0 320 120" className="w-72 h-28">
              <rect x="20" y="34" width="120" height="40" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
              <text x="80" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E1B16">6 cm × 2 cm</text>
              <text x="80" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5A5348">Keliling = 16 cm</text>

              <rect x="195" y="18" width="76" height="76" fill="#E9F7EE" stroke="#179E4C" strokeWidth="3" />
              <text x="233" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E1B16">4 cm × 4 cm</text>
              <text x="233" y="110" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5A5348">Keliling = 16 cm</text>
            </svg>
          )}

          {visual.svgType === "food-chain" && (
            <svg viewBox="0 0 420 90" className="w-full max-w-md h-24">
              {["Padi", "Tikus", "Ular", "Elang"].map((name, idx) => (
                <g key={name}>
                  <rect x={12 + idx * 104} y={24} width={78} height={40} fill="#E9F7EE" stroke="#179E4C" strokeWidth="2" />
                  <text x={51 + idx * 104} y={48} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E1B16">{name}</text>
                  {idx < 3 && (
                    <text x={96 + idx * 104} y={49} textAnchor="middle" fontSize="16" fontWeight="700" fill="#8C5A32">&rarr;</text>
                  )}
                </g>
              ))}
            </svg>
          )}

          {visual.svgType === "water-cycle" && (
            <svg viewBox="0 0 420 90" className="w-full max-w-md h-24">
              {["1. Uap Air", "2. Awan", "3. Hujan", "4. Resap Tanah"].map((step, idx) => (
                <g key={step}>
                  <rect x={6 + idx * 105} y={24} width={88} height={40} fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                  <text x={50 + idx * 105} y={48} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E1B16">{step}</text>
                  {idx < 3 && (
                    <text x={99 + idx * 105} y={49} textAnchor="middle" fontSize="14" fontWeight="700" fill="#0284C7">&rarr;</text>
                  )}
                </g>
              ))}
            </svg>
          )}

          {visual.svgType === "rhythm-checker" && (
            <svg viewBox="0 0 200 100" className="w-48 h-24">
              {[0, 1, 2, 3, 4, 5].map((c) =>
                [0, 1, 2].map((r) => (
                  <rect
                    key={`${c}-${r}`}
                    x={20 + c * 26}
                    y={12 + r * 26}
                    width="26"
                    height="26"
                    fill={(c + r) % 2 === 0 ? "#1E1B16" : "#FFFDF8"}
                    stroke="#2E2720"
                    strokeWidth="1.5"
                  />
                ))
              )}
            </svg>
          )}

          {visual.svgType === "zigzag-run" && (
            <svg viewBox="0 0 320 90" className="w-72 h-22">
              <polyline points="20,65 80,25 140,65 200,25 260,65 300,35" fill="none" stroke="#179E4C" strokeWidth="3" strokeDasharray="6 4" />
              {[80, 140, 200, 260].map((cx, i) => (
                <polygon
                  key={cx}
                  points={`${cx},${i % 2 === 0 ? 45 : 35} ${cx - 8},${i % 2 === 0 ? 65 : 55} ${cx + 8},${i % 2 === 0 ? 65 : 55}`}
                  fill="#EA580C"
                  stroke="#1E1B16"
                  strokeWidth="1.5"
                />
              ))}
              <text x="160" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5A5348">Lintasan zigzag melewati rintangan kerucut (cone)</text>
            </svg>
          )}
        </div>
      )}
    </div>
  );
};
