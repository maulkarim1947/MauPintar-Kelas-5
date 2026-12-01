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
      "Buku Paket Kemendikbudristek Kelas V & Modul KKG Sidoarjo · Bab 1 Pancasila dalam Kehidupanku & Bab 2 Norma dalam Kehidupanku",
    officialReferences: [
      "Buku Siswa & Panduan Guru Pendidikan Pancasila Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Ajar Pembelajaran Pendidikan Pancasila KKG SD Kabupaten Sidoarjo",
      "Naskah UUD NRI Tahun 1945, Risalah Sidang BPUPKI/PPKI & Latihan Pusmendik (pusmendik.kemdikbud.go.id)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1A",
        title: "Sejarah Kelahiran & Perumusan Pancasila (Pancasila dalam Kehidupanku)",
        summary:
          "Mempelajari sejarah pembentukan BPUPKI, tokoh-tokoh pengusul dasar negara, Panitia Sembilan, naskah Piagam Jakarta, hingga penetapan resmi Pancasila oleh PPKI pada 18 Agustus 1945.",
        keyPoints: [
          "BPUPKI (Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia) dibentuk pada tanggal 29 April 1945 dan diketuai oleh Dr. Radjiman Wedyodiningrat.",
          "Sidang pertama BPUPKI berlangsung pada 29 Mei – 1 Juni 1945 untuk merumuskan dasar negara Indonesia merdeka.",
          "29 Mei 1945: Mohammad Yamin menyampaikan lima asas dasar negara secara lisan dan tertulis, yaitu Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, dan Kesejahteraan Rakyat.",
          "31 Mei 1945: Prof. Dr. Soepomo menyampaikan gagasan dasar negara dengan paham negara integralistik (persatuan, kekeluargaan, keseimbangan lahir batin, musyawarah, dan keadilan rakyat).",
          "1 Juni 1945: Ir. Soekarno berpidato mengusulkan lima dasar negara dan memberi nama 'Pancasila' (panca = lima, sila = dasar). Tanggal 1 Juni diperingati setiap tahun sebagai Hari Lahir Pancasila.",
          "22 Juni 1945: Panitia Sembilan (Ir. Soekarno, Drs. Mohammad Hatta, K.H. Wahid Hasyim, H. Agus Salim, Mohammad Yamin, Mr. A.A. Maramis, Abikoesno Tjokrosoejoso, Abdulkahar Muzakir, dan Mr. Achmad Soebardjo) merumuskan naskah Piagam Jakarta (Jakarta Charter).",
          "18 Agustus 1945: PPKI (Panitia Persiapan Kemerdekaan Indonesia) mengesahkan UUD 1945 beserta rumusan resmi Pancasila sebagai dasar negara Republik Indonesia (dengan menyempurnakan sila pertama pada Piagam Jakarta menjadi 'Ketuhanan Yang Maha Esa' demi menjaga persatuan bangsa).",
        ],
        table: {
          title: "Tabel Lini Masa Sejarah Perumusan & Penetapan Pancasila",
          headers: ["Tanggal", "Tokoh / Lembaga", "Peristiwa Penting"],
          rows: [
            ["29 April 1945", "Pemerintah / Dr. Radjiman", "Pembentukan BPUPKI dan penetapan ketuanya"],
            ["29 Mei 1945", "Mohammad Yamin", "Usulan 5 asas (Peri Kebangsaan, Kemanusiaan, Ketuhanan, Kerakyatan, Kesejahteraan Rakyat)"],
            ["31 Mei 1945", "Prof. Dr. Soepomo", "Usulan dasar negara dengan paham negara integralistik"],
            ["1 Juni 1945", "Ir. Soekarno", "Pidato pengusulan nama 'Pancasila' (Hari Lahir Pancasila)"],
            ["22 Juni 1945", "Panitia Sembilan", "Perumusan naskah Piagam Jakarta (Jakarta Charter)"],
            ["18 Agustus 1945", "PPKI", "Penetapan resmi UUD 1945 dan Pancasila sebagai dasar negara RI"],
          ],
        },
        examTip:
          "Bedakan dengan teliti tanggal kunci: 29 Mei (Mohammad Yamin), 1 Juni (Bung Karno — Hari Lahir Pancasila), 22 Juni (Piagam Jakarta), dan 18 Agustus 1945 (penetapan resmi oleh PPKI).",
      },
      {
        chapterNumber: "Bab 1B",
        title: "Pengamalan Nilai-Nilai Pancasila & Pembiasaan Gotong Royong",
        summary:
          "Memahami lambang, bunyi, serta wujud pengamalan sila ke-1 sampai sila ke-5 Pancasila di lingkungan keluarga, sekolah, dan masyarakat.",
        keyPoints: [
          "Sila ke-1 (Ketuhanan Yang Maha Esa — Bintang Emas): Berdoa sebelum dan sesudah belajar, beribadah sesuai agama masing-masing, dan bertoleransi terhadap teman yang berbeda agama.",
          "Sila ke-2 (Kemanusiaan yang Adil dan Beradab — Rantai Emas): Menolong teman yang terjatuh di halaman sekolah tanpa pilih kasih, menjenguk teman sakit, dan bersikap santun.",
          "Sila ke-3 (Persatuan Indonesia — Pohon Beringin): Bergotong royong piket membersihkan ruang kelas, mengikuti upacara bendera dengan khidmat, serta mencintai produk dalam negeri.",
          "Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan — Kepala Banteng): Musyawarah pemilihan ketua kelas, tidak memaksakan kehendak, dan menghargai pendapat orang lain.",
          "Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia — Padi dan Kapas): Bersikap adil kepada teman, hidup hemat (tidak boros), gemar menabung, dan suka bekerja keras.",
          "Gotong royong merupakan kepribadian bangsa Indonesia yang meringankan beban pekerjaan dan mempererat kerukunan antarwarga.",
        ],
        table: {
          title: "Tabel Lambang, Bunyi, dan Contoh Pengamalan Sila Pancasila",
          headers: ["Sila", "Lambang", "Contoh Pengamalan Baku di Sekolah & Rumah"],
          rows: [
            ["Sila ke-1", "Bintang Emas", "Berdoa sebelum belajar & menghormati teman yang sedang beribadah"],
            ["Sila ke-2", "Rantai Emas", "Menolong teman yang terjatuh tanpa membeda-bedakan latar belakang"],
            ["Sila ke-3", "Pohon Beringin", "Gotong royong piket kelas & menjaga persatuan antarsuku bangsa"],
            ["Sila ke-4", "Kepala Banteng", "Musyawarah memilih pengurus kelas & menghormati keputusan bersama"],
            ["Sila ke-5", "Padi dan Kapas", "Bersikap adil, hidup hemat tidak boros, serta rajin menabung"],
          ],
        },
        examTip:
          "Kata kunci di soal: ibadah/doa/toleransi → Sila 1; tolong-menolong/empati → Sila 2; persatuan/gotong royong/piket → Sila 3; musyawarah/mufakat → Sila 4; adil/hemat/menabung → Sila 5.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Norma dalam Kehidupanku, Hak, Kewajiban & Musyawarah Mufakat",
        summary:
          "Menguasai klasifikasi empat macam norma beserta sumber dan sanksinya, keseimbangan hak dan kewajiban anak, serta etika musyawarah mufakat.",
        keyPoints: [
          "Norma adalah kaidah atau pedoman berperilaku dalam masyarakat agar tercipta ketertiban, keamanan, keadilan, dan keharmonisan.",
          "Empat jenis norma: Norma Agama (wahyu Tuhan, sanksi dosa di akhirat), Norma Kesusilaan (hati nurani, sanksi rasa malu/menyesal), Norma Kesopanan (tata pergaulan, sanksi celaan/dikucilkan), dan Norma Hukum (pemerintah/negara tertulis, sanksi tegas denda/penjara).",
          "Hak adalah segala sesuatu yang mutlak menjadi milik kita sejak lahir (hak hidup, kasih sayang) maupun yang layak diterima setelah melaksanakan kewajiban (hak mendapat pengajaran dan fasilitas sekolah).",
          "Kewajiban adalah segala sesuatu yang harus dilaksanakan dengan penuh tanggung jawab (menghormati orang tua, menaati tata tertib sekolah, dan belajar dengan tekun). Hak dan kewajiban harus dijalankan secara seimbang.",
          "Musyawarah mufakat adalah cara pengambilan keputusan bersama melalui perundingan untuk mencapai kesepakatan bulat yang dilandasi akal sehat dan hati nurani luhur (pengamalan sila ke-4).",
          "Sikap demokratis: apabila usulan pribadi kita tidak disetujui dalam musyawarah, kita wajib menerima hasil keputusan bersama dengan lapang dada dan melaksanakannya dengan penuh tanggung jawab.",
        ],
        table: {
          title: "Tabel Klasifikasi 4 Macam Norma Beserta Sumber dan Sanksinya",
          headers: ["Jenis Norma", "Sumber Aturan", "Bentuk Sanksi", "Contoh Penerapan"],
          rows: [
            ["Norma Agama", "Wahyu Tuhan / Kitab Suci", "Dosa & siksa di akhirat", "Beribadah tepat waktu & bersyukur"],
            ["Norma Kesusilaan", "Hati nurani manusia", "Rasa menyesal, bersalah, & malu", "Jujur, tidak menyontek saat ujian"],
            ["Norma Kesopanan", "Tata krama pergaulan warga", "Teguran, dicela, atau dikucilkan", "Bicara santun & mencium tangan guru"],
            ["Norma Hukum", "Lembaga negara / UUD tertulis", "Sanksi tegas: denda & kurungan", "Memakai helm & mematuhi rambu lalu lintas"],
          ],
        },
        examTip:
          "Perhatikan kata kunci sanksi: rasa malu di batin = Kesusilaan; dicela masyarakat = Kesopanan; kurungan/denda tertulis = Hukum; dosa = Agama.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–8",
        topic: "Sejarah BPUPKI, Panitia Sembilan, Piagam Jakarta & PPKI",
        keyRule: "Kuasai tanggal kunci: 29 April (BPUPKI), 29 Mei (Yamin), 31 Mei (Soepomo), 1 Juni (Bung Karno), 22 Juni (Piagam Jakarta), 18 Agustus 1945 (PPKI sahkan UUD & Pancasila).",
      },
      {
        questionRange: "Soal 9–14",
        topic: "Pengamalan Sila 1 s.d. Sila 5 & Gotong Royong",
        keyRule: "Petakan lambang dan kata kunci: Bintang (Sila 1), Rantai (Sila 2), Pohon Beringin (Sila 3), Kepala Banteng (Sila 4), Padi & Kapas (Sila 5).",
      },
      {
        questionRange: "Soal 15–20",
        topic: "Empat Macam Norma Beserta Sumber dan Sanksinya",
        keyRule: "Agama (Wahyu/Dosa), Kesusilaan (Hati nurani/Menyesal), Kesopanan (Pergaulan/Dicela), Hukum (Negara/Denda & Penjara tegas).",
      },
      {
        questionRange: "Soal 21–25",
        topic: "Hak dan Kewajiban Siswa di Rumah dan Sekolah",
        keyRule: "Hak diperoleh setelah kewajiban terlaksana (kecuali hak asasi sejak lahir). Kewajiban harus didahulukan daripada menuntut hak.",
      },
      {
        questionRange: "Soal 26–30",
        topic: "Musyawarah Mufakat & Penerimaan Keputusan Bersama",
        keyRule: "Keputusan bersama wajib ditaati semua pihak dengan lapang dada meskipun usulan pribadi tidak disetujui.",
      },
    ],
    antiMisconceptionTips: [
      "Hari Lahir Pancasila adalah 1 Juni 1945 (pidato Bung Karno), sedangkan pengesahan resminya adalah 18 Agustus 1945 oleh PPKI.",
      "Sanksi norma kesusilaan bersumber dari dalam hati nurani (rasa malu dan bersalah), sedangkan norma kesopanan dari luar/lingkungan pergaulan.",
    ],
  },

  // 2. BAHASA INGGRIS
  {
    subjectId: "inggris",
    subjectName: "Bahasa Inggris",
    voiceLang: "en-US",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek 'My Next Words Grade 5' (Units 1–5) & Modul KKG Sidoarjo · Tropical Fruits, Quantities, Kitchen Recipes, Public Places & Prepositions",
    officialReferences: [
      "Buku Siswa 'My Next Words Grade 5 - Student's Book' (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pembelajaran Bahasa Inggris Kelas V KKG SD Kabupaten Sidoarjo",
      "Oxford Primary English Grammar & Latihan Asesmen Pusmendik (pusmendik.kemdikbud.go.id)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1–3",
        title: "Tropical Fruits, Countable/Uncountable Nouns, Partitives & Prices",
        summary:
          "Menguasai kosakata rasa makanan (tastes), nama buah tropis, penggunaan 'How many' vs 'How much', satuan wadah/takaran (partitives), dan menyebutkan harga dalam Rupiah.",
        keyPoints: [
          "Tastes of food & drinks (Unit 1 My Next Words): sweet (manis), sour (asam, e.g. lime/tamarind), salty (asin), bitter (pahit), spicy (pedas).",
          "Tropical fruits (Modul Sidoarjo): starfruit (belimbing), snake fruit (salak), mango (mangga), guava (jambu biji), pineapple (nanas), jackfruit (nangka), dragon fruit (buah naga). Contoh kalimat: 'There are ten snake fruits in a kilo' = Ada sepuluh buah salak dalam sekilo.",
          "Countable nouns (benda dapat dihitung satuan langsung: apple, carrot, mango, banana) memakai 'How many' → 'How many apples do you want?'",
          "Uncountable nouns (benda tidak dapat dihitung langsung: sugar, water, flour, oil) memakai 'How much' baik untuk menanyakan jumlah maupun harga barang → 'How much is a kilo of guava? It is fifteen thousand rupiah / twenty thousand rupiah.'",
          "Partitives (Unit 2): a glass of water (segelas air), a kilo of mangoes (sekilo mangga), two spoons of sugar (dua sendok gula), a bowl of bakso (semangkuk bakso), a plate of fried rice (sepiring nasi goreng).",
        ],
        table: {
          title: "Comparison of Countable/Uncountable Nouns, Fruits & Prices",
          headers: ["Category", "Key Rule / Vocabulary", "Sample Sentence / Translation"],
          rows: [
            ["How many ...", "Countable plural nouns (apples, carrots, mangoes)", "How many apples do you want? I want five apples."],
            ["How much ...", "Uncountable nouns (sugar, water) & Prices", "How much is a kilo of guava? Twenty thousand rupiah."],
            ["Tropical Fruits", "starfruit (belimbing), snake fruit (salak), guava (jambu)", "There are ten snake fruits in a kilo (10 buah salak)."],
            ["Partitives", "a glass of water, two spoons of sugar, a kilo of mangoes", "We cannot count water directly, so we say a glass of water."],
          ],
        },
        examTip:
          "Jika kata bendanya jamak berakhiran -s (apples), pakai 'How many'. Jika menanyakan harga ('... is a kilo of guava?') atau benda cair/bubuk (water, sugar), pakai 'How much'.",
      },
      {
        chapterNumber: "Unit 4 & Modul",
        title: "Kitchen Utensils, Cooking Verbs, Sequence Words & Polite Requests",
        summary:
          "Mengenal peralatan dapur (kitchen utensils), kata kerja memasak dalam teks prosedur resep, kata urutan langkah (sequence words), serta ungkapan permintaan sopan.",
        keyPoints: [
          "Kitchen utensils: blender (membuat jus buah seperti jus mangga), frying pan (wajan penggorengan untuk menggoreng ikan), cutting board (talenan untuk memotong sayur/buah), grater (parutan keju/kelapa), kettle (ketel/teko merebus air).",
          "Cooking verbs: peel (mengupas kulit buah/sayur), boil (merebus air/sayur), fry (menggoreng), cut/slice (memotong/mengiris), grate (memarut).",
          "Sequence words dalam resep: First (pertama — selalu mengawali langkah pertama), Next / Then / After that (langkah selanjutnya di tengah), Finally (terakhir — mengakhiri langkah resep).",
          "Polite request: 'Can you please pass me the salt?' → respons sopan yang tepat adalah 'Sure, here it is.'",
          "Health problems (Unit 4 My Next Words): stomachache (sakit perut), headache (sakit kepala), toothache (sakit gigi), fever (demam).",
        ],
        table: {
          title: "Kitchen Utensils, Cooking Verbs & Recipe Sequence Words",
          headers: ["Utensil / Verb", "Indonesian Meaning", "Function in Recipe / Sentence"],
          rows: [
            ["frying pan", "wajan penggorengan", "to fry fish or eggs in the kitchen"],
            ["cutting board", "talenan", "to cut vegetables and fruits safely"],
            ["grater & blender", "parutan & blender", "to grate cheese/coconut; to make mango juice"],
            ["peel / boil", "mengupas / merebus", "Peel the mango skin; Boil the water in the kettle"],
            ["First ... Finally", "Pertama ... Akhirnya", "First (awal resep), Next/Then (tengah), Finally (akhir resep)"],
          ],
        },
        examTip:
          "Perhatikan urutan resep: posisi awal selalu 'First', sedangkan posisi penutup selalu 'Finally'. Talenan = cutting board; parutan = grater; mengupas = peel; merebus = boil.",
      },
      {
        chapterNumber: "Unit 5 & Modul",
        title: "Public Places, Directions, Prepositions of Place & Gratitude",
        summary:
          "Menguasai kosakata tempat umum (public places), petunjuk arah jalan (directions), kata depan tempat (prepositions), respons terima kasih, serta kosakata pakaian Unit 5.",
        keyPoints: [
          "Public places (Modul KKG Sidoarjo): bank (tempat menabung dan menarik uang), hospital (rumah sakit untuk berobat ke dokter), drugstore / pharmacy (apotek tempat membeli obat), railway station (stasiun tempat kereta api berhenti), post office (kantor pos), library (perpustakaan).",
          "Directions: Go straight (berjalan lurus), Turn left (belok kiri), Turn right (belok kanan), intersection (perempatan jalan), T-junction (pertigaan).",
          "Prepositions of place: between (di antara dua tempat, e.g. 'The mosque is between the bank and the school'), across from (di seberang jalan/saling berhadapan), inside (di dalam, e.g. 'inside the cabinet'), behind (di belakang — lawan kata dari 'in front of').",
          "Expression of gratitude: 'Thank you so much for showing me the way to the city library.' → respons sopan: 'You're welcome.'",
          "Unit 5 'My Next Words' (Clothes): uniform (seragam sekolah), shirt (kemeja), skirt (rok), trousers (celana panjang), hat (topi), raincoat (jas hujan).",
        ],
        table: {
          title: "Public Places, Directions & Prepositions of Place",
          headers: ["English Expression", "Indonesian Meaning", "Usage Example"],
          rows: [
            ["bank / drugstore", "bank / apotek", "Save money at a bank; buy medicine at a drugstore"],
            ["hospital / railway station", "rumah sakit / stasiun kereta", "See a doctor at a hospital; take a train at a railway station"],
            ["Turn left / intersection", "Belok kiri / perempatan", "Go straight, then turn right at the intersection"],
            ["between / across from", "di antara 2 tempat / di seberang", "The library is across from the market (face each other)"],
            ["inside / behind ↔ in front of", "di dalam / di belakang ↔ di depan", "The spoon is inside the cabinet; opposite of in front of is behind"],
          ],
        },
        examTip:
          "Hafalkan antonim preposisi: 'in front of' (di depan) ↔ 'behind' (di belakang). 'Between' khusus di antara DUA tempat; 'across from' saling berhadapan menyeberangi jalan.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–4",
        topic: "Reading Text: Making Mango Juice (Blender, Sugar, Price Rp20.000)",
        keyRule: "Pahami teks resep Mrs. Rina: juice pakai blender, uncountable noun = sugar, Rp20.000 = twenty thousand rupiah.",
      },
      {
        questionRange: "Soal 5–10",
        topic: "Tropical Fruits (starfruit, snake fruit), How Many vs How Much & Partitives",
        keyRule: "Belimbing = starfruit; salak = snake fruit; apples (countable) = How many; harga & sugar = How much; water = a glass of.",
      },
      {
        questionRange: "Soal 11–17",
        topic: "Kitchen Utensils, Polite Request, Cooking Verbs & Sequence Words",
        keyRule: "Frying pan, cutting board; 'Sure, here it is'; peel (mengupas), boil (merebus); awal 'First', akhir 'Finally'.",
      },
      {
        questionRange: "Soal 18–22",
        topic: "Public Places (bank, hospital, drugstore) & Directions (Turn left, intersection)",
        keyRule: "Obat = drugstore; menabung = bank; perempatan = intersection; belok kiri = Turn left.",
      },
      {
        questionRange: "Soal 23–30",
        topic: "Prepositions (between, across from, inside, behind), Grater, Translation & Station",
        keyRule: "Di antara 2 = between; seberang = across from; lawan in front of = behind; parutan = grater; stasiun = railway station.",
      },
    ],
    antiMisconceptionTips: [
      "Jangan tertukar: 'intersection' artinya PEREMPATAN jalan, sedangkan pertigaan disebut 'T-junction'.",
      "Untuk menanyakan harga ('... is a kilo of guava?'), selalu gunakan 'How much', bukan 'How many'.",
    ],
  },

  // 3. BASA JAWA
  {
    subjectId: "jawa",
    subjectName: "Basa Jawa",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Muatan Lokal Jatim 'Tantri Basa Kelas V' & Modul KKG Sidoarjo · Teks Dheskripsi & Narasi, Unggah-Ungguh Basa, Pawarta 5W+1H & Crita Rakyat",
    officialReferences: [
      "Buku Paket Muatan Lokal Jawa Timur 'Tantri Basa Kelas V SD' (Dinas Pendidikan Provinsi Jawa Timur)",
      "Modul Pembelajaran Bahasa Daerah KKG Basa Jawa SD Kabupaten Sidoarjo",
      "Kamus Basa Jawa Pepak, Paramasastra Jawa & Portal Sastra Daerah Kemendikdasmen",
    ],
    chapters: [
      {
        chapterNumber: "Wulangan 1",
        title: "Teks Dheskripsi, Teks Narasi, Wisata Sidoarjo & Unggah-Ungguh Basa",
        summary:
          "Mbedakake teks dheskripsi lan teks narasi, mangerteni struktur teks narasi, papan wisata khas Kabupaten Sidoarjo, sarta ngetrapake basa krama alus.",
        keyPoints: [
          "Teks dheskripsi yaiku karangan kang nggambarake sawijining objek kanthi cetha lan rinci nganggo pancadriya supaya pamaca kaya-kaya weruh, krungu, lan ngrasakake dhewe.",
          "Tuladha wisata ing Sidoarjo: Candi Pari ing Desa Candi Pari Kecamatan Porong (candi bata abang kang endah = apik banget) lan Pulo Lusi ing Kecamatan Jabon (pulo wisata bahari saka endhapan lumpur). Tegese tembung: 'plesiran' = wisata/piknik; 'nengsemake' = narik kawigaten.",
          "Teks narasi yaiku karangan kang nyritakake sawijining kedadeyan kanthi urut wektu (kronologis) saka wiwitan nganti pungkasan. Struktur teks narasi: (1) Orientasi (pambuka/paraga lan latar), (2) Komplikasi (tuwuhe masalah/konflik), (3) Resolusi (rerampungan masalah), (4) Koda (perangan pungkasan kang ngemot amanat utawa dudutan crita).",
          "Unggah-ungguh basa Krama Alus / Inggil: Tembung krama inggil (tuladha: tindak, dhahar, sare) MUNG KENA KANGGO WONG LIYA KANG DIAJENI (wong tuwa/guru). Kanggo awake dhewe ('kula') nganggo tembung krama biasa ('kesah', 'nedha', 'tilem'). Tuladha bener: 'Bapak lunga menyang Pulo Lusi' → 'Bapak tindak dhateng Pulo Lusi.' (Dene awake dhewe: 'Kula kesah dhateng Pulo Lusi.').",
        ],
        table: {
          title: "Tabel Struktur Teks Narasi lan Owah-Owahan Krama Alus",
          headers: ["Bagean / Ukara", "Katrangan / Aturan Unggah-Ungguh", "Tuladha Baku"],
          rows: [
            ["Teks Dheskripsi", "Nggambarake objek nganggo pancadriya", "Nggambarake endahing Candi Pari ing Porong"],
            ["Orientasi & Komplikasi", "Pambuka crita → Tuwuhe masalah/konflik", "Paraga ngadhepi prakara ing tengah crita"],
            ["Resolusi & Koda", "Rerampungan masalah → Amanat/dudutan crita", "Koda mapan ing pungkasan crita"],
            ["Krama Inggil (Wong Liya)", "Tindak, dhahar, sare kanggo wong tuwa/guru", "Bapak tindak dhateng Pulo Lusi."],
            ["Krama Biasa (Awake Dhewe)", "Kesah, nedha, tilem kanggo awake dhewe", "Kula kesah dhateng Pulo Lusi."],
          ],
        },
        examTip:
          "Gatekna tembung pambeda: teks sing nggambarake kahanan panggonan kanthi pancadriya = Dheskripsi; teks urut wektu = Narasi. 'Bapak lunga' → 'Bapak tindak' (ora kena 'kula tindak').",
      },
      {
        chapterNumber: "Wulangan 2",
        title: "Pawarta (Berita), Syarat Pawarta, Kalawarti & Unsur 5W + 1H",
        summary:
          "Mangerteni pangertene pawarta, syarat faktual lan aktual, kalawarti basa Jawa ing Jawa Timur, perangan pawarta, sarta unsur pitakon 5W + 1H.",
        keyPoints: [
          "Pawarta yaiku katrangan utawa informasi babagan prastawa kang nyata (faktual) lan anyar (aktual).",
          "Syarat pawarta kang becik: (1) Faktual = kedadeyane nyata lan ana buktine, dudu kabar apus-apus (hoaks); (2) Aktual = prastawa anyar kang lagi wae kedadeyan; (3) Jangkep ngemot unsur 5W + 1H.",
          "Kalawarti (majalah) abasa Jawa kang misuwur ing Jawa Timur yaiku Panjebar Semangat lan Jaya Baya.",
          "Perangan (struktur) pawarta: Irah-irahan (judul), Teras pawarta / lead (mapan ing paragraf kapisan lan ngemot inti pawarta), Surasane pawarta (isi jangkep), lan Panutup pawarta.",
          "Manut wektu kedadeyane, pawarta babagan bencana alam utawa kacilakan kang wektune ora bisa dipesthekake kalebu Pawarta dadakan.",
        ],
        table: {
          title: "Tabel Unsur Pawarta 5W + 1H lan Struktur Pawarta",
          headers: ["Unsur / Perangan", "Tembung Pitakon Basa Jawa", "Katrangan Kang Ditakokake / Fungsi"],
          rows: [
            ["What / Who", "Apa / Sapa", "Prastawa apa lan sapa paraga sing kalibet"],
            ["Where / When", "Ing ngendi / Kapan", "Panggonan lan wektu kedadeyane prastawa"],
            ["Why", "Geneya / Yagene", "Sebab-musabab kedadeyane prastawa"],
            ["How", "Kepriye", "Proses utawa kahanane prastawa"],
            ["Teras Pawarta (Lead)", "Paragraf kapisan pawarta", "Ngemot inti sari pawarta paling wigati"],
            ["Pawarta Dadakan", "Kedadeyan tanpa dinyana", "Contone prastawa bencana alam lan kacilakan"],
          ],
        },
        examTip:
          "Apalna: Majalah basa Jawa ing Jawa Timur = Panjebar Semangat lan Jaya Baya. 'Sebab-musabab' → Why (Geneya/Yagene); 'Wektu' → When (Kapan); 'Faktual' = nyata ana buktine.",
      },
      {
        chapterNumber: "Wulangan 3",
        title: "Crita Rakyat, Jinis-Jinise, Watak Paraga & Gawe Sinopsis",
        summary:
          "Mangerteni titikan crita rakyat (anonim & gethok tular), bedane legendha, fabel, sage, lan mite, paraga protagonis-antagonis, amanat, sarta langkah gawe sinopsis.",
        keyPoints: [
          "Titikan (ciri-ciri) crita rakyat: (1) Anonim = ora dingerteni sapa jeneng pangarange; (2) Sumebar kanthi cara gethok tular = dicritakake kanthi lisan saka cangkem menyang cangkem turun-temurun; (3) Ngemot pitutur luhur.",
          "Legendha: crita rakyat kang nyritakake asal-usul dumadine sawijining panggonan, contone Asal-usul Kutha Sidoarjo lan Dumadine Rawa Pening.",
          "Fabel: crita rakyat kang paragane kewan-kewan sing bisa guneman lan tumindak kaya manungsa, contone Kancil lan Baya.",
          "Sage: crita rakyat kang ngemot unsur sejarah lan kepahlawanan, contone Jaka Tingkir lan Damarwulan.",
          "Mite: crita rakyat kang gegayutan karo alam gaib utawa dewa-dewi, contone Nyi Roro Kidul.",
          "Watak paraga: Paraga kang nduweni watak becik lan disenengi pamaca diarani Protagonis; paraga watak ala/ngalangi diarani Antagonis. Pitutur luhur utawa piwulang becik diarani Amanat.",
          "Langkah gawe ringkesan (sinopsis) crita rakyat: (1) Maca crita kanthi titi saka wiwitan nganti pungkasan, (2) Nyathet gagasan pokok saben paragraf, (3) Ngrakit maneh kanthi urutan alur kang runtut kaya crita asline.",
        ],
        table: {
          title: "Tabel Pembeda 4 Jinis Crita Rakyat lan Unsur Crita",
          headers: ["Jinis / Unsur Crita", "Titikan / Pangerten Utama", "Tuladha Crita"],
          rows: [
            ["Legendha", "Nyritakake asal-usul dumadine panggonan", "Asal-usul Kutha Sidoarjo & Rawa Pening"],
            ["Fabel", "Paragane kewan bisa guneman kaya manungsa", "Kancil lan Baya"],
            ["Sage", "Ngemot unsur sejarah lan kepahlawanan", "Jaka Tingkir lan Damarwulan"],
            ["Mite", "Gegayutan karo alam gaib utawa dewa-dewi", "Nyi Roro Kidul"],
            ["Anonim & Gethok Tular", "Tanpa jeneng pangarange & lisan turun-temurun", "Sumebar ing masyarakat Jawa"],
            ["Protagonis & Amanat", "Paraga watak becik & pitutur luhur crita", "Sinopsis kudu runtut kaya crita asline"],
          ],
        },
        examTip:
          "Cara cepet mbedakake 4 jinis crita rakyat: asal-usul panggonan = Legendha; kewan bisa ngomong = Fabel; sejarah/pahlawan = Sage; alam gaib/dewa = Mite.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–4",
        topic: "Teks Dheskripsi Candi Pari & Kosa Kata (plesiran, nengsemake)",
        keyRule: "Teks dheskripsi nggambarake Candi Pari; plesiran = wisata utawa piknik; nengsemake = narik kawigaten.",
      },
      {
        questionRange: "Soal 5–10",
        topic: "Teks Narasi (Komplikasi, Koda), Pulo Lusi & Unggah-Ungguh Krama Alus",
        keyRule: "Komplikasi = masalah; Koda = amanat pungkasan; 'Bapak lunga' → 'Bapak tindak dhateng Pulo Lusi'; endhapan lumpur = Pulo Lusi.",
      },
      {
        questionRange: "Soal 11–17",
        topic: "Pawarta (Faktual), Kalawarti Jatim, Teras Pawarta & Unsur 5W+1H",
        keyRule: "Faktual = nyata dudu hoaks; Panjebar Semangat & Jaya Baya; Why = sebab; When = wektu; lead = paragraf kapisan; dadakan = bencana.",
      },
      {
        questionRange: "Soal 18–25",
        topic: "Titikan & 4 Jinis Crita Rakyat (Legendha, Fabel, Sage, Mite)",
        keyRule: "Anonim = tanpa pengarang; gethok tular = lisan; Legendha = Sidoarjo/Rawa Pening; Fabel = Kancil lan Baya; Sage = Jaka Tingkir; Mite = Nyi Roro Kidul.",
      },
      {
        questionRange: "Soal 26–30",
        topic: "Paraga Protagonis, Amanat, Langkah Gawe Sinopsis & Tembung 'Endah'",
        keyRule: "Protagonis = watak becik; sinopsis diwiwiti maca kanthi titi lan alure runtut; endah = apik banget.",
      },
    ],
    antiMisconceptionTips: [
      "Tembung Krama Inggil 'tindak' mung kanggo wong liya sing diajeni ('Bapak tindak'). Kanggo awake dhewe kudu nganggo 'kesah' ('Kula kesah').",
      "Bedakake 'faktual' (kedadeyane nyata ana buktine) karo 'aktual' (kabar anyar sing lagi wae kedadeyan).",
    ],
  },

  // 4. BAHASA INDONESIA
  {
    subjectId: "indonesia",
    subjectName: "Bahasa Indonesia",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek 'Bergerak Bersama Kelas V' (Bab 1–4) · Teks Fiksi/Nonfiksi, Kosakata, Majas, Imbuhan me- (KTSP), Prosedur & Surat",
    officialReferences: [
      "Buku Siswa & Panduan Guru Bahasa Indonesia 'Bergerak Bersama' Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pendamping KKG SD Kabupaten Sidoarjo & Latihan Asesmen Pusmendik (pusmendik.kemdikbud.go.id)",
      "Kamus Besar Bahasa Indonesia (kbbi.kemdikbud.go.id) & EYD Edisi V Badan Bahasa Kemendikbudristek",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Aku yang Unik (Rana & Rani, Kata Sifat, Sinonim-Antonim, KBBI & Akrostik)",
        summary:
          "Mempelajari keunikan ciri & watak tokoh (seperti teks asli 'Rana dan Rani'), kata sifat berimbuhan pe-, sinonim-antonim, pencarian lema KBBI V, kalimat majemuk setara, dan puisi akrostik.",
        keyPoints: [
          "Teks asli Bab 1 Kemendikbud 'Rana dan Rani' mengajarkan bahwa dua saudara kembar identik pun memiliki sifat, hobi, dan cita-cita berbeda yang harus saling dihargai.",
          "Kata sifat menerangkan sifat atau watak seseorang (misalnya dengan imbuhan pe-: penyabar, pendiam, pemaaf, pemarah).",
          "Sinonim adalah persamaan makna kata (ramah = supel; pandai = pintar). Antonim adalah lawan kata (optimis × pesimis; hemat × boros).",
          "Cara mencari makna kata berimbuhan di KBBI Daring ialah mencari KATA DASAR-nya terlebih dahulu (contoh: mencari arti 'menghargai' harus membuka lema 'harga').",
          "Puisi akrostik menyusun huruf awal tiap baris secara vertikal membentuk nama/kata. Kalimat majemuk setara menghubungkan dua klausa dengan konjungsi 'dan' (penjumlahan), 'tetapi'/'sedangkan' (pertentangan), dan 'atau' (pilihan).",
        ],
        table: {
          title: "Tabel Pasangan Sinonim, Antonim, dan Pencarian Kata Dasar di KBBI",
          headers: ["Kata Berimbuhan", "Kata Dasar (Lema KBBI)", "Sinonim Baku", "Antonim Baku"],
          rows: [
            ["menghargai", "harga", "menghormati", "meremehkan"],
            ["penyabar", "sabar", "tenang / tabah", "pemarah / gusar"],
            ["optimis", "optimis (kata dasar)", "berharap baik / yakin", "pesimis (putus asa)"],
            ["berhemat", "hemat", "cermat / irit", "boros / mubazir"],
          ],
        },
        examTip:
          "Saat mencari arti kata di KBBI, selalu temukan KATA DASAR-nya terlebih dahulu (menghargai → cari 'harga'; menyapu → cari 'sapu').",
      },
      {
        chapterNumber: "Bab 2",
        title: "Buku Jendela Dunia (Unsur Cerita, Majas, Fiksi-Nonfiksi & Kalimat Langsung)",
        summary:
          "Memahami unsur intrinsik pembangun cerita, 3 macam majas (metafora, personifikasi, hiperbola), teks fiksi vs nonfiksi, serta tanda baca kalimat langsung.",
        keyPoints: [
          "Teks autentik Bab 2 Kemendikbud 'Kelinci Kecil dan Burung Pipit' melatih siswa mengenali bagian buku (kover, daftar isi, isi, indeks) serta membedakan kisah fiksi dengan informasi nyata.",
          "Unsur intrinsik cerita: Tema (gagasan dasar), Tokoh Protagonis (berwatak baik) dan Antagonis (berwatak jahat/penentang), Sudut pandang orang pertama (menggunakan kata ganti 'aku'/'saya'), Latar (waktu, tempat, suasana), Alur (rangkaian peristiwa), dan Amanat (pesan moral cerita).",
          "Majas Metafora: gaya bahasa kiasan perbandingan langsung tanpa kata pembanding (contoh: 'Nadia adalah anak yang kutu buku'; 'Buku adalah jendela dunia').",
          "Majas Personifikasi: gaya bahasa yang mengumpamakan benda mati berprilaku seolah hidup seperti manusia (contoh: 'Pena menari-nari di atas buku tulisnya'; 'Angin malam berbisik lembut').",
          "Majas Hiperbola: gaya bahasa yang melebih-lebihkan sesuatu hingga tidak masuk akal (contoh: 'Suara teriakan sang juara menggelegar membelah angkasa').",
          "Teks Fiksi dibuat berdasarkan rekaan imajinasi (cerpen, dongeng, fabel); sedangkan Teks Nonfiksi ditulis berdasarkan fakta nyata dan data ilmiah (biografi R.A. Kartini, ensiklopedia sains, buku sejarah).",
          "Kaidah tanda baca kalimat langsung: tanda koma (,) diletakkan sebelum tanda petik pembuka, dan tanda baca penutup (titik, tanya, seru) berada DI DALAM tanda petik penutup. Contoh: Ibu berkata, \"Rajinlah membaca buku setiap hari!\"",
        ],
        table: {
          title: "Tabel Perbandingan 3 Jenis Majas Populer Kelas 5 SD",
          headers: ["Jenis Majas", "Ciri Khas Ungkapan", "Contoh Kalimat Baku"],
          rows: [
            ["Metafora", "Kiasan langsung berupa julukan / analogi", "Andi adalah anak emas di keluarganya; buku adalah jendela dunia."],
            ["Personifikasi", "Benda mati bertingkah laku seperti manusia", "Matahari tersenyum menyapa pagi; pena menari-nari di atas kertas."],
            ["Hiperbola", "Pernyataan yang sengaja dilebih-lebihkan", "Tubuhnya bermandikan keringat membanjiri lapangan."],
          ],
        },
        examTip:
          "Ciri majas: julukan kiasan = Metafora; benda mati hidup = Personifikasi; sangat berlebihan = Hiperbola. Tanda petik kalimat langsung: tanda baca selalu di DALAM petik penutup.",
      },
      {
        chapterNumber: "Bab 3 & 4",
        title: "Imbuhan me- (KTSP), Teks Prosedur, Surat Pribadi, Paragraf & Infografik",
        summary:
          "Menguasai aturan peluluhan awalan me-, pembentukan kalimat perintah imperatif (-kan/-lah), struktur teks prosedur dan surat pribadi, paragraf deduktif, serta infografik.",
        keyPoints: [
          "Kaidah peluluhan awalan me-: huruf awal K, T, S, P pada kata dasar LULUH jika diikuti huruf vokal (contoh: me- + sapu → menyapu; me- + tulis → menulis; me- + kirim → mengirim; me- + potong → memotong).",
          "Kata dasar yang hanya terdiri atas satu suku kata jika diberi awalan me- berubah menjadi menge- (contoh: me- + cat → mengecat; me- + las → mengelas; me- + bom → mengebom).",
          "Akhiran -kan (contoh: 'Siapkan alat dan bahan!') dan partikel -lah (contoh: 'Guntinglah kertas sesuai pola!') pada kata kerja berfungsi membentuk kalimat perintah atau petunjuk kerja.",
          "Struktur teks prosedur: Tujuan – Alat dan Bahan – Langkah-langkah kerja yang tersusun runtut.",
          "Struktur surat pribadi: Tempat dan tanggal surat, Alamat tujuan, Salam Pembuka (contoh sapaan hangat: 'Halo Sahabatku,'), Isi surat, Salam Penutup, dan Tanda tangan/nama pengirim.",
          "Teks inspiratif Bab 4 Kemendikbud 'Dari Pedagang Asongan hingga Pemilik Perusahaan' (kisah Nadya Hersa) mengajarkan sikap tekun, ide pokok paragraf, dan wawancara wirausaha.",
          "Paragraf deduktif adalah paragraf yang kalimat utamanya berada di AWAL (depan) paragraf, bergerak dari gagasan umum menuju perincian khusus.",
          "Infografik adalah cara penyajian data atau informasi yang menggabungkan teks ringkas dengan ilustrasi visual menarik (gambar, diagram, bagan warna) agar mudah dipahami secara cepat.",
        ],
        table: {
          title: "Tabel Kaidah Baku Pembentukan Imbuhan me- (EYD V)",
          headers: ["Kata Dasar", "Aturan Morfologi", "Hasil Bentukan Baku"],
          rows: [
            ["sapu (awalan s + vokal)", "Huruf s luluh menjadi ny-", "menyapu"],
            ["tulis (awalan t + vokal)", "Huruf t luluh menjadi n-", "menulis"],
            ["kirim (awalan k + vokal)", "Huruf k luluh menjadi ng-", "mengirim"],
            ["cat (kata 1 suku kata)", "Awalan me- berubah menjadi menge-", "mengecat"],
            ["las (kata 1 suku kata)", "Awalan me- berubah menjadi menge-", "mengelas"],
          ],
        },
        examTip:
          "Hafalkan kaidah K-T-S-P luluh jika bertemu vokal. Kata 1 suku kata selalu berawalan 'menge-'. Paragraf Deduktif = kalimat utama di Depan.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–5",
        topic: "Membaca Teks Pemahaman, Ide Pokok & Unsur Cerita",
        keyRule: "Ide pokok adalah gagasan inti paragraf; watak tokoh fiksi tercermin lewat percakapan dan tindakan.",
      },
      {
        questionRange: "Soal 6–10",
        topic: "Kata Sifat, Sinonim-Antonim (optimis-pesimis), & Lema KBBI",
        keyRule: "Optimis berlawanan dengan pesimis; cari makna di KBBI wajib menggunakan kata dasar tanpa imbuhan.",
      },
      {
        questionRange: "Soal 11–15",
        topic: "Teks Deskripsi, Teks Narasi & 3 Macam Majas",
        keyRule: "Metafora (kiasan julukan), Personifikasi (benda bertingkah manusia), Hiperbola (melebih-lebihkan).",
      },
      {
        questionRange: "Soal 16–20",
        topic: "Kalimat Majemuk Setara & Konjungsi (dan, tetapi, sedangkan, atau)",
        keyRule: "Konjungsi 'tetapi' dan 'sedangkan' menyatakan hubungan pertentangan antara dua klausa sederajat.",
      },
      {
        questionRange: "Soal 21–25",
        topic: "Morfologi Imbuhan me- (Peluluhan K-T-S-P & Awalan menge-)",
        keyRule: "me- + tulis = menulis (t luluh); me- + sapu = menyapu (s luluh); me- + cat = mengecat (1 suku kata).",
      },
      {
        questionRange: "Soal 26–30",
        topic: "Teks Prosedur (-kan/-lah), Infografik, Surat Pribadi & Paragraf",
        keyRule: "Partikel -lah & akhiran -kan pembentuk kalimat imperatif; salam pembuka menyapa hangat di surat pribadi.",
      },
    ],
    antiMisconceptionTips: [
      "Huruf K-T-S-P hanya luluh jika diikuti huruf vokal (contoh: me- + tulis = menulis; tetapi me- + traktir = mentraktir karena t diikuti konsonan r).",
      "Pada kalimat langsung, tanda baca penutup (titik atau tanda seru) berada DI DALAM tanda petik ganda penutup.",
    ],
  },

  // 5. BTQ (BACA TULIS AL-QUR'AN)
  {
    subjectId: "btq",
    subjectName: "Baca Tulis Al-Qur'an (BTQ)",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Modul Muatan Lokal KKG Kabupaten Sidoarjo Kelas 5 SD · Surah Al-Lahab & An-Nasr, Ilmu Tajwid Lengkap, dan Kaidah Menulis Arab",
    officialReferences: [
      "Buku Modul Muatan Lokal BTQ Kelas 5 SD/MI KKG Kabupaten Sidoarjo",
      "Kaidah Tajwid Praktis (Tuhfatul Athfal & Hidayatus Shibyan)",
      "Mushaf Al-Qur'an Standar Indonesia (quran.kemenag.go.id — Lajnah Pentashihan Mushaf Kemenag RI)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Kandungan & Asbabun Nuzul Surah Al-Lahab (Al-Masad) & Surah An-Nasr",
        summary:
          "Memahami jumlah ayat, golongan surah, latar belakang sejarah (asbabun nuzul), serta makna kandungan Surah Al-Lahab dan Surah An-Nasr secara teliti.",
        keyPoints: [
          "Surah Al-Lahab adalah surah ke-111 dalam Al-Qur'an, terdiri atas 5 ayat, dan termasuk golongan surah Makkiyah (turun di Mekah sebelum hijrah).",
          "Nama 'Al-Lahab' berarti 'Gejolak Api', dan memiliki nama lain 'Al-Masad' (Sabut yang Dipintal). Asbabun nuzul: turun ketika Abu Lahab mencela dakwah Rasulullah saw. di Bukit Shafa.",
          "Ayat ke-2 Surah Al-Lahab menerangkan bahwa harta kekayaan dan usaha Abu Lahab tidak dapat menyelamatkannya dari azab api neraka.",
          "Ayat ke-4 Surah Al-Lahab menyebutkan istri Abu Lahab (Ummu Jamil) sebagai pembawa kayu bakar (hammalatal hathab), yaitu kiasan bagi wanita penyebar fitnah dan permusuhan.",
          "Surah An-Nasr adalah surah ke-110, terdiri atas 3 ayat, dan termasuk surah Madaniyah (turun sesudah hijrah). Arti 'An-Nasr' adalah 'Pertolongan'.",
          "Latar belakang turunnya Surah An-Nasr berkaitan dengan kemenangan pembebasan Kota Mekah secara damai (Fathu Makkah), serta isyarat mendekatnya wafat Nabi saw. pada masa Haji Wada'.",
          "Ayat ke-3 Surah An-Nasr memerintahkan umat Islam agar saat memperoleh pertolongan dan kemenangan selalu bertasbih memuji Allah dan beristighfar, serta menegaskan Asmaulhusna At-Tawwab (Maha Penerima Tobat).",
        ],
        table: {
          title: "Tabel Perbandingan Surah Al-Lahab dan Surah An-Nasr",
          headers: ["Keterangan", "Surah Al-Lahab (Al-Masad)", "Surah An-Nasr"],
          rows: [
            ["Nomor Surah", "Surah ke-111", "Surah ke-110"],
            ["Jumlah Ayat", "5 ayat", "3 ayat"],
            ["Golongan Surah", "Makkiyah (turun sebelum hijrah)", "Madaniyah (turun sesudah hijrah)"],
            ["Arti Nama Surah", "Gejolak Api / Sabut yang Dipintal", "Pertolongan"],
            ["Peristiwa Terkait", "Cercaan Abu Lahab di Bukit Shafa", "Kemenangan Fathu Makkah & Haji Wada'"],
            ["Pesan Utama", "Kutukan azab bagi penghalang dakwah", "Perintah bertasbih, tahmid, istighfar & tobat"],
          ],
        },
        examTip:
          "Jangan tertukar: Al-Lahab = 5 ayat, Makkiyah, artinya Gejolak Api; An-Nasr = 3 ayat, Madaniyah, artinya Pertolongan, terkait Fathu Makkah.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Hukum Tajwid Mim Sukun (مْ) dan Nun Sukun / Tanwin (نْ / ً ٍ ٌ)",
        summary:
          "Menguasai 3 hukum bacaan Mim Sukun dan 5 hukum bacaan Nun Sukun/Tanwin beserta huruf dan cara membacanya.",
        keyPoints: [
          "Tiga hukum Mim Sukun (مْ): (1) Ikhfa' Syafawi: مْ bertemu Ba (ب), dibaca samar di bibir dengan dengung 2 harakat; (2) Idgham Mimi/Mutamatsilain: مْ bertemu Mim (م), melebur dengan dengung (contoh: lahum maa yasyaa'uun); (3) Izhar Syafawi: مْ bertemu 26 huruf selain Mim dan Ba, dibaca jelas di bibir tanpa dengung.",
          "Lima hukum Nun Sukun (نْ) / Tanwin: (1) Izhar Halqi: نْ/tanwin bertemu 6 huruf tenggorokan (ء هـ ع ح غ خ), dibaca jelas tanpa dengung (contoh: man aamana); (2) Idgham Bighunnah: نْ/tanwin bertemu 4 huruf Yanmu (ي ن م و), melebur disertai dengung; (3) Idgham Bilaghunnah: نْ/tanwin bertemu Lam (ل) atau Ra (ر), melebur tanpa dengung (contoh: mir rabbihim); (4) Iqlab: نْ/tanwin bertemu Ba (ب), bunyi nun diganti mim (م) berdengung (contoh: mim ba'di); (5) Ikhfa' Haqiqi: نْ/tanwin bertemu 15 huruf ikhfa (ta, tsa, jim, dal, dzal, zai, sin, syin, shad, dhad, tha, zha, fa, qaf, kaf), dibaca samar disertai dengung.",
        ],
        table: {
          title: "Tabel Lengkap Hukum Mim Sukun dan Nun Sukun / Tanwin",
          headers: ["Hukum Tajwid", "Pertemuan Huruf", "Cara Membaca & Contoh Lafaz"],
          rows: [
            ["Ikhfa' Syafawi", "مْ + ب", "Samar di bibir + dengung 2 harakat (tarmiihim bihijarah)"],
            ["Idgham Mimi", "مْ + م", "Melebur sempurna + dengung (lahum maa yasyaa'uun)"],
            ["Izhar Syafawi", "مْ + 26 huruf selain م & ب", "Jelas di bibir tanpa dengung (hum fiihaa)"],
            ["Izhar Halqi", "نْ/tanwin + ء هـ ع ح غ خ", "Jelas di tenggorokan tanpa dengung (man aamana)"],
            ["Idgham Bighunnah", "نْ/tanwin + ي ن م و (Yanmu)", "Melebur masuk huruf + dengung (may yaquulu)"],
            ["Idgham Bilaghunnah", "نْ/tanwin + ل ر", "Melebur tanpa dengung (mir rabbihim)"],
            ["Iqlab", "نْ/tanwin + ب", "Bunyi nun ditukar jadi mim + dengung (mim ba'di)"],
            ["Ikhfa' Haqiqi", "نْ/tanwin + 15 huruf ikhfa", "Samar-samar + dengung (min tahtiha)"],
          ],
        },
        examTip:
          "Kata kunci: Syafawi = milik Mim Sukun (مْ); Halqi = milik Nun Sukun/Tanwin (6 huruf). Iqlab hanya 1 huruf yaitu Ba (ب). Yanmu = Idgham Bighunnah.",
      },
      {
        chapterNumber: "Bab 3 & 4",
        title: "Lam Jalalah, Huruf Ra', Alif Lam & Kaidah Menulis Arab",
        summary:
          "Membedakan bacaan Tafkhim (tebal) dan Tarqiq (tipis) pada Lam Jalalah dan Ra', hukum Alif Lam Qamariyah vs Syamsiyah, serta aturan penulisan huruf hijaiyah.",
        keyPoints: [
          "Lam Jalalah (huruf Lam pada lafaz Allah) dibaca tebal (Tafkhim) apabila didahului harakat Fathah atau Dhammah (contoh: Rasulullah, Qul Huwallah); dibaca tipis (Tarqiq) apabila didahului harakat Kasrah (contoh: Bismillah).",
          "Huruf Ra' (ر) dibaca tebal (Tafkhim) jika berharakat Fathah atau Dhammah (contoh: Rabbanaa); dibaca tipis (Tarqiq) jika berharakat Kasrah (contoh: Rizqan, Kariim) atau sukun setelah kasrah asli (contoh: Fir'aun).",
          "Alif Lam Qamariyah: ditandai adanya tanda sukun di atas huruf Lam (الْ) dan dibaca jelas/terang (contoh: Al-Qamaru, Al-Hamdu).",
          "Alif Lam Syamsiyah: ditandai adanya tanda tasydid pada huruf sesudah Lam, sehingga huruf Lam tidak terbaca melainkan melebur (contoh: Asy-Syamsu, An-Nas).",
          "Penulisan huruf Arab dalam Al-Qur'an selalu dimulai dari arah kanan ke kiri.",
          "Enam huruf hijaiyah yang hanya bisa disambung dari sebelah kanan tetapi TIDAK bisa menyambung ke huruf sebelah kirinya adalah: Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), dan Wawu (و).",
        ],
        table: {
          title: "Tabel Pembeda Alif Lam Qamariyah vs Syamsiyah & Huruf Pemutus Sambungan",
          headers: ["Hukum / Kaidah", "Tanda Baca Khas", "Cara Membaca / Aturan"],
          rows: [
            ["Alif Lam Qamariyah", "Ada sukun pada Lam (الْ)", "Huruf Lam dibaca jelas / terang (Al-Baqarah)"],
            ["Alif Lam Syamsiyah", "Ada tasydid setelah Lam (الـَّ)", "Huruf Lam melebur tidak dibaca (Asy-Syams)"],
            ["Ra' Tafkhim (Tebal)", "Harakat fathah / dhammah", "Dibaca tebal dengan mengangkat lidah (Rabbana)"],
            ["Ra' Tarqiq (Tipis)", "Harakat kasrah / kasrah asli", "Dibaca tipis tanpa mengangkat lidah (Kariim, Rizqan)"],
            ["6 Huruf Pemutus Kiri", "ا د ذ ر ز و", "Hanya bisa disambung dari kanan, tidak bisa ke kiri"],
          ],
        },
        examTip:
          "Hafalkan 6 huruf pemutus sambungan ke kiri: alif, dal, dzal, ra, zai, wawu. Sukun di Lam = Qamariyah; Tasydid setelah Lam = Syamsiyah.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–4",
        topic: "Makna, Asbabun Nuzul & Jumlah Ayat Surah Al-Lahab dan An-Nasr",
        keyRule: "Al-Lahab (5 ayat, Makkiyah, Gejolak Api); An-Nasr (3 ayat, Madaniyah, Pertolongan, Fathu Makkah).",
      },
      {
        questionRange: "Soal 5–8",
        topic: "Tiga Macam Hukum Mim Sukun (مْ)",
        keyRule: "Ikhfa' Syafawi (ketemu Ba); Idgham Mimi (ketemu Mim); Izhar Syafawi (ketemu 26 huruf lainnya).",
      },
      {
        questionRange: "Soal 9–14",
        topic: "Lima Macam Hukum Nun Sukun / Tanwin (Izhar, Idgham, Iqlab, Ikhfa)",
        keyRule: "Izhar Halqi (6 huruf tenggorokan), Idgham Bighunnah (Yanmu), Bilaghunnah (Lam/Ra), Iqlab (Ba), Ikhfa (15 huruf).",
      },
      {
        questionRange: "Soal 15–20",
        topic: "Hukum Lam Jalalah & Huruf Ra' (Tafkhim vs Tarqiq)",
        keyRule: "Tafkhim (tebal jika fathah/dhammah); Tarqiq (tipis jika kasrah seperti 'Kariim' & 'Fir'aun').",
      },
      {
        questionRange: "Soal 21–22",
        topic: "Hukum Alif Lam Qamariyah dan Alif Lam Syamsiyah",
        keyRule: "Sukun pada Lam = Qamariyah (jelas); Tasydid pada huruf sesudah Lam = Syamsiyah (melebur).",
      },
      {
        questionRange: "Soal 23–25",
        topic: "Tafsir Ayat Surah Al-Lahab (Abu Lahab & Istrinya)",
        keyRule: "Harta Abu Lahab tidak berguna; istrinya penyebar fitnah (pembawa kayu bakar).",
      },
      {
        questionRange: "Soal 26–27",
        topic: "Kaidah Penulisan Huruf Arab & 6 Huruf Pemutus Sambungan ke Kiri",
        keyRule: "Tulis dari kanan ke kiri; 6 huruf tidak bisa sambung kiri: ا د ذ ر ز و.",
      },
      {
        questionRange: "Soal 28–30",
        topic: "Tafsir Surah An-Nasr, Tasbih, Tahmid, Istighfar & At-Tawwab",
        keyRule: "Ketika menang wajib bertasbih dan istighfar; Allah Maha Penerima Tobat (At-Tawwab).",
      },
    ],
    antiMisconceptionTips: [
      "Hukum Syafawi selalu milik MIM SUKUN, jangan tertukar dengan hukum Nun Sukun.",
      "Lafaz 'Fir'aun' dan 'Kariim' dibaca Tarqiq (tipis) karena kasrah, sedangkan 'Rabbana' dibaca Tafkhim (tebal) karena fathah.",
    ],
  },

  // 6. IPAS
  {
    subjectId: "ipas",
    subjectName: "IPAS",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek 'IPAS Kelas V' & Modul KKG Sidoarjo · Cahaya, Bunyi, Magnet, Listrik, Ekosistem, Siklus Air, Geografi & Ekonomi",
    officialReferences: [
      "Buku Siswa & Guru IPAS Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pembelajaran Tematik IPAS KKG SD Kabupaten Sidoarjo & Latihan Asesmen Pusmendik (pusmendik.kemdikbud.go.id)",
      "Katalog Geografi dan Sumber Daya Alam Pesisir Kabupaten Sidoarjo",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1 & 3",
        title: "Sifat-Sifat Cahaya, Gelombang Bunyi, Sifat Magnet dan Energi Listrik",
        summary:
          "Memahami lima sifat cahaya, perambatan dan pemantulan bunyi (gema vs gaung), sifat kutub magnet, serta rangkaian dan perubahan energi listrik.",
        keyPoints: [
          "Lima sifat cahaya: (1) Merambat lurus (contoh: berkas cahaya senter/matahari), (2) Dapat dipantulkan (pada cermin), (3) Dapat dibiaskan (contoh: pensil tampak patah di dalam gelas berisi air jernih karena melewati dua kerapatan medium berbeda), (4) Dapat diuraikan (contoh: terbentuknya spektrum warna pelangi), dan (5) Menembus benda bening.",
          "Sifat bunyi: Dihasilkan oleh benda yang bergetar; membutuhkan medium untuk merambat (dapat merambat melalui benda padat, cair, dan gas; TIDAK dapat merambat di ruang hampa udara).",
          "Pemantulan bunyi: Gema adalah bunyi pantul yang terdengar jelas setelah bunyi asli selesai diucapkan (terjadi di tebing atau gua luas); Gaung/Kerdam adalah bunyi pantul yang terdengar hampir bersamaan sehingga merusak kejelasan suara asli (terjadi di ruangan sempit bertembok keras).",
          "Sifat magnet: Memiliki 2 kutub (Kutub Utara dan Kutub Selatan); kutub senama tolak-menolak, kutub tidak senama tarik-menarik; menarik kuat benda feromagnetik (besi, baja, nikel, kobalt).",
          "Energi listrik mengalir dalam rangkaian tertutup dan dapat bertransformasi menjadi energi cahaya (lampu), energi gerak (kipas angin), energi panas (setrika), dan energi bunyi (radio/bel).",
        ],
        table: {
          title: "Tabel Sifat Gelombang Cahaya, Bunyi, dan Pemantulan Bunyi",
          headers: ["Konsep Fisika", "Ciri dan Karakteristik Utama", "Contoh Peristiwa Sehari-hari"],
          rows: [
            ["Pembiasan Cahaya", "Beloknya arah rambat cahaya melewati 2 medium berbeda kerapatan", "Pensil tampak patah / bengkok di air"],
            ["Penguraian Cahaya", "Cahaya polikromatik putih diurai menjadi monokromatik", "Terbentuknya pelangi setelah hujan"],
            ["Perambatan Bunyi", "Merambat di padat, cair, gas; hening di ruang hampa udara", "Mendengar langkah kaki lewat lantai/tanah"],
            ["Gema vs Gaung", "Gema datang setelah bunyi asli; gaung menabrak bunyi asli", "Gema di tebing jurang; gaung di bioskop tanpa peredam"],
            ["Kutub Magnet", "Kutub senama tolak-menolak; kutub berbeda tarik-menarik", "Kompas selalu menunjuk utara-selatan"],
          ],
        },
        examTip:
          "Ingat pembeda pemantulan bunyi: Gema = muncul setelah bunyi asli selesai (jelas di tebing); Gaung = terdengar bersamaan (mengganggu di ruang sempit).",
      },
      {
        chapterNumber: "Bab 2",
        title: "Harmoni dalam Ekosistem, Rantai Makanan & Hubungan Simbiosis",
        summary:
          "Memahami komponen biotik-abiotik, tingkatan satuan ekosistem, aliran energi rantai makanan sawah, jenis simbiosis, dan reboisasi.",
        keyPoints: [
          "Ekosistem adalah interaksi timbal balik antara makhluk hidup (komponen biotik: tumbuhan, hewan, jamur, bakteri) dan benda tak hidup (komponen abiotik: air, udara, tanah, suhu, cahaya matahari).",
          "Satuan makhluk hidup dalam ekosistem dari yang terkecil: Individu (satu ekor tikus) → Populasi (sekumpulan tikus di petak sawah) → Komunitas (seluruh populasi makhluk hidup di sawah) → Ekosistem (interaksi komunitas dengan lingkungan fisik).",
          "Rantai makanan sawah: Padi (Produsen, fotosintesis) → Tikus (Konsumen I / herbivor) → Ular (Konsumen II / karnivor) → Elang (Konsumen III / puncak) → Jamur dan Bakteri (Pengurai / Dekomposer yang menyuburkan tanah).",
          "Keseimbangan ekosistem: jika populasi ular diburu liar dan punah, populasi tikus akan melonjak pesat dan memicu hama tikus yang merusak tanaman padi.",
          "Jenis simbiosis: (1) Mutualisme (saling menguntungkan: kupu-kupu mengisap nektar dan membantu penyerbukan bunga), (2) Komensalisme (satu untung, satu tidak dirugikan: ikan remora di dekat ikan hiu), (3) Parasitisme (satu untung, satu dirugikan: benalu menyerap nutrisi pohon mangga).",
          "Reboisasi adalah upaya penanaman kembali hutan gundul agar tanah mampu menyerap air hujan dan ekosistem tetap lestari.",
        ],
        table: {
          title: "Tabel Aliran Energi Rantai Makanan Sawah dan Simbiosis",
          headers: ["Tingkatan / Simbiosis", "Peran Makhluk Hidup", "Contoh Nyata di Alam"],
          rows: [
            ["Produsen", "Tumbuhan hijau pembuat makanan lewat fotosintesis", "Padi di ekosistem sawah"],
            ["Konsumen I", "Hewan pemakan produsen (herbivor)", "Tikus sawah memakan butir padi"],
            ["Konsumen II", "Hewan pemakan konsumen I (karnivor)", "Ular sawah memangsa tikus"],
            ["Pengurai (Dekomposer)", "Menguraikan sisa makhluk mati menjadi humus tanah", "Jamur dan bakteri tanah"],
            ["Simbiosis Mutualisme", "Kedua makhluk hidup saling menguntungkan", "Kupu-kupu dengan bunga"],
            ["Simbiosis Parasitisme", "Satu makhluk untung, inangnya dirugikan", "Benalu menyerap sari makanan pohon mangga"],
          ],
        },
        examTip:
          "Tumbuhan hijau (padi) SELALU menjadi Produsen; jamur/bakteri SELALU menjadi Pengurai (dekomposer).",
      },
      {
        chapterNumber: "Bab 4, 5, 6 & 7",
        title: "Siklus Air, Tubuh Manusia, Geografis Indonesia & Ekonomi Sidoarjo",
        summary:
          "Menguasai 4 tahap siklus air (E-K-P-I), organ pernapasan dan pencernaan, letak astronomis-geografis Indonesia, serta kegiatan ekonomi Kabupaten Sidoarjo.",
        keyPoints: [
          "Sifat alami air di bumi mengalir dari hulu (tempat tinggi) menuju hilir (tempat rendah). Kenampakan laut sempit di antara dua pulau disebut Selat (contoh: Selat Madura memisahkan Jawa dan Madura).",
          "Empat tahap utama siklus air (E-K-P-I): (1) Evaporasi (penguapan air laut, sungai, dan danau akibat panas matahari; ditambah Transpirasi yaitu penguapan dari daun tumbuhan), (2) Kondensasi (uap air mendingin menjadi titik-titik air pembentuk awan), (3) Presipitasi (jatuhnya titik air dari awan sebagai hujan), (4) Infiltrasi (meresapnya air hujan ke dalam pori-pori tanah).",
          "Penutupan tanah secara berlebihan oleh semen, beton, dan aspal menghalangi tahap Infiltrasi sehingga memicu genangan banjir.",
          "Syarat fisik air bersih layak pakai: tidak berwarna (jernih), tidak berbau, dan tidak berasa.",
          "Sistem pernapasan: alveolus pada paru-paru merupakan tempat pertukaran oksigen (O₂) dan karbon dioksida (CO₂). Sistem pencernaan: usus halus merupakan tempat penyerapan sari-sari makanan.",
          "Letak geografis Indonesia: diapit 2 Benua (Asia dan Australia) dan 2 Samudra (Hindia dan Pasifik). Letak astronomis: 6° LU – 11° LS dan 95° BT – 141° BT.",
          "Indonesia dijuluki 'Zamrud Khatulistiwa' karena dilalui garis khatulistiwa (0° di Kota Pontianak), beriklim tropis, dan dipengaruhi angin muson sehingga memiliki 2 musim (musim hujan dan musim kemarau).",
          "Karakteristik maritim Sidoarjo: pesisir timur Kabupaten Sidoarjo didominasi tambak ikan bandeng dan udang. Tiga kegiatan ekonomi: Produksi (perajin mengolah udang jadi kerupuk udang), Distribusi (pedagang menyalurkan barang), dan Konsumsi (masyarakat memakan bandeng asap). Kebutuhan primer: sandang, pangan, papan.",
        ],
        table: {
          title: "Tabel 4 Tahap Siklus Air (E-K-P-I) dan Karakteristik Wilayah Indonesia",
          headers: ["Tahap / Aspek Wilayah", "Proses Fisik / Koordinat Geografis", "Pengaruh / Akibat Nyata"],
          rows: [
            ["1. Evaporasi & Transpirasi", "Penguapan air permukaan dan tumbuhan karena panas matahari", "Membentuk uap air di atmosfer"],
            ["2. Kondensasi", "Uap air mendingin menjadi titik air di atmosfer", "Membentuk gumpalan awan"],
            ["3. Presipitasi", "Titik air dari awan jatuh ke permukaan bumi", "Terjadinya peristiwa hujan"],
            ["4. Infiltrasi", "Air hujan meresap ke dalam pori-pori tanah", "Mengisi cadangan air tanah alami"],
            ["Letak Astronomis", "6° LU – 11° LS dan 95° BT – 141° BT", "Iklim tropis & 3 zona waktu (WIB, WITA, WIT)"],
            ["Letak Geografis", "Diapit Benua Asia-Australia & Samudra Hindia-Pasifik", "Jalur perdagangan internasional & 2 musim"],
          ],
        },
        examTip:
          "Semen dan aspal menghambat 'Infiltrasi'. Koordinat astronomis: 6° LU – 11° LS dan 95° BT – 141° BT. Pesisir Sidoarjo = penghasil bandeng dan kerupuk udang (kegiatan produksi oleh perajin).",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–4",
        topic: "Kegiatan Ekonomi Pesisir Sidoarjo (Produksi, Distribusi, Konsumsi)",
        keyRule: "Tambak bandeng/udang = maritim; mengolah udang jadi kerupuk = Produksi (perajin); mengantar ke toko = Distribusi; memakan bandeng = Konsumsi.",
      },
      {
        questionRange: "Soal 5–10",
        topic: "Letak Geografis, Astronomis, Khatulistiwa & Angin Muson Indonesia",
        keyRule: "2 benua (Asia-Australia), 2 samudra (Hindia-Pasifik), 6°LU-11°LS & 95°BT-141°BT, Pontianak, dan 2 musim.",
      },
      {
        questionRange: "Soal 11–13",
        topic: "Kebutuhan Primer & Skala Prioritas Pelaku Ekonomi Bijak",
        keyRule: "Kebutuhan pokok bertahan hidup = primer (sandang, pangan, papan); dahulukan kebutuhan pokok lewat skala prioritas.",
      },
      {
        questionRange: "Soal 14–22",
        topic: "Ekosistem, Abiotik, Rantai Makanan Sawah, Simbiosis & Reboisasi",
        keyRule: "Individu–Populasi–Komunitas–Ekosistem; Padi produsen; Ular berkurang → tikus meledak; benalu = parasitisme; hutan gundul = reboisasi.",
      },
      {
        questionRange: "Soal 23–30",
        topic: "Aliran Hulu-Hilir, Selat, 4 Tahap Siklus Air (E-K-P-I) & Air Bersih",
        keyRule: "Laut sempit = Selat; Evaporasi–Kondensasi–Presipitasi–Infiltrasi; beton hambat Infiltrasi; air bersih: jernih, tak berbau, tak berasa.",
      },
    ],
    antiMisconceptionTips: [
      "Istilah baku pekerjaan pengolah kerupuk adalah 'perajin' (bukan pengrajin), dan sumber penghidupan adalah 'mata pencarian' (bukan pencaharian).",
      "Gema terdengar setelah suara asli selesai di tempat terbuka, sedangkan gaung terdengar hampir bersamaan di ruang sempit tertutup.",
    ],
  },

  // 7. MATEMATIKA
  {
    subjectId: "matematika",
    subjectName: "Matematika",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek 'Matematika Kelas V' (Bab 1–5) · Bilangan Cacah s.d. 100.000, KPK & FPB, Pecahan, Keliling & Luas Bangun Datar",
    officialReferences: [
      "Buku Siswa & Guru Matematika Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Berhitung & Pemecahan Masalah Matematika KKG SD Kabupaten Sidoarjo",
      "Pedoman Geometri Datar & Soal Numerasi AKM Pusmendik (pusmendik.kemdikbud.go.id)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1 & 2",
        title: "Bilangan Cacah sampai 100.000, Operasi Hitung, KPK & FPB",
        summary:
          "Membaca, menulis, menguraikan nilai tempat, membandingkan bilangan puluhan ribu, operasi hitung uang, faktorisasi prima, serta soal cerita KPK dan FPB.",
        keyPoints: [
          "Nilai tempat bilangan lima angka (contoh 54.289): angka 5 menempati puluh ribuan (50.000), 4 menempati ribuan (4.000), 2 menempati ratusan (200), 8 menempati puluhan (80), 9 menempati satuan (9). Dibaca: lima puluh empat ribu dua ratus delapan puluh sembilan.",
          "Dekomposisi bilangan: 73.406 = 70.000 + 3.000 + 400 + 6. Komposisi bilangan: 60.000 + 5.000 + 200 + 30 + 1 = 65.231.",
          "Membandingkan bilangan puluhan ribu: bandingkan angka mulai dari nilai tempat tertinggi (paling kiri). 47.850 > 47.580 karena pada nilai ratusan angka 8 > 5.",
          "Operasi hitung uang: penjumlahan Rp47.850 + Rp54.289 = Rp102.139; pengurangan kembalian uang Rp50.000 − Rp34.750 = Rp15.250; perkalian 12.500 × 4 = 50.000; pembagian 72.000 : 8 = 9.000.",
          "Faktorisasi prima bilangan 24 = 2 × 2 × 2 × 3 = 2³ × 3.",
          "KPK (Kelipatan Persekutuan Terkecil) digunakan untuk menghitung jadwal berulang bersama lagi (contoh: lampu A tiap 6 detik dan lampu B tiap 8 detik menyala bersama tiap KPK(6, 8) = 24 detik; KPK 4 dan 6 = 12).",
          "FPB (Faktor Persekutuan Terbesar) digunakan untuk membagi rata ke dalam kelompok/wadah terbanyak (contoh: pita merah 12 m dan pita biru 18 m dipotong sama panjang terpanjang → FPB(12, 18) = 6 meter; 20 bolu dan 30 lemper dibagi rata ke dalam FPB(20, 30) = 10 kotak).",
        ],
        table: {
          title: "Tabel Ringkasan Konsep Nilai Tempat, KPK, dan FPB",
          headers: ["Topik Matematika", "Kata Kunci Soal Cerita", "Cara & Contoh Perhitungan"],
          rows: [
            ["Nilai Tempat 5 Angka", "angka 4 pada 54.289", "menempati nilai tempat RIBUAN (nilainya 4.000)"],
            ["Dekomposisi Bilangan", "menguraikan nilai tempat", "73.406 = 70.000 + 3.000 + 400 + 6"],
            ["KPK", "menyala bersama lagi / bertemu lagi", "KPK 6 dan 8 = 24; KPK 4 dan 6 = 12"],
            ["FPB", "dipotong sama panjang / dibagi rata terbanyak", "FPB 12 dan 18 = 6 meter; FPB 20 dan 30 = 10 kotak"],
          ],
        },
        examTip:
          "Kata kunci soal cerita: 'menyala bersama lagi' atau 'bertemu bersama lagi' = hitung KPK. 'Dipotong sama panjang' atau 'dibagi rata ke dalam wadah terbanyak' = hitung FPB.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Bilangan Pecahan: Membandingkan, Mengurutkan, Penjumlahan & Pengurangan",
        summary:
          "Membandingkan dan mengurutkan pecahan berpenyebut beda, serta melakukan penjumlahan dan pengurangan pecahan biasa maupun pecahan campuran.",
        keyPoints: [
          "Membandingkan dua pecahan berpenyebut beda: gunakan perkalian silang. Contoh: 2/3 ... 3/5 → (2 × 5 = 10) > (3 × 3 = 9), maka 2/3 > 3/5.",
          "Mengurutkan pecahan dari terkecil ke terbesar: samakan semua penyebut ke KPK penyebutnya. Contoh mengurutkan 1/2, 3/4, 2/3 → jadikan per-12: 6/12, 9/12, 8/12 → urutan terkecil ke terbesar: 1/2, 2/3, 3/4.",
          "Penjumlahan pecahan berpenyebut beda: 2/3 + 1/4 = 8/12 + 3/12 = 11/12.",
          "Pengurangan pecahan hingga bentuk paling sederhana: 5/6 − 1/2 = 5/6 − 3/6 = 2/6 = 1/3 (pembilang dan penyebut disederhanakan dengan dibagi 2).",
          "Penjumlahan pecahan campuran: jumlahkan bagian bilangan bulat terlebih dahulu, lalu samakan penyebut pecahannya. Contoh: 2 1/2 + 1 1/3 = (2 + 1) + (3/6 + 2/6) = 3 5/6.",
        ],
        table: {
          title: "Tabel Operasi Hitung Pecahan Biasa dan Campuran",
          headers: ["Bentuk Operasi Pecahan", "Langkah Penyelesaian", "Hasil Akhir Sederhana"],
          rows: [
            ["Perbandingan 2/3 ... 3/5", "Perkalian silang: 2 × 5 = 10; 3 × 3 = 9", "2/3 > 3/5 (karena 10 > 9)"],
            ["Urutan 1/2, 3/4, 2/3", "KPK penyebut = 12: 6/12, 9/12, 8/12", "1/2 < 2/3 < 3/4"],
            ["Penjumlahan 2/3 + 1/4", "Samakan penyebut ke 12: 8/12 + 3/12", "11/12"],
            ["Pengurangan 5/6 − 1/2", "Samakan penyebut ke 6: 5/6 − 3/6 = 2/6", "1/3 (disederhanakan)"],
            ["Campuran 2 1/2 + 1 1/3", "(2 + 1) + (3/6 + 2/6) = 3 + 5/6", "3 5/6"],
          ],
        },
        examTip:
          "Jangan pernah langsung menjumlahkan penyebut pecahan! Samakan penyebut dengan KPK, selesaikan operasi pembilang, lalu sederhanakan jika masih bisa dibagi.",
      },
      {
        chapterNumber: "Bab 4 & 5",
        title: "Keliling dan Luas Daerah Bangun Datar",
        summary:
          "Menguasai rumus dan perhitungan keliling serta luas persegi, persegi panjang, segitiga, segi enam beraturan, layang-layang, trapesium, dan sifat luas.",
        keyPoints: [
          "Keliling adalah panjang seluruh garis sisi luar pembatas bangun datar: Segitiga sama sisi sisi 15 cm → K = 3 × 15 = 45 cm; Taman persegi K = 36 m → panjang sisi = 36 : 4 = 9 meter; Persegi panjang p = 12 cm, l = 8 cm → K = 2 × (12 + 8) = 40 cm; Segi enam beraturan sisi 7 cm → K = 6 × 7 = 42 cm.",
          "Luas adalah besarnya daerah permukaan di dalam bangun datar: Persegi sisi 11 cm → L = 11 × 11 = 121 cm²; Papan tulis p = 200 cm, l = 100 cm → L = 200 × 100 = 20.000 cm²; Segitiga alas 10 cm, tinggi 6 cm → L = ½ × 10 × 6 = 30 cm²; Layang-layang d1 = 8 cm, d2 = 12 cm → L = ½ × 8 × 12 = 48 cm²; Trapesium sisi sejajar 6 cm dan 10 cm, tinggi 5 cm → L = ½ × (6 + 10) × 5 = ½ × 16 × 5 = 40 cm².",
          "Karakteristik penting: Dua bangun datar yang memiliki keliling sama TIDAK selalu memiliki luas yang sama! Contoh: Persegi panjang berukuran 6 cm × 2 cm memiliki keliling K = 2 × (6 + 2) = 16 cm dan luas L = 12 cm²; sedangkan persegi berukuran 4 cm × 4 cm memiliki keliling sama K = 16 cm tetapi luasnya lebih besar yaitu L = 16 cm².",
        ],
        table: {
          title: "Tabel Rumus Lengkap Keliling dan Luas Bangun Datar Kelas 5 SD",
          headers: ["Nama Bangun Datar", "Rumus Keliling (K)", "Rumus Luas (L)", "Contoh Perhitungan Cepat"],
          rows: [
            ["Persegi (s)", "K = 4 × s  (s = K : 4)", "L = s × s", "s = 11 cm → L = 121 cm²; K = 36 m → s = 9 m"],
            ["Persegi Panjang (p, l)", "K = 2 × (p + l)", "L = p × l", "p = 12, l = 8 → K = 40 cm; p = 200, l = 100 → L = 20.000 cm²"],
            ["Segitiga (a, t)", "K = s₁ + s₂ + s₃", "L = ½ × a × t", "a = 10 cm, t = 6 cm → L = ½ × 10 × 6 = 30 cm²"],
            ["Segi Enam Beraturan", "K = 6 × s", "—", "s = 7 cm → K = 6 × 7 = 42 cm"],
            ["Layang-Layang (d₁, d₂)", "K = 2 × (s₁ + s₂)", "L = ½ × d₁ × d₂", "d₁ = 8, d₂ = 12 → L = ½ × 8 × 12 = 48 cm²"],
            ["Trapesium (a, b, t)", "K = jumlah seluruh sisi", "L = ½ × (a + b) × t", "a = 6, b = 10, t = 5 → L = ½ × 16 × 5 = 40 cm²"],
          ],
        },
        examTip:
          "Perhatikan faktor ½ pada rumus luas Segitiga, Layang-layang, dan Trapesium. Jangan lupa membagi dua agar hasilnya tidak berlipat ganda.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–10",
        topic: "Nilai Tempat Bilangan Cacah s.d. 100.000, Dekomposisi & Operasi Uang",
        keyRule: "54.289 dibaca lima puluh empat ribu dua ratus delapan puluh sembilan; angka 4 menempati ribuan; 73.406 = 70.000 + 3.000 + 400 + 6.",
      },
      {
        questionRange: "Soal 11–15",
        topic: "Faktorisasi Prima, Soal Cerita KPK & FPB",
        keyRule: "KPK untuk jadwal lampu bersama / berulang lagi; FPB untuk membagi rata potongan pita / wadah kue terbanyak.",
      },
      {
        questionRange: "Soal 16–20",
        topic: "Operasi Pecahan: Perbandingan Kali Silang, Urutan & Penjumlahan/Pengurangan",
        keyRule: "2/3 > 3/5 (kali silang); urutkan dengan KPK penyebut; 2/3 + 1/4 = 11/12; 5/6 - 1/2 = 1/3.",
      },
      {
        questionRange: "Soal 21–24",
        topic: "Perhitungan Keliling Bangun Datar (Segitiga, Persegi, Persegi Panjang, Segi Enam)",
        keyRule: "K segitiga sama sisi = 3s (45 cm); K taman persegi 36 m → sisi = 9 m; K persegi panjang = 2(p+l) = 40 cm; K segi enam = 6s = 42 cm.",
      },
      {
        questionRange: "Soal 25–30",
        topic: "Perhitungan Luas Bangun Datar (Persegi, Persegi Panjang, Segitiga, Layang-layang, Trapesium)",
        keyRule: "L persegi = 121 cm²; L segitiga = 30 cm²; L layang-layang = 48 cm²; L trapesium = 40 cm²; keliling sama belum tentu luas sama.",
      },
    ],
    antiMisconceptionTips: [
      "Persegi panjang 6 cm × 2 cm dan persegi 4 cm × 4 cm kelilingnya sama (16 cm), tetapi luasnya berbeda (persegi lebih luas yaitu 16 cm² vs 12 cm²).",
      "Pada pembagian atau pengurangan bertingkat, selalu teliti nilai tempat dan penyimpanan angka kembalian.",
    ],
  },

  // 8. PAI (PENDIDIKAN AGAMA ISLAM)
  {
    subjectId: "pai",
    subjectName: "Pendidikan Agama Islam (PAI)",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek 'PAI dan Budi Pekerti Kelas V' (Bab 1–5) · Surah Al-Ma'un, 5 Asmaulhusna, Berdoa & Berbagi, Puasa Sunah, Fathu Makkah & Haji Wada'",
    officialReferences: [
      "Buku Siswa & Guru PAI dan Budi Pekerti Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Ajar Pembelajaran PAI & Budi Pekerti KKG PAI SD Kabupaten Sidoarjo",
      "Tafsir Al-Qur'an Kemenag RI (quran.kemenag.go.id) & Kitab Sirah Nabawiyah",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1 & 2",
        title: "Menyayangi Anak Yatim (Surah Al-Ma'un) & Keteladanan 5 Asmaulhusna",
        summary:
          "Memahami kandungan Surah Al-Ma'un (7 ayat), larangan sifat ria, definisi anak yatim, serta keteladanan lima Asmaulhusna pilihan kelas 5.",
        keyPoints: [
          "Surah Al-Ma'un merupakan surah ke-107 dalam Al-Qur'an, terdiri atas 7 ayat, dan namanya berarti 'Barang-barang yang berguna'.",
          "Ciri pendusta agama menurut Surah Al-Ma'un: (1) Menghardik anak yatim (ayat 2), (2) Tidak mendorong memberi makan orang miskin (ayat 3), (3) Lalai dalam mengerjakan salat (ayat 4-5), (4) Berbuat ria / pamer amal (ayat 6), dan (5) Enggan memberikan bantuan barang berguna (ayat 7).",
          "Ria adalah perbuatan beribadah atau bersedekah semata-mata agar dilihat dan dipuji oleh orang lain (dilarang keras karena menghapus pahala).",
          "Anak yatim adalah anak yang ditinggal wafat oleh ayahnya sebelum usia balig (sejak kecil). Rasulullah saw. menjamin kedudukan orang yang menyantuni anak yatim di surga sangat dekat dengan beliau bagaikan jari telunjuk dan jari tengah.",
          "Lima Asmaulhusna Kelas 5: (1) Al-Qawiyyu (Allah Maha Kuat), (2) Al-Qayyum (Allah Maha Berdiri Sendiri / Mandiri — diteladani dengan merapikan tempat tidur dan perlengkapan sekolah sendiri), (3) Al-Muhyi (Allah Maha Menghidupkan — diteladani dengan merawat dan menyiram tanaman), (4) Al-Mumit (Allah Maha Mematikan setiap yang bernyawa), (5) Al-Ba'its (Allah Maha Membangkitkan manusia dari kubur pada hari kiamat).",
          "Ikhtiar adalah usaha sungguh-sungguh untuk meraih cita-cita; Tawakal adalah berserah diri sepenuhnya kepada ketetapan Allah Swt. setelah berusaha dan berdoa.",
        ],
        table: {
          title: "Tabel 5 Asmaulhusna Kelas 5 dan Keteladanan Sikapnya",
          headers: ["Asmaulhusna", "Arti Asmaulhusna", "Contoh Keteladanan Sikap Sehari-hari"],
          rows: [
            ["Al-Qawiyyu", "Allah Maha Kuat", "Menggunakan tenaga untuk membela kebaikan dan giat belajar"],
            ["Al-Qayyum", "Allah Maha Berdiri Sendiri", "Mandiri merapikan kamar tidur dan menyiapkan tas sekolah"],
            ["Al-Muhyi", "Allah Maha Menghidupkan", "Merawat dan menyiram tanaman serta menyayangi binatang"],
            ["Al-Mumit", "Allah Maha Mematikan", "Mengingat kematian dan memperbanyak amal kebajikan"],
            ["Al-Ba'its", "Allah Maha Membangkitkan", "Yakin akan hari kebangkitan dan selalu bersikap jujur"],
          ],
        },
        examTip:
          "Anak yatim adalah anak yang ayahnya wafat sebelum usia balig. Mandiri merapikan kamar meneladani Al-Qayyum; merawat tanaman meneladani Al-Muhyi.",
      },
      {
        chapterNumber: "Bab 3 & 4",
        title: "Adab Berdoa, Hidup Lapang dengan Berbagi & Ketentuan Puasa Sunah",
        summary:
          "Memahami perintah berdoa dalam Q.S. Al-Mu'min: 60, empat macam berbagi harta, serta hukum, waktu, dan keutamaan berbagai puasa sunah.",
        keyPoints: [
          "Dalam Q.S. Al-Mu'min (Ghafir) ayat 60, Allah Swt. berfirman: 'Berdoalah kepada-Ku, niscaya akan Kuperkenankan bagimu.' Orang yang menyombongkan diri dari berdoa akan masuk neraka Jahanam dalam keadaan hina.",
          "Adab berdoa: Mengawali doa dengan basmalah, memuji Allah (hamdalah), dan berselawat kepada Nabi saw., menghadap kiblat jika memungkinkan, bersuara lembut, serta berprasangka baik (husnuzan) bahwa doa pasti dikabulkan.",
          "Empat jenis berbagi: (1) Zakat fitrah (wajib dikeluarkan di bulan Ramadan berupa makanan pokok), (2) Infak (mengeluarkan sebagian harta di jalan Allah), (3) Sedekah (pemberian sukarela baik harta, tenaga, maupun senyuman tulus), (4) Hadiah (pemberian sebagai bentuk kasih sayang atau penghargaan).",
          "Hukum puasa sunah: jika dikerjakan mendapat pahala, jika ditinggalkan tidak berdosa.",
          "Empat puasa sunah utama: (1) Puasa Arafah (tanggal 9 Zulhijah bagi yang tidak wukuf — menghapus dosa setahun lalu dan setahun akan datang), (2) Puasa Syawal (6 hari di bulan Syawal — pahalanya seperti berpuasa satu tahun penuh), (3) Puasa Ayyamul Bidh (setiap tanggal 13, 14, dan 15 bulan Hijriah), (4) Puasa Daud (sehari berpuasa dan sehari berbuka — puasa sunah yang paling dicintai Allah).",
          "Hari yang diharamkan berpuasa: Hari Raya Idulfitri (1 Syawal), Hari Raya Iduladha (10 Zulhijah), dan tiga Hari Tasyrik (11, 12, dan 13 Zulhijah).",
        ],
        table: {
          title: "Tabel Jenis, Jadwal, dan Keutamaan Puasa Sunah",
          headers: ["Nama Puasa Sunah", "Jadwal Pelaksanaan", "Keutamaan & Pahala"],
          rows: [
            ["Puasa Syawal", "6 hari di bulan Syawal", "Pahalanya seperti berpuasa selama 1 tahun penuh"],
            ["Puasa Arafah", "9 Zulhijah (bagi yang tidak haji)", "Menghapus dosa 1 tahun lalu dan 1 tahun yang akan datang"],
            ["Puasa Ayyamul Bidh", "Tanggal 13, 14, 15 tiap bulan Hijriah", "Pahalanya seperti berpuasa sepanjang masa"],
            ["Puasa Daud", "Sehari berpuasa, sehari berbuka selang-seling", "Puasa sunah paling utama dan dicintai Allah Swt."],
            ["Hari Diharamkan", "Idulfitri, Iduladha, & Hari Tasyrik", "Haram berpuasa bagi seluruh umat Islam"],
          ],
        },
        examTip:
          "Hafalkan keutamaan: Puasa Syawal 6 hari = pahala puasa setahun penuh; Ayyamul Bidh = tanggal 13, 14, 15 Hijriah; Hari Tasyrik = 11, 12, 13 Zulhijah (haram puasa).",
      },
      {
        chapterNumber: "Bab 5",
        title: "Meneladani Perjuangan Rasulullah saw.: Fathu Makkah & Haji Wada'",
        summary:
          "Mempelajari sebab utama, jaminan keamanan, akhlak pemaaf Nabi saat Fathu Makkah (8 H), serta pesan suci Khotbah Haji Wada' (10 H).",
        keyPoints: [
          "Fathu Makkah (pembebasan Kota Mekah secara damai tanpa pertumpahan darah) terjadi pada bulan Ramadan tahun 8 Hijriah dengan membawa 10.000 pasukan muslimin.",
          "Sebab utama Fathu Makkah: Kaum kafir Quraisy melanggar isi Perjanjian Hudaibiyah dengan membantu Bani Bakar menyerang Bani Khuza'ah (sekutu kaum muslimin).",
          "Saat memasuki Kota Mekah, Rasulullah saw. memberikan jaminan keamanan kepada penduduk yang tidak melawan, yaitu: orang yang masuk ke Masjidil Haram, orang yang masuk ke rumah Abu Sufyan, dan orang yang menutup pintu rumahnya.",
          "Rasulullah saw. memaafkan seluruh penduduk Mekah yang dahulu menyiksa beliau dengan ucapan lapang dada tanpa balas dendam, lalu membersihkan 360 berhala di sekitar Ka'bah seraya membacakan firman Allah: 'Kebenaran telah datang dan kebatilan telah lenyap.'",
          "Haji Wada' (haji perpisahan) dilaksanakan oleh Rasulullah saw. pada bulan Zulhijah tahun 10 Hijriah bersama lebih dari 100.000 kaum muslimin.",
          "Wahyu terakhir yang diturunkan saat Haji Wada' di Padang Arafah adalah Q.S. Al-Ma'idah ayat 3 (tentang kesempurnaan agama Islam).",
          "Pesan Khotbah Wada': Manusia setara di hadapan Allah kecuali ketakwaannya; larangan menumpahkan darah, merampas harta, dan riba; kewajiban memuliakan kaum wanita; serta wasiat berpegang teguh pada Al-Qur'an dan Sunah Nabi saw.",
        ],
        table: {
          title: "Tabel Perbandingan Peristiwa Fathu Makkah dan Haji Wada'",
          headers: ["Aspek Peristiwa", "Fathu Makkah (Pembebasan Damai)", "Haji Wada' (Haji Perpisahan)"],
          rows: [
            ["Waktu Terjadi", "Bulan Ramadan tahun 8 Hijriah", "Bulan Zulhijah tahun 10 Hijriah"],
            ["Penyebab / Latar", "Quraisy melanggar Perjanjian Hudaibiyah", "Ibadah haji terakhir bersama 100.000 muslimin"],
            ["Jaminan Keamanan", "Masjidil Haram, rumah Abu Sufyan, & rumah sendiri", "Menghormati darah dan harta seluruh manusia"],
            ["Wahyu Diturunkan", "Q.S. Al-Isra ayat 81 (kebatilan telah lenyap)", "Q.S. Al-Ma'idah ayat 3 (Islam telah sempurna)"],
            ["Akhlak Utama Nabi", "Memaafkan musuh tanpa balas dendam sedikitpun", "Wasiat berpegang teguh pada Al-Qur'an dan Sunnah"],
          ],
        },
        examTip:
          "Hafalkan tahun: Fathu Makkah = 8 Hijriah (langgar Hudaibiyah, rumah Abu Sufyan); Haji Wada' = 10 Hijriah (wahyu terakhir Q.S. Al-Ma'idah: 3).",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–4",
        topic: "Kemandirian, Asmaulhusna Al-Qawiyyu & Al-Qayyum, Ikhtiar & Tawakal",
        keyRule: "Al-Qawiyyu Maha Kuat; Al-Qayyum Maha Mandiri (rapikan kasur); ikhtiar berusaha; tawakal berserah diri.",
      },
      {
        questionRange: "Soal 5–10",
        topic: "Kandungan Surah Al-Ma'un, Anak Yatim & Larangan Ria",
        keyRule: "Al-Ma'un 7 ayat; pendusta agama menghardik anak yatim (ayah wafat sebelum balig) dan berbuat ria (pamer).",
      },
      {
        questionRange: "Soal 11–15",
        topic: "Keteladanan 5 Asmaulhusna & Beriman kepada Hari Akhir",
        keyRule: "Al-Muhyi menghidupkan (siram bunga); Al-Mumit mematikan; Al-Ba'its membangkitkan dari kubur.",
      },
      {
        questionRange: "Soal 16–20",
        topic: "Adab Berdoa (Q.S. Al-Mu'min: 60) & Empat Jenis Berbagi Harta",
        keyRule: "Berdoa suara lembut; Zakat fitrah makanan pokok wajib Ramadan; Sedekah sukarela; Hadiah tanda cinta.",
      },
      {
        questionRange: "Soal 21–23",
        topic: "Puasa Sunah (Syawal, Ayyamul Bidh, Daud) & Hari Diharamkan",
        keyRule: "Syawal 6 hari pahala setahun; Ayyamul Bidh 13-14-15 Hijriah; Haram puasa di Idulfitri, Iduladha, dan Tasyrik.",
      },
      {
        questionRange: "Soal 24–27",
        topic: "Sejarah Fathu Makkah (Tahun 8 H), Hudaibiyah & Rumah Abu Sufyan",
        keyRule: "8 Hijriah damai tanpa perang; sebab Quraisy langgar Hudaibiyah; jaminan aman rumah Abu Sufyan.",
      },
      {
        questionRange: "Soal 28–30",
        topic: "Peristiwa Haji Wada' (10 H), Q.S. Al-Ma'idah: 3 & Pesan Khotbah Wada'",
        keyRule: "10 Hijriah haji perpisahan; wahyu terakhir Q.S. Al-Ma'idah: 3; berpegang pada Al-Qur'an dan Sunnah.",
      },
    ],
    antiMisconceptionTips: [
      "Anak yatim adalah anak yang ayahnya wafat sebelum balig. Jika ibunya yang wafat disebut piatu.",
      "Hari Tasyrik yang diharamkan berpuasa adalah tanggal 11, 12, dan 13 Zulhijah.",
    ],
  },

  // 9. PJOK
  {
    subjectId: "pjok",
    subjectName: "PJOK",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek 'PJOK Kelas V' · Gerak Lokomotor-Nonlokomotor-Manipulatif, Kesadaran Gerak, Permainan Invasi/Net & Renang Gaya Bebas",
    officialReferences: [
      "Buku Siswa & Guru PJOK Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pembelajaran PJOK Sekolah Dasar KKG SD Kabupaten Sidoarjo",
      "Pedoman Kebugaran Jasmani & Permainan Modifikasi Inklusif Portal Rumah Pendidikan Kemendikdasmen",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Kombinasi Gerak Dasar Lokomotor, Nonlokomotor & Manipulatif",
        summary:
          "Membedakan tiga gerak dasar, teknik dasar sepak bola dan kasti, serta perbedaan melompat vs meloncat.",
        keyPoints: [
          "Gerak lokomotor: gerak berpindah tempat dari satu titik ke titik lain (berjalan, berlari, melompat, meluncur). Perbedaan utama berjalan dan berlari ialah adanya fase melayang di udara saat berlari di mana kedua kaki tidak menyentuh tanah.",
          "Gerak nonlokomotor: gerak di tempat tanpa berpindah posisi (mengayun lengan, membungkuk, menekuk lutut, memutar pinggang).",
          "Gerak manipulatif: gerak memainkan atau mengendalikan alat/objek (menendang bola, melempar bola kasti, menangkap, memukul bola).",
          "Melompat vs Meloncat: Melompat adalah menolakkan tubuh dengan tumpuan SATU kaki terkuat ke depan atau ke atas, lalu mendarat dengan kedua lutut mengeper untuk meredam benturan; Meloncat adalah menolakkan tubuh dengan tumpuan DUA kaki secara bersamaan (seperti katak).",
          "Teknik sepak bola: Mengoper bola jarak dekat akurat memakai kaki bagian dalam; Menendang bola keras ke arah gawang memakai punggung kaki; Menghentikan bola datar memakai telapak kaki atau kaki bagian dalam.",
          "Teknik kasti: Lemparan melambung untuk operan jarak jauh; Menangkap bola melambung tinggi dengan kedua telapak tangan menghadap ke atas membentuk corong.",
        ],
        table: {
          title: "Tabel Pembeda 3 Gerak Dasar dan Teknik Permainan Bola",
          headers: ["Kategori Gerak", "Ciri Utama", "Contoh Nyata Permainan"],
          rows: [
            ["Gerak Lokomotor", "Tubuh berpindah tempat (ada fase melayang saat lari)", "Berlari mengejar bola, melompat"],
            ["Gerak Nonlokomotor", "Gerakan tubuh tanpa berpindah tempat", "Mengayun lengan, menekuk lutut"],
            ["Gerak Manipulatif", "Memainkan / mengendalikan suatu alat", "Menendang bola, melempar bola kasti"],
            ["Melompat (1 Kaki)", "Tumpuan 1 kaki terkuat, mendarat 2 kaki mengeper", "Lompat jauh, melompati rintangan"],
            ["Meloncat (2 Kaki)", "Tumpuan 2 kaki secara bersamaan", "Loncat katak, loncat indah"],
            ["Operan Kaki Dalam", "Arah bola datar akurat untuk jarak dekat", "Umpan tiki-taka sepak bola"],
            ["Punggung Kaki", "Tenaga dorong maksimal dan keras", "Tendangan penalti / shooting ke gawang"],
          ],
        },
        examTip:
          "Ingat pembeda kaki: melompat = 1 kaki; meloncat = 2 kaki. Mendarat selalu memakai dua lutut mengeper. Operan akurat = kaki dalam; tendangan keras = punggung kaki.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Kesadaran Gerak, Kebugaran Jasmani & Modifikasi Permainan Inklusif",
        summary:
          "Memahami kesadaran ruang, usaha, hubungan, komponen kebugaran, permainan invasi vs net, serta prinsip modifikasi permainan inklusif.",
        keyPoints: [
          "Kesadaran ruang (spatial awareness): kemampuan mengenali area bebas dan lintasan gerak (lurus, melengkung, zigzag). Lari zigzag melewati kerucut (cone) melatih kelincahan dan kesadaran ruang.",
          "Kesadaran usaha (effort awareness): kemampuan mengatur besar kecilnya tenaga dan kecepatan (contoh: mengoper bola sangat dekat menggunakan tenaga ringan/lembut).",
          "Kesadaran hubungan (relationship awareness): kemampuan menyesuaikan gerak saat bekerja sama dengan rekan setim, mengantisipasi lawan, dan mengendalikan bola.",
          "Kategori permainan: Permainan Invasi (menyerang wilayah lawan, contoh: sepak bola, basket, futsal) vs Permainan Net/Jaring (dibatasi net di tengah, contoh: bola voli, bulu tangkis).",
          "Kebugaran jasmani: daya tahan kardiorespirasi (lari bolak-balik), kekuatan (push-up dan sit-up), kelenturan (mencium lutut), dan kelincahan (lari zigzag).",
          "Modifikasi permainan inklusif: mengubah aturan, mengganti alat (misal bola kulit keras diganti bola spons/plastik ringan), atau mengecilkan ukuran lapangan agar seluruh siswa dari segala tingkat kemampuan dapat bermain bersama dengan aman, gembira, dan tanpa diskriminasi.",
        ],
        table: {
          title: "Tabel 3 Konsep Kesadaran Gerak dan Kategori Permainan PJOK",
          headers: ["Konsep PJOK", "Definisi Konsep", "Contoh Penerapan Nyata"],
          rows: [
            ["Kesadaran Ruang", "Memanfaatkan area kosong & arah lintasan", "Mencari ruang kosong; lari zigzag melewati cone"],
            ["Kesadaran Usaha", "Mengatur besar-kecil tenaga & kecepatan gerak", "Memberikan tenaga lembut pada operan jarak dekat"],
            ["Kesadaran Hubungan", "Kerja sama dengan rekan dan antisipasi lawan", "Kombinasi umpan satu-dua dengan teman setim"],
            ["Permainan Invasi", "Menyerang dan mencetak skor di area lawan", "Sepak bola, bola basket, futsal"],
            ["Permainan Net", "Membatasi area antartim dengan jaring/net", "Bola voli, bulu tangkis, tenis meja"],
            ["Modifikasi Inklusif", "Alat & aturan ramah semua kemampuan siswa", "Menggunakan bola spons ringan agar tidak cedera"],
          ],
        },
        examTip:
          "Kata 'inklusif' berarti ramah dan terbuka bagi semua anak tanpa diskriminasi. Bola voli & bulu tangkis = Permainan Net; Sepak bola & basket = Permainan Invasi.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Aktivitas Air, Pencegahan Kram & Dasar Renang Gaya Bebas",
        summary:
          "Menguasai pemanasan keselamatan air, posisi meluncur streamline, teknik pernapasan melalui mulut, dan kayuhan kaki renang gaya bebas.",
        keyPoints: [
          "Wajib melakukan pemanasan (warming up) dan peregangan sebelum masuk ke kolam renang untuk menyiapkan otot tubuh dan mencegah terjadinya kram otot.",
          "Posisi tubuh meluncur (streamline): kedua lengan lurus rapat ke depan mengapit telinga, kepala masuk ke air, dan badan sejajar mendatar dengan permukaan air.",
          "Teknik pernapasan renang gaya bebas: menghirup udara menggunakan mulut ketika kepala menoleh miring ke atas permukaan air, lalu menghembuskan napas perlahan di dalam air.",
          "Gerakan tungkai kaki pada renang gaya bebas dilakukan dengan mengayunkan kedua kaki naik-turun secara bergantian yang bersumber dari pangkal paha (bukan dari menekuk lutut).",
        ],
        table: {
          title: "Tabel Gerakan Renang Gaya Bebas dan Keselamatan Air",
          headers: ["Tahap Renang Gaya Bebas", "Sikap Tubuh yang Benar", "Tujuan / Manfaat Gerakan"],
          rows: [
            ["Pemanasan (Warming Up)", "Peregangan otot lengan, kaki, dan leher", "Mencegah kram otot dan cedera di air"],
            ["Meluncur (Streamline)", "Lengan lurus jepit telinga, badan sejajar air", "Memperkecil hambatan air saat melaju"],
            ["Pernapasan", "Hirup udara lewat mulut di atas air", "Memasukkan oksigen tanpa tersedak air"],
            ["Gerakan Tungkai Kaki", "Ayunan naik-turun bergantian dari pangkal paha", "Menghasilkan daya dorong ke depan"],
          ],
        },
        examTip:
          "Pada renang gaya bebas: kayuhan kaki bersumber dari PANGKAL PAHA; udara dihirup melalui MULUT saat kepala menoleh di atas air.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–5",
        topic: "Gerak Lokomotor, Nonlokomotor, Manipulatif & Teknik Sepak Bola",
        keyRule: "Lari ada fase melayang; operan akurat kaki bagian dalam; tendangan keras punggung kaki.",
      },
      {
        questionRange: "Soal 6–10",
        topic: "Melompat (1 Kaki) vs Meloncat (2 Kaki), Mendarat Mengeper & Kasti",
        keyRule: "Melompat tumpuan 1 kaki; meloncat 2 kaki; mendarat kedua lutut mengeper; tangkap bola corong ke atas.",
      },
      {
        questionRange: "Soal 11–15",
        topic: "Tiga Konsep Kesadaran Gerak (Ruang, Usaha, Hubungan)",
        keyRule: "Ruang kosong = kesadaran ruang; tenaga lembut = kesadaran usaha; lari zigzag melewati cone = kelincahan.",
      },
      {
        questionRange: "Soal 16–20",
        topic: "Kebugaran Jasmani (Daya Tahan, Kekuatan, Kelenturan, Kelincahan)",
        keyRule: "Lari zigzag melatih kelincahan; push-up kekuatan lengan; lari bolak-balik daya tahan.",
      },
      {
        questionRange: "Soal 21–26",
        topic: "Permainan Net vs Invasi, Modifikasi Inklusif & Sportivitas",
        keyRule: "Voli & bulu tangkis = Permainan Net; bola spons = modifikasi inklusif agar semua anak dapat bermain.",
      },
      {
        questionRange: "Soal 27–30",
        topic: "Aktivitas Air: Pemanasan, Meluncur Streamline & Renang Gaya Bebas",
        keyRule: "Pemanasan cegah kram; meluncur lengan jepit telinga; napas dihirup lewat mulut; kaki dari pangkal paha.",
      },
    ],
    antiMisconceptionTips: [
      "Melompat menggunakan tumpuan 1 kaki, sedangkan meloncat menggunakan tumpuan 2 kaki secara bersamaan.",
      "Pada renang, udara dihirup lewat MULUT (bukan hidung) untuk menghindari air masuk ke saluran pernapasan.",
    ],
  },

  // 10. SENI RUPA
  {
    subjectId: "senirupa",
    subjectName: "Seni Rupa",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek 'Seni Rupa Kelas V' & Modul KKG Sidoarjo · Unsur & Prinsip Seni Rupa, Ritme, Proporsi Rasio Emas, Komposisi & Sketsa",
    officialReferences: [
      "Buku Siswa & Guru Seni Rupa Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pembelajaran Seni Rupa Sekolah Dasar KKG SD Kabupaten Sidoarjo",
      "Kajian Prinsip Desain Seni Rupa & Portal Rumah Pendidikan Kemendikdasmen",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Unsur-Unsur Seni Rupa, Teori Warna, Gelap Terang & Tekstur",
        summary:
          "Mengenal unsur terkecil titik/bintik hingga bentuk tiga dimensi, warna primer-sekunder, teknik gelap terang, serta tekstur nyata vs tekstur semu.",
        keyPoints: [
          "Titik (bintik) merupakan unsur seni rupa paling kecil yang menjadi awal terbentuknya garis dan gambar. Fungsi titik meliputi membentuk garis, menyusun pola/hiasan, dan memberi kesan tekstur gelap terang (BUKAN untuk menghilangkan bentuk objek).",
          "Garis adalah gabungan titik-titik yang memanjang dan memiliki arah tertentu.",
          "Bidang adalah pertemuan beberapa garis yang membentuk permukaan datar dua dimensi (contoh: segitiga, persegi, lingkaran); sedangkan Bentuk adalah wujud benda tiga dimensi yang memiliki volume atau isi (contoh: kubus, bola, tabung, balok).",
          "Warna Primer (warna pokok yang tidak dapat dihasilkan dari campuran warna lain): Merah, Kuning, dan Biru.",
          "Warna Sekunder (hasil percampuran seimbang dua warna primer): Merah + Kuning = Oranye; Kuning + Biru = Hijau; Merah + Biru = Ungu.",
          "Teknik Gelap Terang (arsiran) digunakan untuk membedakan bagian objek yang terkena cahaya dan bagian bayangan sehingga gambar tampak memiliki volume tiga dimensi.",
          "Tekstur adalah nilai raba suatu permukaan benda. Tekstur Nyata terasa kasar atau halusnya saat diraba langsung oleh tangan (contoh: kulit buah salak, batu kerikil, amplas). Tekstur Semu terlihat kasar pada gambar padahal saat diraba permukaan kertasnya tetap halus.",
        ],
        table: {
          title: "Tabel Pencampuran Warna dan Pembeda Unsur Seni Rupa",
          headers: ["Kategori Unsur", "Pengertian / Formula", "Contoh Nyata"],
          rows: [
            ["Titik (Bintik)", "Unsur terkecil pembentuk gambar", "Membentuk garis, pola batik, dan arsiran"],
            ["Bidang (2D)", "Permukaan datar memiliki panjang & lebar", "Segitiga, persegi, lingkaran pada kertas"],
            ["Bentuk (3D)", "Benda bervolume memiliki isi / ketebalan", "Kubus, bola, tabung, patung tanah liat"],
            ["Warna Primer", "Warna murni tanpa campuran", "Merah, Kuning, Biru"],
            ["Warna Sekunder", "Campuran 2 warna primer", "Hijau (Kuning+Biru), Oranye (Merah+Kuning), Ungu (Merah+Biru)"],
            ["Tekstur Nyata vs Semu", "Dapat diraba nyata vs ilusi visual di kertas", "Kulit salak (nyata); arsiran batu di kertas (semu)"],
          ],
        },
        examTip:
          "Fungsi titik BUKAN menghilangkan bentuk objek. Bedakan Bidang (2D datar seperti persegi) dengan Bentuk (3D bervolume seperti kubus).",
      },
      {
        chapterNumber: "Unit 2",
        title: "Prinsip Kesatuan, Penekanan & Tiga Jenis Prinsip Ritme (Irama)",
        summary:
          "Memahami prinsip kesatuan (unity), penekanan (emphasis), serta pengelompokan tiga jenis ritme: repetitif, alternatif, dan progresif.",
        keyPoints: [
          "Kesatuan (unity): prinsip seni rupa yang mengatur keterpaduan seluruh unsur sehingga saling melengkapi, harmonis, dan tidak terpisah-pisah.",
          "Penekanan (emphasis): prinsip memberikan warna mencolok atau ukuran kontras pada satu objek utama agar menjadi pusat perhatian (focal point) dalam gambar.",
          "Ritme (irama): pengulangan satu atau beberapa unsur seni rupa secara teratur sehingga menciptakan kesan gerak visual dan membuat karya terlihat dinamis (contoh di alam: susunan deretan jendela kelas yang berjajar teratur atau deretan pohon dengan jarak serasi).",
          "Tiga jenis ritme: (1) Ritme Repetitif (pengulangan murni bentuk, ukuran, dan warna yang sama persis secara teratur, seperti barisan tiang pagar atau deretan jendela sekolah), (2) Ritme Alternatif (pengulangan dua unsur atau warna secara bergantian/selang-seling, seperti pola papan catur hitam-putih), dan (3) Ritme Progresif (pengulangan disertai perubahan ukuran atau gradasi warna secara bertahap, misal lingkaran dari ukuran kecil membesar bertahap).",
        ],
        table: {
          title: "Tabel Tiga Jenis Prinsip Ritme (Irama) Visual",
          headers: ["Jenis Ritme", "Pola Pengulangan Unsur", "Contoh Konkret Sehari-hari"],
          rows: [
            ["Ritme Repetitif (Murni)", "Bentuk, ukuran, dan warna sama persis berulang teratur", "Barisan tiang pagar rumah atau deretan jendela sekolah"],
            ["Ritme Alternatif", "Dua unsur atau warna disusun bergantian / selang-seling", "Pola petak papan catur hitam-putih"],
            ["Ritme Progresif", "Ukuran atau warna berubah secara bertahap (gradasi)", "Deretan lingkaran bertumbuh dari kecil ke besar"],
          ],
        },
        examTip:
          "Kata kunci jenis ritme: sama persis = Repetitif; selang-seling papan catur = Alternatif; bertahap kecil ke besar = Progresif.",
      },
      {
        chapterNumber: "Unit 3 & 4 (Kemendikbud Unit 7–8)",
        title: "Proporsi, Rasio Emas, Tiga Jenis Komposisi & Langkah Sketsa",
        summary:
          "Menguasai proporsi wajar dan Rasio Emas (1,618), tiga jenis komposisi (simetris, asimetris, sentral), serta langkah menggambar sketsa dan gradasi warna.",
        keyPoints: [
          "Proporsi adalah perbandingan ukuran antara satu bagian dan bagian lainnya pada sebuah gambar agar tampak wajar, pas, dan serasi (contoh: ukuran pohon harus lebih tinggi daripada tanaman bunga di bawahnya; sosok manusia terlihat janggal jika kepalanya digambar jauh lebih besar daripada badannya).",
          "Rasio Emas (Golden Ratio ± 1,618): perbandingan proporsi ideal matematis yang banyak diterapkan pada karya seni mahakarya dan arsitektur megah dunia seperti bangunan Taj Mahal di India.",
          "Komposisi adalah cara menyusun, mengatur, dan menata berbagai unsur atau objek pada bidang gambar agar terlihat seimbang dan sedap dipandang.",
          "Tiga jenis komposisi: (1) Komposisi Simetris (objek di sisi kiri dan kanan sama persis bentuk, ukuran, dan jaraknya bagaikan cermin), (2) Komposisi Asimetris (objek di sisi kiri dan kanan berbeda bentuk atau ukuran tetapi ditata jarak dan warnanya agar tetap memiliki keseimbangan visual), (3) Komposisi Sentral / Terpusat (objek utama diletakkan tepat di tengah-tengah bidang gambar).",
          "Langkah menggambar yang tepat: (1) Mengamati perbandingan ukuran asli objek benda, (2) Membuat sketsa awal dengan goresan pensil tipis agar mudah dihapus atau diperbaiki jika ada kesalahan proporsi, dan (3) Memberi pewarnaan dan gradasi (perubahan warna secara bertahap dari gelap ke terang atau sebaliknya).",
        ],
        table: {
          title: "Tabel Tiga Macam Komposisi Tata Letak Seni Rupa",
          headers: ["Jenis Komposisi", "Ciri Penataan Objek", "Kesan Visual yang Dihasilkan"],
          rows: [
            ["Komposisi Simetris", "Sisi kiri dan kanan sama persis bentuk dan ukurannya", "Kesan resmi, kokoh, seimbang, dan tenang seperti cermin"],
            ["Komposisi Asimetris", "Sisi kiri dan kanan berbeda tetapi bobot visualnya seimbang", "Kesan dinamis, hidup, luwes, dan tidak membosankan"],
            ["Komposisi Sentral", "Pusat perhatian objek utama diletakkan persis di tengah", "Kesan fokus, tegas, dan langsung menarik pandangan mata"],
          ],
        },
        examTip:
          "Proporsi = perbandingan ukuran wajar; Komposisi = penataan letak objek di kertas. Sketsa awal SELALU digores tipis agar tidak merusak kertas saat dihapus.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–10",
        topic: "Unsur Seni Rupa: Titik, Garis, Bidang 2D, Bentuk 3D, Warna Primer-Sekunder, Tekstur & Gelap Terang",
        keyRule: "Titik unsur terkecil (bukan hilangkan bentuk); Bidang 2D (persegi) vs Bentuk 3D (kubus); Tekstur nyata kulit salak vs semu di kertas.",
      },
      {
        questionRange: "Soal 11–15",
        topic: "Prinsip Kesatuan (Unity) & Penekanan (Emphasis / Pusat Perhatian)",
        keyRule: "Kesatuan membuat karya terpadu harmonis; Penekanan memberi warna mencolok agar jadi pusat perhatian.",
      },
      {
        questionRange: "Soal 16–20",
        topic: "Tiga Macam Prinsip Ritme (Repetitif, Alternatif, Progresif)",
        keyRule: "Pagar/jendela sama persis = Repetitif; papan catur = Alternatif; lingkaran kecil ke besar = Progresif.",
      },
      {
        questionRange: "Soal 21–23",
        topic: "Konsep Proporsi Wajar & Rasio Emas (Golden Ratio ~ 1,618) Taj Mahal",
        keyRule: "Proporsi = perbandingan ukuran wajar; Taj Mahal menerapkan Rasio Emas (Golden Ratio ~ 1,618).",
      },
      {
        questionRange: "Soal 24–27",
        topic: "Tiga Macam Komposisi Penataan (Simetris, Asimetris, Sentral)",
        keyRule: "Kiri-kanan sama persis = Simetris; kiri-kanan beda bentuk tapi seimbang = Asimetris; di tengah = Sentral.",
      },
      {
        questionRange: "Soal 28–30",
        topic: "Langkah Menggambar: Pengamatan, Sketsa Pensil Tipis & Gradasi Warna",
        keyRule: "Langkah awal amati proporsi; sketsa pensil digores tipis agar mudah dihapus; perubahan gelap ke terang = gradasi.",
      },
    ],
    antiMisconceptionTips: [
      "Fungsi titik adalah MEMBENTUK garis, bidang, atau tekstur—BUKAN untuk menghilangkan objek gambar.",
      "Bidang adalah bangun datar 2D (panjang & lebar), sedangkan Bentuk adalah wujud benda 3D yang memiliki ruang atau volume.",
    ],
  },
  ...EXTRA_STUDY_MODULES,
];

export function getStudyModuleBySubjectId(id: string): SubjectStudyModule | undefined {
  return STUDY_MODULES.find((m) => m.subjectId === id);
}
