import type { SubjectStudyModule } from "./studyMaterials";

export const EXTRA_STUDY_MODULES: SubjectStudyModule[] = [
  // 11. SENI MUSIK
  {
    subjectId: "senimusik",
    subjectName: "Seni Musik",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Seni Musik Kelas V (Unit 1–4 Lengkap) & Modul KKG Sidoarjo · Suara Manusia, Alat Musik, Notasi, Teknik Vokal, Tempo & Ansambel",
    officialReferences: [
      "Buku Panduan Guru Seni Musik untuk SD/MI Kelas V (Dani Nur Saputra & Jefry Ardyantama Putra, Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pendamping Seni Budaya & Prakarya KKG SD Kabupaten Sidoarjo & Latihan Asesmen Pusmendik (pusmendik.kemdikbud.go.id)",
      "Kumpulan Lagu Wajib Nasional & Lagu Daerah Jawa Timur (Kemendikdasmen / Portal Rumah Pendidikan)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Jenis Suara Manusia & Klasifikasi Alat Musik",
        summary: "Menguasai pembagian ambitus suara anak-dewasa serta fungsi dan cara memainkan alat musik.",
        table: {
          title: "Tabel Jenis Suara Manusia & Pengelompokan Alat Musik",
          headers: ["Klasifikasi", "Pengertian / Pembagian", "Ciri / Fungsi Utama", "Contoh Nyata"],
          rows: [
            ["Suara Anak & Wanita", "Anak (sebelum pubertas): tinggi & rendah", "Wanita dewasa: Sopran (tinggi), Mezosopran (sedang), Alto (rendah)", "Paduan suara anak hanya 2 suara"],
            ["Suara Pria Dewasa", "Setelah perubahan suara masa pubertas", "Tenor (tinggi), Bariton (sedang), Bas (rendah)", "Tenor nada tinggi pria; Bas paling rendah"],
            ["Melodis & Harmonis", "Penghasil rangkaian nada vs pengiring akor", "Melodis = satu nada berurutan; Harmonis = paduan akor", "Melodis: pianika, suling, biola; Harmonis: gitar, piano"],
            ["Ritmis & Cara Main", "Pengatur tempo/ketukan tanpa nada do-re-mi", "Petik, gesek, tiup, pukul, & goyang (angklung)", "Tamborin, kendang, tifa (ritmis); saron/bonang (dipukul)"],
          ],
        },
        keyPoints: [
          "Suara tertinggi wanita disebut Sopran, tertinggi pria Tenor; suara terendah wanita Alto, terendah pria Bas.",
          "Angklung Jawa Barat dibunyikan dengan digoyangkan; Biola digesek; Suling ditiup; Gamelan saron-bonang dipukul.",
        ],
        examTip: "Pianika = melodis; Tamborin = ritmis; Gitar & Piano = harmonis (berakor).",
      },
      {
        chapterNumber: "Unit 2",
        title: "Notasi Angka, Paranada, Kunci G & Tangga Nada Diatonis",
        summary: "Menguasai literasi simbol musik berupa notasi angka, garis paranada, nilai ketukan, dan tangga nada.",
        table: {
          title: "Tabel Notasi Angka, Nilai Ketukan Not Balok & Tangga Nada",
          headers: ["Literasi Musik", "Simbol / Pengertian", "Aturan / Nilai Ketukan (4/4)", "Contoh Lagu / Nada"],
          rows: [
            ["Notasi Angka", "Angka 1–7 (1=do, 2=re, 3=mi, 4=fa, 5=sol, 6=la, 7=si)", "Titik DI ATAS angka = naik 1 oktaf; titik DI BAWAH = turun 1 oktaf", "5 = sol; 1̇ = do tinggi"],
            ["Paranada & Kunci G", "5 garis sejajar & 4 spasi tempat tulis not balok", "Dihitung dari bawah ke atas; Kunci G mulai garis ke-2", "Not balok mutlak & standar internasional"],
            ["Nilai Ketukan Not Balok", "Panjang pendek bunyi dalam birama 4/4", "Penuh (4 ketuk); Setengah (2 ketuk); Seperempat (1); Seperdelapan (1/2)", "1 birama 4/4 = 2 not setengah atau 4 not seperempat"],
            ["Diatonis Mayor vs Minor", "Tangga nada berjarak interval baku", "Mayor: 1-1-1/2-1-1-1-1/2 (riang); Minor: khidmat/syahdu", "Garuda Pancasila (Mayor); Mengheningkan Cipta (Minor)"],
          ],
        },
        keyPoints: [
          "Paranada selalu memiliki 5 garis sejajar dan 4 spasi; Kunci G ditulis mulai garis kedua dari bawah.",
          "Tangga nada Mayor berkarakter riang semangat (Garuda Pancasila), sedangkan Minor khidmat syahdu (Mengheningkan Cipta).",
        ],
        examTip: "Hafal ketukan 4/4: Penuh = 4 ketuk; Setengah = 2 ketuk; Seperempat = 1 ketuk; Seperdelapan = 1/2 ketuk.",
      },
      {
        chapterNumber: "Unit 3",
        title: "Organ Suara, Teknik Vokal & Lagu Daerah Jawa Timur",
        summary: "Memahami 3 organ suara manusia, teknik vokal baku, tanda dinamika, dan apresiasi lagu Jawa Timur.",
        table: {
          title: "Tabel Organ Suara, Teknik Vokal & Tanda Dinamika",
          headers: ["Istilah Vokal / Lagu", "Bagian / Pengertian", "Fungsi / Karakter", "Contoh Penerapan"],
          rows: [
            ["3 Organ Suara", "Generator (paru & diafragma), Vibrator (pita suara), Resonator", "Tenaga udara → penggetar bunyi → pemantul gema mulut/hidung", "Pernapasan terbaik adalah pernapasan DIAFRAGMA"],
            ["Artikulasi & Intonasi", "Kejelasan pengucapan kata & ketepatan tinggi nada", "Lirik terdengar jelas dan nyanyian tidak sumbang (fals)", "Latihan vokal a-i-u-e-o dan bidik nada piano"],
            ["Phrasing & Dinamika", "Pemenggalan kalimat lagu & tanda keras-lembut suara", "f (forte) = kuat lantang; p (piano) = lembut pelan", "Ambil napas di jeda kalimat makna lirik"],
            ["Lagu Daerah Jatim", "Warisan lagu tradisional Provinsi Jawa Timur", "Dinyanyikan ceria bersama dengan iringan musik daerah", "'Rek Ayo Rek', 'Tanjung Perak', 'Tanduk Majeng'"],
          ],
        },
        keyPoints: [
          "Tiga organ suara: Paru-paru/diafragma (generator), Pita suara di laring (vibrator), Rongga mulut/hidung (resonator).",
          "Teknik pernapasan paling baik untuk bernyanyi adalah pernapasan diafragma karena napas panjang dan suara stabil.",
        ],
        examTip: "Bedakan: Artikulasi = kejelasan ucapan huruf/kata; Intonasi = ketepatan membidik nada; Phrasing = pemenggalan napas.",
      },
      {
        chapterNumber: "Unit 4",
        title: "Birama, Istilah Tempo & Pertunjukan Ansambel Musik",
        summary: "Mengenal tanda birama, istilah tempo lagu, serta perbedaan pertunjukan ansambel sejenis dan campuran.",
        table: {
          title: "Tabel Jenis Birama, Tanda Tempo & Musik Ansambel",
          headers: ["Unsur Musik", "Pengertian / Istilah", "Ciri / Ukuran", "Contoh Penerapan"],
          rows: [
            ["Tanda Birama", "Jumlah ketukan tetap dalam tiap ruas birama", "2/4 (2 ketuk), 3/4 (3 ketuk ayun waltz), 4/4 (4 ketuk)", "Lagu mars berbirama 2/4 atau 4/4"],
            ["Istilah Tempo", "Ukuran cepat atau lambatnya lagu dinyanyikan", "Allegro (cepat ceria), Moderato (sedang), Andante/Largo (lambat khidmat)", "Lagu wajib bersemangat memakai tempo Allegro"],
            ["Ansambel Sejenis", "Bermain musik bersama dengan SATU jenis alat musik", "Menghasilkan warna suara seragam dan kompak", "Ansambel khusus rekorder semua atau pianika semua"],
            ["Ansambel Campuran", "Bermain musik bersama memakai BERAGAM alat musik", "Memadukan alat musik melodis, harmonis, dan ritmis", "Pianika + gitar + tamborin mengiringi lagu daerah"],
          ],
        },
        keyPoints: [
          "Tempo cepat disebut Allegro, sedang disebut Moderato, dan lambat disebut Andante atau Largo.",
          "Ansambel sejenis memainkan satu jenis alat musik yang sama; ansambel campuran menggabungkan beberapa alat berbeda.",
        ],
        examTip: "Perhatikan petunjuk lagu di pojok kiri atas partitur: tempo = kecepatan (Allegro/Moderato/Largo); dinamika = volume (f/p).",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Bacaan Paduan Suara SDN Sidoarjo & Fungsi Instrumen", keyRule: "Diafragma; pianika=melodis; tamborin=ritmis; 'Rek Ayo Rek' dari Jawa Timur." },
      { questionRange: "Soal 5–11", topic: "Jenis Suara Manusia & Cara Memainkan Alat Musik", keyRule: "Wanita: Sopran-Mezosopran-Alto; Pria: Tenor-Bariton-Bas; Biola gesek; Angklung goyang." },
      { questionRange: "Soal 12–16", topic: "Notasi Angka, Paranada & Ketukan Not Balok", keyRule: "5=sol; titik atas=oktaf tinggi; paranada 5 garis 4 spasi; penuh=4, setengah=2." },
      { questionRange: "Soal 17–22", topic: "Kunci G, Tangga Nada Diatonis, Tempo & Organ Suara", keyRule: "Mayor interval 1-1-1/2-1-1-1-1/2; Minor syahdu; Allegro=cepat; Paru-paru=generator." },
      { questionRange: "Soal 23–30", topic: "Teknik Vokal, Dinamika, Ansambel & Gamelan Jatim", keyRule: "Artikulasi-Intonasi-Phrasing; forte=kuat; ansambel sejenis vs campuran; saron/bonang dipukul." },
    ],
    antiMisconceptionTips: [
      "Angklung (Jawa Barat) dibunyikan dengan cara DIGOYANGKAN (digetarkan), sedangkan saron dan bonang gamelan dengan cara DIPUKUL.",
      "Artikulasi adalah kejelasan pelafalan kata, sedangkan intonasi adalah ketepatan tinggi-rendah nada.",
    ],
  },

  // 12. SENI TARI
  {
    subjectId: "senitari",
    subjectName: "Seni Tari",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Seni Tari Kelas V (Unit 1–4 Lengkap) & Budaya Sidoarjo · Unsur Tari, Desain Kelompok, Pola Lantai, Kreasi Tari & Tari Banjar Kemuning",
    officialReferences: [
      "Buku Panduan Guru Seni Tari untuk SD/MI Kelas V (Imma Fretisari & Ayu Ridho Saraswati, Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pendamping Seni Tari KKG SD Kabupaten Sidoarjo & Latihan Asesmen Pusmendik (pusmendik.kemdikbud.go.id)",
      "Dokumentasi Budaya Khas Sidoarjo: Tari Banjar Kemuning Desa Banjar Kemuning, Kecamatan Sedati (Disdikbud Kab. Sidoarjo)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Unsur Utama & Unsur Pendukung Tari Tradisi Nusantara",
        summary: "Memahami 3 unsur utama tari (wiraga-wirama-wirasa) dan 4 unsur pendukung pementasan.",
        table: {
          title: "Tabel Unsur Utama, Musik Iringan, Properti, Rias & Busana",
          headers: ["Unsur Tari", "Pengertian / Jenis", "Ciri / Fungsi Utama", "Contoh Tari"],
          rows: [
            ["Wiraga, Wirama, Wirasa", "3 unsur utama pembentuk gerak tari", "Wiraga (gerak), Wirama (ketepatan irama), Wirasa (penghayatan)", "Menari lembut ekspresi sedih atau lincah ceria"],
            ["Musik Internal vs Eksternal", "Iringan dari tubuh penari vs alat musik luar", "Internal: tepuk tangan/dada/vokal; Eksternal: gamelan/kendang", "Tari Saman Aceh (musik internal); Tari Remo (gamelan)"],
            ["Properti Tari", "Benda yang dipegang dan dimainkan penari", "Memperkuat tema, cerita, dan dinamika gerak", "Sampur/selendang, kipas, piring, gongseng (lonceng kaki)"],
            ["Tata Rias & Busana", "Riasan wajah karakter & kostum pakaian penari", "Rias perjelas ekspresi dari jauh; Busana indah & nyaman bergerak", "Busana cerah kuning-biru pada Tari Banjar Kemuning"],
          ],
        },
        keyPoints: [
          "Tiga unsur utama tari adalah WIRAGA (raga/gerak), WIRAMA (irama), dan WIRASA (penghayatan perasaan).",
          "Bedakan: kostum yang dipakai di badan adalah TATA BUSANA, sedangkan benda yang dimainkan (sampur, kipas, piring) adalah PROPERTI.",
        ],
        examTip: "Tari Saman memakai musik INTERNAL murni dari tepuk dada dan vokal penari tanpa instrumen gamelan.",
      },
      {
        chapterNumber: "Unit 2",
        title: "Desain Kelompok, Pola Lantai & Level Gerak Tari",
        summary: "Menguasai formasi desain kelompok penari, garis lintasan lantai, dan ketinggian level gerak.",
        table: {
          title: "Tabel Desain Kelompok, Pola Lantai & Level Gerak Tari",
          headers: ["Konsep Penataan", "Pengertian / Ciri Visual", "Kesan di Panggung", "Contoh Posisi / Tari"],
          rows: [
            ["Serempak (Unison)", "Semua penari bergerak sama persis pada waktu bersamaan", "Teratur, kompak, kokoh, & megah", "Formasi pembuka tari kelompok serentak"],
            ["Berimbang (Balanced)", "Jumlah atau bobot visual penari kanan-kiri seimbang", "Harmonis, tenang, & proporsional", "3 penari kiri diimbangi 3 penari kanan"],
            ["Selang-Seling (Canon)", "Gerak dilakukan bergantian susul-menyusul antarbaris", "Dinamis, hidup, & bervariasi", "Baris depan hitungan 1, belakang hitungan 3"],
            ["Pola Lantai Lurus & Lengkung", "Garis imajiner lintasan formasi penari di panggung", "Lurus (horizontal/vertikal/diagonal) = tegas; Lengkung (lingkaran) = lembut menyatu", "Horizontal = berjajar ke samping; Tari Kecak = lingkaran"],
            ["3 Level Gerak Tari", "Tingkatan tinggi rendah posisi tubuh penari", "Rendah (duduk/jongkok), Sedang (berdiri), Tinggi (melompat/jinjit)", "Duduk bersimpuh membuka tari = level rendah"],
          ],
        },
        keyPoints: [
          "Unison = gerakan serempak bersamaan; Canon = gerakan selang-seling susul-menyusul; Balanced = seimbang kanan-kiri.",
          "Pola lantai lurus berjajar ke samping disebut horizontal, sedangkan garis menyudut disebut diagonal.",
        ],
        examTip: "Pola lantai lingkaran (Tari Kecak & Pendet) selalu memberikan kesan lembut, akrab, dan menyatu.",
      },
      {
        chapterNumber: "Unit 3",
        title: "Apresiasi Tari Khas Sidoarjo (Banjar Kemuning) & Nusantara",
        summary: "Mengenal tari kebanggaan Kabupaten Sidoarjo, Jawa Timur, dan tari Nusantara pada buku Kemendikbud.",
        table: {
          title: "Tabel Ragam Tari Kreasi Sidoarjo, Jawa Timur & Nusantara",
          headers: ["Nama Tari", "Daerah Asal & Pencipta", "Makna / Karakter Tari", "Properti & Ciri Khas"],
          rows: [
            ["Tari Banjar Kemuning", "Desa Banjar Kemuning, Sedati, Sidoarjo (Agustinus Heri S., 1999)", "Ketegaran & doa istri nelayan pesisir Sidoarjo", "Properti sampur (selendang); busana kuning-biru cerah"],
            ["Tari Remo", "Jawa Timur", "Semangat kepahlawanan gagah & tegas", "Memakai lonceng kecil gongseng di pergelangan kaki"],
            ["Tari Jejer Gandrung", "Banyuwangi, Jawa Timur", "Tari penyambutan tamu yang anggun & lincah", "Properti utama kipas dan selendang"],
            ["Tari Piring & Jepin Selendang", "Sumatra Barat (Piring) & Nusantara (Buku Paket)", "Kegembiraan panen / kelembutan gerak selendang", "Piring keramik diayun lincah / kain selendang"],
          ],
        },
        keyPoints: [
          "Tari Banjar Kemuning diciptakan Agustinus Heri Sugianto tahun 1999 dari Kec. Sedati, Sidoarjo dengan properti sampur.",
          "Tari Remo memakai gongseng di pergelangan kaki; Tari Jejer Gandrung berasal dari Banyuwangi.",
        ],
        examTip: "Hafal identitas lokal Sidoarjo: Desa Banjar Kemuning Kec. Sedati; warna busana kuning-biru; makna ketegaran istri nelayan.",
      },
      {
        chapterNumber: "Unit 4",
        title: "Tahapan Penciptaan Gerak Tari Kreasi Berkelompok",
        summary: "Memahami 4 tahapan menyusun tari kreasi baru secara berkelompok mulai dari pencarian gerak hingga pentas.",
        table: {
          title: "Tabel 4 Tahap Penciptaan Karya Tari Kreasi (Kemendikbud)",
          headers: ["Tahap Penciptaan", "Pengertian Kegiatan", "Aktivitas Siswa Kelas 5", "Sikap Nilai Karakter"],
          rows: [
            ["1. Eksplorasi", "Tahap awal mencoba berbagai kemungkinan gerak", "Mengamati gerak nelayan/alam lalu mencari gerak kepala, tangan, kaki", "Kreatif & rasa ingin tahu tinggi"],
            ["2. Improvisasi", "Mengembangkan gerak temuan secara spontan & bebas", "Memvariasikan tenaga kuat-lembut dan tempo gerak", "Berani berekspresi & terbuka masukan"],
            ["3. Evaluasi", "Menyeleksi gerak yang indah & membuang yang kurang pas", "Memilih rangkaian gerak terbaik sesuai iringan & tema", "Teliti, jujur menilai, & musyawarah"],
            ["4. Komposisi", "Menyusun gerak terpilih menjadi tarian utuh berpola lantai", "Mengatur urutan awal-inti-akhir, level, dan desain kelompok", "Gotong royong, disiplin, & kompak"],
          ],
        },
        keyPoints: [
          "Urutan 4 langkah menyusun tari: Eksplorasi (cari gerak) → Improvisasi (kembangkan) → Evaluasi (pilih yang pas) → Komposisi (susun utuh).",
          "Menyusun karya tari berkelompok melatih sikap gotong royong, tanggung jawab, disiplin, dan kekompakan.",
        ],
        examTip: "Tahap paling pertama sebelum menciptakan tari adalah EKSPLORASI GERAK (pencarian ide gerak).",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Bacaan Tari Banjar Kemuning Khas Sidoarjo", keyRule: "Kec. Sedati Sidoarjo; Agustinus Heri Sugianto (1999); istri nelayan; properti sampur." },
      { questionRange: "Soal 5–13", topic: "Unsur Utama (Wiraga-Wirama-Wirasa) & Pendukung Tari", keyRule: "Musik internal (Saman) vs eksternal; tata rias ekspresi; busana nyaman; gongseng Tari Remo." },
      { questionRange: "Soal 14–18", topic: "Tari Piring, Desain Kelompok (Unison, Canon, Balanced)", keyRule: "Unison=serempak; Canon=bergantian; Balanced=seimbang kanan-kiri." },
      { questionRange: "Soal 19–24", topic: "Pola Lantai & Tari Jejer Gandrung Banyuwangi", keyRule: "Horizontal=samping; Diagonal=menyudut; Lingkaran=lembut menyatu; Jejer Gandrung=Banyuwangi." },
      { questionRange: "Soal 25–30", topic: "Level Gerak, Jepin Selendang, Eksplorasi & Busana", keyRule: "Duduk bersimpuh=level rendah; awal cipta=eksplorasi; busana pesisir kuning-biru." },
    ],
    antiMisconceptionTips: [
      "Gongseng pada Tari Remo dipasang di pergelangan KAKI penari agar berbunyi saat kaki dihentakkan, bukan dipegang di tangan.",
      "Properti tari adalah benda pendukung yang dimainkan (kipas, sampur, piring), berbeda dengan pakaian kostum (tata busana).",
    ],
  },

  // 13. SENI TEATER
  {
    subjectId: "seniteater",
    subjectName: "Seni Teater",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Seni Teater Kelas V (Unit 1–4 Lengkap) & Modul KKG Sidoarjo · Olah Tubuh, Peran, Blocking, Naskah Drama, Artistik Panggung & Ludruk",
    officialReferences: [
      "Buku Panduan Guru Seni Teater untuk SD/MI Kelas V (Kemendikbudristek / SIBI: buku.kemdikbud.go.id)",
      "Modul Pendamping Pembelajaran Seni Teater KKG SD Kabupaten Sidoarjo & Pusmendik Kemendikdasmen",
      "Pedoman Apresiasi Seni Pertunjukan Tradisional Jawa Timur (Ludruk & Teater Anak SD)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Bermain Itu Menyenangkan (Olah Tubuh, Vokal & Imajinasi)",
        summary: "Mengenal permainan dasar teater, olah tubuh, ekspresi mimik, pantomim, dan aturan main kelompok.",
        table: {
          title: "Tabel Aktivitas Permainan Dasar Seni Teater Kelas 5 SD",
          headers: ["Permainan / Istilah", "Pengertian Aktivitas", "Kemampuan Utama Dilatih", "Aturan / Ciri Penting"],
          rows: [
            ["Cermin Ajaib", "Berpasangan menirukan persis mimik & gerak teman", "Konsentrasi tinggi & ketepatan pengamatan", "Bergerak selaras seolah pantulan cermin"],
            ["Satu Benda Beribu Sikap", "Mengubah fungsi benda nyata lewat imajinasi", "Imajinasi kreatif & spontanitas akting", "Tongkat jadi dayung, sapu terbang, atau mikrofon"],
            ["Kelompok Binatang & Ular", "Meniru suara/gerak hewan & jalan barisan panjang", "Olah tubuh, kepekaan vokal, & koordinasi tim", "Peregangan dulu agar otot lentur bebas cedera"],
            ["Mimik vs Pantomim", "Ekspresi raut wajah vs teater gerak tubuh tanpa suara", "Pantomim menonjolkan bahasa tubuh & ekspresi wajah", "Dilakukan tanpa mengucapkan dialog kata sedikit pun"],
          ],
        },
        keyPoints: [
          "Tujuan utama Seni Teater Kelas 5 adalah menumbuhkan percaya diri, empati, dan kerja sama tim.",
          "Peregangan wajib dilakukan sebelum latihan olah tubuh agar otot lentur dan terhindar dari cedera.",
        ],
        examTip: "Pantomim = berakting mengandalkan gerak tubuh & mimik wajah tanpa kata-kata; Benda Ajaib melatih penghayatan benda imajiner.",
      },
      {
        chapterNumber: "Unit 2",
        title: "Bermain Peran, Proyeksi Suara, Blocking & Improvisasi",
        summary: "Menguasai vokal panggung, posisi blocking yang benar, properti pentas, dan improvisasi santun.",
        table: {
          title: "Tabel Teknik Pemeranan, Vokal & Tata Panggung Teater",
          headers: ["Teknik Pentas", "Pengertian Baku", "Cara / Aturan Tepat", "Kesalahan yang Dihindari"],
          rows: [
            ["Artikulasi & Proyeksi", "Kejelasan pengucapan kata & daya jangkau suara", "Jelas bertenaga sehingga penonton belakang tetap mendengar", "Berbisik tidak jelas atau menelan akhir kalimat"],
            ["Reka Adegan & Improvisasi", "Tampilkan emosi cepat & berdialog spontan tanpa naskah", "Mendengarkan lawan main & merespons santun sesuai alur", "Panik diam saat lupa dialog atau memotong teman"],
            ["Blocking Panggung", "Pengaturan posisi berdiri, duduk, & pindah pemain", "Serong/menghadap penonton agar tak saling menutupi", "Membelakangi penonton sepenuhnya terus-menerus"],
            ["Properti & Sutradara", "Benda pelengkap aksi tokoh & pemimpin latihan drama", "Sutradara mengarahkan akting pemain hingga pementasan", "Membawa benda tak relevan mengganggu gerak"],
          ],
        },
        keyPoints: [
          "Bila teman lupa dialog di atas panggung, tetap tenang berimprovisasi membantu alur cerita terus berjalan.",
          "Blocking yang baik menghindari posisi membelakangi penonton terus-menerus agar mimik dan suara tersampaikan.",
        ],
        examTip: "Proyeksi suara = jangkauan suara ke penonton belakang; Blocking = pengaturan posisi dan perpindahan pemain di panggung.",
      },
      {
        chapterNumber: "Unit 3",
        title: "Struktur Naskah Drama, Penokohan & Teater Ludruk Jatim",
        summary: "Memahami pembagian watak tokoh, struktur bagian naskah drama, dan teater tradisional Jawa Timur.",
        table: {
          title: "Tabel Penokohan Drama, Bagian Naskah & Teater Tradisi Jatim",
          headers: ["Unsur Naskah / Tokoh", "Pengertian Baku", "Ciri / Posisi Naskah", "Contoh / Khas Daerah"],
          rows: [
            ["Protagonis & Antagonis", "Tokoh utama baik teladan vs tokoh penentang pemicu konflik", "Protagonis dibela penonton; Antagonis menguji konflik", "Protagonis jujur menentang kejahatan Antagonis"],
            ["Tokoh Tritagonis", "Tokoh penengah yang bijak mendamaikan masalah", "Penyejuk suasana antara protagonis dan antagonis", "Guru atau orang tua bijak penasihat"],
            ["Prolog, Monolog, Epilog", "Kata pembuka awal, bicara seorang diri, & kata penutup akhir", "Prolog sebelum adegan 1; Epilog isi pesan moral penutup", "Monolog ungkap isi hati satu tokoh di panggung"],
            ["Kramagung & Ludruk", "Petunjuk laku gerak dalam tanda kurung & teater tradisi Jatim", "Kramagung TIDAK dibaca keras; Ludruk dibuka Tari Remo + gamelan", "Contoh: '(berjalan perlahan ke pintu)' & Ludruk Jatim"],
          ],
        },
        keyPoints: [
          "Prolog = awal pembuka cerita; Monolog = satu tokoh bicara sendiri; Epilog = penutup pesan moral; Kramagung = petunjuk dalam kurung.",
          "Ludruk adalah kesenian teater tradisional populer khas Jawa Timur yang diiringi musik gamelan dan kidungan.",
        ],
        examTip: "Jangan tertukar Monolog (satu orang bicara dengan suara) dengan Pantomim (bisu hanya gerak tubuh & mimik).",
      },
      {
        chapterNumber: "Unit 4",
        title: "Tata Artistik Panggung, Tablo & Apresiasi Pementasan",
        summary: "Mengenal elemen tata artistik (panggung, lampu, kostum, suara), teknik tablo, dan etika menonton teater.",
        table: {
          title: "Tabel Tata Artistik Pentas, Tablo & Etika Penonton",
          headers: ["Elemen Pementasan", "Pengertian Singkat", "Fungsi dalam Pertunjukan", "Contoh Praktis di Kelas"],
          rows: [
            ["Tata Panggung (Dekorasi)", "Penataan latar tempat & suasana di atas pentas", "Menghidupkan latar hutan, sekolah, atau pasar", "Lukisan kardus pohon & kursi meja sederhana"],
            ["Tata Rias, Kostum & Bunyi", "Penunjang karakter tokoh & efek suara suasana", "Membedakan usia/watak tokoh & suara petir/hujan", "Bedak keriput peran nenek; kentongan efek suara"],
            ["Tablo (Gambar Hidup)", "Adegan membeku diam tanpa suara seperti patung", "Menonjolkan ekspresi tubuh & komposisi adegan puncak", "Semua aktor berhenti mematung saat peluit tanda"],
            ["Apresiasi Penonton", "Sikap menghargai karya pementasan kelompok lain", "Menyimak tertib, tidak mengejek, & beri tepuk tangan", "Menyemangati rasa percaya diri teman di kelas"],
          ],
        },
        keyPoints: [
          "Tablo adalah adegan membeku diam bagaikan patung untuk menunjukkan komposisi adegan puncak cerita.",
          "Memberikan tepuk tangan hangat di akhir pertunjukan menghargai kerja keras serta meningkatkan percaya diri teman.",
        ],
        examTip: "Tata artistik meliputi tata panggung (dekorasi), tata rias-busana, tata cahaya, dan tata bunyi pengiring adegan.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–7", topic: "Bacaan Cermin Ajaib, Satu Benda Beribu Sikap & Latihan Dasar", keyRule: "Cermin Ajaib=konsentrasi; Satu Benda=imajinasi; Kelompok Binatang=tubuh & vokal." },
      { questionRange: "Soal 8–15", topic: "Koordinasi, Mimik, Pantomim, Peregangan, Proyeksi & Improvisasi", keyRule: "Pantomim tanpa kata; peregangan cegah cedera; improvisasi saling dengar & santun." },
      { questionRange: "Soal 16–20", topic: "Blocking, Benda Ajaib, Properti & Tugas Sutradara", keyRule: "Blocking jangan membelakangi penonton terus; properti benda pentas; sutradara pimpin latihan." },
      { questionRange: "Soal 21–25", topic: "Protagonis, Antagonis, Tritagonis, Prolog & Monolog", keyRule: "Protagonis baik, Antagonis penentang, Tritagonis penengah; Prolog awal; Monolog bicara sendiri." },
      { questionRange: "Soal 26–30", topic: "Epilog, Kramagung, Ludruk Jawa Timur & Apresiasi", keyRule: "Epilog penutup moral; Kramagung petunjuk di kurung; Ludruk khas Jatim; tepuk tangan." },
    ],
    antiMisconceptionTips: [
      "Monolog dilakukan oleh satu aktor dengan BERBICARA keras di atas panggung, berbeda dengan Pantomim yang sama sekali TANPA kata.",
      "Kramagung ialah teks petunjuk gerakan di dalam tanda kurung pada naskah yang diperagakan tanpa dibaca keras.",
    ],
  },

  // 14. KODING & KECERDASAN ARTIFISIAL
  {
    subjectId: "koding",
    subjectName: "Koding & KA",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Panduan Kemendikdasmen Koding dan Kecerdasan Artifisial Kelas V SD Fase C (Bab 1–4 Lengkap) & Modul KKG Sidoarjo · Berpikir Komputasional, Koding Visual, Keamanan Digital & AI",
    officialReferences: [
      "Buku Panduan Guru & Modul Ajar Koding dan Kecerdasan Artifisial SD Kelas V Fase C (Kemendikdasmen / SIBI: buku.kemdikbud.go.id)",
      "Modul Penguatan Literasi Digital & Berpikir Komputasional KKG SD Kabupaten Sidoarjo",
      "Portal Ruang Murid & Asesmen Literasi Digital Pusmendik (pusmendik.kemdikbud.go.id)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Teknologi Digital & 4 Pilar Berpikir Komputasional",
        summary: "Membedakan alat digital vs analog, mengenal sistem biner komputer, dan menerapkan 4 pilar berpikir komputasional.",
        table: {
          title: "Tabel Perangkat Digital, Biner & 4 Pilar Berpikir Komputasional",
          headers: ["Konsep / Pilar", "Pengertian Baku", "Ciri Khas", "Contoh Penerapan SD"],
          rows: [
            ["Digital vs Analog & Biner", "Mengolah data elektronik vs mekanik/manual", "Komputer memakai bahasa BINER dua angka: 0 dan 1", "Digital: laptop, tablet, smartwatch; Analog: jam pasir"],
            ["1. Dekomposisi", "Memecah masalah besar menjadi bagian kecil", "Tugas rumit dibagi langkah lebih ringan", "Memecah proyek pemilah sampah jadi 3 tugas tim"],
            ["2. Pengenalan Pola", "Menemukan kesamaan ciri atau kejadian berulang", "Memudahkan prediksi masalah serupa", "Mengenali pola jenis sampah organik tiap hari"],
            ["3. Abstraksi & 4. Algoritma", "Abstraksi = ambil inti penting; Algoritma = urutan langkah logis", "Algoritma harus urut dari awal sampai akhir (unplugged)", "Abaikan warna bungkus (abstraksi); resep nasi goreng (algoritma)"],
          ],
        },
        keyPoints: [
          "Empat pilar hafalan kilat: DEkomposisi (pecah kecil), POla (cari kesamaan), ABstraksi (ambil inti), ALgoritma (langkah urut).",
          "Berpikir komputasional melatih memecahkan masalah secara logis bahkan tanpa menyalakan komputer (unplugged).",
        ],
        examTip: "Bahasa biner komputer hanya terdiri atas angka 0 dan 1; langkah memasak urut merupakan contoh algoritma sehari-hari.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Pemrograman Visual (Blok Kode), Event, Loop & Debugging",
        summary: "Menguasai komponen pemrograman blok visual (Sprite, Stage), alur logika kode, dan perbaikan bug.",
        table: {
          title: "Tabel Komponen & Struktur Logika Pemrograman Blok Visual",
          headers: ["Istilah Koding", "Pengertian Baku", "Fungsi dalam Program", "Contoh Blok Visual"],
          rows: [
            ["Sprite & Stage", "Karakter objek program & panggung latar tampil", "Sprite menjalankan kode; Stage tempat karakter bergerak", "Kucing (Sprite) berjalan di halaman (Stage)"],
            ["Event & Sequence", "Blok pemicu awal & urutan perintah baris demi baris", "Event memulai program; Sequence jalan atas ke bawah", "'Ketika bendera hijau diklik' → maju 10 langkah"],
            ["Repeat (Perulangan)", "Mengulang blok perintah berkali-kali secara ringkas", "Menghemat blok kode tanpa menulis ulang berkali-kali", "Ulangi 5 kali: berjalan maju 10 langkah"],
            ["If-Then (Kondisi)", "Percabangan memilih aksi sesuai syarat tertentu", "Menentukan langkah jika syarat benar (true)", "'Jika sampah daun, maka masukkan ke tempat hijau'"],
            ["Bug & Debugging", "Bug = kesalahan kode; Debugging = cari & perbaiki kesalahan", "Menguji program berkali-kali agar hasil akurat", "Memperbaiki karakter yang berjalan mundur salah arah"],
          ],
        },
        keyPoints: [
          "Sprite adalah karakter/objek yang diprogram, sedangkan Stage adalah panggung/latar tempat karakter tampil.",
          "Bug berarti kesalahan dalam program; proses menemukan dan memperbaikinya disebut Debugging.",
        ],
        examTip: "Blok pemicu awal 'Ketika bendera hijau diklik' = Event; mengulang gerakan = Repeat; syarat 'Jika-Maka' = Kondisi.",
      },
      {
        chapterNumber: "Bab 3",
        title: "Keamanan Akun, Perlindungan Data & Literasi Digital",
        summary: "Menguasai pembuatan kata sandi kuat, menjaga data pribadi, mewaspadai phishing, dan aturan kesehatan layar.",
        table: {
          title: "Tabel Keamanan Digital, Anti-Cyberbullying & Etika Internet",
          headers: ["Topik Literasi Digital", "Praktik Benar / Aman", "Bahaya / Larangan", "Contoh Nyata"],
          rows: [
            ["Kata Sandi (Password)", "Gabung huruf besar-kecil, angka, dan simbol unik", "Mudah ditebak bila pakai tanggal lahir / '123456'", "Aman: 'Bima#Sda5!92'; Lemah: '12345678'"],
            ["Data Pribadi & Phishing", "Rahasiakan alamat rumah, nomor HP, & kata sandi", "Abaikan tautan hadiah mencurigakan & lapor orang tua", "Jangan isi data pribadi di link hadiah game asing"],
            ["Etika, Hoaks & Cyberbullying", "Cek sumber resmi sebelum sebar berita; cantumkan nama pembuat karya", "Dilarang mengejek/mengancam online (cyberbullying) & plagiat", "Periksa kebenaran ke situs berita/pemerintah resmi"],
            ["Kesehatan Layar 20-20-20", "Jaga kesehatan mata saat menatap komputer/tablet", "Kelelahan mata akibat menatap layar terus-menerus", "Setiap 20 menit lihat jarak 20 kaki selama 20 detik"],
          ],
        },
        keyPoints: [
          "Alamat rumah, nomor telepon, dan kata sandi adalah data pribadi yang TIDAK BOLEH disebar bebas di media sosial.",
          "Aturan 20-20-20: tiap 20 menit menatap layar, istirahatkan mata menatap benda berjarak 20 kaki selama 20 detik.",
        ],
        examTip: "Saat menerima tautan hadiah game mencurigakan meminta sandi: abaikan pesan itu lalu segera lapor pada orang tua/guru.",
      },
      {
        chapterNumber: "Bab 4",
        title: "Kecerdasan Artifisial (AI): Cara Kerja & Etika Penggunaan",
        summary: "Memahami konsep dasar Kecerdasan Artifisial, peran data latih, perbedaan dengan manusia, dan etika belajar.",
        table: {
          title: "Tabel Cara Kerja Kecerdasan Artifisial (AI) & Etika Belajar",
          headers: ["Aspek AI", "Pengertian / Cara Kerja", "Keunggulan / Batasan", "Sikap Pengguna Bijak"],
          rows: [
            ["Pengertian & Contoh AI", "Mesin/komputer meniru cara berpikir & belajar dari pola data", "Mengenali suara, gambar, & rekomendasi video otomatis", "Asisten suara, filter kamera wajah, pemilah sampah cerdas"],
            ["Data Latih (Training Data)", "Kumpulan contoh gambar, suara, atau teks pelatih AI", "Semakin beragam & akurat data contoh, kian cerdas AI membedakan", "Mesin butuh ribuan foto apel & jeruk agar akurat memilah"],
            ["Manusia vs AI", "AI unggul hitung cepat, tetapi TIDAK punya hati nurani", "AI tidak memiliki empati, perasaan, atau budi pekerti", "Keputusan moral dan kasih sayang tetap milik manusia"],
            ["Kejujuran Memakai AI", "Memakai asisten AI sebagai teman berlatih konsep sulit", "Dilarang menyalin jawaban AI saat ujian/tugas mentah-mentah", "Gunakan berlatih lalu cek kebenarannya ke buku paket resmi"],
          ],
        },
        keyPoints: [
          "AI dapat belajar dari banyak data gambar dan suara, tetapi TIDAK memiliki nurani, perasaan empati, maupun budi pekerti.",
          "Gabungan algoritma koding rapi dan AI aman dapat dipakai siswa untuk proyek sekolah, seperti alat pemilah sampah kelas.",
        ],
        examTip: "Agar AI akurat membedakan foto apel dan jeruk, mesin harus dilatih memakai banyak DATA CONTOH GAMBAR yang tepat.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Bacaan Proyek Pemilah Sampah", keyRule: "Pecah tugas=dekomposisi; langkah urut=algoritma; Jika-Maka=kondisi; uji=cegah bug." },
      { questionRange: "Soal 5–10", topic: "Perangkat Digital, Biner & 4 Pilar Komputasional", keyRule: "Digital=laptop/tablet/smartwatch; Biner=0 dan 1; Pola=kesamaan; Abstraksi=ambil inti." },
      { questionRange: "Soal 11–16", topic: "Koding Visual (Sprite, Stage, Repeat, Debugging, Event)", keyRule: "Sprite=karakter; Stage=panggung; Repeat=ulangi; Debugging=perbaiki bug." },
      { questionRange: "Soal 17–19", topic: "Kata Sandi Kuat & Perlindungan Data Pribadi", keyRule: "Sandi kuat campur huruf-angka-simbol ('Bima#Sda5!92'); rahasiakan alamat & nomor HP." },
      { questionRange: "Soal 20–24", topic: "Pengenalan Kecerdasan Artifisial (AI) & Etika Belajar", keyRule: "AI belajar data gambar/suara; tak punya nurani/empati; cek ke buku paket." },
      { questionRange: "Soal 25–30", topic: "Cyberbullying, Phishing, Cek Fakta & Aturan 20-20-20", keyRule: "Waspada link hadiah; cantumkan sumber karya; jaga mata aturan 20-20-20." },
    ],
    antiMisconceptionTips: [
      "Berpikir Komputasional dapat dilatih tanpa menyalakan komputer (unplugged), misalnya menyusun langkah resep atau daftar piket secara runtut.",
      "Kecerdasan Artifisial (AI) tidak memiliki nurani atau empati; hasil jawaban AI wajib diverifikasi dengan buku paket Kemendikbudristek.",
    ],
  },
];
