import type { SubjectStudyModule } from "./studyMaterials";

export const EXTRA_STUDY_MODULES: SubjectStudyModule[] = [
  // 11. SENI MUSIK
  {
    subjectId: "senimusik",
    subjectName: "Seni Musik",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Seni Musik Kelas V (Unit 1–3) & Modul KKG Sidoarjo · Suara Manusia, Alat Musik, Notasi & Teknik Vokal",
    officialReferences: [
      "Buku Panduan Guru Seni Musik untuk SD/MI Kelas V (Dani Nur Saputra & Jefry Ardyantama Putra, Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pendamping Seni Budaya & Prakarya KKG SD Kabupaten Sidoarjo & Latihan Asesmen Pusmendik (pusmendik.kemdikbud.go.id)",
      "Kumpulan Lagu Wajib Nasional & Lagu Daerah Jawa Timur (Kemendikdasmen / Portal Rumah Pendidikan)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Jenis Suara Manusia & Klasifikasi Bunyi Alat Musik",
        summary:
          "Memahami pembagian wilayah suara (ambitus) manusia serta pengelompokan alat musik berdasarkan fungsi dan cara memainkannya.",
        keyPoints: [
          "Wilayah suara anak-anak sebelum masa pubertas dibagi menjadi dua kelompok utama, yaitu suara tinggi anak dan suara rendah anak.",
          "Suara wanita dewasa terbagi menjadi 3: Sopran (tinggi), Mezosopran (sedang), dan Alto (rendah). Suara pria dewasa terbagi menjadi 3: Tenor (tinggi), Bariton (sedang), dan Bas (rendah).",
          "Berdasarkan fungsinya dalam lagu: alat musik Melodis menghasilkan rangkaian nada (pianika, rekorder, suling); alat musik Harmonis memainkan akor pengiring (gitar, piano); alat musik Ritmis mengatur tempo/ketukan tanpa nada pasti (tamborin, kendang, tifa, triangle).",
          "Berdasarkan cara membunyikannya: dipetik (sasando, gitar), digesek (biola, rebab), ditiup (suling bambu Jawa Barat, rekorder), dan dipukul (saron, bonang gamelan Jawa Timur, kendang).",
        ],
        table: {
          title: "Tabel Klasifikasi Suara Manusia & Fungsi Alat Musik",
          headers: ["Kategori", "Tingkat Tinggi / Jenis", "Contoh Baku"],
          rows: [
            ["Suara Wanita", "Tinggi / Sedang / Rendah", "Sopran / Mezosopran / Alto"],
            ["Suara Pria", "Tinggi / Sedang / Rendah", "Tenor / Bariton / Bas"],
            ["Alat Musik Melodis", "Menghasilkan melodi nada", "Pianika, rekorder, suling, biola"],
            ["Alat Musik Harmonis", "Memainkan akor pengiring", "Piano, gitar, organ, akordeon"],
            ["Alat Musik Ritmis", "Menjaga ketukan & tempo", "Tamborin, kendang, tifa, marakas"],
          ],
        },
        examTip:
          "Ingat pasangan suara tertinggi: wanita = Sopran, pria = Tenor. Alat musik ritmis tidak membunyikan nada do-re-mi, sedangkan melodis & harmonis bernada.",
      },
      {
        chapterNumber: "Unit 2",
        title: "Notasi Angka, Paranada, Kunci G & Tangga Nada Diatonis",
        summary:
          "Menguasai literasi simbol musik berupa notasi angka, garis paranada, nilai ketukan notasi balok, serta tangga nada diatonis mayor dan minor.",
        keyPoints: [
          "Notasi angka memakai angka 1 sampai 7 (1=do, 2=re, 3=mi, 4=fa, 5=sol, 6=la, 7=si). Titik di atas angka menandakan nada satu oktaf lebih tinggi; titik di bawah angka berarti satu oktaf lebih rendah.",
          "Paranada (staff) terdiri atas 5 garis sejajar dan 4 spasi tempat menuliskan not balok. Kunci G (Treble Clef) ditulis mulai dari garis kedua paranada untuk menetapkan letak nada G.",
          "Notasi balok bersifat mutlak dan menjadi standar internasional karena setiap simbol menunjukkan letak tinggi nada dan panjang ketukan secara pasti.",
          "Nilai ketukan not balok pada birama 4/4: Not Penuh = 4 ketukan, Not Setengah = 2 ketukan, Not Seperempat = 1 ketukan, dan Not Seperdelapan = 1/2 ketukan.",
          "Tangga nada Diatonis Mayor berjarak interval 1 - 1 - 1/2 - 1 - 1 - 1 - 1/2 (berkarakter gembira & bersemangat, contoh: Garuda Pancasila). Tangga nada Diatonis Minor berkarakter khidmat/syahdu (contoh: Mengheningkan Cipta).",
        ],
        table: {
          title: "Tabel Nilai Ketukan Notasi Balok (Birama 4/4) & Notasi Angka",
          headers: ["Nama Not Balok", "Nilai Ketukan", "Kesetaraan Notasi Angka"],
          rows: [
            ["Not Penuh (Whole)", "4 ketukan", "Angka diikuti 3 titik (contoh: 5 . . .)"],
            ["Not Setengah (Half)", "2 ketukan", "Angka diikuti 1 titik (contoh: 5 .)"],
            ["Not Seperempat (Quarter)", "1 ketukan", "1 angka berdiri sendiri (contoh: 5)"],
            ["Not Seperdelapan (Eighth)", "1/2 ketukan", "2 angka di bawah 1 garis bendera atas"],
          ],
        },
        examTip:
          "Hitung jumlah garis paranada selalu dari BAWAH ke ATAS (5 garis, 4 spasi). Kunci G dimulai di garis ke-2.",
      },
      {
        chapterNumber: "Unit 3",
        title: "Organ Penghasil Suara, Teknik Vokal & Lagu Daerah Jawa Timur",
        summary:
          "Mempelajari organ tubuh penghasil suara, teknik bernyanyi yang benar, tanda dinamika, serta apresiasi lagu wajib dan lagu daerah Jawa Timur.",
        keyPoints: [
          "Tiga organ penghasil suara manusia: (1) Paru-paru & diafragma sebagai sumber tenaga udara (generator); (2) Pita suara di laring sebagai penggetar bunyi (vibrator); (3) Rongga mulut, tenggorokan, & hidung sebagai pemantul gema (resonator).",
          "Teknik vokal baku: sikap tubuh tegap tetapi rileks; memakai pernapasan diafragma agar napas panjang dan suara stabil; artikulasi (kejelasan pengucapan suku kata lirik); intonasi (ketepatan membidik nada agar tidak fals); serta phrasing (pemenggalan kalimat lagu saat bernapas).",
          "Tanda dinamika 'f' (forte) berarti dinyanyikan dengan suara kuat dan lantang tegas; 'p' (piano) berarti lembut/pelan.",
          "Contoh lagu daerah Jawa Timur yang wajib dikenal siswa Sidoarjo: 'Rek Ayo Rek', 'Tanjung Perak', dan 'Tanduk Majeng'.",
        ],
        table: {
          title: "Tabel Organ Suara & Istilah Teknik Bernyanyi",
          headers: ["Istilah Vokal", "Bagian / Fungsi Utama", "Penerapan saat Bernyanyi"],
          rows: [
            ["Generator", "Paru-paru & otot diafragma", "Mengalirkan tenaga udara teratur"],
            ["Vibrator", "Pita suara di dalam laring", "Bergetar menghasilkan bunyi vokal"],
            ["Resonator", "Rongga mulut, hidung, tenggorokan", "Memperbesar gema & merdu suara"],
            ["Artikulasi & Intonasi", "Kejelasan huruf & ketepatan nada", "Lirik jelas dan tidak sumbang (fals)"],
            ["Phrasing", "Pemenggalan kalimat lagu", "Mengambil napas sesuai makna lirik"],
          ],
        },
        examTip:
          "Jangan tertukar: pernapasan terbaik untuk bernyanyi adalah PERNAFASAN DIAFRAGMA, bukan pernapasan bahu atau dada dangkal.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–4",
        topic: "Bacaan Paduan Suara SDN Sidoarjo & Fungsi Instrumen",
        keyRule: "Pernapasan diafragma, pianika = melodis, tamborin = ritmis, 'Rek Ayo Rek' dari Jawa Timur.",
      },
      {
        questionRange: "Soal 5–8",
        topic: "Klasifikasi Jenis Suara Manusia (Anak, Wanita, Pria)",
        keyRule: "Anak: tinggi & rendah. Wanita: sopran, mezosopran, alto. Pria: tenor, bariton, bas.",
      },
      {
        questionRange: "Soal 9–11",
        topic: "Cara Membunyikan & Fungsi Alat Musik Nusantara/Modern",
        keyRule: "Biola digesek; suling ditiup; gitar & piano harmonis pengiring akor.",
      },
      {
        questionRange: "Soal 12–16",
        topic: "Notasi Angka, Paranada & Nilai Ketukan Notasi Balok",
        keyRule: "5=sol; titik di atas=oktaf tinggi; paranada 5 garis 4 spasi; not penuh=4, setengah=2 ketuk.",
      },
      {
        questionRange: "Soal 17–20",
        topic: "Kunci G, Tangga Nada Diatonis Mayor-Minor & Sifat Not Balok",
        keyRule: "Mayor interval 1-1-1/2-1-1-1-1/2; Minor syahdu (Mengheningkan Cipta); not balok standar internasional.",
      },
      {
        questionRange: "Soal 21–30",
        topic: "Organ Suara, Teknik Vokal, Dinamika & Lagu Jatim",
        keyRule: "Paru-paru=generator, pita suara=vibrator, rongga mulut/hidung=resonator; forte=kuat; Tanjung Perak Jatim.",
      },
    ],
    antiMisconceptionTips: [
      "Angklung (Jawa Barat) dibunyikan dengan cara DIGOYANGKAN (digetarkan), sedangkan saron dan bonang gamelan dibunyikan dengan cara DIPUKUL.",
      "Artikulasi adalah kejelasan pengucapan kata/huruf saat bernyanyi, sedangkan intonasi adalah ketepatan tinggi-rendah nada agar tidak fals.",
    ],
  },

  // 12. SENI TARI
  {
    subjectId: "senitari",
    subjectName: "Seni Tari",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Seni Tari Kelas V (Unit 1–2) & Budaya Sidoarjo · Unsur Pendukung, Desain Kelompok, Pola Lantai & Tari Banjar Kemuning",
    officialReferences: [
      "Buku Panduan Guru Seni Tari untuk SD/MI Kelas V (Imma Fretisari & Ayu Ridho Saraswati, Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pendamping Seni Tari KKG SD Kabupaten Sidoarjo & Latihan Asesmen Pusmendik (pusmendik.kemdikbud.go.id)",
      "Dokumentasi Budaya Khas Sidoarjo: Tari Banjar Kemuning Desa Banjar Kemuning, Kecamatan Sedati (Disdikbud Kab. Sidoarjo)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Unsur Utama & Unsur Pendukung Tari Tradisi Nusantara",
        summary:
          "Mempelajari 3 unsur utama tari (wiraga, wirama, wirasa) serta 4 unsur pendukung pementasan (musik iringan, properti, tata rias, dan tata busana).",
        keyPoints: [
          "Tiga unsur utama seni tari: Wiraga (keterampilan gerak tubuh), Wirama (kesesuaian gerak dengan irama/tempo musik), dan Wirasa (penghayatan perasaan/ekspresi penari).",
          "Musik iringan tari berfungsi mengatur tempo, memberi ritme, dan membangun suasana. Musik Internal berasal dari tubuh penari (tepuk tangan, tepuk dada, hentakan kaki, nyanyian seperti pada Tari Saman); Musik Eksternal berasal dari instrumen luar (gamelan, kendang).",
          "Properti tari adalah perlengkapan yang dipegang dan dimainkan penari saat menari (selendang/sampur, kipas, piring, payung, tombak). Busana (kostum) tari SD harus estetik, mencerminkan tema budaya, dan nyaman agar tidak menghambat gerak.",
          "Tata rias wajah berfungsi memperkuat karakter tokoh dan memperjelas ekspresi penari agar tampak jelas oleh penonton dari jarak jauh.",
        ],
        table: {
          title: "Tabel Unsur Utama dan Unsur Pendukung Tari Tradisi",
          headers: ["Unsur Tari", "Jenis / Komponen", "Fungsi dalam Pementasan"],
          rows: [
            ["Unsur Utama", "Wiraga, Wirama, Wirasa", "Gerak tubuh, ketepatan irama, dan penghayatan rasa"],
            ["Musik Internal", "Tepuk tangan, dada, vokal penari", "Mengiringi tari langsung dari tubuh (contoh: Tari Saman)"],
            ["Musik Eksternal", "Gamelan, kendang, rekaman", "Mengatur tempo & suasana lewat alat musik luar"],
            ["Properti Tari", "Sampur, kipas, piring, gongseng", "Memperkuat cerita, karakter, dan dinamika gerak"],
            ["Rias & Busana", "Makeup karakter & kostum tari", "Memperjelas ekspresi & keindahan identitas budaya"],
          ],
        },
        examTip:
          "Bedakan dengan tepat: kostum/baju yang dikenakan adalah TATA BUSANA, sedangkan benda yang dipegang/dimainkan (sampur, kipas, piring) adalah PROPERTI TARI.",
      },
      {
        chapterNumber: "Unit 2",
        title: "Desain Kelompok, Pola Lantai & Level Gerak Tari",
        summary:
          "Menguasai penataan formasi dan kekompakan gerak tari berkelompok serta garis perpindahan penari di atas panggung.",
        keyPoints: [
          "Desain Kelompok mengatur posisi dan waktu gerak antarpenari: (1) Serempak (Unison): semua penari bergerak dengan bentuk dan hitungan yang persis sama secara bersamaan sehingga tampak teratur, kompak, dan megah; (2) Berimbang (Balanced): jumlah/bobot visual penari kanan dan kiri seimbang; (3) Selang-seling/Bergantian (Alternate/Canon): gerak dilakukan susul-menyusul antarkelompok agar bervariasi.",
          "Pola lantai adalah garis imajiner di lantai panggung yang dilalui formasi penari: pola garis lurus (horizontal berjajar ke samping, vertikal ke belakang, diagonal menyudut) dan pola garis lengkung (lingkaran, angka delapan) yang berkesan lembut dan menyatu.",
          "Level gerak tari adalah ketinggian posisi tubuh penari: level rendah (duduk bersimpuh/jongkok), level sedang (berdiri biasa), dan level tinggi (melompat/jinjit diangkat).",
          "Tahap awal menyusun karya tari kelompok adalah eksplorasi gerak (mencoba berbagai kemungkinan gerak kepala, tangan, kaki) untuk melatih gotong royong, disiplin, dan kekompakan.",
        ],
        table: {
          title: "Tabel Desain Kelompok & Pola Lantai dalam Seni Tari",
          headers: ["Konsep Penataan", "Ciri Khas Visual", "Kesan yang Ditimbulkan"],
          rows: [
            ["Serempak (Unison)", "Gerakan sama persis & waktu bersamaan", "Teratur, kompak, dan megah"],
            ["Berimbang (Balanced)", "Sisi kanan-kiri seimbang proporsional", "Harmonis dan tenang di panggung"],
            ["Selang-seling (Canon)", "Gerakan susul-menyusul bergantian", "Dinamis, hidup, tidak monoton"],
            ["Pola Lantai Lurus", "Horizontal, vertikal, maupun diagonal", "Tegas, kokoh, dan terarah"],
            ["Pola Lantai Lengkung", "Lingkaran, busur, atau angka delapan", "Lembut, akrab, dan menyatu"],
          ],
        },
        examTip:
          "Unison = Serempak bersamaan; Alternate/Canon = Bergantian susul-menyusul; Balanced = Seimbang kanan-kiri.",
      },
      {
        chapterNumber: "Unit 3",
        title: "Apresiasi Tari Khas Sidoarjo (Banjar Kemuning) & Jawa Timur",
        summary:
          "Mengenal kekayaan tari kreasi khas Kabupaten Sidoarjo, tari tradisi Jawa Timur, dan tari Nusantara dalam Buku Paket Kemendikbud.",
        keyPoints: [
          "Tari Banjar Kemuning berasal dari Desa Banjar Kemuning, Kecamatan Sedati, Kabupaten Sidoarjo; diciptakan oleh Agustinus Heri Sugianto tahun 1999.",
          "Tari Banjar Kemuning menggambarkan ketegaran, kerja keras, dan doa tulus para istri nelayan pesisir yang menunggu suaminya melaut. Properti utamanya adalah sampur (selendang) dengan busana cerah kuning dan biru.",
          "Tari Remo berasal dari Jawa Timur, menggambarkan jiwa kepahlawanan dengan properti khas lonceng kecil di pergelangan kaki yang disebut gongseng.",
          "Tari Jejer Gandrung berasal dari Banyuwangi (Jawa Timur) menggunakan kipas & selendang; Tari Piring dari Sumatra Barat; Tari Jepin Selendang memakai selendang; Tari Pendet dan Kecak dari Bali.",
        ],
        table: {
          title: "Tabel Ragam Tari Tradisi Sidoarjo, Jawa Timur & Nusantara",
          headers: ["Nama Tari", "Daerah Asal", "Ciri Khas / Properti Utama"],
          rows: [
            ["Tari Banjar Kemuning", "Sedati, Kab. Sidoarjo", "Properti sampur; makna ketegaran istri nelayan"],
            ["Tari Remo", "Jawa Timur", "Properti gongseng (lonceng kaki) & sampur"],
            ["Tari Jejer Gandrung", "Banyuwangi, Jawa Timur", "Properti kipas dan selendang"],
            ["Tari Piring", "Sumatra Barat", "Properti piring keramik yang diayun lincah"],
            ["Tari Jepin Selendang", "Nusantara (Buku Paket)", "Properti kain selendang penegas gerak tangan"],
          ],
        },
        examTip:
          "Siswa Sidoarjo wajib ingat: Tari Banjar Kemuning berasal dari Kec. Sedati, Kab. Sidoarjo, pencipta Agustinus Heri Sugianto (1999), properti sampur, busana kuning-biru.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–4",
        topic: "Tari Banjar Kemuning Khas Kabupaten Sidoarjo",
        keyRule: "Asal Desa Banjar Kemuning Kec. Sedati Sidoarjo; ciptaan Agustinus Heri Sugianto (1999); properti sampur.",
      },
      {
        questionRange: "Soal 5–12",
        topic: "Unsur Utama (Wiraga-Wirama-Wirasa) & Pendukung Tari",
        keyRule: "Musik internal (tubuh/Saman) vs eksternal (gamelan); rias perjelas ekspresi; busana nyaman.",
      },
      {
        questionRange: "Soal 13–15",
        topic: "Penghayatan Wirasa, Tari Remo (Gongseng) & Tari Nusantara",
        keyRule: "Wirasa = penghayatan perasaan; Tari Remo pakai gongseng di kaki; Tari Piring dari Sumatra Barat.",
      },
      {
        questionRange: "Soal 16–20",
        topic: "Desain Kelompok (Unison, Balanced, Canon) & Pola Lantai",
        keyRule: "Unison = serempak; Canon = bergantian; Balanced = seimbang; berjajar ke samping = horizontal.",
      },
      {
        questionRange: "Soal 21–24",
        topic: "Variasi Pola Lantai & Tari Jejer Gandrung Banyuwangi",
        keyRule: "Diagonal = menyudut; Lingkaran = lembut menyatu; Unison = kompak megah; Jejer Gandrung = Banyuwangi.",
      },
      {
        questionRange: "Soal 25–30",
        topic: "Level Gerak, Jepin Selendang, Eksplorasi & Busana Pesisir",
        keyRule: "Duduk bersimpuh = level rendah; tahap awal = eksplorasi gerak; Banjar Kemuning busana kuning-biru.",
      },
    ],
    antiMisconceptionTips: [
      "Tari Saman (Aceh) menggunakan musik INTERNAL murni dari tepuk dada, tangan, dan suara penari tanpa alat musik gamelan.",
      "Gongseng (lonceng kecil) pada Tari Remo dipasang di pergelangan kaki penari, bukan dipegang di tangan seperti sampur atau kipas.",
    ],
  },

  // 13. SENI TEATER
  {
    subjectId: "seniteater",
    subjectName: "Seni Teater",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Seni Teater Kelas V (Unit 1–2) & Modul KKG Sidoarjo · Olah Tubuh, Permainan Peran, Improvisasi & Naskah Drama",
    officialReferences: [
      "Buku Panduan Guru Seni Teater untuk SD/MI Kelas V (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pendamping Pembelajaran Seni Teater KKG SD Kabupaten Sidoarjo & Pusmendik Kemendikdasmen",
      "Pedoman Apresiasi Seni Pertunjukan Tradisional Jawa Timur (Ludruk & Teater Anak SD)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Bermain Itu Menyenangkan (Olah Tubuh, Vokal & Aturan Main)",
        summary:
          "Mengenali potensi tubuh, ekspresi mimik, olah suara, konsentrasi, serta ketaatan terhadap aturan main dalam permainan teater dan tradisional.",
        keyPoints: [
          "Tujuan utama Seni Teater SD Kelas 5 adalah menumbuhkan rasa percaya diri tampil di depan umum, empati terhadap karakter, dan kerja sama tim.",
          "Aktivitas dasar Unit 1: (1) Cermin Ajaib: berpasangan menirukan mimik wajah & gerakan teman untuk melatih konsentrasi; (2) Kelompok Binatang: menirukan gerak dan suara hewan untuk melatih olah tubuh & vokal; (3) Ular-ularan & Modifikasi Permainan Tradisional: melatih koordinasi gerak, kesadaran ruang, dan ketaatan aturan.",
          "Sebelum latihan olah tubuh berat, pemain wajib melakukan peregangan ringan agar otot lentur dan terhindar dari cedera.",
          "Mimik adalah perubahan raut wajah penunjang emosi; Pantomim adalah seni pertunjukan gerak tubuh & mimik wajah tanpa mengucapkan kata-kata (bisu).",
        ],
        table: {
          title: "Tabel Aktivitas Latihan Dasar Seni Teater Kelas 5 SD",
          headers: ["Nama Latihan", "Bentuk Aktivitas", "Kemampuan yang Dilatih"],
          rows: [
            ["Cermin Ajaib", "Menirukan persis gerak & mimik pasangan", "Konsentrasi tinggi & kepekaan pengamatan"],
            ["Kelompok Binatang", "Menirukan gerak dan suara beragam hewan", "Olah tubuh & kepekaan vokal dasar"],
            ["Satu Benda Beribu Sikap", "Mengubah fungsi benda nyata lewat khayalan", "Imajinasi kreatif & spontanitas gerak"],
            ["Benda Ajaib", "Memperlakukan benda kosong seolah berat/panas", "Penghayatan gerak terhadap rangsangan"],
          ],
        },
        examTip:
          "Ingat fungsi latihan: 'Cermin Ajaib' melatih konsentrasi & meniru gerak; 'Satu Benda Beribu Sikap' melatih imajinasi kreatif.",
      },
      {
        chapterNumber: "Unit 2",
        title: "Bermain Peran, Proyeksi Suara, Blocking & Improvisasi Kelompok",
        summary:
          "Mempelajari teknik dasar berakting di atas pentas, proyeksi suara yang jelas, penataan ruang panggung, serta improvisasi kelompok yang santun.",
        keyPoints: [
          "Reka Adegan adalah latihan cepat menampilkan situasi rekaan dengan ekspresi emosi tertentu (marah, sedih, gembira, terkejut).",
          "Dalam olah vokal di panggung: Artikulasi adalah kejelasan pengucapan setiap kata; Proyeksi & Intonasi mengatur tenaga serta tinggi-rendah suara agar terdengar hingga penonton barisan belakang.",
          "Improvisasi adalah kemampuan menciptakan dialog dan aksi secara spontan tanpa menghafal naskah. Saat berimprovisasi kelompok, pemain harus mendengarkan teman bicara, merespons santun, dan tidak panik bila lupa dialog.",
          "Blocking adalah pengaturan posisi dan perpindahan pemain di panggung agar rapi dan tidak saling menutupi. Hindari berdiri membelakangi penonton sepenuhnya secara terus-menerus.",
        ],
        table: {
          title: "Tabel Teknik Pentas & Penokohan dalam Drama",
          headers: ["Istilah Teater", "Pengertian Baku", "Penerapan di Panggung"],
          rows: [
            ["Blocking", "Pengaturan posisi & perpindahan pemain", "Menghadap/serong ke penonton, tidak saling tutup"],
            ["Improvisasi", "Dialog/gerak spontan tanpa hafalan teks", "Menambal lupa dialog dengan tetap sesuai alur"],
            ["Proyeksi & Artikulasi", "Jangkauan suara & kejelasan pengucapan", "Suara tetap terdengar jelas hingga kursi belakang"],
            ["Properti & Sutradara", "Benda pelengkap pentas & pemimpin latihan", "Meja/tongkat dipakai tokoh; sutradara atur lakon"],
          ],
        },
        examTip:
          "Jika teman di panggung berbicara saat improvisasi, jangan dipotong — dengarkan baik-baik lalu tanggapi secara santun agar cerita mengalir.",
      },
      {
        chapterNumber: "Unit 3",
        title: "Unsur Naskah Drama, Peran Tokoh & Teater Tradisi Jawa Timur",
        summary:
          "Mengenal jenis-jenis watak tokoh drama, bagian struktur naskah pementasan, serta apresiasi teater tradisional Jawa Timur.",
        keyPoints: [
          "Pembagian tokoh menurut wataknya: Protagonis (tokoh utama berwatak baik), Antagonis (tokoh penentang pemicu konflik), dan Tritagonis (tokoh penengah yang bijak mendamaikan).",
          "Bagian struktur naskah teater: Prolog (kata pengantar pembuka sebelum adegan pertama), Dialog (percakapan antar tokoh), Monolog (percakapan seorang diri di panggung), Epilog (penutup berisi simpulan/pesan moral), dan Kramagung (petunjuk laku/gerakan di dalam tanda kurung).",
          "Teater tradisional populer khas Jawa Timur yang dibuka dengan Tari Remo dan diiringi gamelan adalah Ludruk.",
          "Apresiasi terbaik saat menonton pementasan teman adalah menyimak dengan tertib dan memberi tepuk tangan penyemangat di akhir pertunjukan.",
        ],
        table: {
          title: "Tabel Struktur Bagian Naskah & Jenis Peran Tokoh",
          headers: ["Unsur Drama", "Jenis / Bagian", "Peran / Fungsi Utama"],
          rows: [
            ["Tokoh Protagonis", "Pemeran utama berwatak baik", "Menggerakkan nilai kebaikan dalam lakon"],
            ["Tokoh Antagonis", "Pemeran penentang tokoh utama", "Menciptakan konflik agar alur cerita hidup"],
            ["Tokoh Tritagonis", "Pemeran penengah yang bijak", "Membantu mendamaikan konflik antartokoh"],
            ["Prolog / Epilog", "Pembuka / Penutup pementasan", "Mengantar awal cerita / memberi pesan moral akhir"],
            ["Monolog / Kramagung", "Bicara sendiri / Petunjuk laku", "Ungkap isi hati 1 tokoh / arahan gerak di kurung"],
          ],
        },
        examTip:
          "Prolog = Awal (Pembuka); Monolog = Mono/Satu orang berbicara sendiri; Epilog = Akhir (Penutup); Kramagung = petunjuk gerak dalam tanda kurung.",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–5",
        topic: "Bacaan Cermin Ajaib, Satu Benda Beribu Sikap & Tujuan Teater",
        keyRule: "Cermin Ajaib = konsentrasi & meniru; Satu Benda = imajinasi; artikulasi jelas; percaya diri & empati.",
      },
      {
        questionRange: "Soal 6–10",
        topic: "Kelompok Binatang, Modifikasi Permainan, Mimik & Pantomim",
        keyRule: "Kelompok Binatang latih tubuh & vokal; ular-ularan latih koordinasi aturan; pantomim tanpa kata.",
      },
      {
        questionRange: "Soal 11–15",
        topic: "Peregangan, Proyeksi Suara, Reka Adegan & Improvisasi",
        keyRule: "Peregangan cegah cedera; proyeksi suara capai penonton belakang; improvisasi harus saling mendengarkan.",
      },
      {
        questionRange: "Soal 16–20",
        topic: "Blocking Panggung, Benda Ajaib, Properti & Tugas Sutradara",
        keyRule: "Blocking = tata posisi (jangan membelakangi penonton); properti = benda pentas; sutradara pemimpin lakon.",
      },
      {
        questionRange: "Soal 21–25",
        topic: "Peran Tokoh (Protagonis, Antagonis, Tritagonis), Prolog & Monolog",
        keyRule: "Protagonis baik, Antagonis penentang, Tritagonis penengah; Prolog pembuka; Monolog bicara seorang diri.",
      },
      {
        questionRange: "Soal 26–30",
        topic: "Epilog, Kramagung, Ludruk Jawa Timur & Sikap Apresiasi",
        keyRule: "Epilog penutup moral; Kramagung petunjuk laku dalam kurung; Ludruk khas Jawa Timur.",
      },
    ],
    antiMisconceptionTips: [
      "Monolog tetap terjadi di atas panggung dengan satu orang berbicara sendiri, sedangkan Pantomim sama sekali tidak mengucapkan dialog suara (hanya gerak dan mimik).",
      "Kramagung adalah petunjuk akting/gerakan yang ditulis di dalam tanda kurung pada naskah drama dan tidak dibaca keras oleh aktor.",
    ],
  },

  // 14. KODING & KECERDASAN ARTIFISIAL
  {
    subjectId: "koding",
    subjectName: "Koding & KA",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Panduan Kemendikdasmen Koding dan Kecerdasan Artifisial Kelas V SD Fase C & Modul KKG Sidoarjo · Berpikir Komputasional, Blok Visual, AI & Etika Digital",
    officialReferences: [
      "Buku Panduan Guru & Modul Ajar Koding dan Kecerdasan Artifisial SD Kelas V Fase C (Kemendikdasmen / SIBI: buku.kemdikbud.go.id)",
      "Modul Penguatan Literasi Digital & Berpikir Komputasional KKG SD Kabupaten Sidoarjo",
      "Portal Ruang Murid & Asesmen Literasi Digital Pusmendik (pusmendik.kemdikbud.go.id)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Perangkat Digital & 4 Pilar Berpikir Komputasional",
        summary:
          "Membedakan perangkat digital dan analog, mengenal sistem bilangan biner komputer, serta menerapkan 4 pilar berpikir komputasional secara unplugged maupun dengan perangkat.",
        keyPoints: [
          "Perangkat teknologi digital mengolah data secara elektronik (contoh: laptop, tablet belajar, jam pintar/smartwatch), berbeda dengan alat analog tradisional (jam pasir, papan kapur, timbangan dacin, kompas jarum).",
          "Bahasa dasar komputer menggunakan sistem bilangan Biner yang hanya terdiri atas kombinasi dua angka: 0 dan 1.",
          "Empat pilar Berpikir Komputasional (Computational Thinking): (1) Dekomposisi: memecah masalah besar menjadi bagian kecil yang mudah dikelola; (2) Pengenalan Pola: menemukan kesamaan ciri atau kejadian berulang; (3) Abstraksi: menyaring informasi inti dan mengabaikan detail tidak penting; (4) Algoritma: menyusun langkah-langkah logis yang urut dari awal hingga selesai.",
          "Berpikir komputasional dapat dilatih tanpa komputer (metode unplugged), misalnya menulis urutan langkah memasak atau menyortir sampah sekolah secara runtut dan logis.",
        ],
        table: {
          title: "Tabel 4 Pilar Berpikir Komputasional (Computational Thinking)",
          headers: ["Pilar", "Pengertian Baku", "Contoh Penerapan Kelas 5 SD"],
          rows: [
            ["Dekomposisi", "Memecah masalah besar jadi bagian kecil", "Membagi proyek pemilah sampah jadi 3 tugas"],
            ["Pengenalan Pola", "Mengamati kesamaan ciri berulang", "Mengelompokkan sampah daun tiap hari Senin"],
            ["Abstraksi", "Fokus pada inti & abaikan detail tak perlu", "Cukup cek bahan sampah, abaikan warna bungkus"],
            ["Algoritma", "Urutan instruksi logis langkah demi langkah", "Langkah berurutan membuat nasi goreng / program"],
          ],
        },
        examTip:
          "Hafal cepat 4 pilar: DEkomposisi = dipecah kecil; POla = cari kesamaan; ABstraksi = ambil intinya; ALgoritma = urutan langkah runtut.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Dasar Pemrograman Visual (Blok Kode), Perulangan & Debugging",
        summary:
          "Mengenal elemen pemrograman blok visual untuk anak (seperti Scratch), logika urutan, perulangan, percabangan kondisi, serta perbaikan kesalahan kode.",
        keyPoints: [
          "Elemen koding visual anak: Sprite (karakter/objek yang digerakkan oleh blok kode) dan Stage (area panggung/latar tempat karakter bergerak).",
          "Struktur kontrol dasar koding visual: (1) Urutan / Sequence (perintah dijalankan berurutan dari atas ke bawah); (2) Event Mulai (blok pemicu awal seperti 'Ketika bendera hijau diklik'); (3) Perulangan / Repeat Loop (mengulang perintah berkali-kali secara ringkas); (4) Percabangan Kondisi / If-Then ('Jika ... maka ...').",
          "Kesalahan dalam program yang membuat hasil berjalan tidak sesuai rencana disebut Bug.",
          "Proses memeriksa, menemukan, dan memperbaiki kesalahan urutan blok kode pada program disebut Debugging.",
        ],
        table: {
          title: "Tabel Komponen & Blok Dasar Pemrograman Visual",
          headers: ["Komponen / Blok", "Fungsi dalam Program", "Contoh Penggunaan"],
          rows: [
            ["Sprite & Stage", "Karakter objek & panggung tampilan", "Kucing bergerak di latar halaman sekolah"],
            ["Event (Pemicu)", "Menjalankan program saat aksi terjadi", "'Ketika bendera hijau diklik'"],
            ["Sequence (Urutan)", "Menjalankan blok terurut dari atas ke bawah", "Maju 10 langkah lalu bunyikan suara"],
            ["Repeat (Perulangan)", "Mengulang gerakan tanpa menumpuk blok sama", "Ulangi 5 kali: berjalan maju 10 langkah"],
            ["If-Then (Kondisi)", "Mengambil keputusan sesuai syarat tertentu", "Jika sampah daun, masukkan ke tong hijau"],
          ],
        },
        examTip:
          "Sprite = karakter objek; Stage = latar panggung; Bug = kesalahan program; Debugging = proses memperbaiki bug.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Kecerdasan Artifisial (AI), Keamanan Data & Etika Digital",
        summary:
          "Memahami cara kerja dasar Kecerdasan Artifisial dalam kehidupan sehari-hari, perlindungan data pribadi, pencegahan cyberbullying, dan etika berinternet sehat.",
        keyPoints: [
          "Kecerdasan Artifisial (Artificial Intelligence / AI) adalah teknologi komputer yang dirancang meniru cara berpikir dan belajar dari banyak data contoh (seperti pengenalan suara, rekomendasi video, dan pengenalan gambar), namun AI tidak memiliki nurani, empati, dan budi pekerti seperti manusia.",
          "Siswa jujur memakai AI hanya untuk berlatih memahami pelajaran lalu mengecek kebenarannya ke buku paket, bukan menyalin jawaban saat ujian.",
          "Keamanan akun digital: gunakan kata sandi kuat (kombinasi huruf besar, huruf kecil, angka, dan simbol seperti 'Bima#Sda5!92'); hindari sandi lemah ('12345678', tanggal lahir). Jangan pernah membagikan alamat rumah, nomor telepon, atau kata sandi ke internet/tautan asing mencurigakan.",
          "Etika digital & kesehatan: lawan cyberbullying (mengejek/mengancam di internet), cek kebenaran sumber berita sebelum membagikan agar bebas hoaks, cantumkan nama pembuat karya bila memakai gambar dari internet, dan terapkan aturan 20-20-20 (setiap 20 menit tatap benda berjarak 20 kaki selama 20 detik).",
        ],
        table: {
          title: "Tabel Keamanan Akun Digital & Perbandingan Manusia vs AI",
          headers: ["Aspek Digital", "Praktik Aman / Benar", "Risiko / Larangan"],
          rows: [
            ["Kata Sandi Kuat", "Campur huruf besar-kecil, angka, simbol", "Angka urut (123456) atau tanggal lahir"],
            ["Data Pribadi", "Rahasiakan alamat rumah & nomor HP", "Kirim data pribadi ke tautan hadiah asing"],
            ["Etika Karya & Berita", "Cek sumber resmi & cantumkan pembuat", "Sebar hoaks, plagiat, atau cyberbullying"],
            ["Manusia vs AI", "AI belajar dari data pola & gambar", "AI tidak memiliki nurani maupun empati"],
          ],
        },
        examTip:
          "Kata sandi paling aman selalu menggabungkan huruf besar, huruf kecil, angka, dan simbol unik. Jangan pernah klik tautan asing yang meminta kata sandi!",
      },
    ],
    questionMappings: [
      {
        questionRange: "Soal 1–4",
        topic: "Bacaan Proyek Pemilah Sampah (Dekomposisi, Algoritma, If-Then, Bug)",
        keyRule: "Pecah tugas = dekomposisi; langkah urut = algoritma; Jika-Maka = kondisi; uji ulang = cegah bug.",
      },
      {
        questionRange: "Soal 5–10",
        topic: "Perangkat Digital, Biner (0 & 1) & 4 Pilar Berpikir Komputasional",
        keyRule: "Digital = laptop/tablet/smartwatch; Biner = 0 dan 1; Pola = kesamaan ciri; Abstraksi = saring inti.",
      },
      {
        questionRange: "Soal 11–16",
        topic: "Koding Visual (Sprite, Stage, Repeat, Sequence, Debugging, Event)",
        keyRule: "Sprite = karakter; Stage = panggung; Repeat = ulangi ringkas; Debugging = perbaiki kesalahan.",
      },
      {
        questionRange: "Soal 17–19",
        topic: "Kata Sandi Kuat & Perlindungan Data Pribadi di Internet",
        keyRule: "Sandi kuat campur huruf-angka-simbol; alamat rumah dan nomor HP dilarang disebar bebas.",
      },
      {
        questionRange: "Soal 20–24",
        topic: "Pengenalan Kecerdasan Artifisial (AI), Data Latih & Kejujuran Belajar",
        keyRule: "AI belajar dari banyak data gambar/suara, tidak punya nurani/empati; dipakai jujur untuk berlatih.",
      },
      {
        questionRange: "Soal 25–30",
        topic: "Anti-Cyberbullying, Waspada Tautan Phishing, Cek Fakta & Aturan 20-20-20",
        keyRule: "Abaikan tautan mencurigakan & lapor orang tua; cantumkan sumber karya; jaga mata aturan 20-20-20.",
      },
    ],
    antiMisconceptionTips: [
      "Berpikir Komputasional bukan berarti harus selalu memakai komputer; menyusun resep makanan atau membagi tugas piket secara urut dan logis sudah termasuk berpikir komputasional (unplugged).",
      "Kecerdasan Artifisial (AI) tidak memiliki perasaan, kesadaran, atau budi pekerti — seluruh hasil AI tetap harus diperiksa kebenarannya oleh manusia menggunakan buku paket resmi.",
    ],
  },
];
