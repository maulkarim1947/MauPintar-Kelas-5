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

export interface SubjectStudyModule {
  subjectId: string;
  subjectName: string;
  voiceLang: "id-ID" | "en-US";
  moduleSubtitle: string;
  chapters: StudyChapter[];
}

export const STUDY_MODULES: SubjectStudyModule[] = [
  {
    subjectId: "pancasila",
    subjectName: "Pendidikan Pancasila",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbud Kelas V & Modul KKG Sidoarjo · Bab 1 Pancasila dalam Kehidupanku & Bab 2 Norma dalam Kehidupanku",
    chapters: [
      {
        chapterNumber: "Bab 1A",
        title: "Sejarah Kelahiran & Perumusan Pancasila (Pancasila dalam Kehidupanku)",
        summary:
          "Mempelajari sejarah sidang BPUPKI, tokoh-tokoh perumus dasar negara, Panitia Sembilan, Piagam Jakarta, hingga penetapan resmi Pancasila oleh PPKI sesuai Buku Paket Kemendikbud Bab 1.",
        keyPoints: [
          "BPUPKI (Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia) dibentuk oleh pemerintah Jepang pada tanggal 29 April 1945 dan diketuai oleh Dr. Radjiman Wedyodiningrat.",
          "Sidang pertama BPUPKI berlangsung pada 29 Mei – 1 Juni 1945 untuk merumuskan dasar negara Indonesia merdeka.",
          "29 Mei 1945: Mohammad Yamin menyampaikan lima asas dasar negara secara lisan dan tertulis, yaitu Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, dan Kesejahteraan Rakyat.",
          "31 Mei 1945: Prof. Dr. Soepomo menyampaikan gagasan dasar negara dengan paham negara integralistik (persatuan, kekeluargaan, keseimbangan lahir batin, musyawarah, dan keadilan rakyat).",
          "1 Juni 1945: Ir. Soekarno berpidato mengusulkan lima dasar negara dan memberi nama 'Pancasila' (panca = lima, sila = dasar). Tanggal 1 Juni diperingati sebagai Hari Lahir Pancasila.",
          "22 Juni 1945: Panitia Sembilan (Ir. Soekarno, Drs. Mohammad Hatta, K.H. Wahid Hasyim, H. Agus Salim, Mohammad Yamin, Mr. A.A. Maramis, Abikoesno Tjokrosoejoso, Abdulkahar Muzakir, dan Mr. Achmad Soebardjo) merumuskan naskah Piagam Jakarta (Jakarta Charter).",
          "18 Agustus 1945: PPKI (Panitia Persiapan Kemerdekaan Indonesia) mengesahkan UUD 1945 beserta rumusan resmi Pancasila sebagai dasar negara Republik Indonesia (dengan menyempurnakan sila pertama pada Piagam Jakarta menjadi 'Ketuhanan Yang Maha Esa' demi persatuan bangsa).",
        ],
        table: {
          title: "Tabel Lini Masa Sejarah Perumusan & Penetapan Pancasila",
          headers: ["Tanggal", "Tokoh / Lembaga", "Peristiwa Penting"],
          rows: [
            ["29 April 1945", "Dr. Radjiman Wedyodiningrat", "Pembentukan BPUPKI dan penetapan ketuanya"],
            ["29 Mei 1945", "Mohammad Yamin", "Usulan 5 asas (Peri Kebangsaan, Kemanusiaan, Ketuhanan, Kerakyatan, Kesejahteraan Rakyat)"],
            ["31 Mei 1945", "Prof. Dr. Soepomo", "Usulan dasar negara dengan paham integralistik"],
            ["1 Juni 1945", "Ir. Soekarno", "Pidato pengusulan nama 'Pancasila' (Hari Lahir Pancasila)"],
            ["22 Juni 1945", "Panitia Sembilan", "Perumusan naskah Piagam Jakarta (Jakarta Charter)"],
            ["18 Agustus 1945", "PPKI", "Penetapan resmi UUD 1945 dan Pancasila sebagai dasar negara"],
          ],
        },
        examTip:
          "Bedakan dengan teliti tiga tanggal kunci: 29 Mei (Mohammad Yamin), 1 Juni (Ir. Soekarno mengusulkan nama Pancasila — Hari Lahir Pancasila), 22 Juni (Piagam Jakarta oleh Panitia Sembilan), dan 18 Agustus 1945 (penetapan resmi oleh PPKI).",
      },
      {
        chapterNumber: "Bab 1B",
        title: "Pengamalan Nilai-Nilai Pancasila & Gotong Royong",
        summary:
          "Memahami bunyi, lambang, dan pembiasaan perilaku pengamalan sila ke-1 sampai sila ke-5 Pancasila di lingkungan keluarga, sekolah, dan masyarakat.",
        keyPoints: [
          "Sila ke-1 (Ketuhanan Yang Maha Esa — Bintang Emas): Berdoa sebelum dan sesudah belajar, melaksanakan ibadah sesuai agama masing-masing, serta bertoleransi terhadap teman yang berbeda keyakinan.",
          "Sila ke-2 (Kemanusiaan yang Adil dan Beradab — Rantai Emas): Menolong teman yang terjatuh di halaman sekolah tanpa membeda-bedakan latar belakang, bersikap santun, dan menjenguk teman yang sakit.",
          "Sila ke-3 (Persatuan Indonesia — Pohon Beringin): Bergotong royong membersihkan ruang kelas, mengikuti upacara bendera dengan tertib, serta mencintai produk dan budaya bangsa Indonesia.",
          "Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan — Kepala Banteng): Pemilihan ketua kelas melalui musyawarah untuk mencapai mufakat, tidak memaksakan kehendak, dan menghargai pendapat teman.",
          "Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia — Padi dan Kapas): Bersikap adil kepada sesama, tidak bersikap boros, gemar menabung, dan berbagi kepada tetangga yang membutuhkan.",
          "Pembiasaan di lingkungan rumah diwujudkan dengan menghormati orang tua, berbicara santun, serta membantu pekerjaan rumah sesuai kemampuan.",
        ],
        table: {
          title: "Tabel Lambang, Bunyi, dan Contoh Pengamalan Sila Pancasila",
          headers: ["Sila", "Lambang", "Contoh Pengamalan Baku"],
          rows: [
            ["Sila ke-1", "Bintang Emas", "Berdoa sebelum pelajaran & menghormati umat agama lain"],
            ["Sila ke-2", "Rantai Emas", "Menolong teman yang terjatuh tanpa pilih kasih"],
            ["Sila ke-3", "Pohon Beringin", "Gotong royong piket kelas & menjaga kerukunan"],
            ["Sila ke-4", "Kepala Banteng", "Musyawarah pemilihan ketua kelas & menghargai pendapat"],
            ["Sila ke-5", "Padi dan Kapas", "Bersikap adil, hemat (tidak boros), & suka bekerja keras"],
          ],
        },
        examTip:
          "Kata kunci di soal: ibadah/doa → Sila 1; menolong/empati → Sila 2; gotong royong/persatuan → Sila 3; musyawarah/mufakat → Sila 4; adil/tidak boros → Sila 5.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Norma dalam Kehidupanku, Hak, Kewajiban & Musyawarah",
        summary:
          "Menguasai empat macam norma beserta sumber dan sanksinya, keseimbangan hak dan kewajiban di rumah serta sekolah, dan prinsip musyawarah mufakat.",
        keyPoints: [
          "Norma adalah aturan atau pedoman perilaku manusia dalam kehidupan bermasyarakat agar tercipta ketertiban, keadilan, dan keharmonisan.",
          "Empat macam norma yang berlaku di masyarakat adalah Norma Agama, Norma Kesusilaan, Norma Kesopanan, dan Norma Hukum.",
          "Hak adalah segala sesuatu yang mutlak menjadi milik kita sejak lahir (misalnya hak hidup dan mendapat kasih sayang) maupun yang layak kita terima setelah melaksanakan kewajiban. Hak siswa di sekolah antara lain memperoleh pengajaran dari guru dan memanfaatkan fasilitas sekolah.",
          "Kewajiban adalah sesuatu yang harus dilaksanakan dengan penuh tanggung jawab. Kewajiban anak di rumah meliputi menghormati orang tua dan membantu merapikan rumah. Pelaksanaan hak dan kewajiban harus seimbang.",
          "Musyawarah adalah cara mengambil keputusan bersama melalui perundingan dengan saling menghargai pendapat untuk mencapai kesepakatan (mufakat), berlandaskan Pancasila sila ke-4.",
          "Manfaat utama musyawarah ialah mencegah konflik dan perpecahan serta menghasilkan keputusan yang adil. Jika usulan kita tidak terpilih, kita wajib menerima keputusan bersama dengan lapang dada dan melaksanakannya.",
          "Contoh musyawarah di masyarakat adalah rapat RT/RW merencanakan kerja bakti kampung. Perilaku tidak menyontek saat ujian merupakan wujud ketaatan terhadap norma kesusilaan dan tata tertib sekolah.",
        ],
        table: {
          title: "Tabel Klasifikasi 4 Macam Norma Beserta Sumber dan Sanksinya",
          headers: ["Jenis Norma", "Sumber Aturan", "Bentuk Sanksi", "Contoh Penerapan"],
          rows: [
            ["Norma Agama", "Ajaran Tuhan Yang Maha Esa / Kitab Suci", "Dosa dan sanksi di akhirat", "Beribadah dan berdoa sebelum makan"],
            ["Norma Kesusilaan", "Hati nurani manusia", "Rasa menyesal, malu, dan bersalah", "Jujur dan tidak menyontek saat ujian"],
            ["Norma Kesopanan", "Tata pergaulan masyarakat", "Teguran, dicela, atau dikucilkan warga", "Mengucapkan salam & santun kepada guru"],
            ["Norma Hukum", "Lembaga negara yang berwenang (tertulis)", "Sanksi tegas: denda atau hukuman penjara", "Memakai helm & menaati rambu lalu lintas"],
          ],
        },
        examTip:
          "Perhatikan sanksi pada soal: rasa bersalah di hati = kesusilaan; dicela masyarakat = kesopanan; denda/penjara tertulis = hukum.",
      },
    ],
  },
  {
    subjectId: "inggris",
    subjectName: "Bahasa Inggris",
    voiceLang: "en-US",
    moduleSubtitle:
      "Buku Paket Kemendikbud 'My Next Words Grade 5' (Units 1–5) & Modul KKG Sidoarjo · Food, Quantities, Kitchen Recipes & Public Places",
    chapters: [
      {
        chapterNumber: "Unit 1–3",
        title: "Food Tastes, Tropical Fruits, Partitives & Asking Price (My Next Words)",
        summary:
          "Menguasai kosakata rasa makanan (tastes), nama buah tropis, kata benda terhitung vs tidak terhitung (countable/uncountable nouns), satuan takaran (partitives), dan menanyakan harga.",
        keyPoints: [
          "Tastes of food & drinks (Unit 1 My Next Words): sweet (manis), sour (asam, e.g., lime/tamarind), salty (asin), bitter (pahit), spicy (pedas).",
          "Tropical fruits (Modul KKG Sidoarjo): starfruit (belimbing), snake fruit (salak), pineapple (nanas), jackfruit (nangka), mango (mangga), guava (jambu biji), dragon fruit (buah naga).",
          "Countable nouns (benda dapat dihitung satuan langsung): apple, mango, banana, carrot → gunakan 'How many' (contoh: 'How many apples do you want?').",
          "Uncountable nouns (benda tidak dapat dihitung langsung tanpa takaran): sugar, water, milk, flour, oil → gunakan 'How much' untuk menanyakan jumlah benda tak terhitung ataupun harga barang (contoh: 'How much is a kilo of guava?').",
          "Partitives / Quantifiers (Unit 2 My Next Words): a glass of water (segelas air), a cone of ice cream (satu kerucut es krim), a bowl of bakso (semangkuk bakso), a plate of fried rice (sepiring nasi goreng), a bunch of bananas (sesisir pisang), two spoons of sugar (dua sendok gula), a kilo of mangoes (sekilo mangga).",
          "Asking & stating price in Rupiah (Unit 3): 'twenty thousand rupiah' = Rp20.000, 'fifteen thousand rupiah' = Rp15.000.",
        ],
        table: {
          title: "Comparison of 'How Many' vs 'How Much' and Partitives",
          headers: ["Expression", "Usage Rule", "Example Sentence"],
          rows: [
            ["How many ...", "Countable plural nouns (apples, carrots, mangoes)", "How many apples do you want? I want five apples."],
            ["How much ...", "Uncountable nouns (sugar, water) & Prices", "How much is a kilo of guava? It is fifteen thousand rupiah."],
            ["Partitives", "Measuring uncountable food/drink", "a glass of water, a spoon of sugar, a bunch of bananas"],
          ],
        },
        examTip:
          "Jika setelah titik-titik ada kata benda jamak berakhiran -s (apples), jawabannya 'How many'. Jika menanyakan harga ('... is a kilo of ...?') atau benda cair/bubuk (water, sugar), jawabannya 'How much'.",
      },
      {
        chapterNumber: "Unit 4 & Modul",
        title: "Kitchen Utensils, Cooking Verbs, Sequence Words & Health",
        summary:
          "Mengenal peralatan dapur (kitchen utensils), kata kerja memasak dalam teks resep, kata urutan langkah (sequence words), serta kosakata keluhan kesehatan (Unit 4).",
        keyPoints: [
          "Kitchen utensils: frying pan (wajan penggorengan untuk menggoreng ikan), cutting board (talenan untuk memotong sayur/buah), blender (membuat jus), kettle (ketel/teko merebus air), grater (parutan keju/kelapa).",
          "Cooking verbs: peel (mengupas kulit), boil (merebus), fry (menggoreng), cut/slice (memotong/mengiris), stir (mengaduk), grate (memarut).",
          "Sequence words dalam teks prosedur resep: First (pertama — selalu mengawali langkah pertama), Next / Then / After that (langkah lanjutan di tengah), Finally / Last (terakhir — mengakhiri resep).",
          "Polite request: 'Can you please pass me the salt?' → dijawab sopan: 'Sure, here it is.'",
          "Health problems (Unit 4 My Next Words): stomachache (sakit perut), headache (sakit kepala), toothache (sakit gigi), fever (demam), cough (batuk).",
        ],
        examTip:
          "Perhatikan urutan kata dalam resep: posisi paling awal selalu memakai 'First', sedangkan posisi penutup selalu memakai 'Finally'.",
      },
      {
        chapterNumber: "Unit 5 & Modul",
        title: "Public Places, Directions & Prepositions of Place",
        summary:
          "Mengenal nama tempat umum (public places), ungkapan penunjuk arah (directions), kata depan posisi (prepositions), dan respons ucapan terima kasih.",
        keyPoints: [
          "Public places (Modul KKG Sidoarjo): bank (tempat menabung dan menarik uang), hospital (rumah sakit untuk berobat ke dokter), drugstore/pharmacy (apotek tempat membeli obat), post office (kantor pos), railway station (stasiun kereta api), library (perpustakaan).",
          "Directions (Modul KKG Sidoarjo): Go straight (berjalan lurus), Turn left (belok kiri), Turn right (belok kanan), Intersection / crossroads (perempatan jalan), T-junction (pertigaan).",
          "Prepositions of place: between (di antara dua tempat/benda), across from (di seberang / saling berhadapan menyeberangi jalan), inside (di dalam), behind (di belakang — lawan kata dari 'in front of').",
          "Unit 5 'My Next Words' (Kinds of Clothes): shirt (kemeja), skirt (rok), trousers (celana panjang), uniform (seragam), hat (topi), tie (dasi). Expression of gratitude: Jika seseorang berkata 'Thank you so much for showing me the way...', respons yang tepat adalah 'You're welcome.'",
        ],
        table: {
          title: "Key Prepositions and Direction Vocabulary",
          headers: ["English Word", "Indonesian Meaning", "Usage Example"],
          rows: [
            ["between", "di antara dua tempat", "The mosque is between the bank and the school."],
            ["across from", "di seberang / berhadapan", "The library is across from the market."],
            ["inside", "di dalam", "The spoon is inside the cabinet."],
            ["behind ↔ in front of", "di belakang ↔ di depan", "The garden is behind the house."],
            ["intersection", "perempatan jalan", "Turn right at the intersection."],
          ],
        },
        examTip:
          "Hafalkan pasangan antonim preposisi: 'in front of' (di depan) berlawanan dengan 'behind' (di belakang), dan 'between' hanya dipakai untuk dua objek.",
      },
    ],
  },
  {
    subjectId: "jawa",
    subjectName: "Basa Jawa",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket 'Tantri Basa Kelas V' & Modul KKG Sidoarjo · Teks Dheskripsi & Narasi, Unggah-Ungguh Basa, Pawarta 5W+1H, lan Crita Rakyat",
    chapters: [
      {
        chapterNumber: "Wulangan 1",
        title: "Teks Dheskripsi, Teks Narasi & Unggah-Ungguh Basa",
        summary:
          "Mbedakake teks dheskripsi lan teks narasi, mangerteni struktur teks narasi, papan wisata khas Kabupaten Sidoarjo, sarta ngetrapake basa krama alus.",
        keyPoints: [
          "Teks dheskripsi yaiku karangan kang nggambarake sawijining objek kanthi rinci nganggo pancadriya supaya pamaca kaya-kaya weruh, krungu, lan ngrasakake dhewe.",
          "Tuladha teks dheskripsi ing Sidoarjo yaiku nggambarake Candi Pari ing Desa Candi Pari, Kecamatan Porong (digawe saka bata abang kanthi arsitektur endah), lan Pulo Lusi ing Kecamatan Jabon (pulo wisata bahari saka endhapan lumpur).",
          "Tegese tembung wigati ing wacan: 'plesiran' = wisata utawa piknik; 'nengsemake' = narik kawigaten; 'endah' = apik banget.",
          "Teks narasi yaiku teks kang nyritakake sawijining kedadeyan kanthi urut wektu (kronologis) saka wiwitan nganti pungkasan.",
          "Struktur teks narasi: (1) Orientasi (pambuka/pengenalan paraga lan latar), (2) Komplikasi (tuwuhe masalah utawa konflik), (3) Resolusi (rerampungan masalah), (4) Koda (perangan pungkasan kang ngemot amanat utawa dudutan crita).",
          "Unggah-ungguh basa Krama Alus: tembung 'tindak' (krama inggil) mung kena kanggo wong liya sing diajeni ('Bapak lunga menyang Pulo Lusi' → 'Bapak tindak dhateng Pulo Lusi.'). Dene kanggo awake dhewe ('kula'), tembung 'lunga' nganggo basa krama 'kesah' ('Kula kesah dhateng Pulo Lusi.'), ora kena nganggo 'tindak'.",
        ],
        table: {
          title: "Tabel Struktur Teks Narasi lan Owah-Owahan Krama Alus",
          headers: ["Bagean / Tembung", "Katrangan / Basa Krama", "Tuladha"],
          rows: [
            ["Orientasi", "Pambuka crita", "Ngenalake paraga, wektu, lan panggonan"],
            ["Komplikasi", "Tuwuhe masalah/konflik", "Paraga ngadhepi prakara utawa alangan"],
            ["Resolusi", "Cara ngrampungi masalah", "Masalah bisa dirampungi kanthi becik"],
            ["Koda", "Panutup lan amanat", "Dudutan utawa pitutur luhur crita"],
            ["Bapak lunga menyang...", "Bapak tindak dhateng... (Krama Inggil kanggo wong liya)", "Bapak tindak dhateng Pulo Lusi."],
            ["Aku lunga menyang...", "Kula kesah dhateng... (Krama kanggo awake dhewe)", "Kula kesah dhateng Pulo Lusi."],
          ],
        },
        examTip:
          "Gatekna tembung pambeda: teks sing nggambarake kahanan panggonan kanthi pancadriya = Dheskripsi; teks sing nyritakake kedadeyan urut wektu = Narasi.",
      },
      {
        chapterNumber: "Wulangan 2",
        title: "Pawarta (Berita), Syarat Pawarta & Unsur 5W + 1H",
        summary:
          "Mangerteni pangertene pawarta, syarat faktual lan aktual, kalawarti basa Jawa ing Jawa Timur, perangan pawarta, sarta unsur 5W + 1H.",
        keyPoints: [
          "Pawarta yaiku katrangan utawa informasi ngenani sawijining prastawa kang nyata (faktual) lan anyar (aktual).",
          "Syarat pawarta kang becik: (1) Faktual = kedadeyane nyata lan ana buktine, dudu kabar apus-apus (hoaks); (2) Aktual = prastawa anyar kang lagi wae kedadeyan; (3) Jangkep (ngemot 5W + 1H) lan narik kawigaten.",
          "Kalawarti (majalah) abasa Jawa kang misuwur ing Jawa Timur lan dadi rujukan piwulangan yaiku Panjebar Semangat lan Jaya Baya.",
          "Perangan (struktur) pawarta: Irah-irahan (judul), Teras pawarta / lead (paragraf kapisan kang ngemot inti pawarta), Surasane pawarta (isi jangkep), lan Panutup pawarta.",
          "Jinise pawarta manut wektu kedadeyane: Pawarta dadakan (kedadeyan sing wektune ora bisa dipesthekake, contone bencana alam lan kacilakan), Pawarta padinan (rutin), lan Pawarta crita (feature).",
        ],
        table: {
          title: "Tabel Unsur Pawarta 5W + 1H ing Basa Jawa",
          headers: ["Unsur", "Tembung Pitakon Basa Jawa", "Katrangan Kang Ditakokake"],
          rows: [
            ["What", "Apa", "Prastawa apa sing kedadeyan"],
            ["Who", "Sapa", "Paraga sing kalibet ing prastawa"],
            ["Where", "Ing ngendi", "Panggonan kedadeyane prastawa"],
            ["When", "Kapan", "Wektu kedadeyane prastawa"],
            ["Why", "Geneya / Yagene", "Sebab-musabab kedadeyane prastawa"],
            ["How", "Kepriye", "Proses utawa kahanane prastawa"],
          ],
        },
        examTip:
          "Apalna tembung pitakon: 'sebab-musabab' → Why (Geneya/Yagene), 'wektu' → When (Kapan), lan majalah basa Jawa ing Jatim → Panjebar Semangat & Jaya Baya.",
      },
      {
        chapterNumber: "Wulangan 3",
        title: "Crita Rakyat, Jinis-Jinise, Watak Paraga & Ngringkes (Sinopsis)",
        summary:
          "Mangerteni titikan crita rakyat, bedane legendha, fabel, sage, lan mite, paraga protagonis-antagonis, amanat, sarta langkah gawe sinopsis.",
        keyPoints: [
          "Titikan (ciri-ciri) crita rakyat: (1) Anonim = ora dingerteni sapa jeneng pangarange; (2) Sumebar kanthi gethok tular = dicritakake kanthi lisan saka cangkem menyang cangkem turun-temurun; (3) Ngemot pitutur luhur.",
          "Legendha: crita rakyat kang nyritakake asal-usul dumadine sawijining panggonan, contone Asal-Usul Kutha Sidoarjo lan Dumadine Rawa Pening.",
          "Fabel: crita rakyat kang paragane kewan-kewan sing bisa guneman lan tumindak kaya manungsa, contone Kancil lan Baya.",
          "Sage: crita rakyat kang ngemot unsur sejarah lan kepahlawanan, contone Jaka Tingkir lan Damarwulan.",
          "Mite: crita rakyat kang gegayutan karo alam gaib utawa dewa-dewi, contone Nyi Roro Kidul.",
          "Watak paraga: Paraga becik lan disenengi pamaca diarani Protagonis; paraga watak ala/ngalangi diarani Antagonis. Piwulang becik diarani Amanat.",
          "Cara gawe ringkesan (sinopsis): (1) Maca crita kanthi titi saka wiwitan nganti pungkasan, (2) Nyathet gagasan pokok saben paragraf, (3) Ngrakit maneh kanthi urutan alur kang runtut kaya crita asline.",
        ],
        examTip:
          "Cara cepet mbedakake 4 jinis crita rakyat: asal-usul panggonan = Legendha; kewan bisa ngomong = Fabel; sejarah/pahlawan = Sage; alam gaib/dewa = Mite.",
      },
    ],
  },
  {
    subjectId: "indonesia",
    subjectName: "Bahasa Indonesia",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbud 'Bergerak Bersama Kelas V' (Bab 1–4) · Aku yang Unik, Buku Jendela Dunia, Ekspresi Diri & Berwirausaha",
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Aku yang Unik (Kata Sifat, Sinonim-Antonim, KBBI, Majemuk Setara & Akrostik)",
        summary:
          "Mempelajari kata sifat berimbuhan pe-, sinonim dan antonim, mencari kata dasar dalam KBBI, kalimat majemuk setara, serta puisi akrostik sesuai Bab 1 Kemendikbud.",
        keyPoints: [
          "Kata sifat berfungsi menerangkan sifat atau keadaan seseorang/benda. Kata sifat dapat dibentuk dengan imbuhan pe- (contoh: penyabar, pendiam, pemaaf, pemarah).",
          "Sinonim adalah kata yang memiliki makna sama atau mirip (contoh: ramah bersinonim dengan supel; pintar bersinonim dengan pandai). Antonim adalah kata yang maknanya berlawanan (contoh: optimis berantonim dengan pesimis).",
          "Cara mencari makna kata berimbuhan di dalam Kamus Besar Bahasa Indonesia (KBBI) adalah dengan mencari kata dasarnya terlebih dahulu (contoh: untuk mengetahui arti kata 'menghargai', kita mencari kata dasar 'harga').",
          "Puisi akrostik adalah puisi yang huruf awal setiap barisnya jika dibaca secara vertikal dari atas ke bawah membentuk suatu kata atau nama.",
          "Kalimat majemuk setara menggabungkan dua klausa sederajat memakai kata hubung (konjungsi): 'dan' (penambahan), 'tetapi/sedangkan' (pertentangan, contoh: 'Rina anak yang pendiam, tetapi ia sangat cerdas.'), dan 'atau' (pilihan).",
          "Teks deskripsi memiliki bagian deskripsi bagian yang berisi perincian ciri fisik dan sifat objek secara mendalam.",
        ],
        examTip:
          "Saat mencari arti kata di KBBI, selalu buang semua imbuhannya terlebih dahulu agar menemukan kata dasarnya (menghargai → harga).",
      },
      {
        chapterNumber: "Bab 2",
        title: "Buku Jendela Dunia (Unsur Cerita, Majas, Bagian Buku & Kalimat Langsung)",
        summary:
          "Memahami unsur intrinsik cerita, majas metafora-personifikasi-hiperbola, proses pembuatan buku, teks fiksi vs nonfiksi, serta kaidah kalimat langsung sesuai Bab 2 Kemendikbud.",
        keyPoints: [
          "Unsur intrinsik cerita: Tema (gagasan dasar/ide pokok pembangun cerita), Tokoh Protagonis (berwatak baik) dan Antagonis (penentang tokoh utama/watak jahat), Sudut Pandang Orang Pertama (pengarang memakai kata ganti 'aku'), Latar, Alur, dan Amanat.",
          "Majas Metafora: gaya bahasa perbandingan langsung yang memakai ungkapan kiasan (contoh: 'si kutu buku' untuk anak gemar membaca, 'jendela dunia' untuk buku karena membuka wawasan ilmu).",
          "Majas Personifikasi: mengumpamakan benda mati seolah-olah hidup atau berperilaku seperti manusia (contoh: 'pena kesayangannya menari-nari', 'angin malam berbisik lembut').",
          "Majas Hiperbola: melebih-lebihkan kenyataan untuk memberi kesan kuat (contoh: 'Suara teriakannya menggelegar membelah angkasa').",
          "Profesi & bagian buku: Editor/penyunting (memeriksa ejaan, tata bahasa, dan kerapian naskah), Ilustrator (membuat gambar ilustrasi cerita), Sinopsis (ringkasan singkat isi cerita pada sampul belakang buku). Teks nonfiksi bersifat faktual (ensiklopedia, biografi pahlawan seperti R.A. Kartini, dan buku IPA).",
          "Kalimat langsung memakai tanda koma sebelum petikan dan tanda baca penutup berada di dalam tanda petik ganda: Ibu berkata, \"Rajinlah membaca buku setiap hari!\" Saat diubah ke kalimat tidak langsung, tanda petik dihilangkan dan kata ganti disesuaikan: Ayah berpesan agar aku tidak lupa merapikan buku setelah belajar.",
        ],
        table: {
          title: "Tabel Perbandingan 3 Jenis Majas Kelas 5 SD",
          headers: ["Jenis Majas", "Ciri Utama", "Contoh Kalimat Baku"],
          rows: [
            ["Metafora", "Kiasan langsung sebagai julukan/perbandingan", "Nadia dijuluki si kutu buku; buku adalah jendela dunia."],
            ["Personifikasi", "Benda mati bertingkah laku seperti manusia", "Pena menari-nari di atas kertas; angin berbisik lembut."],
            ["Hiperbola", "Ungkapan yang dilebih-lebihkan", "Suaranya menggelegar membelah angkasa."],
          ],
        },
        examTip:
          "Perhatikan letak tanda baca kalimat langsung: koma (,) wajib sebelum tanda petik pembuka, dan tanda titik/tanya/seru berada di DALAM tanda petik penutup.",
      },
      {
        chapterNumber: "Bab 3 & 4",
        title: "Imbuhan me-, -kan/-lah, Teks Prosedur, Surat Pribadi, Paragraf & Infografik",
        summary:
          "Menguasai kaidah peluluhan awalan me- (K-T-S-P), akhiran pembentuk kalimat perintah, struktur teks prosedur dan surat pribadi, paragraf deduktif, ADIKSIMBA, serta infografik.",
        keyPoints: [
          "Kaidah peluluhan awalan me-: apabila kata dasar diawali huruf k, t, s, p yang diikuti huruf vokal, huruf pertamanya LULUH (me- + sapu → menyapu; me- + tulis → menulis).",
          "Kata dasar yang hanya terdiri atas satu suku kata jika mendapat awalan me- berubah menjadi menge- (contoh: me- + cat → mengecat, me- + las → mengelas).",
          "Akhiran -kan (contoh: 'Siapkan bahan!') dan partikel -lah pada kata kerja (contoh: 'Guntinglah kertas sesuai pola!') berfungsi membentuk kalimat perintah atau petunjuk.",
          "Struktur teks prosedur membuat kerajinan/karya: Tujuan – Alat dan Bahan – Langkah-langkah. Pada surat pribadi, bagian sapaan hangat sebelum masuk inti surat disebut Salam Pembuka.",
          "Paragraf deduktif adalah paragraf yang kalimat utamanya terletak di awal paragraf (bersifat umum ke khusus).",
          "Unsur wawancara/berita ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana): kata tanya untuk menggali alasan terjadinya peristiwa adalah Mengapa.",
          "Infografik adalah penyajian data dan informasi menggunakan gabungan teks singkat serta elemen visual seperti gambar, ikon, dan grafik agar mudah dipahami.",
        ],
        table: {
          title: "Tabel Kaidah Baku Awalan me- (EYD V)",
          headers: ["Kata Dasar", "Kaidah Peluluhan / Awalan", "Hasil Baku"],
          rows: [
            ["sapu (huruf s + vokal)", "s luluh menjadi ny", "menyapu"],
            ["tulis (huruf t + vokal)", "t luluh menjadi n", "menulis"],
            ["cat (1 suku kata)", "me- berubah menjadi menge-", "mengecat"],
          ],
        },
        examTip:
          "Hafalkan rumus K-T-S-P luluh + vokal, dan kata 1 suku kata ('cat', 'bom', 'las') selalu mendapat 'menge-'. Deduktif = kalimat utama di Depan.",
      },
    ],
  },
  {
    subjectId: "btq",
    subjectName: "Baca Tulis Al-Qur'an (BTQ)",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Modul Muatan Lokal KKG Kabupaten Sidoarjo Kelas 5 SD · Surah Al-Lahab & An-Nasr, Ilmu Tajwid Lengkap, dan Kaidah Menulis Arab",
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Surah Al-Lahab (Al-Masad) & Surah An-Nasr",
        summary:
          "Memahami makna, jumlah ayat, golongan surah, asbabun nuzul, serta kandungan Surah Al-Lahab dan Surah An-Nasr secara teliti.",
        keyPoints: [
          "Surah Al-Lahab adalah surah ke-111 dalam Al-Qur'an, terdiri atas 5 ayat, dan termasuk golongan surah Makkiyah (diturunkan di Kota Mekah sebelum hijrah).",
          "Nama 'Al-Lahab' berarti 'Gejolak Api', dan surah ini memiliki nama lain 'Al-Masad' (Sabut yang Dipintal). Surah ini turun di Bukit Shafa ketika Abu Lahab menghina dakwah Rasulullah saw.",
          "Ayat ke-2 Surah Al-Lahab berbunyi: مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ (Tidaklah berguna baginya hartanya dan apa yang ia usahakan).",
          "Ayat ke-4 Surah Al-Lahab berbunyi: وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ yang artinya 'Dan (begitu pula) istrinya, pembawa kayu bakar (penyebar fitnah)'.",
          "Surah An-Nasr terdiri atas 3 ayat dan termasuk golongan surah Madaniyah (diturunkan sesudah hijrah). Arti 'An-Nasr' adalah 'Pertolongan'.",
          "Latar belakang turunnya Surah An-Nasr adalah kemenangan umat Islam pada peristiwa penaklukan Kota Mekah secara damai (Fathu Makkah), serta turun sebagai isyarat mendekatnya wafat Nabi Muhammad saw. pada masa Haji Wada'.",
          "Ayat ke-3 Surah An-Nasr memerintahkan kita agar ketika meraih keberhasilan selalu bertasbih memuji Allah Swt. dan beristighfar memohon ampunan, ditutup dengan lafaz تَوَّابًا (merujuk Asmaulhusna At-Tawwab) yang berarti Allah Maha Penerima Tobat.",
        ],
        examTip:
          "Jangan tertukar: Al-Lahab = 5 ayat, Makkiyah, nama lain Al-Masad, artinya Gejolak Api. An-Nasr = 3 ayat, Madaniyah, artinya Pertolongan, terkait Fathu Makkah.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Hukum Bacaan Mim Sukun (مْ) dan Nun Sukun / Tanwin (نْ / ً ٍ ٌ)",
        summary:
          "Menguasai seluruh hukum tajwid Mim Sukun (3 hukum) dan Nun Sukun/Tanwin (5 hukum) beserta huruf dan contoh bacaannya.",
        keyPoints: [
          "Hukum Mim Sukun (مْ) terbagi menjadi tiga: (1) Ikhfa' Syafawi: مْ bertemu ب, dibaca samar di bibir dengan dengung 2 harakat; (2) Idgham Mimi/Mutamatsilain: مْ bertemu م (contoh: لَهُمْ مَا يَشَاءُونَ), melebur dengan dengung; (3) Izhar Syafawi: مْ bertemu 26 huruf selain م dan ب, dibaca jelas tanpa dengung.",
          "Izhar Halqi: نْ atau tanwin bertemu 6 huruf tenggorokan (ء هـ ع ح غ خ), dibaca jelas tanpa dengung. Contoh: مَنْ آمَنَ (نْ bertemu Hamzah أ/آ).",
          "Idgham Bighunnah: نْ atau tanwin bertemu 4 huruf Yanmu (ي ن م و), dibaca lebur disertai dengung 2 harakat.",
          "Idgham Bilaghunnah: نْ atau tanwin bertemu huruf ل atau ر, dibaca lebur tanpa dengung (contoh: مِنْ رَبِّهِمْ).",
          "Iqlab: نْ atau tanwin bertemu huruf ب, bunyi nun berubah menjadi bunyi mim (م) disertai dengung (contoh: مِنْ بَعْدِ).",
          "Ikhfa' Haqiqi: نْ atau tanwin bertemu 15 huruf ikhfa (ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك), dibaca samar disertai dengung (contoh: مِنْ تَحْتِهَا).",
        ],
        table: {
          title: "Tabel Lengkap Tajwid Mim Sukun & Nun Sukun / Tanwin",
          headers: ["Hukum Bacaan", "Syarat Huruf", "Cara Membaca & Contoh"],
          rows: [
            ["Ikhfa' Syafawi", "مْ + ب", "Samar di bibir + dengung 2 harakat"],
            ["Idgham Mimi", "مْ + م", "Melebur + dengung (لَهُمْ مَا يَشَاءُونَ)"],
            ["Izhar Syafawi", "مْ + 26 huruf selain م & ب", "Jelas di bibir tanpa dengung"],
            ["Izhar Halqi", "نْ/tanwin + ء هـ ع ح غ خ (6 huruf)", "Jelas tanpa dengung (مَنْ آمَنَ)"],
            ["Idgham Bighunnah", "نْ/tanwin + ي ن م و (Yanmu)", "Melebur + dengung"],
            ["Idgham Bilaghunnah", "نْ/tanwin + ل ر", "Melebur tanpa dengung (مِنْ رَبِّهِمْ)"],
            ["Iqlab", "نْ/tanwin + ب", "Bunyi nun jadi mim (م) + dengung (مِنْ بَعْدِ)"],
            ["Ikhfa' Haqiqi", "نْ/tanwin + 15 huruf (ت ث ج ...)", "Samar + dengung (مِنْ تَحْتِهَا)"],
          ],
        },
        examTip:
          "Kata kunci: Syafawi selalu milik Mim Sukun (مْ); Halqi selalu milik Nun Sukun/Tanwin; Iqlab khusus bertemu Ba (ب); Yanmu = Idgham Bighunnah.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Hukum Lam Jalalah, Ra', Alif Lam & Kaidah Menulis Arab",
        summary:
          "Membedakan bacaan Tafkhim (tebal) dan Tarqiq (tipis) pada Lam Jalalah dan huruf Ra', Alif Lam Qamariyah vs Syamsiyah, serta aturan penulisan huruf hijaiyah.",
        keyPoints: [
          "Lam Jalalah (huruf Lam pada lafaz اللّٰهُ) dibaca tebal (Tafkhim) apabila didahului huruf berharakat Fathah atau Dhammah (contoh: رَسُوْلُ اللّٰهِ), dan dibaca tipis (Tarqiq) apabila didahului harakat Kasrah (contoh: بِسْمِ اللّٰهِ).",
          "Huruf Ra' (ر) dibaca tebal (Tafkhim) apabila berharakat Fathah atau Dhammah (contoh: رَبَّنَا), dan dibaca tipis (Tarqiq) apabila berharakat Kasrah (contoh: رِزْقًا, كَرِيْمٍ) atau sukun setelah kasrah asli tanpa huruf isti'la (فِرْعَوْنَ).",
          "Alif Lam Qamariyah ditandai adanya harakat sukun (ـْ) di atas huruf Lam (الْ) dan huruf Lam dibaca jelas terang.",
          "Alif Lam Syamsiyah ditandai adanya harakat tasydid (ـّ) pada huruf sesudah Lam, sehingga huruf Lam tidak terbaca melainkan melebur ke huruf berikutnya (contoh: الشَّمْسُ).",
          "Kaidah penulisan huruf Arab dalam Al-Qur'an selalu dimulai dari arah kanan ke kiri.",
          "Enam huruf hijaiyah yang hanya dapat disambung dari sebelah kanan tetapi TIDAK dapat disambung dengan huruf sesudahnya (ke kiri) adalah: ا د ذ ر ز و.",
        ],
        examTip:
          "Hafalkan 6 huruf pemutus sambungan ke kiri: ا د ذ ر ز و. Pada Alif Lam: Sukun di Lam = Qamariyah; Tasydid di huruf setelah Lam = Syamsiyah.",
      },
    ],
  },
  {
    subjectId: "ipas",
    subjectName: "IPAS",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbud 'IPAS Kelas V' & Modul KKG Sidoarjo · Cahaya & Bunyi, Ekosistem, Magnet & Listrik, Siklus Air, Geografis & Ekonomi",
    chapters: [
      {
        chapterNumber: "Bab 1 & 3 (Kemendikbud)",
        title: "Cahaya, Bunyi, Magnet, dan Listrik dalam Kehidupan",
        summary:
          "Ringkasan konsep inti Bab 1 dan Bab 3 Buku Paket Kemendikbud IPAS Kelas V mengenai sifat cahaya, sifat bunyi, sifat magnet, dan energi listrik.",
        keyPoints: [
          "Sifat-sifat cahaya: merambat lurus, dapat dipantulkan, dapat dibiaskan (contoh: pensil tampak patah di gelas berisi air), dapat diuraikan (terbentuknya pelangi), dan menembus benda bening.",
          "Sifat-sifat bunyi: dihasilkan oleh benda yang bergetar, merambat melalui zat padat, cair, dan gas (tidak dapat merambat di ruang hampa udara), serta dapat dipantulkan (gaung dan gema).",
          "Sifat magnet: memiliki dua kutub (utara dan selatan); kutub senama tolak-menolak, kutub tidak senama tarik-menarik; menarik benda feromagnetik (besi, baja, nikel, kobalt).",
          "Energi listrik mengalir pada rangkaian tertutup dan dapat diubah menjadi energi gerak (kipas angin), cahaya (lampu), panas (setrika), dan bunyi (televisi/radio).",
        ],
        examTip:
          "Ingat perbedaan pemantulan bunyi: gema muncul setelah bunyi asli selesai diucapkan (di tebing/gua), sedangkan gaung terdengar hampir bersamaan dan mengganggu kejelasan suara.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Harmoni dalam Ekosistem, Rantai Makanan & Simbiosis",
        summary:
          "Memahami komponen biotik dan abiotik, satuan ekosistem, peran produsen-konsumen-pengurai dalam rantai makanan, jenis simbiosis, serta pelestarian alam.",
        keyPoints: [
          "Ekosistem adalah hubungan timbal balik antara makhluk hidup (komponen biotik) dan benda tak hidup seperti air, tanah, udara, suhu, serta cahaya matahari (komponen abiotik).",
          "Urutan satuan makhluk hidup dalam ekosistem dari yang paling kecil hingga luas adalah: Individu → Populasi → Komunitas → Ekosistem.",
          "Pada rantai makanan ekosistem sawah: Padi (produsen pembuat makanan lewat fotosintesis) → Tikus (konsumen I) → Ular (konsumen II) → Elang (konsumen III).",
          "Keseimbangan rantai makanan: apabila populasi ular di sawah berkurang drastis karena perburuan liar, populasi tikus akan meningkat pesat dan merusak tanaman padi.",
          "Jamur dan bakteri berperan sebagai pengurai (dekomposer) yang menguraikan sisa makhluk hidup mati menjadi zat hara penyubur tanah.",
          "Simbiosis: Mutualisme (saling menguntungkan, seperti kupu-kupu mengisap nektar sekaligus membantu penyerbukan bunga), Komensalisme (satu untung, satu tidak dirugikan), dan Parasitisme (satu untung, satu dirugikan, seperti benalu menyerap sari makanan pohon mangga).",
          "Upaya memulihkan hutan gundul agar keseimbangan ekosistem terjaga dilakukan melalui reboisasi (penanaman hutan kembali).",
        ],
        examTip:
          "Tumbuhan hijau (seperti padi) selalu menjadi produsen, sedangkan jamur dan bakteri selalu menjadi pengurai (dekomposer).",
      },
      {
        chapterNumber: "Bab 4",
        title: "Perairan Darat/Laut & Tahapan Siklus Air",
        summary:
          "Mengenal sifat aliran air dari hulu ke hilir, kenampakan selat, empat tahap utama siklus air, dampak penutupan tanah oleh beton, dan syarat air bersih.",
        keyPoints: [
          "Air di permukaan bumi selalu mengalir secara alami dari tempat yang tinggi (hulu) menuju tempat yang lebih rendah (hilir).",
          "Kenampakan alam perairan berupa laut sempit di antara dua pulau disebut Selat (contoh di Jawa Timur: Selat Madura yang memisahkan Pulau Jawa dan Pulau Madura).",
          "Empat tahap utama siklus air: (1) Evaporasi (penguapan air laut, sungai, danau akibat panas matahari; disertai Transpirasi yaitu penguapan air dari tumbuhan), (2) Kondensasi (uap air mendingin di atmosfer menjadi titik-titik air membentuk awan), (3) Presipitasi (jatuhnya titik air dari awan sebagai hujan), dan (4) Infiltrasi (meresapnya air hujan ke pori-pori tanah menjadi air tanah).",
          "Penebangan pohon secara liar dan penutupan seluruh permukaan tanah dengan beton mengganggu tahap infiltrasi sehingga air hujan tidak terserap dan memicu banjir.",
          "Syarat fisik air bersih yang layak digunakan ialah tidak berwarna (jernih), tidak berbau, dan tidak berasa.",
        ],
        table: {
          title: "Tabel 4 Tahap Siklus Air (E-K-P-I)",
          headers: ["Tahap Siklus Air", "Proses Fisik yang Terjadi"],
          rows: [
            ["1. Evaporasi (+ Transpirasi)", "Air laut, sungai, danau (serta tumbuhan) menguap menjadi uap air karena panas matahari"],
            ["2. Kondensasi", "Uap air mendingin menjadi titik-titik air di atmosfer dan membentuk awan"],
            ["3. Presipitasi", "Titik-titik air jatuh dari awan ke permukaan bumi sebagai hujan"],
            ["4. Infiltrasi", "Air hujan meresap melalui pori-pori tanah menjadi cadangan air tanah"],
          ],
        },
        examTip:
          "Jika soal menyebutkan 'penutupan tanah dengan beton / aspal', tahap yang langsung terganggu adalah Infiltrasi (penyerapan air ke tanah).",
      },
      {
        chapterNumber: "Bab 5 (Kemendikbud)",
        title: "Bagaimana Kita Hidup dan Bertumbuh",
        summary:
          "Ringkasan pokok Bab 5 Buku Paket Kemendikbud IPAS Kelas V tentang sistem pernapasan, sistem pencernaan, dan pertumbuhan manusia.",
        keyPoints: [
          "Sistem pernapasan manusia mengalirkan oksigen (O₂) melalui hidung, faring, laring, trakea (tenggorokan), bronkus, bronkiolus, hingga alveolus di paru-paru tempat pertukaran oksigen dan karbon dioksida (CO₂).",
          "Sistem pencernaan manusia mengolah makanan menjadi energi dan zat gizi secara berurutan melalui mulut, kerongkongan (esofagus), lambung, usus halus (penyerapan sari makanan), usus besar (penyerapan air), dan anus.",
          "Pertumbuhan dan perkembangan manusia dipengaruhi gizi seimbang, olahraga teratur, istirahat cukup, serta kebersihan diri dan lingkungan.",
        ],
        examTip:
          "Pada soal pernapasan dan pencernaan, ingat tempat pertukaran gas adalah alveolus di paru-paru, sedangkan penyerapan sari makanan terjadi di usus halus.",
      },
      {
        chapterNumber: "Bab 6 & 7 (Kemendikbud) · Modul Sidoarjo",
        title: "Letak Geografis-Astronomis Indonesia & Kegiatan Ekonomi",
        summary:
          "Mempelajari posisi strategis Indonesia (maritim/agraris) pada Bab 6 (Indonesiaku Kaya Raya), garis khatulistiwa, serta kegiatan produksi, distribusi, konsumsi, dan skala prioritas kebutuhan pada Bab 7 (Daerahku Kebanggaanku).",
        keyPoints: [
          "Letak geografis Indonesia diapit oleh dua benua (Benua Asia dan Benua Australia) serta dua samudra (Samudra Hindia dan Samudra Pasifik).",
          "Letak astronomis Indonesia berada pada koordinat 6° LU – 11° LS dan 95° BT – 141° BT. Kota yang dilalui garis khatulistiwa (0° Lintang) adalah Pontianak.",
          "Indonesia dijuluki 'Zamrud Khatulistiwa' karena dilalui garis khatulistiwa sehingga beriklim tropis dan hutannya hijau subur, serta dipengaruhi angin muson sehingga memiliki 2 musim (hujan dan kemarau).",
          "Karakteristik Indonesia sebagai negara maritim tercermin di pesisir timur Kabupaten Sidoarjo, tempat banyak penduduk bermata pencarian sebagai petambak ikan bandeng dan udang.",
          "Pelaku kegiatan ekonomi: Produksi (mengolah udang menjadi kerupuk udang → produsen/perajin), Distribusi (pedagang menyalurkan barang ke toko → distributor), dan Konsumsi (masyarakat membeli dan memakan bandeng asap → konsumen).",
          "Kebutuhan primer ialah kebutuhan pokok untuk bertahan hidup: sandang (pakaian), pangan (makanan), dan papan (rumah). Pelaku ekonomi yang bijak menyusun skala prioritas dengan mendahulukan kebutuhan pokok.",
        ],
        examTip:
          "Hafalkan koordinat astronomis Indonesia: 6° LU – 11° LS dan 95° BT – 141° BT. Pastikan menggunakan istilah baku 'mata pencarian' dan 'perajin'.",
      },
    ],
  },
  {
    subjectId: "matematika",
    subjectName: "Matematika",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbud 'Matematika Kelas V' (Bab 1–5) · Bilangan Cacah s.d. 100.000, KPK & FPB, Pecahan, Keliling & Luas Bangun Datar",
    chapters: [
      {
        chapterNumber: "Bab 1 & 2",
        title: "Bilangan Cacah sampai 100.000, Operasi Hitung, KPK & FPB",
        summary:
          "Membaca, menulis, menguraikan nilai tempat, membandingkan bilangan puluhan ribu, operasi hitung uang, faktorisasi prima, serta menyelesaikan soal cerita KPK dan FPB.",
        keyPoints: [
          "Nilai tempat bilangan lima angka (contoh 54.289): 5 = puluh ribuan (50.000), 4 = ribuan (4.000), 2 = ratusan (200), 8 = puluhan (80), 9 = satuan (9). Dibaca: lima puluh empat ribu dua ratus delapan puluh sembilan.",
          "Dekomposisi (uraian) bilangan: 73.406 = 70.000 + 3.000 + 400 + 6. Komposisi bilangan: 60.000 + 5.000 + 200 + 30 + 1 = 65.231.",
          "Membandingkan & mengurutkan bilangan: bandingkan dari nilai tempat tertinggi (kiri). 47.850 > 47.580 karena angka ratusan 8 > 5.",
          "Operasi hitung: penjumlahan Rp47.850 + Rp54.289 = Rp102.139; pengurangan kembalian Rp50.000 − Rp34.750 = Rp15.250; perkalian 12.500 × 4 = 50.000; pembagian 72.000 : 8 = 9.000.",
          "Faktorisasi prima bilangan 24 = 2 × 2 × 2 × 3 = 2³ × 3.",
          "KPK (Kelipatan Persekutuan Terkecil) digunakan pada soal jadwal berulang bersama lagi (contoh: lampu A tiap 6 detik & lampu B tiap 8 detik → KPK = 24 detik; KPK 4 dan 6 = 12).",
          "FPB (Faktor Persekutuan Terbesar) digunakan pada soal membagi rata terbanyak (contoh: pita 12 m dan 18 m dipotong sama panjang → FPB = 6 m; 20 bolu dan 30 lemper dibagi rata → FPB = 10 kotak).",
        ],
        examTip:
          "Kata kunci soal cerita: 'menyala/bertemu bersama lagi' → hitung KPK; 'dibagi sama banyak/jumlah kotak terbanyak' → hitung FPB.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Bilangan Pecahan: Perbandingan, Pengurutan, Penjumlahan & Pengurangan",
        summary:
          "Membandingkan dan mengurutkan pecahan berpenyebut berbeda serta melakukan operasi penjumlahan dan pengurangan pecahan biasa maupun pecahan campuran.",
        keyPoints: [
          "Membandingkan dua pecahan berbeda penyebut dilakukan dengan menyamakan penyebut atau perkalian silang: 2/3 ... 3/5 → (2 × 5 = 10) > (3 × 3 = 9), maka 2/3 > 3/5.",
          "Mengurutkan pecahan 1/2, 3/4, 2/3 dari terkecil: samakan penyebut ke KPK(2, 3, 4) = 12, menjadi 6/12, 9/12, 8/12 → urutan terkecil ke terbesar adalah 1/2, 2/3, 3/4.",
          "Penjumlahan pecahan: 2/3 + 1/4 = 8/12 + 3/12 = 11/12.",
          "Pengurangan pecahan hingga bentuk paling sederhana: 5/6 − 1/2 = 5/6 − 3/6 = 2/6 = 1/3 (pembilang dan penyebut dibagi 2).",
          "Penjumlahan pecahan campuran: jumlahkan bilangan bulat dengan bilangan bulat, lalu pecahannya disamakan penyebutnya → 2 1/2 + 1 1/3 = (2 + 1) + (3/6 + 2/6) = 3 5/6.",
        ],
        examTip:
          "Jangan pernah menjumlahkan atau mengurangkan penyebutnya secara langsung! Samakan penyebut dengan KPK terlebih dahulu, lalu sederhanakan hasil akhir.",
      },
      {
        chapterNumber: "Bab 4 & 5",
        title: "Keliling dan Luas Daerah Bangun Datar",
        summary:
          "Menguasai rumus dan perhitungan keliling serta luas segitiga, persegi, persegi panjang, segi enam beraturan, layang-layang, trapesium, dan hubungan keliling-luas.",
        keyPoints: [
          "Keliling bangun datar adalah jumlah panjang seluruh sisi luar yang membatasinya. Contoh: keliling taman persegi 36 m → panjang sisi = 36 : 4 = 9 m; keliling segitiga sama sisi 15 cm = 3 × 15 = 45 cm; keliling segi enam beraturan sisi 7 cm = 6 × 7 = 42 cm.",
          "Luas daerah bangun datar adalah ukuran permukaan di dalam batas bangun (satuan cm² atau m²).",
          "Dua bangun dengan keliling sama dapat memiliki luas berbeda! Contoh: persegi panjang 6 cm × 2 cm (K = 16 cm, L = 12 cm²) luasnya lebih kecil daripada persegi 4 cm × 4 cm (K = 16 cm, L = 16 cm²).",
        ],
        table: {
          title: "Tabel Rumus Lengkap Keliling & Luas Bangun Datar (Kemendikbud Bab 4–5)",
          headers: ["Bangun Datar", "Rumus Keliling", "Rumus Luas", "Contoh Soal & Jawaban"],
          rows: [
            ["Persegi (s)", "K = 4 × s", "L = s × s", "s = 11 cm → L = 121 cm²"],
            ["Persegi Panjang (p, l)", "K = 2 × (p + l)", "L = p × l", "p = 12, l = 8 → K = 40 cm"],
            ["Segitiga (a, t)", "K = s₁ + s₂ + s₃", "L = ½ × a × t", "a = 10, t = 6 → L = 30 cm²"],
            ["Segi Enam Beraturan", "K = 6 × s", "—", "s = 7 cm → K = 42 cm"],
            ["Layang-Layang (d₁, d₂)", "K = 2 × (s₁ + s₂)", "L = ½ × d₁ × d₂", "d₁ = 8, d₂ = 12 → L = 48 cm²"],
            ["Trapesium (a, b, t)", "K = jumlah 4 sisi", "L = ½ × (a + b) × t", "a = 6, b = 10, t = 5 → L = 40 cm²"],
          ],
        },
        examTip:
          "Selalu periksa faktor ½ pada rumus luas Segitiga, Layang-Layang, dan Trapesium agar hasil tidak menjadi dua kali lipat.",
      },
    ],
  },
  {
    subjectId: "pai",
    subjectName: "Pendidikan Agama Islam (PAI)",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbud 'PAI dan Budi Pekerti Kelas V' (Bab 1–5) · Surah Al-Ma'un, Asmaulhusna, Adab Berdoa, Berbagi & Puasa Sunah, Fathu Makkah & Haji Wada'",
    chapters: [
      {
        chapterNumber: "Bab 1 & 2",
        title: "Menyayangi Anak Yatim (Surah Al-Ma'un) & 5 Asmaulhusna",
        summary:
          "Memahami kandungan Surah Al-Ma'un (7 ayat), larangan sifat ria, keutamaan menyantuni anak yatim, serta keteladanan lima Asmaulhusna sesuai Bab 1–2 Kemendikbud.",
        keyPoints: [
          "Surah Al-Ma'un merupakan surah ke-107 dalam Al-Qur'an, terdiri atas 7 ayat, dan namanya berarti 'Barang-barang yang berguna'.",
          "Ayat ke-2 Surah Al-Ma'un: فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ (Maka itulah orang yang menghardik anak yatim). Ayat ke-5: الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ (yaitu orang-orang yang lalai terhadap salatnya).",
          "Ria adalah perbuatan beribadah atau bersedekah semata-mata agar dilihat dan dipuji oleh orang lain (dilarang dalam Surah Al-Ma'un ayat 6).",
          "Anak yatim ialah anak yang ditinggal wafat oleh ayahnya sebelum usia balig (sejak kecil). Rasulullah saw. mengumpamakan kedekatan beliau di surga dengan penyantun anak yatim seperti jarak antara jari telunjuk dan jari tengah.",
          "Lima Asmaulhusna Kelas 5: Al-Qawiyyu (Allah Maha Kuat), Al-Qayyum (Allah Maha Berdiri Sendiri/Mandiri — diteladani dengan merapikan tempat tidur dan menyiapkan buku sendiri), Al-Muhyi (Allah Maha Menghidupkan — diteladani dengan merawat serta menyiram tanaman), Al-Mumit (Allah Maha Mematikan setiap makhluk yang bernyawa), dan Al-Ba'its (Allah Maha Membangkitkan seluruh manusia dari alam kubur pada hari kiamat).",
          "Ikhtiar adalah usaha sungguh-sungguh untuk mencapai tujuan; Tawakal adalah berserah diri sepenuhnya kepada keputusan Allah Swt. setelah berusaha dan berdoa.",
        ],
        table: {
          title: "Tabel 5 Asmaulhusna Kelas 5 & Perwujudan Sikap",
          headers: ["Asmaulhusna", "Arti Baku", "Contoh Keteladanan Sehari-hari"],
          rows: [
            ["Al-Qawiyyu", "Allah Maha Kuat", "Menggunakan kekuatan tubuh untuk menolong kebaikan & giat belajar"],
            ["Al-Qayyum", "Allah Maha Berdiri Sendiri", "Mandiri merapikan kamar dan perlengkapan sekolah sendiri"],
            ["Al-Muhyi", "Allah Maha Menghidupkan", "Merawat serta menyiram tanaman dan memelihara hewan"],
            ["Al-Mumit", "Allah Maha Mematikan", "Mempersiapkan bekal amal saleh sebelum ajal tiba"],
            ["Al-Ba'its", "Allah Maha Membangkitkan", "Meyakini hari kebangkitan dan berbuat jujur"],
          ],
        },
        examTip:
          "Bedakan jelas antara Al-Muhyi (Menghidupkan), Al-Mumit (Mematikan), dan Al-Ba'its (Membangkitkan dari kubur).",
      },
      {
        chapterNumber: "Bab 3 & 4",
        title: "Adab Berdoa, Hidup Lapang dengan Berbagi & Puasa Sunah",
        summary:
          "Memahami perintah dan adab berdoa (Q.S. Al-Mu'min/Ghafir: 60), konsep berbagi (zakat, infak, sedekah, hadiah), serta ketentuan puasa sunah.",
        keyPoints: [
          "Dalam Q.S. Al-Mu'min (Ghafir) ayat 60, Allah Swt. memerintahkan hamba-Nya berdoa. Orang yang menyombongkan diri dan enggan berdoa akan masuk neraka Jahanam dalam keadaan hina.",
          "Adab berdoa yang baik: mengawali doa dengan basmalah, hamdalah, dan selawat, menghadap kiblat jika memungkinkan, bersuara lembut, dan yakin doa akan dikabulkan.",
          "Hidup lapang dengan berbagi (Bab 4 Kemendikbud): Zakat fitrah (wajib dikeluarkan pada bulan Ramadan berupa makanan pokok), Infak (mengeluarkan harta di jalan Allah), Sedekah (pemberian sukarela baik harta maupun kebaikan/senyum), dan Hadiah (pemberian sebagai tanda penghargaan atau kasih sayang).",
          "Hukum melaksanakan puasa sunah ialah apabila dikerjakan mendapat pahala dan apabila ditinggalkan tidak berdosa.",
          "Hari yang diharamkan berpuasa bagi umat Islam: Hari Raya Idulfitri (1 Syawal), Hari Raya Iduladha (10 Zulhijah), dan Hari Tasyrik (11, 12, 13 Zulhijah).",
        ],
        table: {
          title: "Tabel Jenis, Waktu, dan Keutamaan Puasa Sunah",
          headers: ["Nama Puasa Sunah", "Waktu Pelaksanaan", "Keutamaan / Keterangan"],
          rows: [
            ["Puasa Arafah", "Tanggal 9 Zulhijah (bagi yang tidak berhaji)", "Menghapus dosa setahun lalu dan setahun akan datang"],
            ["Puasa Syawal", "Enam hari setelah Idulfitri", "Mendapat pahala seperti berpuasa satu tahun penuh"],
            ["Puasa Ayyamul Bidh", "Tanggal 13, 14, dan 15 setiap bulan Hijriah", "Berpahala seperti puasa sepanjang masa"],
            ["Puasa Daud", "Sehari berpuasa, sehari berbuka", "Puasa sunah yang paling utama dan dicintai Allah"],
          ],
        },
        examTip:
          "Pastikan hafal waktu puasa sunah: Arafah = 9 Zulhijah; Syawal = 6 hari di bulan Syawal (pahala setahun penuh); Ayyamul Bidh = 13, 14, 15 Hijriah.",
      },
      {
        chapterNumber: "Bab 5",
        title: "Meneladani Perjuangan Rasulullah saw.: Fathu Makkah & Haji Wada'",
        summary:
          "Mempelajari sejarah, sebab utama, jaminan keamanan, akhlak pemaaf Nabi saat Fathu Makkah (8 H), serta peristiwa dan pesan Khotbah Haji Wada' (10 H).",
        keyPoints: [
          "Fathu Makkah (penaklukan Kota Mekah secara damai) terjadi pada bulan Ramadan tahun 8 Hijriah dengan 10.000 pasukan kaum muslimin.",
          "Sebab utama terjadinya Fathu Makkah ialah kaum kafir Quraisy melanggar isi Perjanjian Hudaibiyah.",
          "Saat memasuki Kota Mekah, Rasulullah saw. memberikan jaminan keamanan kepada penduduk yang tidak melawan, antara lain yang masuk ke Masjidil Haram, menutup pintu rumahnya, atau masuk ke rumah Abu Sufyan.",
          "Akhlak mulia Rasulullah saw. saat Fathu Makkah ialah memaafkan seluruh penduduk Mekah yang dahulu memusuhinya dengan penuh lapang dada tanpa balas dendam.",
          "Haji Wada' (haji perpisahan) dilaksanakan Rasulullah saw. bersama sekitar 100.000 kaum muslimin pada bulan Zulhijah tahun 10 Hijriah.",
          "Wahyu terakhir yang diturunkan saat Haji Wada' di Padang Arafah adalah Q.S. Al-Ma'idah ayat 3 (tentang kesempurnaan agama Islam).",
          "Pesan penting dalam Khotbah Wada': seluruh manusia memiliki kedudukan yang setara di hadapan Allah Swt., kecuali tingkat ketakwaannya; larangan riba dan pertumpahan darah; serta berpegang teguh pada Al-Qur'an dan Sunah Nabi saw.",
        ],
        examTip:
          "Hafalkan pasangan tahun dan ayat: Fathu Makkah = 8 Hijriah (sebab: pelanggaran Hudaibiyah, rumah Abu Sufyan); Haji Wada' = 10 Hijriah (wahyu terakhir: Q.S. Al-Ma'idah ayat 3).",
      },
    ],
  },
  {
    subjectId: "pjok",
    subjectName: "PJOK",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbud 'PJOK Kelas V' · Gerak Dasar Lokomotor-Nonlokomotor-Manipulatif, Kesadaran Gerak, Permainan Invasi/Net & Renang Gaya Bebas",
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Kombinasi Gerak Dasar dalam Permainan Bola Besar & Bola Kecil",
        summary:
          "Membedakan gerak lokomotor, nonlokomotor, dan manipulatif, serta teknik dasar sepak bola dan kasti sesuai Buku Paket Kemendikbud.",
        keyPoints: [
          "Gerak lokomotor adalah gerak berpindah tempat dari satu titik ke titik lain (contoh: berjalan, berlari, melompat). Perbedaan utama berjalan dan berlari terletak pada adanya fase melayang di udara saat berlari.",
          "Melompat adalah gerak menolakkan tubuh ke depan atau ke atas dengan tumpuan satu kaki terkuat (lalu mendarat dengan dua kaki mengeper); sedangkan meloncat menggunakan tumpuan dua kaki secara bersamaan seperti gerakan katak.",
          "Gerak manipulatif adalah gerak memainkan atau mengendalikan suatu alat (contoh: melempar, menangkap, menendang, dan menghentikan bola).",
          "Teknik dasar sepak bola: operan jarak dekat yang akurat memakai kaki bagian dalam; tendangan keras ke arah gawang memakai punggung kaki; menghentikan bola yang menggelinding di tanah memakai telapak kaki atau kaki bagian dalam.",
          "Teknik dasar kasti: operan jarak jauh menggunakan lemparan melambung; sikap menangkap bola melambung tinggi ialah jari-jari kedua telapak tangan menghadap ke atas membentuk corong.",
        ],
        examTip:
          "Jangan tertukar: melompat = tumpuan 1 kaki; meloncat = tumpuan 2 kaki bersamaan. Operan akurat = kaki bagian dalam; tendangan keras = punggung kaki.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Kesadaran Gerak, Strategi Permainan Invasi/Net & Modifikasi Inklusif",
        summary:
          "Memahami kesadaran ruang, usaha, dan hubungan, kategori permainan invasi vs net, strategi menyerang-bertahan, serta prinsip modifikasi permainan yang inklusif.",
        keyPoints: [
          "Kesadaran ruang (spatial awareness): kemampuan mengenali dan memanfaatkan ruang kosong agar tidak bertabrakan serta lintasan gerak (lurus, melengkung, dan zigzag). Lari zigzag melewati kerucut pembatas (cone) melatih kombinasi gerak lokomotor, kelincahan, dan kesadaran ruang.",
          "Kesadaran usaha (effort awareness): kemampuan mengatur besar kecilnya tenaga dan kecepatan gerak (contoh: saat mengoper bola sangat dekat, gunakan tenaga ringan atau lembut).",
          "Kesadaran hubungan (relationship awareness): kemampuan menyesuaikan gerak tubuh dalam bekerja sama dengan rekan setim, mengantisipasi lawan, dan mengendalikan bola.",
          "Kategori permainan: Permainan Invasi (menyerang wilayah lawan, contoh: sepak bola, bola basket, futsal) vs Permainan Net/Jaring (contoh: bola voli, bulu tangkis).",
          "Strategi menyerang (offense): menyebar mencari ruang kosong dan melakukan operan cepat menuju daerah/gawang lawan. Strategi bertahan (defense): menutup ruang gerak lawan dan merebut bola secara sportif. Peraturan berfungsi menjaga ketertiban, keamanan, dan keadilan (fair play).",
          "Modifikasi permainan inklusif: menyesuaikan aturan, alat (misal mengganti bola kulit keras dengan bola plastik atau bola spons ringan), atau ukuran lapangan agar lebih aman, menarik, dan ramah bagi seluruh siswa tanpa membeda-bedakan kemampuan, lalu diuji coba bersama dengan semangat kolaborasi dan komunikasi.",
        ],
        table: {
          title: "Tabel 3 Kesadaran Gerak dan Kategori Permainan PJOK Kelas 5",
          headers: ["Konsep Gerak", "Pengertian Inti", "Contoh Penerapan"],
          rows: [
            ["Kesadaran Ruang", "Memanfaatkan area kosong & arah lintasan", "Mencari ruang kosong; lari zigzag melewati cone"],
            ["Kesadaran Usaha", "Mengatur besar-kecil tenaga & kecepatan", "Memberi tenaga ringan saat operan jarak dekat"],
            ["Kesadaran Hubungan", "Menyesuaikan gerak dengan tim, lawan, & alat", "Kerja sama mengoper dan mengantisipasi lawan"],
            ["Permainan Invasi vs Net", "Menyerang area lawan vs dibatasi jaring", "Invasi: sepak bola, basket; Net: voli, bulu tangkis"],
          ],
        },
        examTip:
          "Ingat: 'inklusif' berarti terbuka dan ramah bagi semua siswa tanpa membeda-bedakan kemampuan.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Aktivitas Air & Dasar Renang Gaya Bebas",
        summary:
          "Menguasai persiapan keselamatan sebelum berenang, posisi tubuh meluncur, cara bernapas, dan gerakan kaki renang gaya bebas.",
        keyPoints: [
          "Hal wajib sebelum masuk ke kolam renang ialah melakukan pemanasan (warming up) untuk meregangkan otot dan mencegah terjadinya kram otot.",
          "Posisi tubuh yang benar saat melakukan gerakan meluncur di air (streamline) adalah kedua lengan lurus rapat ke depan mengapit telinga dengan badan sejajar permukaan air.",
          "Cara menghirup udara saat latihan pernapasan di kolam renang ialah menggunakan mulut ketika kepala berada di atas permukaan air (lalu membuang napas perlahan di dalam air).",
          "Gerakan kaki pada renang gaya bebas dilakukan dengan mengayunkan kedua kaki naik-turun secara bergantian yang bersumber dari pangkal paha (bukan menekuk lutut).",
        ],
        examTip:
          "Pada renang gaya bebas, gerakan tungkai bersumber dari pangkal paha (naik-turun bergantian), dan udara selalu dihirup melalui mulut di atas permukaan air.",
      },
    ],
  },
  {
    subjectId: "senirupa",
    subjectName: "Seni Rupa",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbud 'Seni Rupa Kelas V' & Modul KKG Sidoarjo · Unsur & Prinsip Seni Rupa, Ritme, Proporsi, Komposisi & Teknik Sketsa",
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Unsur-Unsur Seni Rupa, Warna, Gelap Terang & Tekstur",
        summary:
          "Mengenal unsur terkecil seni rupa (titik) hingga bentuk tiga dimensi, warna primer-sekunder, teknik gelap terang, serta tekstur nyata vs tekstur semu.",
        keyPoints: [
          "Titik (bintik) merupakan unsur seni rupa paling kecil yang menjadi awal terbentuknya gambar. Fungsi titik meliputi membentuk garis, membuat pola/hiasan, dan memberi kesan tekstur (bukan menghilangkan bentuk objek).",
          "Garis adalah gabungan titik-titik yang memanjang dan memiliki arah tertentu.",
          "Bidang adalah pertemuan beberapa garis yang membentuk permukaan datar dua dimensi (contoh: segitiga, persegi, lingkaran); sedangkan Bentuk adalah wujud benda tiga dimensi yang memiliki volume atau isi (contoh: kubus, bola, tabung).",
          "Warna Primer (warna dasar yang tidak berasal dari campuran warna lain): Merah, Kuning, dan Biru. Warna Sekunder (campuran dua warna primer): Merah + Kuning = Oranye, Kuning + Biru = Hijau, Merah + Biru = Ungu.",
          "Teknik Gelap Terang (arsiran) digunakan untuk membedakan bagian objek yang terkena cahaya dan bagian yang terbayang sehingga gambar tampak bervolume.",
          "Tekstur adalah nilai raba permukaan benda. Tekstur Nyata terasa kasar/halus saat diraba langsung (kulit buah salak, batu kerikil, amplas). Tekstur Semu tampak kasar di gambar padahal kertasnya tetap halus.",
        ],
        examTip:
          "Bedakan 'Bidang' (2D datar, seperti persegi/segitiga) dengan 'Bentuk' (3D bervolume, seperti kubus/bola), serta 'Tekstur Nyata' vs 'Tekstur Semu'.",
      },
      {
        chapterNumber: "Unit 2",
        title: "Prinsip Kesatuan, Penekanan & Prinsip Ritme (Irama)",
        summary:
          "Memahami prinsip kesatuan (unity), penekanan (emphasis), serta pengelompokan tiga jenis ritme: repetitif, alternatif, dan progresif.",
        keyPoints: [
          "Kesatuan (unity): prinsip seni rupa yang mengatur keterpaduan seluruh unsur sehingga saling melengkapi dan tidak terpisah-pisah.",
          "Penekanan (emphasis): prinsip memberikan warna mencolok atau ukuran berbeda pada satu objek utama agar menjadi pusat perhatian dalam gambar.",
          "Ritme (irama): pengulangan satu atau beberapa unsur seni rupa secara teratur sehingga menciptakan kesan gerak dan membuat karya terlihat hidup (contoh di sekitar: susunan jendela yang berjajar teratur di gedung sekolah atau deretan pohon berjarak rapi).",
          "Tiga jenis ritme: (1) Ritme Repetitif (pengulangan murni bentuk, ukuran, dan warna sama persis seperti barisan tiang pagar), (2) Ritme Alternatif (pengulangan bergantian/selang-seling seperti pola papan catur hitam-putih), dan (3) Ritme Progresif (pengulangan disertai perubahan ukuran atau warna secara bertahap, misal dari kecil ke besar).",
        ],
        table: {
          title: "Tabel Tiga Jenis Prinsip Ritme (Irama)",
          headers: ["Jenis Ritme", "Pola Pengulangan", "Contoh Konkret"],
          rows: [
            ["Repetitif (Murni)", "Bentuk, ukuran, dan warna sama persis secara teratur", "Barisan tiang pagar atau deretan jendela sekolah"],
            ["Alternatif", "Dua unsur atau warna disusun bergantian (selang-seling)", "Pola papan catur hitam-putih"],
            ["Progresif", "Ukuran atau warna berubah secara bertahap (gradasi)", "Lingkaran dari ukuran kecil ke besar bertahap"],
          ],
        },
        examTip:
          "Kenali kata kunci jenis ritme: sama persis = Repetitif; selang-seling/papan catur = Alternatif; bertahap dari kecil ke besar = Progresif.",
      },
      {
        chapterNumber: "Unit 3 & 4 (Modul) / Unit 7–8 (Kemendikbud)",
        title: "Proporsi, Komposisi & Langkah Menggambar Sketsa",
        summary:
          "Memahami proporsi ideal (termasuk Rasio Emas), jenis-jenis komposisi (simetris, asimetris, sentral), serta langkah menggambar sketsa dan gradasi.",
        keyPoints: [
          "Proporsi adalah perbandingan ukuran antara satu bagian dan bagian lainnya pada sebuah gambar agar tampak pas, wajar, dan serasi (contoh: ukuran pohon lebih tinggi daripada bunga di bawahnya; sosok manusia akan janggal jika kepalanya jauh lebih besar daripada badannya).",
          "Perbandingan proporsi ideal (± 1,618) yang sering diterapkan pada karya seni dan arsitektur indah seperti Taj Mahal dikenal sebagai Rasio Emas (Golden Ratio).",
          "Komposisi adalah cara menyusun, mengatur, dan menata berbagai unsur atau objek pada bidang gambar agar terlihat rapi dan seimbang.",
          "Tiga jenis komposisi: (1) Komposisi Simetris (objek sisi kiri dan kanan sama persis bentuk, ukuran, dan jaraknya seperti cermin), (2) Komposisi Asimetris (objek sisi kiri dan kanan berbeda bentuk/ukuran tetapi ditata jarak serta warnanya agar tetap seimbang), dan (3) Komposisi Sentral/Terpusat (pusat perhatian objek utama tepat di tengah bidang gambar).",
          "Langkah menggambar yang tepat: (1) melakukan pengamatan perbandingan ukuran asli benda, (2) membuat sketsa awal dengan goresan pensil tipis agar mudah dihapus jika ada kesalahan proporsi, dan (3) memberi pewarnaan atau gradasi (perubahan warna secara bertahap dari gelap ke terang atau sebaliknya).",
        ],
        examTip:
          "Ingat: Proporsi = perbandingan ukuran antarbagian; Komposisi = penataan letak objek di bidang gambar; Sketsa awal selalu digores tipis!",
      },
    ],
  },
];

export function getStudyModuleBySubjectId(id: string): SubjectStudyModule | undefined {
  return STUDY_MODULES.find((m) => m.subjectId === id);
}
