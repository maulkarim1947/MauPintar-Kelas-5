import { EXTRA_STUDY_MODULES } from "./extraStudyMaterials";

export interface StudyTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface StudyChapter {
  chapterNumber: string;
  title: string;
  summary: string;
  keyPoints: string[];
  table?: StudyTable;
  examTip: string;
}

export interface QuestionMappingGuide {
  questionRange: string;
  topic: string;
  keyRule: string;
}

export interface SubjectStudyModule {
  subjectId: string;
  subjectName: string;
  voiceLang: "id-ID" | "en-US";
  moduleSubtitle: string;
  officialReferences: string[];
  chapters: StudyChapter[];
  questionMappings: QuestionMappingGuide[];
  antiMisconceptionTips: string[];
}

export const STUDY_MODULES: SubjectStudyModule[] = [
  // 1. PENDIDIKAN PANCASILA
  {
    subjectId: "pancasila",
    subjectName: "Pendidikan Pancasila",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Kelas V (Bab 1–4 Lengkap) & Modul KKG Sidoarjo · Sejarah & Pengamalan Pancasila, Norma, Keragaman Budaya & NKRI",
    officialReferences: [
      "Buku Siswa & Panduan Guru Pendidikan Pancasila Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Ajar Pembelajaran Pendidikan Pancasila KKG SD Kabupaten Sidoarjo",
      "Naskah UUD NRI Tahun 1945, Risalah Sidang BPUPKI/PPKI & Latihan Pusmendik (pusmendik.kemdikbud.go.id)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Sejarah Kelahiran & Nilai Pancasila dalam Kehidupanku",
        summary: "Menguasai kronologi perumusan Pancasila, makna lambang, dan wujud pengamalan sila ke-1 hingga ke-5.",
        table: {
          title: "Tabel Kronologi Perumusan & Pengamalan 5 Sila Pancasila",
          headers: ["Bagian / Sila", "Pengertian / Peristiwa", "Ciri Khas / Lambang", "Kunci Contoh / Tanggal"],
          rows: [
            ["BPUPKI & Yamin", "Badan penyelidik merancang dasar negara", "Ketua Dr. Radjiman; 5 asas lisan-tertulis", "29 Apr 1945 (dibentuk); 29 Mei (Yamin)"],
            ["Soepomo & Soekarno", "Negara integralistik & pidato Pancasila", "Nama 'Pancasila' (panca=5, sila=dasar)", "31 Mei (Soepomo); 1 Juni (Hari Lahir)"],
            ["Piagam Jakarta & PPKI", "Rumusan Panitia 9 & pengesahan resmi", "Sila 1 disempurnakan jadi Ketuhanan YME", "22 Juni (Piagam); 18 Agt 1945 (PPKI)"],
            ["Sila 1 & Sila 2", "Ketuhanan YME & Kemanusiaan Adil Beradab", "Bintang Emas (1) & Rantai Emas (2)", "Doa/toleransi agama (1); menolong teman (2)"],
            ["Sila 3, 4 & 5", "Persatuan, Kerakyatan, Keadilan Sosial", "Beringin (3), Banteng (4), Padi-Kapas (5)", "Piket/gotong royong (3); musyawarah (4); hemat (5)"],
          ],
        },
        keyPoints: [
          "Urutan tanggal sakti: 29 April (BPUPKI) → 29 Mei (Yamin) → 31 Mei (Soepomo) → 1 Juni (Soekarno) → 22 Juni (Piagam Jakarta) → 18 Agustus 1945 (Sah UUD & Pancasila oleh PPKI).",
          "Gotong royong adalah kepribadian bangsa Indonesia untuk meringankan pekerjaan berat dan mempererat persatuan.",
        ],
        examTip: "Doa/ibadah = Sila 1; empati = Sila 2; piket/persatuan = Sila 3; musyawarah = Sila 4; adil/hemat/nabung = Sila 5.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Norma dalam Kehidupanku, Hak, Kewajiban & Musyawarah",
        summary: "Membedakan 4 macam norma beserta sumber dan sanksinya serta keseimbangan hak, kewajiban, dan mufakat.",
        table: {
          title: "Tabel Klasifikasi 4 Norma, Hak-Kewajiban & Musyawarah",
          headers: ["Norma / Konsep", "Pengertian & Sumber", "Ciri Sanksi", "Contoh Penerapan"],
          rows: [
            ["Norma Agama", "Aturan dari wahyu Tuhan & kitab suci", "Dosa & siksa di akhirat", "Salat tepat waktu & berdoa"],
            ["Norma Kesusilaan", "Aturan suara hati nurani dari dalam diri", "Rasa malu, menyesal, bersalah", "Jujur & tidak menyontek saat ujian"],
            ["Norma Kesopanan", "Tata krama pergaulan masyarakat", "Teguran, dicela, dikucilkan", "Mengucap salam & salim guru"],
            ["Norma Hukum", "Aturan tertulis resmi lembaga negara", "Tegas memaksa: denda / penjara", "Memakai helm & patuh rambu jalan"],
            ["Hak vs Kewajiban", "Milik diterima vs tugas wajib ditunaikan", "Seimbang; kewajiban didahulukan", "Belajar tekun dahulu lalu terima nilai"],
          ],
        },
        keyPoints: [
          "Musyawarah mufakat adalah perundingan bersama untuk mencapai kata sepakat sesuai Sila ke-4.",
          "Bila usul kita ditolak dalam musyawarah, wajib menerima hasil bersama dengan lapang dada.",
        ],
        examTip: "Sanksi batin/malu = Kesusilaan; dicela warga = Kesopanan; denda/penjara tertulis = Hukum.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Keragaman Budaya Indonesiaku & Bhinneka Tunggal Ika",
        summary: "Mengenal makna semboyan persatuan, faktor keberagaman, serta kekayaan rumah adat dan kesenian daerah.",
        table: {
          title: "Tabel Semboyan Persatuan & Keragaman Budaya Daerah",
          headers: ["Aspek Budaya", "Pengertian / Asal", "Ciri Khas", "Contoh Daerah"],
          rows: [
            ["Bhinneka Tunggal Ika", "Berbeda-beda tetapi tetap satu jua", "Diambil dari Kitab Sutasoma", "Karangan Mpu Tantular (Majapahit)"],
            ["Faktor Keberagaman", "Penyebab suku & budaya beragam", "Letak strategis, kepulauan, iklim", "Indonesia > 17.000 pulau & > 1.300 suku"],
            ["Rumah Adat", "Arsitektur tradisional tiap provinsi", "Ciri atap & bahan khas iklim", "Joglo (Jatim/Jateng), Gadang (Sumbar), Tongkonan (Sulsel), Honai (Papua)"],
            ["Kesenian Daerah", "Tari, lagu, dan alat musik tradisi", "Memperkaya identitas nasional", "Tari Remo & Reog (Jatim), Angklung (Jabar)"],
          ],
        },
        keyPoints: [
          "Menghargai budaya daerah lain dan bangga memakai batik menjaga persatuan NKRI di tengah perbedaan.",
          "Kitab Sutasoma karya Mpu Tantular merupakan sumber asli semboyan Bhinneka Tunggal Ika.",
        ],
        examTip: "Rumah Joglo berasal dari Jawa Timur/Tengah; Gadang dari Sumatra Barat; Tongkonan dari Sulawesi Selatan; Honai dari Papua.",
      },
      {
        chapterNumber: "Bab 4",
        title: "Negaraku Indonesia (NKRI, Wilayah Daerah & Bela Negara)",
        summary: "Memahami bentuk negara kesatuan dalam UUD 1945, susunan wilayah Sidoarjo-Jawa Timur, dan sikap bela negara.",
        table: {
          title: "Tabel Bentuk Negara NKRI, Struktur Wilayah & Bela Negara",
          headers: ["Konsep NKRI", "Pengertian / Dasar Hukum", "Ciri Susunan", "Contoh Nyata Siswa"],
          rows: [
            ["Bentuk Negara", "Negara Kesatuan Republik Indonesia", "Tercantum Pasal 1 Ayat (1) UUD 1945", "Satu bendera, satu bahasa Indonesia, satu pemerintahan"],
            ["Wilayah Sidoarjo", "Susunan pemerintahan daerah otonom", "Provinsi → Kab/Kota → Kecamatan → Desa", "Desa/Kelurahan → Kec. Sedati/Waru → Kab. Sidoarjo → Prov. Jawa Timur"],
            ["Gotong Royong NKRI", "Kerja sama menjaga keutuhan wilayah", "Sukarela, rukun, tanpa pamrih", "Kerja bakti kampung & siskamling aman"],
            ["Bela Negara SD", "Kecintaan membela kehormatan bangsa", "Belajar giat, disiplin, jaga fasilitas", "Tertib upacara, raih prestasi, jaga kebersihan"],
          ],
        },
        keyPoints: [
          "Kabupaten Sidoarjo merupakan wilayah administratif di Provinsi Jawa Timur berjuluk Kota Delta.",
          "Keutuhan NKRI dijaga dengan persatuan di rumah, sekolah, dan masyarakat sesuai Pasal 1 Ayat (1) UUD 1945.",
        ],
        examTip: "Pasal 1 Ayat (1) UUD 1945 menegaskan Indonesia ialah Negara Kesatuan yang berbentuk Republik.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–8", topic: "Sejarah BPUPKI, Piagam Jakarta & PPKI", keyRule: "29 Mei Yamin, 31 Mei Soepomo, 1 Juni Soekarno, 22 Juni Piagam Jakarta, 18 Agt PPKI." },
      { questionRange: "Soal 9–14", topic: "Pengamalan Sila 1–5 & Gotong Royong", keyRule: "Bintang (1), Rantai (2), Beringin (3), Banteng (4), Padi-Kapas (5)." },
      { questionRange: "Soal 15–20", topic: "Empat Macam Norma & Sanksinya", keyRule: "Agama=dosa, Kesusilaan=malu hati nurani, Kesopanan=dicela, Hukum=denda/penjara." },
      { questionRange: "Soal 21–24", topic: "Hak, Kewajiban & Musyawarah Mufakat", keyRule: "Dahulukan kewajiban daripada menuntut hak; terima keputusan mufakat dengan lapang dada." },
      { questionRange: "Soal 25–27", topic: "Bhinneka Tunggal Ika & Keragaman Budaya", keyRule: "Kitab Sutasoma Mpu Tantular; Rumah Joglo Jatim; Tari Remo; sikap toleransi budaya." },
      { questionRange: "Soal 28–30", topic: "NKRI Pasal 1 UUD 1945, Wilayah & Bela Negara", keyRule: "NKRI berbentuk Republik; Kab. Sidoarjo di Prov. Jatim; bela negara siswa SD." },
    ],
    antiMisconceptionTips: [
      "1 Juni adalah Hari Lahir Pancasila (pidato Soekarno), sedangkan pengesahan resmi sebagai dasar negara adalah 18 Agustus 1945 oleh PPKI.",
      "Sanksi norma kesusilaan berasal dari batin/hati nurani (malu & menyesal), sedangkan kesopanan berasal dari masyarakat (dicela).",
    ],
  },

  // 2. BAHASA INGGRIS
  {
    subjectId: "inggris",
    subjectName: "Bahasa Inggris",
    voiceLang: "en-US",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek 'My Next Words Grade 5' (Units 1–10 Lengkap) & Modul KKG Sidoarjo · Tastes, Fruits, Quantities, Kitchen, Places, Body & Comparisons",
    officialReferences: [
      "Buku Siswa 'My Next Words Grade 5 - Student's Book' (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pembelajaran Bahasa Inggris Kelas V KKG SD Kabupaten Sidoarjo",
      "Oxford Primary English Grammar & Latihan Asesmen Pusmendik (pusmendik.kemdikbud.go.id)",
    ],
    chapters: [
      {
        chapterNumber: "Units 1–3",
        title: "Food Tastes, Tropical Fruits, Quantities & Prices",
        summary: "Menguasai kosakata rasa, buah tropis, penggunaan How many vs How much, partitives, dan harga Rupiah.",
        table: {
          title: "Table of Tastes, Fruits, Countable/Uncountable & Partitives",
          headers: ["Category", "Meaning / Grammar Rule", "Key Clue", "Examples"],
          rows: [
            ["5 Food Tastes", "Rasa makanan & minuman", "Adjective of taste", "sweet (manis), sour (asam), salty (asin), bitter (pahit), spicy (pedas)"],
            ["Tropical Fruits", "Buah tropis khas Nusantara", "Modul KKG Sidoarjo", "starfruit (belimbing), snake fruit (salak), guava (jambu), mango (mangga)"],
            ["How many vs much", "Menanyakan jumlah / harga benda", "many=bisa dihitung; much=tak bisa/harga", "How many apples?; How much sugar? / How much is a kilo? (Rp20.000)"],
            ["Partitives", "Satuan takaran / wadah benda", "Untuk uncountable nouns", "a glass of water, two spoons of sugar, a bowl of bakso, a kilo of mangoes"],
          ],
        },
        keyPoints: [
          "Countable nouns (apple, carrot, mango) pakai 'How many'; uncountable nouns (sugar, water) & harga (price) pakai 'How much'.",
          "Terjemahan baku: 'There are ten snake fruits in a kilo' = Ada sepuluh buah salak dalam sekilo.",
        ],
        examTip: "Menanyakan harga ('... is a kilo of guava?') atau benda cair/bubuk (water, sugar) selalu memakai 'How much'.",
      },
      {
        chapterNumber: "Unit 4 & Kitchen",
        title: "Kitchen Utensils, Cooking Verbs, Sequence & Health",
        summary: "Mengenal alat dapur, kata kerja resep, urutan langkah memasak, permintaan sopan, dan kosakata sakit.",
        table: {
          title: "Table of Kitchen Utensils, Recipe Sequence & Health Problems",
          headers: ["Topic", "Rule / Indonesian Meaning", "Position / Clue", "Examples"],
          rows: [
            ["Kitchen Utensils", "Peralatan memasak di dapur", "Fungsi spesifik alat", "blender (jus), frying pan (wajan goreng), cutting board (talenan), grater (parutan)"],
            ["Cooking Verbs", "Kata kerja dalam teks prosedur", "Kalimat perintah resep", "peel (mengupas), boil (merebus), fry (menggoreng), slice (mengiris)"],
            ["Sequence Words", "Kata urutan langkah resep", "Awal–Tengah–Akhir", "First (awal), Next / Then / After that (tengah), Finally (akhir)"],
            ["Health & Requests", "Masalah kesehatan & minta tolong", "Unit 4 My Next Words", "stomachache (sakit perut), toothache (sakit gigi); 'Pass me the salt?' → 'Sure, here it is.'"],
          ],
        },
        keyPoints: [
          "Awal resep selalu memakai 'First', bagian tengah 'Next/Then', dan langkah penutup selalu memakai 'Finally'.",
          "Alat mengupas buah = peel; merebus air = boil; parutan = grater; talenan = cutting board.",
        ],
        examTip: "Perhatikan posisi titik-titik pada soal resep: di kalimat pertama pilih 'First', di akhir pilih 'Finally'.",
      },
      {
        chapterNumber: "Units 5–6",
        title: "Public Places, Clothes, Directions & Prepositions",
        summary: "Menguasai tempat umum, pakaian (Unit 5), petunjuk arah jalan, dan preposisi letak benda/tempat.",
        table: {
          title: "Table of Public Places, Clothes, Directions & Prepositions",
          headers: ["Category", "Meaning / Function", "Opposite / Clue", "Examples"],
          rows: [
            ["Public Places", "Tempat pelayanan umum di kota", "Fungsi tempat", "bank (menabung), hospital (dokter), drugstore (beli obat), railway station (kereta)"],
            ["Directions", "Petunjuk arah lalu lintas jalan", "Belok & persimpangan", "Go straight (lurus), Turn left (belok kiri), intersection (perempatan), T-junction (pertigaan)"],
            ["Prepositions", "Kata depan penunjuk posisi", "in front of ↔ behind", "between (antara 2 tempat), across from (seberang jalan), inside (di dalam), behind (di belakang)"],
            ["Clothes (Unit 5)", "Kosakata pakaian sehari-hari", "Unit 5 My Next Words", "uniform (seragam), shirt (kemeja), skirt (rok), trousers (celana panjang), raincoat (jas hujan)"],
          ],
        },
        keyPoints: [
          "Lawan kata preposisi 'in front of' (di depan) adalah 'behind' (di belakang); 'between' artinya di antara dua tempat.",
          "Respons sopan setelah ditolong menunjukkan jalan ('Thank you so much') adalah 'You're welcome'.",
        ],
        examTip: "Intersection = perempatan jalan; drugstore = apotek (beli obat); railway station = stasiun kereta api.",
      },
      {
        chapterNumber: "Units 7–10",
        title: "Body Parts, Degrees of Comparison & Ordinal Dates",
        summary: "Menguasai fungsi bagian tubuh, perbandingan Comparative & Superlative, serta nama bulan dan tanggal bertingkat.",
        table: {
          title: "Table of Body Parts, Comparisons (-er/-est) & Months-Dates",
          headers: ["Grammar / Topic", "Pattern / Rule", "Word Length Clue", "Examples"],
          rows: [
            ["Body Parts (Unit 6–7)", "Bagian tubuh & kegunaannya", "Subject + use + part + to + V1", "eyes to see (melihat), ears to hear (mendengar), nose to smell (mencium), teeth to chew"],
            ["Comparative", "Membandingkan 2 benda ('lebih ... daripada')", "1 suku kata: + -er + than; ≥2 suku kata: more + adj + than", "taller than (lebih tinggi), smaller than, more expensive than (lebih mahal)"],
            ["Superlative", "Tingkat paling ('ter- / paling ...')", "1 suku kata: the + adj + -est; ≥2 suku kata: the most + adj", "the biggest (paling besar), the tallest, the most expensive (paling mahal)"],
            ["Months & Dates", "Nama bulan & angka urutan tanggal", "1st (first), 2nd (second), 3rd (third), 17th (seventeenth)", "August 17th = Indonesia's Independence Day (Hari Kemerdekaan RI)"],
          ],
        },
        keyPoints: [
          "Rumus cepat perbandingan: 2 benda (ada kata 'than') pakai -er / more; paling se-dunia (ada kata 'the') pakai -est / most.",
          "Bulan ke-8 adalah August; tanggal 17 ditulis 17th (seventeenth).",
        ],
        examTip: "Jika ada kata 'than' di soal perbandingan, pilih akhiran '-er' atau 'more ...'. Jika ada 'the' tanpa 'than', pilih '-est' atau 'the most ...'.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Reading: Making Mango Juice", keyRule: "Two kilos, Twenty thousand rupiah, A blender, Sugar (uncountable)." },
      { questionRange: "Soal 5–10", topic: "Tropical Fruits, How many/much & Partitives", keyRule: "starfruit, snake fruit, apples=How many, harga/sugar=How much, glass of water." },
      { questionRange: "Soal 11–17", topic: "Kitchen Utensils, Cooking Verbs & Sequence", keyRule: "frying pan, cutting board, peel, boil, First ... Finally." },
      { questionRange: "Soal 18–22", topic: "Public Places & Directions", keyRule: "bank, hospital, drugstore, Turn left, intersection (perempatan)." },
      { questionRange: "Soal 23–26", topic: "Prepositions & Body / Clothes", keyRule: "between, across from, inside, behind (opposite of in front of)." },
      { questionRange: "Soal 27–30", topic: "Comparison (-er/-est), Dates, Grater & Station", keyRule: "Comparative taller than / Superlative the biggest / August 17th / railway station." },
    ],
    antiMisconceptionTips: [
      "Intersection = perempatan jalan (4 arah), sedangkan pertigaan (3 arah) disebut T-junction.",
      "Comparative membandingkan 2 hal (wajib pakai 'than'), sedangkan Superlative menyatakan paling unggul (wajib pakai 'the').",
    ],
  },

  // 3. BASA JAWA
  {
    subjectId: "jawa",
    subjectName: "Basa Jawa",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Mulok Jatim 'Tantri Basa Kelas V' (Wulangan 1–6 Lengkap) & Modul KKG Sidoarjo · Dheskripsi-Narasi, Pawarta, Crita Rakyat, Macapat, Paribasan & Aksara Jawa",
    officialReferences: [
      "Buku Paket Muatan Lokal Jawa Timur 'Tantri Basa Kelas V SD' (Dinas Pendidikan Provinsi Jawa Timur)",
      "Modul Pembelajaran Bahasa Daerah KKG Basa Jawa SD Kabupaten Sidoarjo",
      "Kamus Basa Jawa Pepak, Paramasastra Jawa & Portal Sastra Daerah Kemendikdasmen",
    ],
    chapters: [
      {
        chapterNumber: "Wulangan 1",
        title: "Teks Dheskripsi, Narasi, Wisata Sidoarjo & Unggah-Ungguh Basa",
        summary: "Mbedakake dheskripsi vs narasi, papan wisata Sidoarjo, sarta aturan nggunakake Krama Alus kanthi trep.",
        table: {
          title: "Tabel Teks Dheskripsi-Narasi, Wisata Sidoarjo & Undha-Usuk",
          headers: ["Materi Wulangan 1", "Pangerten / Struktur", "Titikan / Aturan", "Tuladha Baku"],
          rows: [
            ["Teks Dheskripsi", "Nggambarake objek kanthi rinci", "Nganggo pancadriya; pamaca kaya weruh", "Candi Pari (Porong); endah=apik, plesiran=piknik, nengsemake=narik kawigaten"],
            ["Wisata Pulo Lusi", "Pulo bahari ing Kec. Jabon Sidoarjo", "Dumadi saka endhapan lumpur ing kali", "Wisata alam lan konservasi mangrove Sidoarjo"],
            ["Teks Narasi", "Nyritakake kedadeyan urut wektu", "Orientasi → Komplikasi (masalah) → Resolusi → Koda (amanat)", "Alur kronologis saka wiwitan nganti pungkasan"],
            ["Krama Alus / Inggil", "Basa alus kanggo ngajeni wong liya", "Wong tuwa/guru = tindak, dhahar, sare; Awake dhewe = kesah, nedha, tilem", "'Bapak lunga' → 'Bapak tindak dhateng Pulo Lusi.'"],
          ],
        },
        keyPoints: [
          "Tembung Krama Inggil (tindak, dhahar, sare) MUNG kanggo wong tuwa/guru; kanggo awake dhewe nganggo 'kesah, nedha, tilem'.",
          "Ing struktur teks narasi: Komplikasi = tuwuhe masalah, dene Koda = perangan pungkasan isi amanat.",
        ],
        examTip: "Ojo lali: Bapak → tindak; Kula → kesah (ora kena 'kula tindak'). Komplikasi = konflik/masalah.",
      },
      {
        chapterNumber: "Wulangan 2",
        title: "Pawarta (Berita), Syarat Pawarta, Kalawarti & Unsur 5W+1H",
        summary: "Mangerteni syarat faktual-aktual pawarta, majalah Jawa Timur, perangan pawarta, lan pitakon 5W+1H.",
        table: {
          title: "Tabel Syarat Pawarta, Kalawarti Jatim & Unsur 5W+1H",
          headers: ["Perangan / Unsur", "Pangerten / Pitakon Jawa", "Titikan Kunci", "Tuladha / Jinis"],
          rows: [
            ["Syarat Pawarta", "Faktual, Aktual, lan Jangkep 5W+1H", "Faktual = nyata ana buktine (dudu hoaks); Aktual = kabar anyar", "Pawarta dadakan: bencana alam & kacilakan"],
            ["Kalawarti Jatim", "Majalah berkala abasa Jawa", "Terbit ing Jawa Timur", "Panjebar Semangat lan Jaya Baya"],
            ["Teras Pawarta (Lead)", "Paragraf kapisan ing pawarta", "Ngemot inti sari pawarta paling wigati", "Papan sawise irah-irahan (judul)"],
            ["What / Who / Where", "Apa / Sapa / Ing ngendi", "Prastawa, paraga, lan papan panggonan", "Where = Ing ngendi kedadeyane?"],
            ["When / Why / How", "Kapan / Geneya (Yagene) / Kepriye", "Wektu, sebab-musabab, lan proses", "Why = sebab; When = wektu; How = proses"],
          ],
        },
        keyPoints: [
          "Kalawarti basa Jawa misuwur ing Jawa Timur yaiku Panjebar Semangat lan Jaya Baya.",
          "Teras pawarta (lead) mapan ing paragraf kapisan kanggo nyimpulake inti pawarta.",
        ],
        examTip: "Faktual = kedadeyan nyata dudu hoaks; Why = Geneya/sebab; When = Kapan/wektu; Dadakan = bencana alam.",
      },
      {
        chapterNumber: "Wulangan 3",
        title: "Crita Rakyat, Jinis Crita, Watak Paraga & Sinopsis",
        summary: "Mbedakake 4 jinis crita rakyat, titikan anonim-gethok tular, watak paraga, lan cara gawe sinopsis.",
        table: {
          title: "Tabel Titikan & 4 Jinis Crita Rakyat sarta Unsur Crita",
          headers: ["Jinis / Unsur Crita", "Pangerten Baku", "Titikan Kunci", "Tuladha Crita"],
          rows: [
            ["Titikan Crita Rakyat", "Sifat asli warisan sastra lisan", "Anonim (tanpa jeneng pengarang); Gethok tular (lisan turun-temurun)", "Sumebar ing masyarakat Jawa"],
            ["Legendha", "Crita asal-usul sawijining panggonan", "Gegayutan jeneng desa/kutha/gunung", "Asal-usul Kutha Sidoarjo & Rawa Pening"],
            ["Fabel", "Crita kang paragane kewan-kewan", "Kewan bisa guneman & tumindak kaya manungsa", "Kancil lan Baya"],
            ["Sage & Mite", "Sejarah pahlawan & alam gaib/dewa", "Sage = kepahlawanan; Mite = kapercayan gaib", "Jaka Tingkir (Sage) & Nyi Roro Kidul (Mite)"],
            ["Protagonis & Sinopsis", "Paraga becik & ringkesan crita", "Amanat = pitutur luhur; sinopsis kudu urut alur asline", "Wiwiti maca kanthi titi saka awal nganti akhir"],
          ],
        },
        keyPoints: [
          "Bedakake kanthi cepet: asal-usul panggonan = Legendha; kewan = Fabel; pahlawan = Sage; gaib = Mite.",
          "Paraga watak becik diarani Protagonis, watak ala Antagonis; pesan luhur diarani Amanat.",
        ],
        examTip: "Anonim tegese ora dingerteni pengarange; Gethok tular tegese dicritakake lisan saka cangkem menyang cangkem.",
      },
      {
        chapterNumber: "Wulangan 4–6",
        title: "Tembang Macapat, Geguritan, Basa Rinengga & Aksara Jawa",
        summary: "Nguasai aturan tembang Macapat Pocung, geguritan, paribasan, sarta aksara Jawa pasangan lan sandhangan.",
        table: {
          title: "Tabel Tembang Macapat, Paribasan & Sandhangan Aksara Jawa",
          headers: ["Materi Lanjutan", "Pangerten Baku", "Aturan / Paugeran", "Tuladha Kunci"],
          rows: [
            ["Tembang Macapat", "Puisi tradhisional kaiket paugeran", "Guru Gatra (cacahe larik), Guru Wilangan (suku kata), Guru Lagu (swara pungkasan)", "Pocung: 4 gatra, 12u - 6i - 8u - 12a (watak santai/cangkriman)"],
            ["Geguritan", "Puisi Jawa modern kang bebas", "Ora kaiket guru gatra, wilangan, lan lagu", "Diwaca kanthi wirama, wirasa, lan ekspresi pas"],
            ["Basa Rinengga (Paribasan)", "Unen-unen ajeg teges wantah/kiasan", "Paribasan (ora pepindhan); Bebasan & Saloka (ngemu pepindhan)", "'Becik ketitik ala ketara' = tumindak becik lan ala bakal ketok burine"],
            ["Aksara Jawa & Pasangan", "20 aksara legena (ha-na-ca-ra-ka)", "Pasangan mateni vokal aksara ngarepe (ditulis ngisor/samping)", "Sandhangan swara: wulu(i), suku(u), taling(é), pepet(ê), taling tarung(o)"],
            ["Sandhangan Panyigeg", "Panyigeg konsonan ing pungkasan", "Mateni huruf h, r, ng, utawa mati murni", "wignyan (-h), layar (-r), cecak (-ng), pangkon (mateni ing pungkasan)"],
          ],
        },
        keyPoints: [
          "Paugeran Macapat telung perkara: Gatra = larik, Wilangan = cacahe suku kata, Lagu = huruf vokal pungkasan.",
          "Sandhangan Panyigeg wanda: wignyan (-h), layar (-r), cecak (-ng); yen mati liyane ing tengah nganggo Pasangan.",
        ],
        examTip: "Pocung guru wilangan & lagune 12u-6i-8u-12a (4 gatra). 'Becik ketitik ala ketara' tegese tumindak becik lan ala mesthi bakal ketara.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Teks Dheskripsi Candi Pari & Kosakata", keyRule: "Dheskripsi gambarake objek; plesiran=piknik; nengsemake=narik kawigaten." },
      { questionRange: "Soal 5–10", topic: "Narasi (Komplikasi, Koda), Pulo Lusi & Krama Alus", keyRule: "Komplikasi=masalah; Koda=amanat; 'Bapak tindak'; Pulo Lusi=endhapan lumpur." },
      { questionRange: "Soal 11–17", topic: "Pawarta, Kalawarti Jatim, Lead & 5W+1H", keyRule: "Faktual=nyata; Panjebar Semangat & Jaya Baya; Why=sebab; When=wektu; lead=paragraf 1." },
      { questionRange: "Soal 18–24", topic: "Crita Rakyat (Legendha, Fabel, Sage, Mite, Protagonis)", keyRule: "Anonim, gethok tular; Sidoarjo=Legendha; Kancil=Fabel; Jaka Tingkir=Sage; Nyi Roro Kidul=Mite." },
      { questionRange: "Soal 25–30", topic: "Macapat Pocung, Geguritan, Paribasan & Aksara Jawa", keyRule: "Guru gatra/wilangan/lagu; Paribasan Becik ketitik ala ketara; Pasangan mateni aksara ngarepe." },
    ],
    antiMisconceptionTips: [
      "Tembung Krama Inggil 'tindak' mung kanggo wong tuwa/guru. Kanggo awake dhewe kudu nganggo 'kesah' ('Kula kesah').",
      "Aja ketukar guru wilangan (cacahe suku kata) karo guru lagu (swara vokal a/i/u/e/o ing pungkasaning larik).",
    ],
  },

  // 4. BAHASA INDONESIA
  {
    subjectId: "indonesia",
    subjectName: "Bahasa Indonesia",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek 'Bergerak Bersama Kelas V' (Bab 1–8 Lengkap) · Kata Sifat, KBBI, Majas, Pembuatan Buku, Imbuhan me-/ter-, EYD V & Pantun",
    officialReferences: [
      "Buku Siswa & Panduan Guru Bahasa Indonesia 'Bergerak Bersama' Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pendamping KKG SD Kabupaten Sidoarjo & Latihan Asesmen Pusmendik (pusmendik.kemdikbud.go.id)",
      "Kamus Besar Bahasa Indonesia (kbbi.kemdikbud.go.id) & EYD Edisi V Badan Bahasa Kemendikbudristek",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1–2",
        title: "Aku yang Unik & Buku Jendela Dunia (Teks, Majas & Pembuatan Buku)",
        summary: "Menguasai kata sifat, KBBI, akrostik, unsur cerita, majas, fiksi-nonfiksi, peran pembuat buku, dan kalimat langsung.",
        table: {
          title: "Tabel Kata Sifat, Majas, Proses Pembuatan Buku & Kalimat Langsung",
          headers: ["Konsep Bab 1–2", "Pengertian Baku", "Ciri / Aturan Kunci", "Contoh / Tokoh"],
          rows: [
            ["Kata Sifat & KBBI", "Kata pewatak tokoh & cara cari arti kata", "Imbuhan pe- (penyabar); cari di KBBI wajib lewat KATA DASAR", "menghargai → cari 'harga'; sinonim ramah=supel; optimis × pesimis"],
            ["Akrostik & Setara", "Puisi huruf awal vertikal & gabung 2 klausa", "Majemuk setara pertentangan pakai 'tetapi / sedangkan'", "Rina pendiam, tetapi ia sangat cerdas."],
            ["Unsur Cerita & Majas", "Tema, tokoh, sudut pandang, gaya bahasa", "Metafora (julukan), Personifikasi (benda hidup), Hiperbola (berlebihan)", "si kutu buku (Metafora); pena menari (Personifikasi); menggelegar (Hiperbola)"],
            ["Pembuatan Buku", "Pihak & bagian buku ('Kelinci Kecil & Pipit')", "Editor cek ejaan/tata bahasa; Ilustrator buat gambar; Sinopsis ringkas sampul belakang", "Buku jendela dunia; R.A. Kartini pahlawan gemar membaca; Nonfiksi = fakta"],
            ["Kalimat Langsung", "Ucapan persis vs diubah ('agar/bahwa')", "Langsung: koma sebelum petik, tanda baca DI DALAM petik penutup", "Ibu berkata, \"Rajinlah belajar!\" → Ayah berpesan agar aku rapi."],
          ],
        },
        keyPoints: [
          "Teks Kemendikbud 'Rana dan Rani' mengajarkan kembar identik pun punya keunikan sifat berbeda; kata imbuhan pe- menyatakan watak.",
          "Dalam penerbitan buku: Penulis (mengarang), Ilustrator (menggambar), Editor/Penyunting (memeriksa ejaan & tata bahasa), Penerbit (mencetak & edarkan).",
        ],
        examTip: "Cari lema KBBI selalu pakai kata dasar tanpa imbuhan! Tanda seru/titik kalimat langsung selalu DI DALAM tanda petik.",
      },
      {
        chapterNumber: "Bab 3–4",
        title: "Hobi, Awalan me- (KTSP), Teks Prosedur, Surat & Paragraf",
        summary: "Menguasai teks deskripsi, peluluhan me-, kalimat perintah, teks prosedur, surat pribadi, ADIKSIMBA, dan infografik.",
        table: {
          title: "Tabel Struktur Teks, Awalan me- (KTSP), ADIKSIMBA & Paragraf",
          headers: ["Materi Bab 3–4", "Pengertian / Bagian", "Ciri / Kaidah Baku", "Contoh Penerapan"],
          rows: [
            ["Teks Deskripsi", "Identifikasi – Deskripsi Bagian – Simpulan", "Deskripsi bagian merinci ciri fisik & sifat objek dengan pancadriya", "Menggambarkan ciri taman sekolah"],
            ["Awalan me- (KTSP)", "K, T, S, P luluh jika diikuti huruf vokal", "1 suku kata berubah menjadi 'menge-'", "me+sapu=menyapu; me+tulis=menulis; me+cat=mengecat"],
            ["Prosedur & Surat", "Tujuan–Alat Bahan–Langkah; Salam Pembuka", "Kalimat perintah/petunjuk pakai akhiran -kan & -lah", "Siapkan bahan! Guntinglah pola!; Surat: 'Halo Sahabatku,'"],
            ["ADIKSIMBA & Deduktif", "Mengapa = alasan; Deduktif = awal paragraf", "Deduktif = kalimat utama di DEPAN; Infografik = teks + visual", "Kisah wirausaha Nadya Hersa (Bab 4 Kemendikbud)"],
          ],
        },
        keyPoints: [
          "Rumus luluh awalan me-: huruf awal K-T-S-P diikuti vokal PASTI luluh (sapu → menyapu, tulis → menulis); 1 suku kata jadi menge- (cat → mengecat).",
          "Paragraf Deduktif = kalimat utama di Depan (awal); kata tanya 'Mengapa' menanyakan sebab/alasan.",
        ],
        examTip: "Cek huruf kedua kata dasar setelah me-: bila vokal setelah K/T/S/P maka luluh; bila hanya 1 suku kata maka memakai menge-.",
      },
      {
        chapterNumber: "Bab 5–6",
        title: "Menjadi Warga Dunia & Cinta Indonesia (Singkatan, Fakta & EYD V)",
        summary: "Membedakan singkatan vs akronim, kalimat fakta vs opini, serta kaidah huruf kapital dan angka dalam EYD V.",
        table: {
          title: "Tabel Singkatan vs Akronim, Fakta vs Opini & EYD Edisi V",
          headers: ["Materi Bab 5–6", "Pengertian Singkat", "Ciri Pembeda", "Contoh Baku EYD V"],
          rows: [
            ["Singkatan", "Bentuk pendek gabungan huruf awal / penggalan", "Dieja huruf demi huruf atau bukan kata baru", "SD, NKRI, KTP, yth. (yang terhormat), hlm."],
            ["Akronim", "Gabungan huruf/suku kata dilafalkan seperti kata", "Diucapkan utuh layaknya kata wajar", "Pemilu (Pemilihan Umum), Puskesmas, Posyandu"],
            ["Kalimat Fakta", "Pernyataan sesuai kenyataan yang terbukti benar", "Ada angka, waktu, tempat pasti, objektif", "Kemerdekaan Indonesia diproklamasikan pada 17 Agustus 1945."],
            ["Kalimat Opini", "Pendapat, perkiraan, atau penilaian pribadi", "Ada kata 'menurut, sebaiknya, sangat, mungkin'", "Menurutku, Taman Kota Sidoarjo adalah taman paling nyaman."],
            ["Huruf Kapital EYD V", "Huruf besar pada awal & nama khusus", "Nama orang, gelar, bulan, hari, agama, geografi", "Hari Senin di Surabaya; Sungai Brantas; Bapak Drs. Ahmad"],
          ],
        },
        keyPoints: [
          "Singkatan dieja huruf per huruf (SD, NKRI), sedangkan Akronim dibaca langsung sebagai kata baru (Pemilu, Puskesmas).",
          "Fakta bersifat pasti dan dapat dibuktikan kebenarannya; Opini adalah pendapat pribadi yang belum tentu disetujui semua orang.",
        ],
        examTip: "Kata 'sebaiknya, menurutku, paling enak' menandakan Kalimat Opini. Penulisan gelar & nama geografis wajib diawali Huruf Kapital.",
      },
      {
        chapterNumber: "Bab 7–8",
        title: "Sayangi Bumi & Bergerak Bersama (Kalimat Bertingkat, ter- & Pantun)",
        summary: "Menguasai kalimat majemuk bertingkat sebab-akibat, makna awalan ter-, teks pidato/persuasi, dan aturan pantun nasihat.",
        table: {
          title: "Tabel Kalimat Bertingkat Sebab-Akibat, Awalan ter- & Pantun",
          headers: ["Materi Bab 7–8", "Pengertian / Makna", "Ciri / Struktur", "Contoh Kalimat / Bait"],
          rows: [
            ["Majemuk Bertingkat", "Kalimat dengan induk & anak kalimat", "Hubungan sebab-akibat pakai 'karena / sehingga / akibatnya'", "Sungai meluap karena warga membuang sampah sembarangan."],
            ["Awalan ter- (Paling)", "Menyatakan tingkatan paling (superlatif)", "Dapat diganti dengan kata 'paling'", "Rani menjadi siswi terpandai di kelasnya."],
            ["Awalan ter- (Tak Sengaja)", "Menyatakan perbuatan tidak disengaja / keadaan", "Terjadi tiba-tiba tanpa niat", "Adik terjatuh di halaman; pintu kelas terbuka lebar."],
            ["Pantun Nasihat", "Puisi lama Melayu berisi petuah bijak", "4 baris, 8–12 suku kata, rima a-b-a-b", "Baris 1–2 sampiran, Baris 3–4 isi/nasihat"],
          ],
        },
        keyPoints: [
          "Konjungsi 'karena' menyatakan sebab, sedangkan 'sehingga' menyatakan akibat pada kalimat majemuk bertingkat.",
          "Dalam pantun, rima akhirnya berselang a-b-a-b; pesan utama pantun selalu berada pada baris ke-3 dan ke-4 (isi).",
        ],
        examTip: "Bedakan rima pantun a-b-a-b (baris 1 sama bunyi dengan 3, baris 2 dengan 4) dan fokus cari makna pantun di baris 3–4.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–5", topic: "Teks Bacaan, Majas & Unsur Intrinsik", keyRule: "Metafora=kiasan, Personifikasi=benda hidup; tema=ide pokok; protagonis vs antagonis." },
      { questionRange: "Soal 6–12", topic: "Kata Sifat, Sinonim-Antonim, KBBI & Deskripsi", keyRule: "KBBI pakai kata dasar ('harga'); akrostik vertikal; deskripsi bagian merinci fisik." },
      { questionRange: "Soal 13–19", topic: "Pembuatan Buku (Editor, Ilustrator), Hiperbola & Nonfiksi", keyRule: "Editor cek ejaan; Ilustrator gambar; Sinopsis ringkasan; Nonfiksi fakta (ensiklopedia)." },
      { questionRange: "Soal 20–24", topic: "Kalimat Langsung-Tidak Langsung, Deduktif, ADIKSIMBA & me-", keyRule: "Tanda baca di dalam petik; Deduktif di awal; Mengapa=alasan; sapu→menyapu." },
      { questionRange: "Soal 25–30", topic: "Singkatan-Akronim, Fakta-Opini, Sebab-Akibat, ter- & Pantun", keyRule: "Akronim dibaca kata (Pemilu); Opini pendapat; Pantun rima a-b-a-b isi di baris 3–4." },
    ],
    antiMisconceptionTips: [
      "K-T-S-P hanya luluh jika diikuti huruf vokal (me- + tulis = menulis; tetapi me- + traktir = mentraktir karena diikuti konsonan r).",
      "Pada pantun, baris 1–2 hanyalah sampiran pengantar bunyi; arti atau nasihat pantun SELALU ada di baris 3–4.",
    ],
  },

  // 5. BTQ (BACA TULIS AL-QUR'AN)
  {
    subjectId: "btq",
    subjectName: "Baca Tulis Al-Qur'an (BTQ)",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Modul Mulok KKG Kabupaten Sidoarjo Kelas 5 SD · Surah Al-Lahab & An-Nasr, Mim Sukun, Nun Sukun/Tanwin, Mad, Qalqalah, Waqaf & Menulis Arab",
    officialReferences: [
      "Buku Modul Muatan Lokal BTQ Kelas 5 SD/MI KKG Kabupaten Sidoarjo",
      "Kaidah Tajwid Praktis (Tuhfatul Athfal & Hidayatus Shibyan)",
      "Mushaf Al-Qur'an Standar Indonesia (quran.kemenag.go.id — Lajnah Pentashihan Mushaf Kemenag RI)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Surah Al-Lahab (Al-Masad) & Surah An-Nasr",
        summary: "Menguasai arti, jumlah ayat, golongan surah, asbabun nuzul, serta pesan kandungan kedua surah.",
        table: {
          title: "Tabel Perbandingan Surah Al-Lahab dan Surah An-Nasr",
          headers: ["Aspek Surah", "Surah Al-Lahab (Ke-111)", "Surah An-Nasr (Ke-110)", "Pesan / Ayat Kunci"],
          rows: [
            ["Arti & Nama Lain", "Gejolak Api (nama lain: Al-Masad / Sabut)", "Pertolongan Allah Swt.", "Al-Lahab turun di Mekah; An-Nasr di Madinah"],
            ["Jumlah & Golongan", "5 ayat · Makkiyah (sebelum hijrah)", "3 ayat · Madaniyah (sesudah hijrah)", "Makkiyah=sebelum hijrah; Madaniyah=sesudah hijrah"],
            ["Asbabun Nuzul", "Abu Lahab mencela Nabi di Bukit Shafa", "Kemenangan Fathu Makkah & isyarat Haji Wada'", "Allah membalas penghalang dakwah dengan azab"],
            ["Kandungan Inti", "Harta Abu Lahab tak berguna; istrinya (Ummu Jamil) penyebar fitnah", "Saat menang wajib bertasbih, tahmid, istighfar; Allah At-Tawwab", "Ayat 2 Al-Lahab: مَا أَغْنَىٰ عَنْهُ مَالُهُ; At-Tawwab = Penerima Tobat"],
          ],
        },
        keyPoints: [
          "Al-Lahab = 5 ayat, Makkiyah, artinya Gejolak Api; An-Nasr = 3 ayat, Madaniyah, artinya Pertolongan.",
          "Asmaulhusna pada akhir ayat ke-3 Surah An-Nasr (تَوَّابًا) adalah At-Tawwab (Allah Maha Penerima Tobat).",
        ],
        examTip: "Hammālatal hathab (pembawa kayu bakar) ialah kiasan bagi istri Abu Lahab yang gemar menyebar fitnah.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Hukum Tajwid Mim Sukun (مْ) & Nun Sukun / Tanwin (نْ / ً ٍ ٌ)",
        summary: "Menguasai 3 hukum Mim Sukun dan 5 hukum Nun Sukun/Tanwin beserta huruf dan cara membacanya.",
        table: {
          title: "Tabel Lengkap Hukum Mim Sukun & Nun Sukun / Tanwin",
          headers: ["Hukum Bacaan", "Huruf Pertemuan", "Cara Membaca Baku", "Contoh Lafaz"],
          rows: [
            ["Ikhfa' Syafawi", "مْ + ب (Ba)", "Samar di bibir + dengung 2 harakat", "تَرْمِيهِمْ بِحِجَارَةٍ"],
            ["Idgham Mimi", "مْ + م (Mim)", "Melebur masuk huruf mim + dengung", "لَهُمْ مَا يَشَاءُونَ"],
            ["Izhar Syafawi", "مْ + 26 huruf selain م & ب", "Jelas terang di bibir tanpa dengung", "هُمْ فِيهَا خَالِدُونَ"],
            ["Izhar Halqi", "نْ/tanwin + 6 huruf (ء هـ ع ح غ خ)", "Jelas di tenggorokan tanpa dengung", "مَنْ آمَنَ"],
            ["Idgham Bighunnah / Bila", "نْ/tanwin + ي ن م و (Bi) / ل ر (Bila)", "Yanmu = melebur dengung; Lam/Ra = lebur tanpa dengung", "مَنْ يَقُولُ / مِنْ رَبِّهِمْ"],
            ["Iqlab & Ikhfa' Haqiqi", "نْ/tanwin + ب (Iqlab) / 15 huruf (Ikhfa)", "Iqlab = nun ditukar mim berdengung; Ikhfa = samar dengung", "مِنْ بَعْدِ / مِنْ تَحْتِهَا"],
          ],
        },
        keyPoints: [
          "Syafawi khusus milik Mim Sukun (مْ); Halqi khusus milik Nun Sukun/Tanwin ketemu 6 huruf tenggorokan.",
          "Huruf Iqlab hanya satu yaitu Ba (ب); empat huruf Idgham Bighunnah disingkat YANMU (ي ن م و).",
        ],
        examTip: "Jika ada مْ bertemu ب = Ikhfa' Syafawi; tetapi jika نْ bertemu ب = Iqlab (bunyi nun jadi mim).",
      },
      {
        chapterNumber: "Bab 3",
        title: "Hukum Mad (Panjang), Qalqalah (Pantulan) & Tanda Waqaf",
        summary: "Memahami dasar bacaan panjang Mad, lima huruf pantul Qalqalah, dan tanda berhenti (Waqaf) dalam Al-Qur'an.",
        table: {
          title: "Tabel Hukum Mad, Qalqalah Sughra-Kubra & Tanda Waqaf",
          headers: ["Hukum Tajwid", "Pengertian / Huruf", "Ciri / Panjang Bacaan", "Contoh Lafaz"],
          rows: [
            ["Mad Thabi'i (Asli)", "Alif setelah fathah, Ya sukun setelah kasrah, Wawu sukun setelah dhammah", "Dibaca panjang tepat 2 harakat (1 alif)", "قَالَ ، قِيلَ ، يَقُولُ"],
            ["Mad Wajib & Jaiz", "Mad Thabi'i bertemu Hamzah (satu kata = Wajib; beda kata = Jaiz)", "Panjang 4–5 harakat (Wajib lebih ditekankan)", "جَاءَ (Wajib); إِنَّا أَعْطَيْنَاكَ (Jaiz)"],
            ["Qalqalah Sughra & Kubra", "5 huruf pantul: ق ط ب ج د (baju di toko)", "Sughra = sukun asli di tengah kata (pantul ringan); Kubra = sukun karena waqaf di akhir ayat (pantul kuat)", "يَدْخُلُونَ (Sughra); لَهَبٍ وَتَبَّ (Kubra)"],
            ["Tanda Waqaf", "Tanda berhenti/lanjut pada Mushaf", "مـ (Waqaf Lazim=wajib berhenti); لا (larangan berhenti); ج (Jaiz=boleh berhenti/lanjut)", "Memelihara ketepatan makna ayat"],
          ],
        },
        keyPoints: [
          "Lima huruf Qalqalah disingkat BA-JU-DI-TO-KO (ب ج د ط ق); di tengah = Sughra (kecil), di akhir waqaf = Kubra (besar).",
          "Mad Thabi'i dipanjangkan 2 harakat; bertemu Hamzah satu kata menjadi Mad Wajib Muttashil (4–5 harakat).",
        ],
        examTip: "Hafal 5 huruf Qalqalah (ق ط ب ج د). Tanda waqaf مـ berarti wajib berhenti; لا berarti dilarang berhenti.",
      },
      {
        chapterNumber: "Bab 4",
        title: "Lam Jalalah, Huruf Ra', Alif Lam & Kaidah Menulis Arab",
        summary: "Membedakan Tafkhim vs Tarqiq, Alif Lam Qamariyah vs Syamsiyah, serta huruf pemutus sambungan Arab.",
        table: {
          title: "Tabel Tafkhim-Tarqiq, Alif Lam & Kaidah Sambung Huruf Arab",
          headers: ["Hukum / Kaidah", "Syarat / Tanda Baca", "Cara Membaca / Menulis", "Contoh Lafaz"],
          rows: [
            ["Lam Jalalah Tafkhim / Tarqiq", "Didahului fathah/dhammah (Tebal) vs kasrah (Tipis)", "Tebal = Tafkhim; Tipis = Tarqiq", "رَسُولُ اللّٰهِ (Tebal) vs بِسْمِ اللّٰهِ (Tipis)"],
            ["Ra' Tafkhim & Tarqiq", "Berharakat fathah/dhammah (Tebal) vs kasrah (Tipis)", "Tebal angkat lidah; Tipis rendahkan lidah", "رَبَّنَا (Tebal) vs رِزْقًا (Tipis)"],
            ["Alif Lam Qamariyah", "Ada tanda sukun di atas huruf Lam (الْ)", "Huruf Lam dibaca JELAS / terang", "الْقَمَرُ ، الْحَمْدُ"],
            ["Alif Lam Syamsiyah", "Ada tanda tasydid pada huruf sesudah Lam", "Huruf Lam MELEBUR tidak terbaca", "الشَّمْسُ ، النَّاسُ"],
            ["Menulis Huruf Arab", "Ditulis dari arah kanan ke kiri", "6 huruf TIDAK bisa disambung ke kiri: ا د ذ ر ز و", "Contoh sambung terputus: رَسُولٌ"],
          ],
        },
        keyPoints: [
          "Arah menulis Arab selalu kanan ke kiri; 6 huruf pemutus kiri adalah Alif, Dal, Dzal, Ra, Zai, Wawu (ا د ذ ر ز و).",
          "Sukun di huruf Lam = Qamariyah (dibaca jelas); Tasydid sesudah Lam = Syamsiyah (huruf Lam melebur).",
        ],
        examTip: "Fathah/Dhammah membuat Lam & Ra' dibaca Tafkhim (tebal); Kasrah membuat keduanya dibaca Tarqiq (tipis).",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Asbabun Nuzul & Makna Surah Al-Lahab & An-Nasr", keyRule: "Al-Lahab=5 ayat Makkiyah Gejolak Api; An-Nasr=3 ayat Madaniyah Pertolongan." },
      { questionRange: "Soal 5–8", topic: "Hukum Mim Sukun (Ikhfa' Syafawi, Idgham Mimi, Izhar)", keyRule: "مْ+ب=Ikhfa Syafawi; مْ+م=Idgham Mimi; selainnya=Izhar Syafawi." },
      { questionRange: "Soal 9–15", topic: "Lima Hukum Nun Sukun / Tanwin", keyRule: "Halqi (6 tenggorokan), Yanmu (Bighunnah), Lam/Ra (Bilaghunnah), Ba (Iqlab), 15 huruf (Ikhfa)." },
      { questionRange: "Soal 16–22", topic: "Lam Jalalah, Ra' (Tafkhim/Tarqiq) & Alif Lam", keyRule: "Fathah/dhammah=Tafkhim; kasrah=Tarqiq; Sukun=Qamariyah; Tasydid=Syamsiyah." },
      { questionRange: "Soal 23–25", topic: "Tafsir Al-Lahab, Mad & Qalqalah", keyRule: "Mad Thabi'i 2 harakat; Qalqalah Sughra tengah / Kubra akhir (ب ج د ط ق)." },
      { questionRange: "Soal 26–30", topic: "Tanda Waqaf, Menulis Arab (ا د ذ ر ز و) & At-Tawwab", keyRule: "Kanan ke kiri; 6 huruf tak sambung kiri; Waqaf مـ wajib berhenti; At-Tawwab." },
    ],
    antiMisconceptionTips: [
      "Hukum Syafawi selalu milik Mim Sukun (مْ), jangan pernah tertukar dengan hukum Nun Sukun (نْ).",
      "Huruf ب apabila didahului مْ disebut Ikhfa' Syafawi, tetapi apabila didahului نْ disebut Iqlab.",
    ],
  },

  // 6. IPAS
  {
    subjectId: "ipas",
    subjectName: "IPAS",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Kelas V (Bab 1–8 Lengkap) & Modul KKG Sidoarjo · Cahaya-Bunyi, Magnet, Ekosistem, Siklus Air, Tubuh, Geografi & Ekonomi",
    officialReferences: [
      "Buku Siswa & Guru IPAS Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pembelajaran Tematik IPAS KKG SD Kabupaten Sidoarjo & Asesmen Pusmendik",
      "Katalog Geografi, Fauna Wallace-Weber & Warisan Budaya Kabupaten Sidoarjo",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1 & 3",
        title: "Cahaya, Bunyi, Sifat Magnet & Energi Listrik",
        summary: "Menguasai sifat cahaya dan bunyi, perbedaan gema-gaung, sifat kutub magnet, dan transformasi listrik.",
        table: {
          title: "Tabel Sifat Cahaya, Bunyi, Magnet & Listrik",
          headers: ["Konsep Fisika", "Pengertian / Aturan", "Ciri Khas", "Contoh Peristiwa"],
          rows: [
            ["5 Sifat Cahaya", "Lurus, pantul, bias, urai, tembus bening", "Bias = belok saat beda kerapatan", "Pensil tampak patah di air (bias); pelangi (urai)"],
            ["Perambatan Bunyi", "Getaran benda butuh medium rambat", "Merambat padat-cair-gas; hampa = hening", "Suara terdengar lewat udara atau meja"],
            ["Gema vs Gaung", "Pantulan bunyi pada bidang keras", "Gema jelas sesudah; Gaung bersamaan", "Gema di tebing jurang; gaung di aula sempit"],
            ["Magnet & Listrik", "Kutub U-S; rangkaian tertutup", "Senama tolak; beda tarik (feromagnetik)", "Kompas utara-selatan; listrik → panas setrika"],
          ],
        },
        keyPoints: [
          "Pembiasan terjadi karena cahaya melewati dua medium berbeda kerapatan (udara ke air → pensil tampak bengkok).",
          "Benda feromagnetik ditarik kuat magnet adalah besi, baja, nikel, dan kobalt.",
        ],
        examTip: "Gema = jelas sesudah bunyi asli di tempat terbuka; Gaung = merusak suara di ruang sempit tertutup.",
      },
      {
        chapterNumber: "Bab 2 & 5",
        title: "Ekosistem, Rantai Makanan, Simbiosis & Tubuh Manusia",
        summary: "Memahami satuan ekosistem, rantai makanan sawah, simbiosis, serta organ pernapasan, pencernaan, dan pubertas.",
        table: {
          title: "Tabel Ekosistem, Simbiosis & Organ Tubuh Manusia",
          headers: ["Topik Biologi", "Pengertian / Peran", "Ciri Utama", "Contoh Nyata"],
          rows: [
            ["Satuan Ekosistem", "Urutan komunitas hidup & tak hidup", "Individu → Populasi → Komunitas → Ekosistem", "Satu tikus → sekumpulan tikus → sawah"],
            ["Rantai Makanan", "Perpindahan energi makan-dimakan", "Produsen → Konsumen → Pengurai", "Padi → Tikus → Ular → Elang → Jamur/Bakteri"],
            ["3 Jenis Simbiosis", "Hubungan erat dua makhluk hidup", "Mutualisme (+/+), Komensal (+/0), Parasit (+/-)", "Kupu-bunga (+/+); Remora-hiu (+/0); Benalu (+/-)"],
            ["Organ & Pubertas", "Alveolus, usus halus & tanda dewasa", "Alveolus tukar O₂-CO₂; Usus serap sari", "Pubertas primer: mimpi basah/haid; suara berat"],
          ],
        },
        keyPoints: [
          "Jika populasi ular diburu punah, tikus melonjak memicu hama padi; hutan gundul dipulihkan lewat reboisasi.",
          "Tumbuhan hijau (padi) selalu Produsen karena berfotosintesis; jamur dan bakteri selalu Pengurai (dekomposer).",
        ],
        examTip: "Alveolus (paru-paru) tempat pertukaran O₂ dan CO₂; Usus halus tempat penyerapan sari makanan.",
      },
      {
        chapterNumber: "Bab 4 & 6",
        title: "Siklus Air (E-K-P-I), Geografis, Astronomis & Fauna Indonesia",
        summary: "Menguasai 4 tahap siklus air, koordinat Indonesia, 2 musim, dan pembagian fauna Wallace-Weber.",
        table: {
          title: "Tabel Siklus Air, Letak Wilayah & Persebaran Fauna",
          headers: ["Konsep Bumi", "Proses / Batas Wilayah", "Ciri Kunci", "Contoh / Akibat"],
          rows: [
            ["Siklus Air (E-K-P-I)", "Evaporasi → Kondensasi → Presipitasi → Infiltrasi", "Uap naik → Awan → Hujan → Serap tanah", "Beton/aspal menghambat tahap Infiltrasi"],
            ["Syarat Air Bersih", "Standar fisik air layak konsumsi", "Jernih, tidak berbau, tidak berasa", "Selat Madura = laut sempit antar-2 pulau"],
            ["Letak Indonesia", "Geografis (2 benua-samudra) & Astronomis", "6° LU–11° LS & 95° BT–141° BT", "Iklim tropis 2 musim (muson); Pontianak 0°"],
            ["3 Zona Fauna", "Dibagi Garis Wallace & Garis Weber", "Asiatis (Barat), Peralihan (Tengah), Australis", "Gajah (Asiatis); Komodo (Peralihan); Cenderawasih"],
          ],
        },
        keyPoints: [
          "Air mengalir alami dari hulu (dataran tinggi) ke hilir (dataran rendah); penguapan dari daun disebut Transpirasi.",
          "Indonesia diapit Benua Asia–Australia dan Samudra Hindia–Pasifik dengan tiga zona waktu WIB, WITA, WIT.",
        ],
        examTip: "Beton menghambat Infiltrasi; Komodo/Anoa = Fauna Peralihan (tengah); Cenderawasih = Australis (timur).",
      },
      {
        chapterNumber: "Bab 7 & 8",
        title: "Ekonomi Pesisir Sidoarjo, Kebutuhan & Warisan Budaya",
        summary: "Memahami 3 kegiatan ekonomi Sidoarjo, kebutuhan primer, serta warisan budaya benda dan tak benda.",
        table: {
          title: "Tabel Kegiatan Ekonomi Sidoarjo & Warisan Budaya",
          headers: ["Aspek Sosial", "Pengertian / Bidang", "Ciri Pelaku / Wujud", "Contoh Sidoarjo & Indonesia"],
          rows: [
            ["Produksi-Distribusi-Konsumsi", "Buat barang – salurkan – pakai barang", "Perajin mengolah → pedagang → pembeli", "Tambak bandeng & perajin kerupuk udang Sidoarjo"],
            ["Skala Kebutuhan", "Primer (pokok), Sekunder, Tersier", "Primer wajib didahulukan bertahan hidup", "Sandang (baju), Pangan (makan), Papan (rumah)"],
            ["Warisan Budaya", "Benda (berwujud raba) vs Tak Benda", "Benda: bangunan/artefak; Tak benda: tradisi", "Candi Pari & Keris (benda); Tari Remo & Batik (tak benda)"],
          ],
        },
        keyPoints: [
          "Wilayah pesisir timur Kabupaten Sidoarjo merupakan kawasan maritim penghasil tambak bandeng dan udang.",
          "Istilah baku EYD: perajin (bukan pengrajin) dan mata pencarian (bukan pencaharian).",
        ],
        examTip: "Perajin mengolah kerupuk = Produksi; mengantar barang = Distribusi; Candi Pari = warisan budaya benda.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–4",
        topic: "Ekonomi Pesisir Sidoarjo (Tambak Maritim, Produksi, Distribusi, Konsumsi)",
        keyRule: "Mengolah udang jadi kerupuk = Produksi (perajin); mengantar ke pasar = Distribusi; makan bandeng = Konsumsi.",
      },
      {
        questionRange: "Soal 5–10",
        topic: "Letak Geografis-Astronomis, Fauna Wallace-Weber & Warisan Budaya",
        keyRule: "6°LU–11°LS & 95°BT–141°BT; Komodo = Peralihan, Cenderawasih = Australis; Candi/Keris = budaya benda.",
      },
      {
        questionRange: "Soal 11–14",
        topic: "Kebutuhan Primer, Skala Prioritas & Cahaya-Bunyi-Magnet",
        keyRule: "Primer = sandang-pangan-papan; pensil patah = pembiasan; gema sesudah asli; kutub beda tarik-menarik.",
      },
      {
        questionRange: "Soal 15–23",
        topic: "Ekosistem, Rantai Makanan Sawah, Simbiosis & Alveolus Paru-paru",
        keyRule: "Individu→Populasi→Komunitas→Ekosistem; Padi produsen; benalu parasitisme; Alveolus tukar O₂-CO₂.",
      },
      {
        questionRange: "Soal 24–30",
        topic: "Selat, 4 Tahap Siklus Air (E-K-P-I) & Syarat Air Bersih",
        keyRule: "Laut sempit = Selat; Evaporasi–Kondensasi–Presipitasi–Infiltrasi; beton hambat Infiltrasi.",
      },
    ],
    antiMisconceptionTips: [
      "Kata baku pengolah kerupuk adalah 'perajin' (bukan pengrajin), sumber hidup adalah 'mata pencarian'.",
      "Pembiasan membelokkan cahaya di dua medium berbeda (bukan pemantulan cermin).",
    ],
  },

  // 7. MATEMATIKA
  {
    subjectId: "matematika",
    subjectName: "Matematika",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Kelas V (Bab 1–8 Lengkap) · Cacah 100.000, KPK-FPB, Pecahan, Bangun Datar, Sudut, Volume Kubus & Data",
    officialReferences: [
      "Buku Siswa & Guru Matematika Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Berhitung & Pemecahan Masalah Matematika KKG SD Kabupaten Sidoarjo",
      "Pedoman Geometri Datar, Sudut & Literasi Numerasi Data AKM Pusmendik",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1 & 2",
        title: "Bilangan Cacah s.d. 100.000, Faktorisasi, KPK & FPB",
        summary: "Menguasai nilai tempat 5 angka, dekomposisi, operasi uang, faktorisasi prima, dan soal cerita KPK/FPB.",
        table: {
          title: "Tabel Nilai Tempat, Operasi Uang, KPK & FPB",
          headers: ["Materi Bilangan", "Kata Kunci Soal", "Aturan Hitung", "Contoh Cepat"],
          rows: [
            ["Nilai Tempat 54.289", "Angka 4 menempati posisi", "Puluh ribuan-ribuan-ratusan-puluhan-satuan", "4 = ribuan (4.000); 73.406 = 70.000+3.000+400+6"],
            ["Banding & Uang", "Tanda > < serta kembalian", "Bandingkan dari kiri (puluh ribuan)", "47.850 > 47.580; 50.000−34.750 = 15.250"],
            ["KPK (Kelipatan)", "Menyala / bertemu bersama lagi", "Faktor prima pangkat terbesar semua", "24 = 2³×3; KPK(6,8)=24 detik; KPK(4,6)=12"],
            ["FPB (Faktor)", "Potong sama panjang / bagi rata", "Hanya faktor prima sama pangkat terkecil", "FPB(12,18)=6 m; FPB(20,30)=10 kotak"],
          ],
        },
        keyPoints: [
          "Kata sakti KPK = 'bersama lagi' / 'jadwal berulang'; kata sakti FPB = 'sama panjang' / 'wadah terbanyak'.",
          "Operasi perkalian-pembagian contoh: 12.500 × 4 = 50.000 dan 72.000 : 8 = 9.000.",
        ],
        examTip: "Jangan tertukar: menyala bersama lagi = KPK; dibagi rata atau dipotong sama panjang = FPB.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Bilangan Pecahan: Bandingkan, Urutkan & Hitung Campuran",
        summary: "Menguasai perkalian silang perbandingan, pengurutan KPK penyebut, serta tambah-kurang pecahan biasa dan campuran.",
        table: {
          title: "Tabel Rumus & Contoh Hitung Pecahan Kelas 5",
          headers: ["Operasi Pecahan", "Langkah Cepat", "Aturan Wajib", "Hasil Contoh"],
          rows: [
            ["Banding 2/3 ... 3/5", "Kali silang pembilang × penyebut", "2×5=10 lebih besar dari 3×3=9", "2/3 > 3/5"],
            ["Urutkan 1/2, 3/4, 2/3", "Samakan penyebut ke KPK = 12", "6/12, 9/12, 8/12 dari kecil", "1/2, 2/3, 3/4"],
            ["Tambah & Kurang", "Samakan penyebut lalu hitung atas", "Penyebut JANGAN dijumlahkan", "2/3+1/4=11/12; 5/6−1/2=2/6=1/3"],
            ["Pecahan Campuran", "Pisah bulat + pecahan samakan", "2 1/2 + 1 1/3 = (2+1)+(3/6+2/6)", "3 5/6"],
          ],
        },
        keyPoints: [
          "Selalu sederhanakan hasil akhir pecahan dengan membagi pembilang dan penyebut oleh FPB-nya.",
          "Penyebut berbeda wajib disamakan terlebih dahulu menggunakan KPK sebelum menjumlah atau mengurangi.",
        ],
        examTip: "Pada 5/6 − 1/2 hasilnya 2/6, wajib disederhanakan dibagi 2 menjadi 1/3.",
      },
      {
        chapterNumber: "Bab 4, 5 & 7",
        title: "Keliling, Luas Bangun Datar & Sifat Bangun Segi",
        summary: "Menguasai semua rumus keliling, luas persegi hingga trapesium, serta sifat jumlah sudut segitiga dan segiempat.",
        table: {
          title: "Tabel Rumus Keliling & Luas Bangun Datar",
          headers: ["Bangun Datar", "Rumus Keliling (K)", "Rumus Luas (L)", "Contoh Soal & Jawaban"],
          rows: [
            ["Persegi (s)", "K = 4 × s  (s = K : 4)", "L = s × s", "K=36→s=9 m; s=11→L=121 cm²"],
            ["Persegi Panjang (p,l)", "K = 2 × (p + l)", "L = p × l", "p=12, l=8→K=40; 200×100=20.000"],
            ["Segitiga & Segi-6", "K3 = s₁+s₂+s₃; K6 = 6 × s", "L segitiga = ½ × a × t", "a=10,t=6→L=30 cm²; Segi-6 s=7→42"],
            ["Layang & Trapesium", "K = jumlah seluruh sisi luar", "Layang: ½d₁d₂; Trap: ½(a+b)t", "d=8,12→L=48; Trap a=6,b=10,t=5→40"],
          ],
        },
        keyPoints: [
          "Dua bangun dengan keliling sama (6×2 dan 4×4 keliling 16 cm) belum tentu luasnya sama (12 cm² vs 16 cm²).",
          "Jumlah sudut dalam segitiga selalu 180°, sedangkan jumlah sudut bangun segiempat selalu 360°.",
        ],
        examTip: "Wajib kali ½ pada luas Segitiga, Layang-layang, dan Trapesium agar nilai luas tidak menjadi dua kali lipat.",
      },
      {
        chapterNumber: "Bab 6, 8 & Volume",
        title: "Pengukuran Sudut, Volume Kubus-Balok & Penyajian Data",
        summary: "Mengenal jenis sudut busur derajat, rumus volume bangun ruang kubus-balok, serta membaca tabel, piktogram, dan diagram batang.",
        table: {
          title: "Tabel Sudut, Volume Bangun Ruang & Diagram Data",
          headers: ["Materi Geometri/Data", "Pengertian / Rumus", "Ciri / Skala Baca", "Contoh Penerapan"],
          rows: [
            ["Jenis Sudut", "Lancip (<90°), Siku (90°), Tumpul (>90°)", "Diukur busur derajat; lurus = 180°", "Jarum jam 03.00 membentuk siku-siku 90°"],
            ["Volume Kubus-Balok", "Kubus: V = s³; Balok: V = p × l × t", "Kubus 12 rusuk sama panjang", "Kubus s=12 cm → V = 12×12×12 = 1.728 cm³"],
            ["Tabel & Piktogram", "Daftar frekuensi & diagram gambar", "Wajib cek keterangan 1 gambar = ? unit", "1 gambar buku = 5 buah → 4 gambar = 20 buku"],
            ["Diagram Batang", "Batang tegak/datar pembanding data", "Tinggi batang = nilai frekuensi sumbu Y", "Cari batang tertinggi (modus) & selisih data"],
          ],
        },
        keyPoints: [
          "Selalu kalikan jumlah simbol pada piktogram dengan angka perwakilan di bagian keterangan gambar.",
          "Volume kubus memakai pangkat tiga (s × s × s) bersatuan kubik (cm³ atau liter/dm³).",
        ],
        examTip: "Saat membaca piktogram atau tabel data, cek nilai 1 ikon terlebih dahulu sebelum menghitung selisih atau jumlah total.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–9",
        topic: "Nilai Tempat s.d. 100.000, Dekomposisi & Operasi Uang",
        keyRule: "54.289 (4=ribuan); 73.406 = 70.000+3.000+400+6; hitung uang kembalian cermat.",
      },
      {
        questionRange: "Soal 10–14",
        topic: "Faktorisasi Prima, Soal Cerita KPK & FPB",
        keyRule: "KPK = bersama lagi (24 detik / 12); FPB = bagi rata / potong sama panjang (6 m / 10 kotak).",
      },
      {
        questionRange: "Soal 15–19",
        topic: "Pecahan: Kali Silang, Urutan KPK, Penjumlahan & Pengurangan",
        keyRule: "2/3 > 3/5; 2/3+1/4=11/12; 5/6−1/2=1/3; 2 1/2 + 1 1/3 = 3 5/6.",
      },
      {
        questionRange: "Soal 20–25",
        topic: "Keliling, Luas Bangun Datar, Sudut & Volume Kubus",
        keyRule: "K segi enam = 6s; L trapesium = ½(a+b)t; siku-siku 90°; jumlah sudut segitiga 180°; kubus 12³ = 1.728 cm³.",
      },
      {
        questionRange: "Soal 26–30",
        topic: "Soal Bertabel Data Penjualan, Piktogram & Diagram Batang",
        keyRule: "Jumlahkan frekuensi tabel teliti; piktogram kalikan nilai 1 simbol gambar.",
      },
    ],
    antiMisconceptionTips: [
      "Keliling 16 cm bisa memiliki luas berbeda: persegi 4×4 (16 cm²) lebih luas dari persegi panjang 6×2 (12 cm²).",
      "Pada kubus, luas permukaan (6×s²) berbeda dengan volume (s×s×s).",
    ],
  },

  // 8. PAI (PENDIDIKAN AGAMA ISLAM)
  {
    subjectId: "pai",
    subjectName: "Pendidikan Agama Islam (PAI)",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Kelas V (Bab 1–10 Lengkap) & Modul KKG Sidoarjo · Al-Ma'un, 5 Asmaulhusna, Berbagi-Puasa-Haji, Fathu Makkah, Toleransi & Khulafaur Rasyidin",
    officialReferences: [
      "Buku Siswa & Guru PAI dan Budi Pekerti Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Ajar Pembelajaran PAI & Budi Pekerti KKG PAI SD Kabupaten Sidoarjo",
      "Tafsir Al-Qur'an Kemenag RI (quran.kemenag.go.id) & Kitab Sirah Nabawiyah",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1 & 2",
        title: "Surah Al-Ma'un, Anak Yatim & 5 Asmaulhusna",
        summary: "Menguasai kandungan Q.S. Al-Ma'un, definisi yatim, larangan ria, dan keteladanan 5 Asmaulhusna kelas 5.",
        table: {
          title: "Tabel Kandungan Q.S. Al-Ma'un & 5 Asmaulhusna Kelas V",
          headers: ["Materi / Nama Allah", "Arti / Pengertian", "Ciri Pendusta / Sifat", "Contoh Keteladanan"],
          rows: [
            ["Q.S. Al-Ma'un (107)", "Barang-barang yang berguna (7 ayat)", "Hardik yatim, enggan bantu miskin, lalai salat, ria", "Santuni yatim (ayah wafat < balig); tolak ria/pamer"],
            ["Al-Qawiyyu & Al-Qayyum", "Maha Kuat & Maha Berdiri Sendiri", "Tidak butuh bantuan makhluk apa pun", "Mandiri rapikan kamar tidur & siapkan buku sendiri"],
            ["Al-Muhyi & Al-Mumit", "Maha Menghidupkan & Maha Mematikan", "Hidup dan mati seluruh makhluk di tangan Allah", "Merawat serta menyiram tanaman; ingat amal baik"],
            ["Al-Ba'its", "Maha Membangkitkan manusia di kubur", "Membuktikan ikhtiar (usaha) & tawakal (berserah)", "Selalu jujur karena setiap amal dibangkitkan"],
          ],
        },
        keyPoints: [
          "Anak yatim: ditinggal wafat ayah sebelum balig (piatu: ibu wafat); kedudukan penyantunnya dekat Nabi di surga.",
          "Ikhtiar = usaha sungguh-sungguh; Tawakal = berserah diri kepada Allah setelah berusaha dan berdoa.",
        ],
        examTip: "Mandiri rapikan kamar = Al-Qayyum; siram bunga = Al-Muhyi; pamer amal = sifat ria (pendusta agama).",
      },
      {
        chapterNumber: "Bab 3, 4 & 8",
        title: "Berbagi Harta, Puasa Sunah & Rukun Haji",
        summary: "Memahami adab berdoa, zakat-infak-sedekah-hadiah, jadwal puasa sunah, hari haram puasa, dan rukun haji.",
        table: {
          title: "Tabel Jenis Berbagi, Puasa Sunah & Rukun Haji",
          headers: ["Ibadah / Amalan", "Jadwal / Hukum", "Keutamaan / Pengertian", "Contoh / Ketentuan"],
          rows: [
            ["Doa & 4 Berbagi", "Q.S. Al-Mu'min: 60 perintah berdoa", "Zakat fitrah (wajib); Infak-Sedekah-Hadiah", "Berdoa suara lembut; zakat fitrah makanan pokok"],
            ["Puasa Syawal & Daud", "6 hari Syawal; Daud selang-seling", "Syawal = pahala 1 tahun; Daud paling dicintai", "Dikerjakan sunah berpahala, ditinggal tak berdosa"],
            ["Arafah & Ayyamul Bidh", "9 Zulhijah; Tgl 13, 14, 15 Hijriah", "Arafah hapus dosa 2 tahun; bidh = bulan putih", "Hari haram puasa: Idulfitri, Iduladha, Tasyrik (11-13)"],
            ["5 Rukun Haji", "Ihram, Wukuf, Tawaf, Sa'i, Tahalul", "Wukuf = berdiam di Padang Arafah 9 Zulhijah", "Tanpa Wukuf ibadah haji dinyatakan tidak sah"],
          ],
        },
        keyPoints: [
          "Hari Tasyrik tanggal 11, 12, dan 13 Zulhijah bersama 1 Syawal & 10 Zulhijah haram untuk berpuasa.",
          "Sedekah mencakup harta maupun nonharta seperti senyuman tulus atau tenaga membantu sesama.",
        ],
        examTip: "Puasa Syawal 6 hari = pahala setahun penuh; Ayyamul Bidh = 13, 14, 15 Hijriah; Rukun inti haji = Wukuf Arafah.",
      },
      {
        chapterNumber: "Bab 5 & 10",
        title: "Fathu Makkah, Haji Wada' & Khulafaur Rasyidin",
        summary: "Menguasai kronologi Fathu Makkah (8 H), Haji Wada' (10 H), dan teladan 4 sahabat Khulafaur Rasyidin.",
        table: {
          title: "Tabel Fathu Makkah, Haji Wada' & 4 Khulafaur Rasyidin",
          headers: ["Peristiwa / Khalifah", "Waktu / Gelar Khas", "Sebab / Peristiwa Utama", "Akhlak Teladan"],
          rows: [
            ["Fathu Makkah (8 H)", "Ramadan 8 H (10.000 pasukan damai)", "Quraisy langgar Perjanjian Hudaibiyah", "Pemaaf; jaminan aman rumah Abu Sufyan"],
            ["Haji Wada' (10 H)", "Zulhijah 10 H (wahyu akhir Al-Ma'idah: 3)", "100.000 muslim; khotbah kesetaraan manusia", "Wasiat pegang teguh Al-Qur'an dan Sunnah"],
            ["Abu Bakar & Umar", "Ash-Shiddiq & Al-Faruq (pemisah hak)", "Himpun Al-Qur'an awal; buat kalender Hijriah", "Dermawan bela Islam; adil tegas tanpa pandang bulu"],
            ["Utsman & Ali", "Dzun Nurain & Babul Ilmi (pintu ilmu)", "Pembukuan mushaf standar; tidur di ranjang Nabi", "Pemalu lagi dermawan; cerdas pemberani"],
          ],
        },
        keyPoints: [
          "Saat Fathu Makkah aman bagi yang masuk Masjidil Haram, rumah Abu Sufyan, dan yang menutup pintu rumah.",
          "Wahyu terakhir turun di Padang Arafah saat Haji Wada' adalah Q.S. Al-Ma'idah ayat 3.",
        ],
        examTip: "Fathu Makkah = 8 H (Abu Sufyan); Haji Wada' = 10 H (Al-Ma'idah: 3); Umar bin Khattab bergelar Al-Faruq.",
      },
      {
        chapterNumber: "Bab 6 & 7",
        title: "Indahnya Toleransi & Mengimani Hari Akhir",
        summary: "Memahami toleransi dalam Islam, 3 macam ukhuwah, serta perbedaan Kiamat Sughra dan Kiamat Kubra.",
        table: {
          title: "Tabel Toleransi Beragama, Ukhuwah & Iman Hari Akhir",
          headers: ["Konsep Akhlak/Akidah", "Dalil / Pengertian", "Ciri / Pembagian", "Contoh Penerapan"],
          rows: [
            ["Toleransi (Tasamuh)", "Q.S. Ali Imran: 64 & Al-Baqarah: 256", "Tidak memaksa keyakinan; hormati ibadah", "Diam menjaga ketenangan saat teman lain beribadah"],
            ["3 Macam Ukhuwah", "Persaudaraan umat Islam & sesama", "Islamiyah (seagama), Wathaniyah, Insaniyah", "Kerja bakti warga lintas agama (Ukhuwah Wathaniyah)"],
            ["Kiamat Sughra", "Kiamat kecil berakhirnya sebagian hidup", "Terjadi setiap saat di bumi sebelum kiamat besar", "Kematian manusia, bencana gempa, banjir"],
            ["Kiamat Kubra", "Kiamat besar kehancuran total alam semesta", "Ditandai tiupan sangkakala Malaikat Israfil", "Bumi hancur berganti Yaumul Ba'ts & Yaumul Hisab"],
          ],
        },
        keyPoints: [
          "Toleransi bukan mencampurkan akidah ibadah, melainkan menghormati perbedaan tanpa menghina agama lain.",
          "Ukhuwah Wathaniyah = persaudaraan sesama warga sebangsa Indonesia; Ukhuwah Insaniyah = sesama manusia.",
        ],
        examTip: "Kematian/bencana = Kiamat Sughra (kecil); Hancurnya seluruh alam semesta = Kiamat Kubra (besar).",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–10",
        topic: "Kemandirian, Surah Al-Ma'un, Anak Yatim & Larangan Ria",
        keyRule: "Al-Ma'un 7 ayat; yatim ayah wafat < balig; Al-Qayyum mandiri; ria pamer amal.",
      },
      {
        questionRange: "Soal 11–16",
        topic: "5 Asmaulhusna, Kiamat Sughra-Kubra & Adab Berdoa",
        keyRule: "Al-Muhyi hidupkan; Al-Mumit matikan; kematian = Kiamat Sughra; berdoa suara lembut.",
      },
      {
        questionRange: "Soal 17–22",
        topic: "4 Jenis Berbagi, Puasa Sunah, Hari Diharamkan & Rukun Haji",
        keyRule: "Syawal 6 hari; Ayyamul Bidh 13-14-15; Tasyrik 11-13 Zulhijah haram; Wukuf Padang Arafah.",
      },
      {
        questionRange: "Soal 23–26",
        topic: "Fathu Makkah (8 H), Haji Wada' (10 H) & Khulafaur Rasyidin",
        keyRule: "Rumah Abu Sufyan (8 H); Q.S. Al-Ma'idah: 3 (10 H); Abu Bakar Ash-Shiddiq & Umar Al-Faruq.",
      },
      {
        questionRange: "Soal 27–30",
        topic: "Toleransi Beragama (Tasamuh) & 3 Macam Ukhuwah",
        keyRule: "Tidak memaksa keyakinan (Al-Baqarah: 256); sebangsa = Ukhuwah Wathaniyah.",
      },
    ],
    antiMisconceptionTips: [
      "Yatim = ayah wafat sebelum balig; Piatu = ibu wafat; Yatim piatu = ayah dan ibu wafat.",
      "Hari Tasyrik tanggal 11, 12, 13 Zulhijah dilarang keras berpuasa.",
    ],
  },

  // 9. PJOK
  {
    subjectId: "pjok",
    subjectName: "PJOK",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Kelas V (Bab 1–8 Lengkap) · Gerak Dasar, Kesadaran Gerak, Pencak Silat, Senam Lantai-Irama, Renang & Bahaya NAPZA",
    officialReferences: [
      "Buku Siswa & Guru PJOK Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pembelajaran PJOK Sekolah Dasar KKG SD Kabupaten Sidoarjo",
      "Pedoman Kebugaran Jasmani, Senam Lantai & Kesehatan Pubertas Kemendikdasmen",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1 & 2",
        title: "Gerak Dasar Lokomotor-Nonlokomotor-Manipulatif & Permainan Bola",
        summary: "Membedakan 3 gerak dasar, melompat vs meloncat, serta teknik dasar sepak bola, kasti, dan permainan net vs invasi.",
        table: {
          title: "Tabel 3 Gerak Dasar, Teknik Bola & Kategori Permainan",
          headers: ["Gerak / Teknik", "Pengertian / Tumpuan", "Ciri Khas Utama", "Contoh Permainan"],
          rows: [
            ["3 Gerak Dasar", "Lokomotor (pindah), Nonlokomotor, Manipulatif", "Lari punya fase melayang di udara", "Lari (loko); ayun lengan (non); tendang bola (manip)"],
            ["Lompat vs Loncat", "Melompat 1 kaki vs Meloncat 2 kaki", "Mendarat pakai kedua lutut mengeper", "Lompat jauh (1 kaki); loncat katak (2 kaki)"],
            ["Sepak Bola & Kasti", "Oper akurat kaki dalam; keras punggung kaki", "Tangkap kasti corong tangan ke atas", "Tendang penalti (punggung kaki); lempar jauh melambung"],
            ["Invasi vs Net", "Serang wilayah lawan vs Dibatasi jaring", "Modifikasi inklusif memakai bola spons", "Sepak bola/basket (invasi); voli/bulutangkis (net)"],
          ],
        },
        keyPoints: [
          "Mendarat saat melompat selalu menekuk kedua lutut sedikit (mengeper) untuk meredam benturan sendi.",
          "Modifikasi permainan inklusif mengganti alat berat menjadi ringan agar semua kemampuan siswa dapat bermain.",
        ],
        examTip: "Melompat = 1 kaki; Meloncat = 2 kaki. Operan jarak dekat = kaki dalam; tembakan keras = punggung kaki.",
      },
      {
        chapterNumber: "Bab 3 & 4",
        title: "Kesadaran Gerak, Kebugaran Jasmani & Pencak Silat",
        summary: "Menguasai kesadaran ruang-usaha-hubungan, komponen kebugaran, dan teknik kuda-kuda serta pukulan pencak silat.",
        table: {
          title: "Tabel Kesadaran Gerak, Kebugaran & Teknik Pencak Silat",
          headers: ["Konsep PJOK", "Pengertian / Komponen", "Bagian Tubuh / Fokus", "Contoh Latihan"],
          rows: [
            ["Kesadaran Gerak", "Ruang (area), Usaha (tenaga), Hubungan (tim)", "Ruang kosong; operan dekat tenaga lembut", "Lari zigzag cone (ruang); umpan satu-dua (hubungan)"],
            ["Kebugaran Jasmani", "Daya tahan, kekuatan, kelenturan, kelincahan", "Jantung-paru, otot lengan, sendi, arah", "Zigzag (lincah); push-up (kuat); cium lutut (lentur)"],
            ["Pencak Silat", "Kuda-kuda dasar, pukulan lurus, tangkisan", "Kuda-kuda tumpu kokoh kedua kaki ditekuk", "Kuda-kuda tengah/depan; hindar serangan lewat elakan"],
          ],
        },
        keyPoints: [
          "Lari bolak-balik jarak menengah melatih daya tahan jantung-paru; lari zigzag melewati cone melatih kelincahan.",
          "Sikap kuda-kuda dalam pencak silat berfungsi memperkuat pijakan agar tidak mudah dijatuhkan saat menyerang/menangkis.",
        ],
        examTip: "Lari zigzag = kelincahan & kesadaran ruang; tenaga lembut = kesadaran usaha; kuda-kuda = keseimbangan kokoh.",
      },
      {
        chapterNumber: "Bab 5 & 6",
        title: "Senam Lantai (Guling Depan, Sikap Lilin) & Gerak Berirama",
        summary: "Memahami teknik aman guling depan, sikap lilin bertumpu punggung atas, serta keserasian langkah dan ayunan senam irama.",
        table: {
          title: "Tabel Teknik Senam Lantai & Gerak Berirama",
          headers: ["Gerakan Senam", "Posisi / Tumpuan Utama", "Kunci Keselamatan", "Sikap Awal / Akhir"],
          rows: [
            ["Guling Depan", "Tumpuan kedua telapak tangan & tengkuk", "Dagu wajib ditempelkan ke dada", "Dilarang bertumpu pada ubun-ubun kepala"],
            ["Sikap Lilin", "Kedua kaki rapat lurus vertikal ke atas", "Tangan menopang pinggang & siku di matras", "Tumpuan pada punggung bagian atas & tengkuk"],
            ["Gerak Berirama", "Langkah kaki & ayunan lengan berirama", "Kontinuitas gerak selaras hitungan/musik", "Langkah biasa, langkah rapat, ayun dua lengan"],
          ],
        },
        keyPoints: [
          "Saat guling depan, dagu menempel dada agar bagian yang menyentuh matras adalah tengkuk, bukan kepala.",
          "Gerak berirama mengutamakan keluwesan, keserasian irama musik/hitungan, dan kontinuitas gerakan.",
        ],
        examTip: "Tumpuan guling depan = telapak tangan dan TENGKUK (bukan dahi/kepala); sikap lilin tangan menyangga pinggang.",
      },
      {
        chapterNumber: "Bab 7 & 8",
        title: "Renang Gaya Bebas, Kebersihan Pubertas & Bahaya NAPZA",
        summary: "Menguasai renang gaya bebas, menjaga kebersihan alat reproduksi, serta menjauhi bahaya rokok, alkohol, dan NAPZA.",
        table: {
          title: "Tabel Renang Gaya Bebas, Kebersihan Diri & Anti-NAPZA",
          headers: ["Materi Kesehatan/Air", "Cara / Kandungan", "Manfaat / Bahaya", "Aturan Wajib"],
          rows: [
            ["Meluncur & Kaki", "Lengan lurus jepit telinga; kaki dari pangkal paha", "Mengurangi hambatan & dorong maju", "Pemanasan sebelum renang cegah kram otot"],
            ["Napas Gaya Bebas", "Hirup udara lewat MULUT miring di atas air", "Pasok oksigen tanpa tersedak air", "Embuskan napas perlahan di dalam air"],
            ["Kebersihan Pubertas", "Ganti pakaian dalam 2x sehari & kain katun", "Mencegah iritasi & pertumbuhan jamur", "Bersihkan alat reproduksi dan keringkan handuk"],
            ["Rokok & NAPZA", "Nikotin (candu), Tar (rusak paru), CO", "Merusak saraf otak & organ pernapasan", "Tolak tegas ajakan mencoba rokok dan narkoba"],
          ],
        },
        keyPoints: [
          "Ayunan kaki renang gaya bebas digerakkan naik-turun bergantian dari pangkal paha, bukan menekuk lutut.",
          "Zat beracun utama rokok: nikotin (penyebab kecanduan) dan tar (pemicu kanker serta kerusakan paru-paru).",
        ],
        examTip: "Napas renang dihirup lewat MULUT; kaki dari PANGKAL PAHA; rokok mengandung nikotin dan tar berbahaya.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–10",
        topic: "Gerak Dasar, Melompat vs Meloncat, Teknik Sepak Bola & Kasti",
        keyRule: "Melompat 1 kaki, meloncat 2 kaki; operan kaki dalam, keras punggung kaki.",
      },
      {
        questionRange: "Soal 11–18",
        topic: "Kesadaran Gerak (Ruang-Usaha-Hubungan), Kebugaran & Pencak Silat",
        keyRule: "Zigzag = kelincahan; bola spons = inklusif; pencak silat bertumpu pada kuda-kuda kokoh.",
      },
      {
        questionRange: "Soal 19–24",
        topic: "Permainan Net-Invasi, Senam Lantai (Guling Depan-Lilin) & Senam Irama",
        keyRule: "Guling depan dagu tempel dada bertumpu tengkuk; sikap lilin kaki lurus ke atas; irama serasi ketukan.",
      },
      {
        questionRange: "Soal 25–30",
        topic: "Renang Gaya Bebas, Kebersihan Pubertas & Bahaya Rokok/NAPZA",
        keyRule: "Pemanasan cegah kram; napas mulut; kaki pangkal paha; nikotin-tar pada rokok merusak paru.",
      },
    ],
    antiMisconceptionTips: [
      "Guling depan tidak boleh bertumpu pada ubun-ubun kepala karena berisiko cedera leher—harus dagu ke dada dan tengkuk.",
      "Saat berenang, udara dihirup melalui MULUT (bukan hidung) agar tidak tersedak.",
    ],
  },

  // 10. SENI RUPA
  {
    subjectId: "senirupa",
    subjectName: "Seni Rupa",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Kelas V (Unit 1–10 Lengkap) & Modul KKG Sidoarjo · Unsur Warna-Tekstur, Ritme, Proporsi, Komposisi, Makrame, Anyaman & 3R",
    officialReferences: [
      "Buku Siswa & Guru Seni Rupa Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pembelajaran Seni Rupa Sekolah Dasar KKG SD Kabupaten Sidoarjo",
      "Kajian Prinsip Desain, Kerajinan Makrame-Anyaman & Kriya Daur Ulang Kemendikdasmen",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Unsur Seni Rupa: Titik, Bidang 2D, Bentuk 3D, Warna & Tekstur",
        summary: "Menguasai unsur terkecil titik hingga bentuk 3D, teori warna primer-sekunder, gelap terang, dan tekstur nyata vs semu.",
        table: {
          title: "Tabel Unsur Seni Rupa, Teori Warna & Tekstur",
          headers: ["Unsur Seni Rupa", "Pengertian / Rumus", "Ciri Khas", "Contoh Nyata"],
          rows: [
            ["Titik & Garis", "Unsur terkecil & kumpulan titik berarah", "Titik membentuk garis & pola (bukan hapus)", "Arsiran titik-titik gelap terang (pointilisme)"],
            ["Bidang vs Bentuk", "2D permukaan datar vs 3D punya volume", "Bidang (persegi) vs Bentuk (kubus/bola)", "Kertas gambar segitiga (2D); patung/vas (3D)"],
            ["Warna Primer-Sekunder", "Pokok: M-K-B; Campuran: H-O-U", "Hijau (K+B), Oranye (M+K), Ungu (M+B)", "Mencampur cat kuning dan biru menjadi hijau"],
            ["Tekstur & Gelap Terang", "Nilai raba permukaan; bayangan cahaya", "Nyata (teraba kulit) vs Semu (ilusi kertas)", "Kulit salak/amplas (nyata); gambar batu (semu)"],
          ],
        },
        keyPoints: [
          "Fungsi titik adalah membentuk garis, pola hiasan, dan memberi kesan gelap terang—BUKAN menghilangkan objek.",
          "Teknik gelap terang (arsiran) membuat benda dua dimensi tampak seolah bervolume tiga dimensi.",
        ],
        examTip: "Bidang = datar 2D (persegi); Bentuk = bervolume 3D (kubus/tabung); Tekstur semu = tergambar kasar tapi licin diraba.",
      },
      {
        chapterNumber: "Unit 2",
        title: "Prinsip Kesatuan, Penekanan & 3 Jenis Ritme (Irama)",
        summary: "Memahami prinsip unity, focal point emphasis, dan pola pengulangan ritme repetitif, alternatif, serta progresif.",
        table: {
          title: "Tabel Prinsip Kesatuan, Penekanan & 3 Jenis Ritme",
          headers: ["Prinsip Desain", "Pengertian Pola", "Ciri Pengulangan", "Contoh Visual"],
          rows: [
            ["Kesatuan & Penekanan", "Terpadu harmonis; kontras pusat perhatian", "Satu objek warna mencolok menarik mata", "Bunga merah cerah di antara daun hijau"],
            ["Ritme Repetitif", "Pengulangan unsur sama persis teratur", "Ukuran, bentuk, dan warna tetap konstan", "Barisan tiang pagar atau deretan jendela sekolah"],
            ["Ritme Alternatif", "Pengulangan dua unsur/warna bergantian", "Pola selang-seling A–B–A–B secara beraturan", "Motif kotak papan catur hitam-putih"],
            ["Ritme Progresif", "Pengulangan dengan perubahan bertahap", "Ukuran atau gradasi warna makin besar/gelap", "Lingkaran berurutan dari kecil membesar bertahap"],
          ],
        },
        keyPoints: [
          "Prinsip ritme menciptakan kesan gerak visual sehingga gambar terlihat dinamis, hidup, dan tidak kaku.",
          "Kesatuan (unity) menyelaraskan seluruh unsur gambar agar tidak terasa tercerai-berai.",
        ],
        examTip: "Sama persis = Repetitif; selang-seling catur = Alternatif; bertahap kecil ke besar = Progresif.",
      },
      {
        chapterNumber: "Unit 3 & 7–8",
        title: "Proporsi, Rasio Emas, 3 Komposisi & Langkah Menggambar",
        summary: "Menguasai perbandingan wajar proporsi, Golden Ratio, simetris-asimetris-sentral, dan urutan membuat sketsa tipis.",
        table: {
          title: "Tabel Proporsi, 3 Jenis Komposisi & Teknik Menggambar",
          headers: ["Prinsip / Langkah", "Pengertian Aturan", "Ciri Khas", "Contoh / Tujuan"],
          rows: [
            ["Proporsi & Golden Ratio", "Perbandingan ukuran wajar antarbagian", "Rasio Emas ≈ 1,618 pada arsitektur megah", "Pohon lebih tinggi dari bunga; Taj Mahal India"],
            ["Komposisi Simetris", "Kiri dan kanan sama persis seperti cermin", "Kesan resmi, tenang, kokoh, dan seimbang", "Gambar dua vas identik di sisi kiri dan kanan"],
            ["Komposisi Asimetris", "Kiri dan kanan beda bentuk tapi seimbang", "Kesan dinamis, luwes, tidak membosankan", "Satu pohon besar diimbangi beberapa semak"],
            ["Komposisi Sentral & Sketsa", "Objek utama tepat di tengah; sketsa tipis", "Gores pensil tipis lalu beri pewarnaan gradasi", "Mudah dihapus bila salah sebelum diwarnai tebal"],
          ],
        },
        keyPoints: [
          "Urutan menggambar: (1) Amati proporsi ukuran asli benda, (2) Buat sketsa pensil tipis, (3) Warna dan gradasi.",
          "Gradasi adalah perubahan nada warna secara bertahap dari gelap ke terang atau sebaliknya.",
        ],
        examTip: "Sketsa awal wajib digores tipis agar mudah dihapus. Kiri-kanan sama persis = Simetris; berbeda tapi seimbang = Asimetris.",
      },
      {
        chapterNumber: "Unit 4–6 & 9–10",
        title: "Seni Makrame (Simpul), Anyaman & Karya Daur Ulang 3R",
        summary: "Mengenal ragam simpul tali makrame, bagian lungsi-pakan anyaman, serta kerajinan fungsional daur ulang ramah lingkungan.",
        table: {
          title: "Tabel Kerajinan Makrame, Anyaman & Prinsip Daur Ulang 3R",
          headers: ["Kriya Kerajinan", "Bahan & Komponen Utama", "Teknik / Pola Dasar", "Contoh Produk Jadi"],
          rows: [
            ["Seni Makrame", "Seni merangkai tali menggunakan simpul", "Simpul kepala, tunggal, ganda, simpul rantai", "Gantungan pot, gelang, tas tali katun/nilon"],
            ["Seni Anyaman", "Menyilangkan bilah bambu/daun pandan", "Lungsi (arah tegak) & Pakan (arah melintang)", "Tikar pandan, bakul bambu, kipas anyaman tunggal/ganda"],
            ["Daur Ulang 3R", "Reduce (kurangi), Reuse (pakai), Recycle", "Mengolah sampah botol plastik/kertas bekas", "Pot bunga botol bekas; bingkai dari kertas koran"],
          ],
        },
        keyPoints: [
          "Simpul kepala adalah simpul pembuka wajib pada tali penyangga gantungan saat memulai karya makrame.",
          "Pada anyaman, helai yang membentang tegak disebut lungsi, sedangkan yang disusupkan melintang disebut pakan.",
        ],
        examTip: "Anyaman: tegak/vertikal = Lungsi; melintang/horizontal = Pakan. Makrame = merangkai simpul tali; Recycle = daur ulang.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–10",
        topic: "Unsur Seni Rupa (Titik, Bidang 2D, Bentuk 3D, Warna, Tekstur & Gelap Terang)",
        keyRule: "Titik unsur terkecil; Bidang 2D vs Bentuk 3D; warna primer M-K-B; tekstur nyata vs semu.",
      },
      {
        questionRange: "Soal 11–18",
        topic: "Kesatuan, Penekanan & 3 Prinsip Ritme (Repetitif, Alternatif, Progresif)",
        keyRule: "Jendela sama = Repetitif; catur = Alternatif; kecil ke besar = Progresif.",
      },
      {
        questionRange: "Soal 19–25",
        topic: "Proporsi Rasio Emas, 3 Komposisi & Langkah Sketsa-Gradasi",
        keyRule: "Taj Mahal Rasio Emas 1,618; Simetris vs Asimetris vs Sentral; sketsa tipis mudah dihapus.",
      },
      {
        questionRange: "Soal 26–30",
        topic: "Kriya Makrame (Simpul), Anyaman (Lungsi-Pakan) & Daur Ulang 3R",
        keyRule: "Makrame = simpul tali (simpul kepala/ganda); Anyaman = lungsi tegak + pakan melintang; Recycle daur ulang.",
      },
    ],
    antiMisconceptionTips: [
      "Fungsi titik adalah MEMBENTUK garis dan pola—BUKAN menghilangkan bentuk objek.",
      "Lungsi pada anyaman dipasang tegak/vertikal, sedangkan pakan diselipkan melintang/horizontal.",
    ],
  },
  ...EXTRA_STUDY_MODULES,
];

export function getStudyModuleBySubjectId(id: string): SubjectStudyModule | undefined {
  return STUDY_MODULES.find((m) => m.subjectId === id);
}
