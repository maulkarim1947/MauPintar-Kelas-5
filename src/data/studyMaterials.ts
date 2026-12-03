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
      "Buku Paket Kemendikbudristek Kelas V (CP & ATP Fase C Lengkap) · Pancasila, Norma, Hak-Kewajiban, Keragaman Budaya & NKRI",
    officialReferences: [
      "Buku Siswa & Panduan Guru Pendidikan Pancasila Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id) & CP/ATP Fase C",
      "Buku Pendamping Erlangga (ESPS Pendidikan Pancasila), Modul KKG Sidoarjo, Ruangguru & Zenius Edukasi",
      "Naskah UUD NRI Tahun 1945 & Risalah Sidang BPUPKI/PPKI (pusmendik.kemdikbud.go.id)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Sejarah Kelahiran, Nilai Juang & Pengamalan Pancasila",
        summary: "Menguasai kronologi BPUPKI–PPKI, karakter mulia tokoh perumus, lambang, dan pengamalan Sila 1–5 serta gotong royong.",
        table: {
          title: "Tabel Kronologi Perumusan, Nilai Juang & 5 Sila Pancasila",
          headers: ["Bagian / Sila", "Pengertian & Peristiwa", "Ciri Khas / Nilai Juang", "Contoh & Tanggal Kunci"],
          rows: [
            [
              "Sidang BPUPKI I",
              "Badan penyelidik (Ketua Dr. Radjiman) merancang dasar negara",
              "Tokoh Pengusul:\n1. Moh. Yamin (5 asas)\n2. Soepomo (integralistik)\n3. Ir. Soekarno (Pancasila)",
              "Tanggal Penting:\n- 29 Apr 1945: BPUPKI dibentuk\n- 29 Mei: Yamin | 31 Mei: Soepomo\n- 1 Juni: Hari Lahir Pancasila",
            ],
            [
              "Piagam Jakarta & PPKI",
              "Rumusan Panitia Sembilan & pengesahan dasar negara RI",
              "Nilai Juang Perumus:\n1. Musyawarah mufakat\n2. Toleransi & rela berkorban\n3. Persatuan di atas golongan",
              "Tanggal Sah:\n- 22 Juni 1945: Piagam Jakarta\n- 18 Agustus 1945: PPKI sahkan UUD 1945 & Pancasila resmi",
            ],
            [
              "Sila 1 & Sila 2",
              "1. Ketuhanan Yang Maha Esa\n2. Kemanusiaan Adil & Beradab",
              "Lambang:\n- Sila 1: Bintang Emas\n- Sila 2: Rantai Emas",
              "Contoh:\n- Sila 1: Berdoa & toleransi ibadah\n- Sila 2: Menolong teman jatuh",
            ],
            [
              "Sila 3, 4 & 5",
              "3. Persatuan Indonesia\n4. Kerakyatan / Musyawarah\n5. Keadilan Sosial",
              "Lambang:\n- Sila 3: Pohon Beringin\n- Sila 4: Kepala Banteng\n- Sila 5: Padi dan Kapas",
              "Contoh:\n- Sila 3: Piket & gotong royong\n- Sila 4: Musyawarah kelas\n- Sila 5: Adil, hemat & menabung",
            ],
          ],
        },
        keyPoints: [
          "Urutan tanggal: 29 Apr (BPUPKI) → 29 Mei (Yamin) → 31 Mei (Soepomo) → 1 Juni (Soekarno) → 22 Juni (Piagam) → 18 Agt 1945 (Sah PPKI).",
          "Gotong royong adalah ciri kepribadian bangsa Indonesia untuk memperingan pekerjaan berat serta memperkokoh persatuan.",
        ],
        examTip: "Doa/agama = Sila 1; empati sesama = Sila 2; piket/persatuan = Sila 3; musyawarah = Sila 4; hemat/adil = Sila 5.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Norma dalam Kehidupanku, Hak, Kewajiban & Musyawarah",
        summary: "Membedakan sumber dan sanksi 4 norma, keseimbangan hak-kewajiban, serta tata cara musyawarah & voting.",
        table: {
          title: "Tabel 4 Jenis Norma, Hak-Kewajiban & Musyawarah Mufakat",
          headers: ["Norma / Konsep", "Pengertian & Sumber", "Ciri-Ciri & Sanksi", "Contoh Penerapan"],
          rows: [
            [
              "Norma Agama",
              "Pengertian:\nAturan hidup bersumber dari wahyu Tuhan & kitab suci",
              "Sanksi:\nTidak langsung (dosa dan siksa di akhirat)",
              "Contoh:\n- Salat tepat waktu\n- Berdoa sebelum belajar",
            ],
            [
              "Norma Kesusilaan",
              "Pengertian:\nAturan kebaikan dari suara hati nurani manusia",
              "Sanksi:\nBatin berupa rasa malu, menyesal, dan bersalah",
              "Contoh:\n- Jujur tidak menyontek ujian\n- Meminta maaf jika salah",
            ],
            [
              "Norma Kesopanan",
              "Pengertian:\nTata krama pergaulan kebiasaan masyarakat setempat",
              "Sanksi:\nSosial berupa teguran, dicela, atau dikucilkan warga",
              "Contoh:\n- Mengucap salam & salim guru\n- Bertutur kata santun",
            ],
            [
              "Norma Hukum",
              "Pengertian:\nAturan tertulis resmi buatan lembaga negara berwenang",
              "Ciri & Sanksi:\nTegas & memaksa: denda uang atau hukuman penjara",
              "Contoh:\n- Memakai helm standar\n- Mematuhi rambu lalu lintas",
            ],
            [
              "Hak, Kewajiban & Musyawarah",
              "Perbedaan:\n- Hak: milik layak diterima\n- Kewajiban: tugas wajib dikerjakan",
              "Aturan Musyawarah:\n1. Dahulukan mufakat bersama\n2. Jika buntu baru voting\n3. Terima hasil lapang dada",
              "Contoh:\n- Belajar giat sebelum menuntut nilai\n- Rapat kerja bakti RT",
            ],
          ],
        },
        keyPoints: [
          "Kewajiban selalu dilaksanakan lebih dahulu secara bertanggung jawab sebelum menuntut hak.",
          "Musyawarah mengamalkan Sila ke-4; bila usul ditolak, tetap wajib melaksanakan keputusan bersama dengan ikhlas.",
        ],
        examTip: "Sanksi batin/malu = Kesusilaan; dicela warga = Kesopanan; tertulis denda/penjara = Hukum.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Keragaman Budaya Indonesiaku & Bhinneka Tunggal Ika",
        summary: "Memahami semboyan persatuan, 5 faktor keberagaman Indonesia, ragam rumah adat-kesenian, dan sikap toleransi.",
        table: {
          title: "Tabel Bhinneka Tunggal Ika, Faktor & Keragaman Budaya Nusantara",
          headers: ["Aspek Budaya", "Pengertian & Sumber", "Ciri-Ciri / Faktor Penyebab", "Contoh Daerah & Sikap"],
          rows: [
            [
              "Bhinneka Tunggal Ika",
              "Arti:\nBerbeda-beda tetapi tetap satu jua",
              "Sumber Asli:\n1. Kitab Sutasoma\n2. Karya Mpu Tantular\n3. Masa Kerajaan Majapahit",
              "Fungsi:\nPerekat persatuan bangsa di tengah >1.300 suku",
            ],
            [
              "Faktor Keberagaman",
              "Penyebab kayanya suku, bahasa, & adat di Indonesia",
              "5 Faktor Utama:\n1. Letak strategis 2 samudra\n2. Bentuk negara kepulauan\n3. Perbedaan kondisi alam\n4. Keterbukaan budaya luar",
              "Dampak:\nTercipta beragam rumah, tari, & bahasa daerah",
            ],
            [
              "Rumah & Tari Adat",
              "Arsitektur rumah & seni tari tradisional provinsi",
              "Ciri Khas:\nMenyesuaikan iklim alam serta nilai luhur leluhur",
              "Rumah Adat:\n- Joglo (Jatim) | Gadang (Sumbar)\n- Tongkonan (Sulsel) | Honai (Papua)\nTari: Remo & Reog (Jatim)",
            ],
            [
              "Sikap Pelestarian",
              "Tindakan pelajar menjaga warisan budaya bangsa",
              "Larangan:\nHindari etnosentrisme (anggap suku sendiri paling unggul)",
              "Sikap Benar:\n- Menghormati adat daerah lain\n- Bangga pakai batik & pelajari tari",
            ],
          ],
        },
        keyPoints: [
          "Semboyan Bhinneka Tunggal Ika dikutip dari Kitab Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit.",
          "Menghormati adat teman dan bangga memakai produk budaya lokal menjaga persatuan bangsa Indonesia.",
        ],
        examTip: "Rumah Joglo (Jatim/Jateng); Gadang (Sumbar); Tongkonan (Sulsel); Honai (Papua); Tari Remo khas Jawa Timur.",
      },
      {
        chapterNumber: "Bab 4",
        title: "Negaraku Indonesia (NKRI, Batas Wilayah & Bela Negara)",
        summary: "Memahami bentuk NKRI dalam UUD 1945, batas wilayah Indonesia, struktur Sidoarjo–Jatim, dan bela negara siswa.",
        table: {
          title: "Tabel Bentuk NKRI, Batas Wilayah, Susunan Daerah & Bela Negara",
          headers: ["Konsep NKRI", "Pengertian & Dasar", "Ciri-Ciri / Susunan", "Contoh Nyata"],
          rows: [
            [
              "Bentuk & Makna NKRI",
              "Dasar Hukum:\nPasal 1 Ayat (1) UUD NRI 1945\n'Negara Kesatuan berbentuk Republik'",
              "Tonggak Persatuan:\n1. Sumpah Pemuda (28 Okt 1928)\n2. Proklamasi (17 Agt 1945)",
              "Simbol Pemersatu:\nSatu bendera Merah Putih & satu bahasa Indonesia",
            ],
            [
              "Batas Wilayah RI",
              "Wilayah darat, laut, & udara dari Sabang sampai Merauke",
              "Negara Tetangga Darat:\n1. Malaysia (Kalimantan)\n2. Papua Nugini (Papua)\n3. Timor Leste (NTT)",
              "Batas Laut:\nSamudra Hindia & Samudra Pasifik",
            ],
            [
              "Susunan Wilayah",
              "Hierarki pemerintahan daerah otonom NKRI",
              "Urutan Resmi:\nProvinsi → Kabupaten/Kota → Kecamatan → Desa/Kelurahan",
              "Sidoarjo:\nKec. Sedati/Waru → Kab. Sidoarjo → Provinsi Jawa Timur",
            ],
            [
              "Bela Negara Siswa",
              "Sikap warga mencintai & menjaga keutuhan negara",
              "Ciri-ciri di Sekolah:\n1. Disiplin & tertib upacara\n2. Tekun belajar raih prestasi\n3. Gotong royong rukun teman",
              "Di Kampung:\nKerja bakti lingkungan & jaga keamanan (Siskamling)",
            ],
          ],
        },
        keyPoints: [
          "Pasal 1 Ayat (1) UUD 1945 menegaskan Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik.",
          "Kabupaten Sidoarjo termasuk wilayah administratif Provinsi Jawa Timur; bela negara siswa adalah tekun belajar dan menjaga persatuan.",
        ],
        examTip: "Negara berbatasan darat langsung dengan Indonesia: Malaysia, Papua Nugini, dan Timor Leste.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–8", topic: "Sejarah BPUPKI, Piagam Jakarta & PPKI", keyRule: "29 Mei Yamin, 31 Mei Soepomo, 1 Juni Soekarno, 22 Juni Piagam Jakarta, 18 Agt PPKI." },
      { questionRange: "Soal 9–14", topic: "Pengamalan Sila 1–5 & Gotong Royong", keyRule: "Bintang (1), Rantai (2), Beringin (3), Banteng (4), Padi-Kapas (5)." },
      { questionRange: "Soal 15–20", topic: "Empat Macam Norma & Sanksinya", keyRule: "Agama=dosa, Kesusilaan=malu hati nurani, Kesopanan=dicela, Hukum=denda/penjara." },
      { questionRange: "Soal 21–24", topic: "Hak, Kewajiban & Musyawarah Mufakat", keyRule: "Dahulukan kewajiban daripada menuntut hak; terima keputusan mufakat dengan lapang dada." },
      { questionRange: "Soal 25–27", topic: "Bhinneka Tunggal Ika & Keragaman Budaya", keyRule: "Kitab Sutasoma Mpu Tantular; Rumah Tongkonan-Honai; Tari Remo; toleransi budaya." },
      { questionRange: "Soal 28–30", topic: "NKRI Pasal 1 UUD 1945, Wilayah & Bela Negara", keyRule: "NKRI berbentuk Republik; Kab. Sidoarjo di Prov. Jatim; jujur = norma kesusilaan." },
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
      "Buku Paket Kemendikbudristek 'My Next Words Grade 5' (Units 1–10 Lengkap + CP/ATP Fase C) · Tastes, Partitives, Prices, Health, Body, Comparisons & Dates",
    officialReferences: [
      "Buku Siswa 'My Next Words Grade 5' (Kemendikbudristek / SIBI: buku.kemdikbud.go.id) & CP/ATP Bahasa Inggris Fase C",
      "Buku Pendamping Erlangga (Grow with English Grade 5), Modul KKG Sidoarjo, Ruangguru & Zenius Edukasi",
      "Latihan Literasi Bahasa Inggris SD Pusmendik (pusmendik.kemdikbud.go.id)",
    ],
    chapters: [
      {
        chapterNumber: "Units 1–3",
        title: "Tastes, Tropical Fruits, Partitives, Quantities & Prices",
        summary: "Menguasai 5 rasa makanan (Unit 1), satuan takaran (Unit 2), harga Rupiah (Unit 3), dan How many vs How much.",
        table: {
          title: "Table of Tastes, Fruits, Countable/Uncountable & Prices",
          headers: ["Unit / Topic", "Meaning & Grammar Rule", "Differences / Clue", "Examples"],
          rows: [
            [
              "Unit 1: Tastes",
              "5 Rasa Utama:\n1. Sweet (manis)\n2. Sour (asam)\n3. Salty (asin)\n4. Bitter (pahit)\n5. Spicy (pedas)",
              "Sentence Pattern:\nSubject + taste(s) + adjective",
              "- Mangoes taste sweet\n- Lime tastes sour\n- Chili is spicy",
            ],
            [
              "Unit 2: Partitives",
              "Kata Takaran (untuk benda tak dapat dihitung):",
              "Differences:\n1. Glass (gelas) & bottle (botol) → cairan\n2. Bowl (mangkuk) & spoon (sendok) → makanan/gula",
              "- a glass of water\n- two spoons of sugar\n- a scoop of ice cream\n- a bowl of bakso",
            ],
            [
              "Countable vs Uncountable",
              "1. How many: benda bisa dihitung\n2. How much: tak bisa dihitung & harga",
              "Clue:\n- Jamak pakai 'many' (apples, carrots)\n- Cair/bubuk/harga pakai 'much'",
              "- How many apples?\n- How much is a kilo of guava?\n- It is Rp20.000",
            ],
            [
              "Unit 3: Fruits & Price",
              "Kosakata Buah Nusantara & Terjemahan",
              "Buah Sering Keluar:\n1. Starfruit = belimbing\n2. Snake fruit = salak\n3. Guava = jambu",
              "'There are ten snake fruits in a kilo.'\n= Ada 10 buah salak dalam sekilo",
            ],
          ],
        },
        keyPoints: [
          "Countable nouns (apples, carrots, mangoes) → 'How many'; Uncountable (sugar, water, flour, oil) & Harga → 'How much'.",
          "Kosakata kunci: starfruit (belimbing), snake fruit (salak), guava (jambu biji), blender (mesin jus).",
        ],
        examTip: "Cek kata benda setelah titik-titik: jika berakhiran -s bisa dihitung → 'How many'; jika menanyakan harga/cairan → 'How much'.",
      },
      {
        chapterNumber: "Unit 4 & Kitchen",
        title: "Health Problems, Kitchen Utensils, Verbs & Sequence",
        summary: "Menguasai kosakata keluhan sakit (Unit 4), peralatan dapur, kata kerja memasak, urutan resep, dan permintaan sopan.",
        table: {
          title: "Table of Health Problems, Kitchen Utensils & Recipe Steps",
          headers: ["Topic", "Vocabulary & Meanings", "Position / Rule", "Examples"],
          rows: [
            [
              "Unit 4: Health",
              "Keluhan Sakit:\n1. Stomachache (sakit perut)\n2. Toothache (sakit gigi)\n3. Headache (sakit kepala)\n4. Cough (batuk) | Fever (demam)",
              "Pattern:\nWhat's wrong? → I have a ...",
              "'She eats too much chili, so she gets a stomachache.'",
            ],
            [
              "Kitchen Utensils",
              "Alat Dapur:\n1. Frying pan = wajan penggorengan\n2. Cutting board = talenan\n3. Grater = parutan\n4. Blender = penghalus jus",
              "Fungsi:\n- To fry fish → frying pan\n- To slice fruit → cutting board\n- To grate cheese → grater",
              "Pass me the salt, please?\n→ 'Sure, here it is.'",
            ],
            [
              "Cooking Verbs",
              "Kata Kerja Resep:\n1. Peel = mengupas\n2. Boil = merebus\n3. Fry = menggoreng\n4. Slice = mengiris",
              "Sentence Type:\nKalimat perintah (Imperative V1)",
              "- Peel the mango skin\n- Boil the water in the kettle",
            ],
            [
              "Sequence Words",
              "Kata Urutan Langkah:\n1. First = pertama\n2. Next / Then = selanjutnya\n3. Finally = akhirnya",
              "Position Rule:\n- Kalimat awal → First\n- Langkah akhir → Finally",
              "First, wash the mango.\nNext, peel the skin.",
            ],
          ],
        },
        keyPoints: [
          "Urutan teks prosedur resep: First (awal) → Next / Then / After that (tengah) → Finally (penutup akhir).",
          "Kosakata dapur wajib: frying pan (wajan), cutting board (talenan), grater (parutan), peel (kupas), boil (rebus).",
        ],
        examTip: "Pada soal resep yang kosong sebelum 'Next, ...', selalu isi dengan 'First'.",
      },
      {
        chapterNumber: "Units 5–6",
        title: "Clothes, Public Places, Directions & Prepositions",
        summary: "Mengenal kosakata pakaian (Unit 5), tempat umum, petunjuk arah jalan, serta preposisi letak benda.",
        table: {
          title: "Table of Clothes, Public Places, Directions & Prepositions",
          headers: ["Category", "Vocabulary & Meanings", "Differences / Opposite", "Examples"],
          rows: [
            [
              "Unit 5: Clothes",
              "Pakaian Sehari-hari:\n1. Uniform = seragam\n2. Shirt = kemeja | Skirt = rok\n3. Trousers = celana panjang\n4. Raincoat = jas hujan",
              "Usage Clue:\n- At school → uniform\n- When it rains → raincoat",
              "Dina wears a red and white uniform to school.",
            ],
            [
              "Public Places",
              "Tempat Umum:\n1. Bank = menabung uang\n2. Hospital = periksa dokter\n3. Drugstore = beli obat (apotek)\n4. Railway station = stasiun kereta",
              "Clue Fungsi:\n- Save money → Bank\n- Buy medicine → Drugstore\n- Catch a train → Railway station",
              "Mother buys medicine at the drugstore.",
            ],
            [
              "Directions",
              "Petunjuk Arah:\n1. Go straight = jalan lurus\n2. Turn left = belok kiri\n3. Turn right = belok kanan\n4. Intersection = perempatan",
              "Differences:\n- Intersection = perempatan (4 arah)\n- T-junction = pertigaan (3 arah)",
              "'Thank you so much!'\n→ 'You're welcome.'",
            ],
            [
              "Prepositions",
              "Kata Depan Letak:\n1. Between = di antara 2 benda\n2. Across from = di seberang\n3. Inside = di dalam\n4. Behind = di belakang",
              "Opposite Pair:\n- In front of (di depan) ↔ Behind (di belakang)\n- Inside (dalam) ↔ Outside (luar)",
              "The post office is between the bank and the school.",
            ],
          ],
        },
        keyPoints: [
          "Lawan kata 'in front of' (di depan) adalah 'behind' (di belakang); 'di dalam' adalah 'inside'; berhadapan seberang jalan adalah 'across from'.",
          "Intersection berarti perempatan jalan, sedangkan drugstore/pharmacy berarti apotek tempat membeli obat.",
        ],
        examTip: "Between khusus di antara DUA tempat; Across from = saling berhadapan menyeberangi jalan.",
      },
      {
        chapterNumber: "Units 6–10",
        title: "Body Parts, Comparison Degree (-er/-est) & Ordinal Dates",
        summary: "Menguasai fungsi anggota tubuh (Unit 6), perbandingan Comparative-Superlative (Unit 7–9), dan bulan-tanggal (Unit 10).",
        table: {
          title: "Table of Body Functions, Comparisons & Ordinal Dates",
          headers: ["Unit / Grammar", "Pattern & Rules", "Differences / Clue", "Examples"],
          rows: [
            [
              "Unit 6: Body Parts",
              "Bagian Tubuh & Fungsi:\n1. Eyes → to see (melihat)\n2. Ears → to hear (mendengar)\n3. Nose → to smell (mencium)\n4. Teeth → to chew (mengunyah)",
              "Pattern:\nWe use our [part] to [verb]",
              "We use our nose to smell fresh flowers.",
            ],
            [
              "Unit 7–8: Comparative",
              "Membandingkan 2 Benda ('lebih ... dari'):\n1. Suku kata pendek (1–2): adj + -er + than\n2. Panjang (≥3): more + adj + than",
              "Key Word Clue:\nSelalu ada kata 'THAN' setelah kata sifat!",
              "- Bagas is TALLER than Rani.\n- The bag is MORE EXPENSIVE than the ruler.",
            ],
            [
              "Unit 9: Superlative",
              "Tingkat Paling ('paling / ter-'):\n1. Pendek: the + adj + -est\n2. Panjang: the most + adj\n3. Tak beraturan: good-better-the best",
              "Key Word Clue:\nDiawali kata 'THE' dan membandingkan ≥3 benda",
              "- The elephant is THE BIGGEST.\n- Backpack is THE MOST EXPENSIVE.",
            ],
            [
              "Unit 10: Months & Dates",
              "Ordinal Numbers Tanggal:\n1st (first), 2nd (second), 3rd (third),\n4th (fourth), 17th (seventeenth)",
              "Rule:\n- Bulan diawali huruf kapital\n- Tanggal memakai -st/-nd/-rd/-th",
              "Independence Day:\n- August 17th (17 Agustus)",
            ],
          ],
        },
        keyPoints: [
          "Rumus perbandingan: 2 benda + kata 'than' → '-er' atau 'more ...'; paling unggul + kata 'the' → '-est' atau 'the most ...'.",
          "Hari Kemerdekaan RI 17 Agustus ditulis 'August 17th' (the seventeenth of August).",
        ],
        examTip: "Ada 'than' = Comparative (taller); ada 'the' tanpa 'than' = Superlative (the most expensive / the biggest).",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Reading: Making Mango Juice", keyRule: "Two kilos, Twenty thousand rupiah, A blender, Sugar (uncountable)." },
      { questionRange: "Soal 5–10", topic: "Tropical Fruits, How many/much & Partitives", keyRule: "starfruit, snake fruit, apples=How many, harga/sugar=How much, glass of water." },
      { questionRange: "Soal 11–17", topic: "Kitchen Utensils, Cooking Verbs & Sequence", keyRule: "frying pan, cutting board, peel, boil, First ... Finally." },
      { questionRange: "Soal 18–22", topic: "Public Places & Directions", keyRule: "bank, hospital, drugstore, Turn left, intersection (perempatan)." },
      { questionRange: "Soal 23–26", topic: "Prepositions & Opposites", keyRule: "between, across from, inside, behind (opposite of in front of)." },
      { questionRange: "Soal 27–30", topic: "Comparison (-er/-est), Dates & Station", keyRule: "taller than / the most expensive / August 17th / railway station." },
    ],
    antiMisconceptionTips: [
      "Intersection = perempatan jalan (4 arah), sedangkan pertigaan (3 arah) disebut T-junction.",
      "Comparative membandingkan 2 benda (pakai 'than'), sedangkan Superlative menyatakan paling unggul (pakai 'the').",
    ],
  },

  // 3. BASA JAWA
  {
    subjectId: "jawa",
    subjectName: "Basa Jawa",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket 'Tantri Basa Kelas V' (Wulangan 1–6 Lengkap + CP/ATP Mulok Jatim) · Dheskripsi-Narasi, Unggah-Ungguh, Pawarta, Crita Rakyat, Macapat, Basa Rinengga & Aksara Jawa",
    officialReferences: [
      "Buku Paket Muatan Lokal Jatim 'Tantri Basa Kelas V SD' (Dinas Pendidikan Provinsi Jawa Timur) & CP/ATP Basa Jawa Fase C",
      "Buku Pendamping Erlangga (Wasis Basa Jawa Kelas 5), Modul KKG Sidoarjo & Blog Sastra Jawa Terkurasi",
      "Kamus Pepak Basa Jawa & Paramasastra Jawa (Pusat Bahasa Jawa Timur)",
    ],
    chapters: [
      {
        chapterNumber: "Wulangan 1",
        title: "Teks Dheskripsi, Narasi, Wisata Sidoarjo & Unggah-Ungguh Basa",
        summary: "Mbedakake dheskripsi vs narasi, papan wisata Sidoarjo, sarta 4 tataran unggah-ungguh basa Jawa kang bener.",
        table: {
          title: "Tabel Dheskripsi-Narasi, Wisata Sidoarjo & Undha-Usuk Basa",
          headers: ["Materi Wulangan 1", "Pangerten & Struktur", "Titikan & Bedane", "Tuladha Baku"],
          rows: [
            [
              "Teks Dheskripsi",
              "Pangerten:\nWacan kang nggambarake objek kanthi rinci",
              "Titikan (Ciri-ciri):\n1. Nganggo pancadriya\n2. Pamaca kaya weruh & ngrasakake dhewe",
              "Candi Pari (Porong):\n- Plesiran = piknik\n- Nengsemake = narik kawigaten\n- Endah = apik banget",
            ],
            [
              "Teks Narasi & Pulo Lusi",
              "Struktur Narasi:\n1. Orientasi (pambuka)\n2. Komplikasi (tuwuhe masalah)\n3. Resolusi (rampunge)\n4. Koda (amanat)",
              "Bedane Narasi:\nNyritakake prastawa urut wektu (kronologis)",
              "Pulo Lusi (Jabon Sidoarjo):\nDumadi saka endhapan lumpur ing muara kali",
            ],
            [
              "4 Tataran Basa",
              "1. Ngoko Lugu: kanca akrab\n2. Ngoko Alus: ngajeni nanging akrab\n3. Krama Lugu: wong liya padha drajat\n4. Krama Alus: marang wong tuwa/guru",
              "Aturan Krama Inggil:\n- Kanggo wong liya diajeni:\n  tindak, dhahar, sare\n- Kanggo awake dhewe:\n  kesah, nedha, tilem",
              "Owahan Trepe:\n'Bapak lunga menyang Pulo Lusi'\n→ 'Bapak tindak dhateng Pulo Lusi.'",
            ],
          ],
        },
        keyPoints: [
          "Tembung Krama Inggil (tindak, dhahar, sare) MUNG kanggo wong tuwa/guru; kanggo awake dhewe nganggo 'kesah, nedha, tilem'.",
          "Ing teks narasi: Komplikasi = tuwuhe konflik/masalah, dene Koda = dudutan utawa amanat pungkasan.",
        ],
        examTip: "Ojo lali: Bapak → tindak (krama inggil); Kula → kesah (krama lugu). Plesiran tegese piknik/wisata.",
      },
      {
        chapterNumber: "Wulangan 2 & 3",
        title: "Pawarta (5W+1H) & Crita Rakyat (Legendha, Fabel, Sage, Mite)",
        summary: "Nguasai syarat lan struktur pawarta, kalawarti Jatim, crita rakyat, watak paraga, lan cara gawe sinopsis.",
        table: {
          title: "Tabel Syarat Pawarta 5W+1H & Klasifikasi Crita Rakyat",
          headers: ["Materi Wulangan 2–3", "Pangerten Baku", "Titikan & Perangan", "Tuladha Kunci"],
          rows: [
            [
              "Pawarta & Kalawarti",
              "Pawarta:\nInformasi prastawa nyata lan anyar",
              "4 Syarat Pawarta:\n1. Faktual (nyata dudu hoaks)\n2. Aktual (lagi kedadeyan)\n3. Narik kawigaten\n4. Jangkep 5W+1H",
              "Teras Pawarta (Lead): Paragraf 1\nKalawarti Jatim:\n- Panjebar Semangat\n- Jaya Baya",
            ],
            [
              "Unsur 5W + 1H",
              "Pitakon Baku Pawarta:\nWhat, Who, Where, When, Why, How",
              "Terjemahan Jawa:\n- Why = Geneya / Yagene (sebab)\n- When = Kapan (wektu)\n- Where = Ing ngendi (papan)",
              "Pawarta dadakan:\nBencana alam utawa kacilakan",
            ],
            [
              "4 Jinis Crita Rakyat",
              "Titikan Umum:\n1. Anonim (ora dingerteni pangarange)\n2. Gethok tular (sumebar lisan)",
              "4 Jinis & Bedane:\n1. Legendha: asal-usul panggonan\n2. Fabel: paraga kewan\n3. Sage: sejarah pahlawan\n4. Mite: alam gaib / dewa",
              "- Sidoarjo & Rawa Pening (Legendha)\n- Kancil lan Baya (Fabel)\n- Jaka Tingkir (Sage)\n- Nyi Roro Kidul (Mite)",
            ],
            [
              "Paraga & Sinopsis",
              "Paraga Protagonis:\nParaga watak becik\nAmanat: Piwulang luhur crita",
              "Langkah Gawe Sinopsis:\n1. Maca crita kanthi titi saka awal\n2. Nulis ringkesan urut alur asline",
              "Aja ngowahi urutan alur crita asli nalika ngringkes",
            ],
          ],
        },
        keyPoints: [
          "Kalawarti basa Jawa misuwur ing Jawa Timur yaiku Panjebar Semangat lan Jaya Baya; teras pawarta mapan ing paragraf 1.",
          "Crita rakyat: Legendha (asal panggonan), Fabel (kewan), Sage (kepahlawanan), Mite (gaib/dewa); watak becik = Protagonis.",
        ],
        examTip: "Anonim = ora ngerti sapa pengarange; Gethok tular = dicritakake lisan turun-temurun; Why = Geneya (sebab).",
      },
      {
        chapterNumber: "Wulangan 4 & 5",
        title: "Tembang Macapat Pocung, Geguritan & Basa Rinengga",
        summary: "Nguasai paugeran tembang Macapat, teknik maca geguritan, lan mbedakake paribasan, bebasan, saloka, sarta entar.",
        table: {
          title: "Tabel Macapat Pocung, Geguritan & Ragam Basa Rinengga",
          headers: ["Sasatra Jawa", "Pangerten Baku", "Paugeran / Titikan", "Tuladha & Tegese"],
          rows: [
            [
              "Tembang Macapat",
              "Puisi tradhisional Jawa kang kaiket aturan baku",
              "3 Paugeran Wajib:\n1. Guru Gatra: cacahe larik sapada\n2. Guru Wilangan: cacahe wanda/suku kata\n3. Guru Lagu: swara vokal pungkasan",
              "Tembang Pocung:\n- 4 gatra sapada\n- Guru wilangan-lagu:\n  12u, 6a, 8i, 12a",
            ],
            [
              "Geguritan",
              "Puisi Jawa gagrag anyar (modern) kang mardika",
              "4 Bab Maca Geguritan:\n1. Lafal (pocapan cetha)\n2. Intonasi (lagu munggah-mudhun)\n3. Ekspresi / Polatan trep\n4. Wirama & penghayatan",
              "Titikan Geguritan:\nOra kaiket guru gatra, wilangan, lan guru lagu",
            ],
            [
              "Basa Rinengga",
              "Basa endah kang dirangkai kanggo narik kawigaten",
              "4 Jinis Penting:\n1. Paribasan: ajeg, teges wantah (tanpa pepindhan)\n2. Bebasan: ngemu pepindhan kahanan\n3. Saloka: ngemu pepindhan uwong\n4. Tembung Entar: teges kiasan",
              "Paribasan:\n'Becik ketitik ala ketara'\n= Tumindak becik & ala ing burine bakal keweruhan kabeh asile",
            ],
          ],
        },
        keyPoints: [
          "Tembang Pocung saben sapada ana 4 gatra (larik); Guru Wilangan = cacahe suku kata, Guru Lagu = swara vokal akhir.",
          "Paribasan 'Becik ketitik ala ketara' tegese tumindak becik lan ala ing tembe mburi mesthi bakal keweruhan kabeh asile.",
        ],
        examTip: "Aja ketukar: Gatra = larik; Wilangan = cacahe suku kata; Lagu = vokal pungkasan. Maca geguritan kudu cetha lafal, intonasi, ekspresi.",
      },
      {
        chapterNumber: "Wulangan 6",
        title: "Aksara Jawa Legena, Sandhangan & Pasangan Aksara",
        summary: "Mangerteni 20 aksara carakan, fungsi sandhangan swara-panyigeg-wyanjana, lan guna pasangan aksara Jawa.",
        table: {
          title: "Tabel Sandhangan Swara, Panyigeg Wanda & Pasangan Aksara Jawa",
          headers: ["Tataran Aksara", "Pangerten & Cacahe", "Wujud & Fungsi", "Tuladha Panganggone"],
          rows: [
            [
              "Aksara Legena",
              "20 aksara pokok Jawa kang durung oleh sandhangan",
              "Muni vokal dhasar /a/:\nha na ca ra ka, da ta sa wa la,\npa dha ja ya nya, ma ga ba tha nga",
              "Yen ditulis dhewe:\nꦏ = ka, ꦧ = ba",
            ],
            [
              "5 Sandhangan Swara",
              "Sandhangan kanggo ngowahi swara vokal /a/ dadi liyane",
              "5 Wujud Sandhangan:\n1. Wulu (◌ꦶ) = swara i\n2. Suku (◌ꦸ) = swara u\n3. Taling (ꦺ◌) = é / è\n4. Pepet (◌ꦼ) = ê\n5. Taling Tarung (ꦺ◌ꦴ) = o",
              "Tembung 'buku':\nNganggo sandhangan SUKU (ꦧꦸꦏꦸ)",
            ],
            [
              "Sandhangan Panyigeg",
              "Sandhangan panutup konsonan ing wanda",
              "4 Panyigeg:\n1. Wignyan (◌ꦃ) = -h\n2. Layar (◌ꦂ) = -r\n3. Cecak (◌ꦁ) = -ng\n4. Pangkon (◌꧀) = paten akhir",
              "Tembung 'pasar':\nNganggo layar (-r) ing buri",
            ],
            [
              "Pasangan Aksara",
              "20 pasangan kanggo saben aksara legena",
              "Kagunan Utama:\nMateni swara vokal /a/ aksara ing ngarepe ing tengah tembung/ukara",
              "Pangkon mung ing pungkasan ukara; ing tengah kudu nganggo PASANGAN",
            ],
          ],
        },
        keyPoints: [
          "Sandhangan Swara kanggo muni 'u' yaiku SUKU (kaya tembung buku), dene kanggo muni 'i' yaiku WULU.",
          "Pigunane Pasangan Aksara Jawa yaiku kanggo mateni swara vokal aksara ngarepe nalika ana konsonan jejer ing tengah.",
        ],
        examTip: "Suku = u; Wulu = i; Taling = é; Pepet = ê; Taling Tarung = o. Pasangan = mateni vokal aksara ngarepe.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Teks Dheskripsi Candi Pari & Kosakata", keyRule: "Dheskripsi gambarake objek; plesiran=piknik; nengsemake=narik kawigaten." },
      { questionRange: "Soal 5–10", topic: "Narasi (Komplikasi, Koda), Pulo Lusi & Krama Alus", keyRule: "Komplikasi=masalah; Koda=amanat; 'Bapak tindak'; Pulo Lusi=endhapan lumpur." },
      { questionRange: "Soal 11–17", topic: "Pawarta, Kalawarti Jatim, Lead & 5W+1H", keyRule: "Faktual=nyata; Panjebar Semangat & Jaya Baya; Why=sebab; When=wektu; lead=paragraf 1." },
      { questionRange: "Soal 18–24", topic: "Crita Rakyat (Legendha, Fabel, Sage, Mite, Protagonis)", keyRule: "Anonim, gethok tular; Sidoarjo=Legendha; Kancil=Fabel; Jaka Tingkir=Sage; Nyi Roro Kidul=Mite." },
      { questionRange: "Soal 25–30", topic: "Macapat Pocung, Geguritan, Paribasan & Aksara Jawa", keyRule: "Pocung 4 gatra; guru wilangan & lagu; Becik ketitik ala ketara; Suku=u; Pasangan." },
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
      "Buku Paket Kemendikbudristek 'Bergerak Bersama Kelas V' (Bab 1–8 Lengkap & CP/ATP Fase C) · Kata Sifat, Majas, Imbuhan me-/ter-, EYD V & Pantun",
    officialReferences: [
      "Buku Siswa Bahasa Indonesia 'Bergerak Bersama' Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id) & CP/ATP Fase C",
      "Buku Pendamping Erlangga (ESPS Bahasa Indonesia Kelas 5), Modul KKG Sidoarjo, Ruangguru & Zenius Edukasi",
      "Kamus Besar Bahasa Indonesia (kbbi.kemdikbud.go.id) & EYD Edisi V Badan Bahasa",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1–2",
        title: "Aku yang Unik & Buku Jendela Dunia (Kata Sifat, Majas & Buku)",
        summary: "Menguasai kata sifat pe-, KBBI, majemuk setara, unsur cerita, majas, penerbitan buku, dan kalimat langsung-tak langsung.",
        table: {
          title: "Tabel Kata Sifat, Unsur Cerita, Majas, Buku & Kalimat Langsung",
          headers: ["Materi Bab 1–2", "Pengertian & Struktur", "Ciri-Ciri & Kaidah", "Contoh Baku"],
          rows: [
            [
              "Kata Sifat & KBBI",
              "Kata Sifat:\nMenerangkan watak tokoh (pe-)\nAkrostik: puisi huruf awal ke bawah",
              "Aturan Cari KBBI:\nLepas semua imbuhan lalu cari KATA DASAR-nya\nMajemuk Setara Pertentangan: pakai 'tetapi / sedangkan'",
              "- menghargai → cari 'harga'\n- ramah = supel | optimis >< pesimis\n- Rina pendiam, tetapi cerdas.",
            ],
            [
              "Unsur Cerita & Majas",
              "Unsur Intrinsik:\nTema (ide pokok), Tokoh (protagonis-antagonis), Latar, Sudut Pandang (aku=ke-1), Amanat",
              "3 Majas Utama:\n1. Metafora: julukan/kiasan\n2. Personifikasi: benda mati seolah hidup\n3. Hiperbola: melebih-lebihkan",
              "- 'si kutu buku' (Metafora)\n- 'pena menari' (Personifikasi)\n- 'teriakan membelah angkasa' (Hiperbola)",
            ],
            [
              "Pembuatan Buku",
              "Pihak Penerbitan:\n1. Penulis: mengarang isi\n2. Ilustrator: menggambar\n3. Editor: cek ejaan & bahasa",
              "Bagian & Jenis Buku:\n- Sinopsis: ringkas sampul belakang\n- Nonfiksi: berdasarkan fakta ilmiah",
              "Nonfiksi:\nEnsiklopedia, biografi, buku IPA\nTokoh gemar baca: R.A. Kartini",
            ],
            [
              "Kalimat Langsung",
              "Ucapan persis tokoh vs kutipan berita ('agar/bahwa')",
              "Kaidah EYD V:\n1. Koma (,) sesudah kata pengiring\n2. Awal kutipan huruf kapital\n3. Tanda seru/tanya DI DALAM petik",
              "Langsung: Ibu berkata, \"Belajarlah!\"\nTak Langsung: Ayah berpesan agar aku rapi.",
            ],
          ],
        },
        keyPoints: [
          "Teks Deskripsi memiliki 3 bagian: Identifikasi → Deskripsi Bagian (merinci ciri fisik & sifat) → Simpulan.",
          "Mencari kata berimbuhan di KBBI selalu menggunakan kata dasarnya tanpa imbuhan (menghargai → harga).",
        ],
        examTip: "Tanda baca penutup (!/?/.) kalimat langsung wajib DI DALAM tanda petik; Sinopsis ada di sampul belakang buku.",
      },
      {
        chapterNumber: "Bab 3–4",
        title: "Hobi (Awalan me-), Prosedur, Surat, ADIKSIMBA & Paragraf",
        summary: "Menguasai peluluhan me- (KTSP), teks prosedur, bagian surat pribadi, ADIKSIMBA, wawancara, dan letak kalimat utama.",
        table: {
          title: "Tabel Kaidah Awalan me-, Prosedur, Surat & Jenis Paragraf",
          headers: ["Materi Bab 3–4", "Pengertian & Struktur", "Ciri-Ciri & Aturan Baku", "Contoh Penerapan"],
          rows: [
            [
              "Awalan me- (KTSP)",
              "Perubahan bentuk me- saat bertemu kata dasar",
              "3 Aturan Wajib:\n1. K-T-S-P + vokal → LULUH\n2. K-T-S-P + konsonan → TIDAK luluh\n3. Kata 1 suku kata → jadi 'menge-'",
              "- me+sapu = menyapu\n- me+tulis = menulis\n- me+cat = mengecat\n- me+traktir = mentraktir",
            ],
            [
              "Prosedur & Surat",
              "Struktur Prosedur:\nTujuan → Alat-Bahan → Langkah\nSurat: Salam Pembuka sebelum isi",
              "Ciri Kalimat Petunjuk:\nMemakai akhiran -kan dan partikel -lah (perintah)",
              "- Siapkan! Guntinglah pola!\n- Surat: 'Halo Sahabatku,'",
            ],
            [
              "Ide Pokok Paragraf",
              "Letak Kalimat Utama:\n1. Deduktif: di awal paragraf\n2. Induktif: di akhir paragraf\n3. Campuran: awal & akhir",
              "Ciri Deduktif:\nPola umum ke khusus (kalimat utama di Depan)",
              "Infografik:\nPaduan teks ringkas + gambar/grafik",
            ],
            [
              "ADIKSIMBA & Wawancara",
              "6 Kata Tanya Berita:\nApa, Di mana, Kapan, Siapa, Mengapa, Bagaimana",
              "Fungsi & Peran:\n- Mengapa: sebab/alasan\n- Narasumber: pemberi informasi",
              "Etika Wawancara:\nSiapkan daftar pertanyaan & ucapkan terima kasih",
            ],
          ],
        },
        keyPoints: [
          "Rumus luluh K-T-S-P: luluh jika diikuti vokal (sapu → menyapu); tidak luluh jika diikuti konsonan; 1 suku kata pakai menge-.",
          "Paragraf Deduktif kalimat utamanya di awal; 'Mengapa' menanyakan sebab; 'Bagaimana' menanyakan cara/proses.",
        ],
        examTip: "Cek huruf kedua setelah K-T-S-P! Untuk menentukan Ide Pokok paragraf deduktif, baca cermat kalimat pertama.",
      },
      {
        chapterNumber: "Bab 5–6",
        title: "Warga Dunia & Cinta Indonesia (Singkatan, Akronim, Fakta & EYD V)",
        summary: "Membedakan singkatan vs akronim, kalimat fakta vs opini, serta kaidah huruf kapital dan angka dalam EYD V.",
        table: {
          title: "Tabel Singkatan vs Akronim, Fakta vs Opini & EYD Edisi V",
          headers: ["Materi Bab 5–6", "Pengertian Baku", "Ciri-Ciri & Perbedaan", "Contoh Baku"],
          rows: [
            [
              "Singkatan vs Akronim",
              "1. Singkatan: bentuk pendek huruf awal/penggalan\n2. Akronim: gabungan suku kata",
              "Perbedaan Pengucapan:\n- Singkatan dieja huruf demi huruf\n- Akronim dibaca UTUH sebagai kata wajar",
              "Singkatan: SD, NKRI, KTP, yth.\nAkronim: Pemilu (Pemilihan Umum), Puskesmas, Posyandu",
            ],
            [
              "Fakta vs Opini",
              "1. Fakta: kenyataan terbukti benar\n2. Opini: pendapat/penilaian pribadi",
              "Ciri Pembeda:\n- Fakta: ada lokasi, tanggal, angka pasti, objektif\n- Opini: kata 'menurut, sebaiknya, sangat, paling'",
              "Fakta:\n'Museum Mpu Tantular terletak di Kabupaten Sidoarjo.'\nOpini: 'Taman ini paling nyaman.'",
            ],
            [
              "Huruf Kapital EYD V",
              "Pemakaian huruf kapital pada kata khusus",
              "Wajib Kapital:\n1. Awal kalimat & nama orang\n2. Jabatan resmi diikuti daerah\n3. Nama geografi, hari, bulan",
              "'Kemarin Gubernur Jawa Timur meresmikan taman kota di Sidoarjo.'\n'Sungai Brantas', 'Hari Senin'",
            ],
          ],
        },
        keyPoints: [
          "Akronim dilafalkan layaknya kata biasa (Pemilu, Puskesmas), sedangkan Singkatan dieja per huruf (KTP, NKRI).",
          "Fakta dapat dibuktikan kebenarannya secara nyata, sedangkan Opini bersifat subjektif pendapat seseorang.",
        ],
        examTip: "Jabatan tanpa nama daerah/orang ditulis kecil (seorang gubernur), tapi 'Gubernur Jawa Timur' wajib kapital!",
      },
      {
        chapterNumber: "Bab 7–8",
        title: "Sayangi Bumi & Bergerak Bersama (Kalimat Bertingkat, ter- & Pantun)",
        summary: "Menguasai kalimat majemuk bertingkat sebab-akibat, 3 makna awalan ter-, pidato persuasi, dan struktur pantun nasihat.",
        table: {
          title: "Tabel Kalimat Bertingkat, Makna Awalan ter- & Aturan Pantun",
          headers: ["Materi Bab 7–8", "Pengertian & Jenis", "Ciri-Ciri & Aturan", "Contoh Kalimat / Bait"],
          rows: [
            [
              "Majemuk Bertingkat",
              "Kalimat terdiri atas induk kalimat & anak kalimat tak setara",
              "Hubungan Sebab-Akibat:\nMemakai konjungsi 'karena', 'sebab', 'sehingga', 'akibatnya'",
              "'Halaman sekolah menjadi sejuk karena siswa rajin menyiram tanaman.'",
            ],
            [
              "Awalan ter-",
              "Imbuhan pembentuk kata sifat atau kata kerja pasif",
              "3 Makna Utama:\n1. Superlatif ('paling')\n2. Tidak disengaja\n3. Keadaan / Dapat di-",
              "1. tercepat = paling cepat\n2. terjatuh = tak sengaja\n3. terbuka = dalam keadaan buka",
            ],
            [
              "Pantun Nasihat",
              "Puisi lama Melayu berisi petuah kebaikan",
              "4 Ciri Wajib Pantun:\n1. 1 bait = 4 baris\n2. 8–12 suku kata/baris\n3. Rima silang: a-b-a-b\n4. Baris 1–2 sampiran; 3–4 ISI",
              "Jalan ke Sidoarjo / Beli bandeng asap / Rajin belajar ya / Kelak sukses mantap\n(Rima a-b-a-b)",
            ],
            [
              "Pidato Persuasif",
              "Berbicara di depan umum untuk mengajak pendengar",
              "Struktur:\nSalam Pembuka → Pendahuluan → Isi Ajakan → Penutup",
              "Kalimat ajakan:\n'Mari kita buang sampah pada tempatnya!'",
            ],
          ],
        },
        keyPoints: [
          "Awalan ter- pada kata sifat ('tercepat', 'terpandai') bermakna tingkatan paling (superlatif).",
          "Dalam pantun, rima akhirnya berselang a-b-a-b; pesan atau nasihat pantun SELALU berada di baris ke-3 dan ke-4.",
        ],
        examTip: "Kalimat bermuatan 'karena / sehingga' = majemuk bertingkat sebab-akibat. Cek bunyi akhir baris 1=3 dan 2=4 pada pantun!",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–5", topic: "Teks Bacaan, Majas & Unsur Intrinsik", keyRule: "Metafora=kiasan, Personifikasi=benda hidup; tema=ide pokok; protagonis vs antagonis." },
      { questionRange: "Soal 6–12", topic: "Kata Sifat, Sinonim-Antonim, KBBI & Deskripsi", keyRule: "KBBI pakai kata dasar ('harga'); akrostik vertikal; deskripsi bagian merinci fisik." },
      { questionRange: "Soal 13–19", topic: "Pembuatan Buku (Editor, Ilustrator), Hiperbola & Nonfiksi", keyRule: "Editor cek ejaan; Ilustrator gambar; Sinopsis ringkasan; Nonfiksi fakta (ensiklopedia)." },
      { questionRange: "Soal 20–24", topic: "Kalimat Langsung-Tidak Langsung, Deduktif, ADIKSIMBA & me-", keyRule: "Tanda baca di dalam petik; Deduktif di awal; Mengapa=alasan; sapu→menyapu." },
      { questionRange: "Soal 25–30", topic: "Singkatan-Akronim, Fakta-Opini, EYD V, Sebab-Akibat, ter- & Pantun", keyRule: "Pemilu=Akronim; Museum Sidoarjo=Fakta; Gubernur Jawa Timur; sebab-akibat; superlatif; a-b-a-b." },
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
      "Modul Mulok BTQ KKG Kabupaten Sidoarjo Kelas 5 SD · Al-Lahab & An-Nasr, Mim Sukun, Nun Sukun/Tanwin, Mad, Qalqalah, Waqaf & Menulis Arab",
    officialReferences: [
      "Buku Modul Muatan Lokal BTQ Kelas 5 SD/MI KKG Kabupaten Sidoarjo & Kurikulum Mulok Jatim",
      "Kaidah Tajwid Praktis (Tuhfatul Athfal & Hidayatus Shibyan) & Artikel Edukasi Islam Terkurasi",
      "Mushaf Al-Qur'an Standar Indonesia (quran.kemenag.go.id — Kemenag RI)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Surah Al-Lahab (Al-Masad) & Surah An-Nasr",
        summary: "Menguasai arti, jumlah ayat, golongan surah, sebab turunnya (asbabun nuzul), serta pesan kandungan kedua surah.",
        table: {
          title: "Tabel Perbandingan Lengkap Surah Al-Lahab dan Surah An-Nasr",
          headers: ["Aspek Surah", "Surah Al-Lahab (Ke-111)", "Surah An-Nasr (Ke-110)", "Ayat & Pesan Kunci"],
          rows: [
            [
              "Arti & Nama Lain",
              "Arti: Gejolak Api\nNama lain: Al-Masad (Sabut yang dipintal)",
              "Arti:\nPertolongan (Allah Swt.)",
              "Turun:\nAl-Lahab di Mekah\nAn-Nasr terkait Mekah-Madinah",
            ],
            [
              "Ayat & Golongan",
              "Jumlah: 5 ayat\nGolongan: Makkiyah (sebelum hijrah)",
              "Jumlah: 3 ayat\nGolongan: Madaniyah (sesudah hijrah)",
              "Perbedaan:\nMakkiyah = sebelum hijrah\nMadaniyah = sesudah hijrah",
            ],
            [
              "Asbabun Nuzul",
              "Abu Lahab mencela dakwah Nabi di Bukit Shafa",
              "Kemenangan damai Fathu Makkah & isyarat wafat Nabi setelah Haji Wada'",
              "Balasan bagi penentang dakwah ialah kehinaan & azab",
            ],
            [
              "Kandungan Ayat",
              "- Ayat 2: Harta tak berguna (مَا أَغْنَىٰ عَنْهُ مَالُهُ)\n- Ayat 4: Istri pembawa kayu bakar (penyebar fitnah)",
              "- Perintah bertasbih, memuji Allah, & istighfar saat menang\n- Asmaulhusna: At-Tawwab (تَوَّابًا)",
              "At-Tawwab:\nAllah Maha Penerima Tobat",
            ],
          ],
        },
        keyPoints: [
          "Al-Lahab = 5 ayat, Makkiyah, artinya Gejolak Api; An-Nasr = 3 ayat, Madaniyah, artinya Pertolongan.",
          "Akhir ayat 3 Surah An-Nasr menyebut Asmaulhusna At-Tawwab (تَوَّابًا) yang berarti Maha Penerima Tobat.",
        ],
        examTip: "Hafal arti ayat 2 Al-Lahab (hartanya tak berguna) dan ayat 4 (istrinya penyebar fitnah / pembawa kayu bakar).",
      },
      {
        chapterNumber: "Bab 2",
        title: "Hukum Tajwid Mim Sukun (مْ) & Nun Sukun / Tanwin (نْ / ً ٍ ٌ)",
        summary: "Membedakan 3 hukum Mim Sukun dan 5 hukum Nun Sukun/Tanwin beserta daftar huruf dan cara membacanya.",
        table: {
          title: "Tabel Lengkap Hukum Mim Sukun & Nun Sukun / Tanwin",
          headers: ["Hukum Bacaan", "Huruf Pertemuan", "Cara Membaca Baku", "Contoh Lafaz"],
          rows: [
            [
              "3 Hukum Mim Sukun",
              "1. Ikhfa' Syafawi: مْ + ب\n2. Idgham Mimi: مْ + م\n3. Izhar Syafawi: مْ + 26 huruf lain",
              "Perbedaan:\n1. Ikhfa' Syafawi: samar bibir + dengung\n2. Idgham Mimi: lebur mim + dengung\n3. Izhar Syafawi: jelas tanpa dengung",
              "1. تَرْمِيهِمْ بِحِجَارَةٍ\n2. لَهُمْ مَا يَشَاءُونَ\n3. هُمْ فِيهَا خَالِدُونَ",
            ],
            [
              "Izhar Halqi",
              "نْ/tanwin + 6 huruf tenggorokan:\nء هـ ع ح غ خ",
              "Cara Baca:\nJelas dan terang di tenggorokan TANPA dengung",
              "مَنْ آمَنَ",
            ],
            [
              "Idgham Bi & Bila",
              "1. Bighunnah: ي ن م و (Yanmu)\n2. Bilaghunnah: ل dan ر",
              "Perbedaan:\n- Bighunnah: melebur + dengung 2 harakat\n- Bilaghunnah: melebur TANPA dengung",
              "- مَنْ يَقُولُ (Bi)\n- مِنْ رَبِّهِمْ (Bila)",
            ],
            [
              "Iqlab & Ikhfa' Haqiqi",
              "1. Iqlab: نْ/tanwin + ب (1 huruf)\n2. Ikhfa' Haqiqi: + 15 huruf sisanya",
              "Perbedaan:\n- Iqlab: bunyi nun ditukar jadi MIM berdengung\n- Ikhfa': samar berdengung 2 harakat",
              "- مِنْ بَعْدِ (Iqlab)\n- مِنْ تَحْتِهَا (Ikhfa')",
            ],
          ],
        },
        keyPoints: [
          "Syafawi selalu hukum Mim Sukun (مْ); Halqi khusus Nun Sukun/Tanwin bertemu 6 huruf tenggorokan (ء هـ ع ح غ خ).",
          "Huruf Iqlab hanya satu yaitu Ba (ب); empat huruf Idgham Bighunnah disingkat YANMU (ي ن م و).",
        ],
        examTip: "Cermat bedakan huruf ب: jika bertemu مْ = Ikhfa' Syafawi; jika bertemu نْ/tanwin = Iqlab.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Hukum Mad (Panjang), Qalqalah (Pantulan) & Tanda Waqaf",
        summary: "Menguasai ukuran panjang Mad, perbedaan Qalqalah Sughra-Kubra, serta arti tanda berhenti (Waqaf) Mushaf.",
        table: {
          title: "Tabel Hukum Mad, Qalqalah Sughra-Kubra & Tanda Waqaf",
          headers: ["Hukum Tajwid", "Pengertian & Huruf", "Ciri & Panjang Bacaan", "Contoh Lafaz"],
          rows: [
            [
              "Mad Thabi'i (Asli)",
              "Syarat: Alif sesudah fathah, Ya sukun sesudah kasrah, Wawu sukun sesudah dhammah",
              "Panjang Bacaan:\nTepat 2 harakat (1 alif)",
              "قَالَ ، قِيلَ ، يَقُولُ",
            ],
            [
              "Mad Wajib & Jaiz",
              "Mad Thabi'i bertemu Hamzah (ء/أ):\n1. Wajib Muttashil: dalam 1 kata\n2. Jaiz Munfashil: di lain kata",
              "Panjang Bacaan:\n- Mad Wajib: 4–5 harakat\n- Mad Jaiz: 2 / 4–5 harakat",
              "Wajib: جَاءَ\nJaiz: إِنَّا أَعْطَيْنَاكَ",
            ],
            [
              "Qalqalah (5 Huruf)",
              "5 Huruf Pantul:\nق ط ب ج د (BA-JU-DI-TO-KO)",
              "Perbedaan 2 Jenis:\n1. Sughra: sukun asli di tengah kata (pantul ringan)\n2. Kubra: mati karena waqaf di akhir ayat (pantul kuat)",
              "Sughra: يَقْطَعُونَ\nKubra: قُلْ هُوَ اللَّهُ أَحَدٌ",
            ],
            [
              "Tanda Waqaf",
              "Petunjuk berhenti atau lanjut bacaan pada Mushaf Al-Qur'an",
              "Arti Simbol:\n- مـ (Waqaf Lazim): WAJIB berhenti\n- لا (La Waqfa): DILARANG berhenti\n- ج (Jaiz): boleh berhenti/lanjut",
              "Menjaga ketepatan makna ayat Al-Qur'an",
            ],
          ],
        },
        keyPoints: [
          "Lima huruf Qalqalah = ق ط ب ج د (baju di toko); sukun asli tengah = Sughra (kecil), waqaf akhir ayat = Kubra (besar).",
          "Mad Thabi'i = 2 harakat; bertemu Hamzah satu kata = Mad Wajib Muttashil (4–5 harakat).",
        ],
        examTip: "Tanda waqaf مـ = wajib berhenti (Waqaf Lazim); لا = dilarang berhenti; يَقْطَعُونَ (تengah) = Qalqalah Sughra.",
      },
      {
        chapterNumber: "Bab 4",
        title: "Lam Jalalah, Huruf Ra', Alif Lam & Kaidah Menulis Arab",
        summary: "Menguasai hukum bacaan tebal-tipis (Tafkhim-Tarqiq), Alif Lam, arah menulis Arab, dan 6 huruf pemutus sambung.",
        table: {
          title: "Tabel Tafkhim-Tarqiq, Alif Lam & Kaidah Menulis Arab",
          headers: ["Hukum / Kaidah", "Syarat / Tanda Mushaf", "Cara Membaca / Menulis", "Contoh Lafaz"],
          rows: [
            [
              "Lam Jalalah (اللّٰه)",
              "1. Tafkhim: didahului Fathah/Dhammah\n2. Tarqiq: didahului Kasrah",
              "Perbedaan:\n- Tafkhim = dibaca TEBAL\n- Tarqiq = dibaca TIPIS",
              "Tafkhim: رَسُولُ اللّٰهِ\nTarqiq: بِسْمِ اللّٰهِ",
            ],
            [
              "Hukum Huruf Ra'",
              "1. Tafkhim: berharakat Fathah/Dhammah\n2. Tarqiq: berharakat Kasrah",
              "Perbedaan:\n- Tafkhim: lidah naik tebal\n- Tarqiq: lidah rendah tipis",
              "Tafkhim: رَبَّنَا\nTarqiq: رِزْقًا",
            ],
            [
              "Alif Lam Qamariyah vs Syamsiyah",
              "Tanda Mushaf:\n1. Qamariyah: ada sukun di Lam (الْ)\n2. Syamsiyah: ada tasydid sesudah Lam",
              "Perbedaan Cara Baca:\n- Qamariyah: Lam dibaca JELAS\n- Syamsiyah: Lam MELEBUR tak dibaca",
              "Qamariyah: الْقَمَرُ\nSyamsiyah: الشَّمْسُ",
            ],
            [
              "Menulis Huruf Arab",
              "Arah Tulis:\nSelalu dari KANAN ke KIRI",
              "6 Huruf Pemutus Kiri:\nTidak bisa disambung huruf sesudahnya:\nا ، د ، ذ ، ر ، ز ، و",
              "Contoh terputus kiri:\nرَسُولٌ (ر dan و tidak sambung ke kiri)",
            ],
          ],
        },
        keyPoints: [
          "Menulis Arab selalu dari arah kanan ke kiri; 6 huruf tak dapat disambung ke kiri ialah ا د ذ ر ز و.",
          "Ciri mudah Mushaf: Sukun di Lam = Qamariyah (dibaca jelas); Tasydid sesudah Lam = Syamsiyah (Lam melebur).",
        ],
        examTip: "Fathah/Dhammah membuat Lam & Ra' dibaca Tafkhim (tebal); Kasrah membuat keduanya dibaca Tarqiq (tipis).",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Asbabun Nuzul & Makna Surah Al-Lahab & An-Nasr", keyRule: "Al-Lahab=5 ayat Makkiyah Gejolak Api; An-Nasr=3 ayat Madaniyah Pertolongan." },
      { questionRange: "Soal 5–8", topic: "Hukum Mim Sukun (Ikhfa' Syafawi, Idgham Mimi, Izhar)", keyRule: "مْ+ب=Ikhfa Syafawi; مْ+م=Idgham Mimi; selainnya=Izhar Syafawi." },
      { questionRange: "Soal 9–15", topic: "Lima Hukum Nun Sukun / Tanwin", keyRule: "Halqi (6 tenggorokan), Yanmu (Bighunnah), Lam/Ra (Bilaghunnah), Ba (Iqlab), 15 huruf (Ikhfa)." },
      { questionRange: "Soal 16–22", topic: "Lam Jalalah, Ra' (Tafkhim/Tarqiq) & Alif Lam", keyRule: "Fathah/dhammah=Tafkhim; kasrah=Tarqiq; Sukun=Qamariyah; Tasydid=Syamsiyah." },
      { questionRange: "Soal 23–25", topic: "Mad Wajib 4–5 Harakat & Qalqalah Sughra-Kubra", keyRule: "Mad Wajib 4–5 harakat; Qalqalah Sughra tengah / Kubra akhir (ب ج د ط ق)." },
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
