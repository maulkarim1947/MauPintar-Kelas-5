import type { SubjectStudyModule } from "./studyMaterials";

export const EXTRA_STUDY_MODULES: SubjectStudyModule[] = [
  // 11. SENI MUSIK
  {
    subjectId: "senimusik",
    subjectName: "Seni Musik",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Seni Musik Kelas V (CP & ATP Fase C Lengkap) · Suara Manusia, Alat Musik, Notasi-Tangga Nada, Vokal & Ansambel",
    officialReferences: [
      "Buku Panduan Guru Seni Musik Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id) & Dokumen CP/ATP Fase C",
      "Buku Pendamping Erlangga (ESPS Seni Budaya Kelas 5), Modul KKG Sidoarjo, Ruangguru & Zenius Edukasi",
      "Kumpulan Lagu Wajib Nasional & Lagu Daerah Jawa Timur (Kemendikdasmen)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Jenis Suara Manusia (Ambitus) & Klasifikasi Alat Musik",
        summary: "Membedakan ambitus suara anak, wanita, pria serta fungsi melodis, harmonis, ritmis, dan cara memainkan alat musik.",
        table: {
          title: "Tabel Pembagian Suara Manusia & Kelompok Alat Musik",
          headers: ["Materi Unit 1", "Pengertian & Pembagian", "Ciri-Ciri & Perbedaan", "Contoh Nyata"],
          rows: [
            [
              "Suara Anak & Wanita",
              "Suara Anak (sebelum pubertas):\n1. Tinggi\n2. Rendah\nSuara Wanita Dewasa:\n1. Sopran (tinggi)\n2. Mezosopran (sedang)\n3. Alto (rendah)",
              "Ciri-ciri:\n1. Suara anak nyaring jernih\n2. Sopran mencapai nada tertinggi wanita\n3. Alto wilayah nada terendah wanita",
              "Paduan suara anak:\n- 2 jenis suara\nLagu seriosa tinggi:\n- Sopran",
            ],
            [
              "Suara Pria Dewasa",
              "Pembagian ambitus pria:\n1. Tenor (tinggi)\n2. Bariton (sedang)\n3. Bas (rendah)",
              "Ciri-ciri:\n1. Terbentuk setelah masa pubertas\n2. Tenor suara tertinggi pria\n3. Bas suara terberat & terendah",
              "Penyanyi Tenor:\n- Nada tinggi pria\nPenyanyi Bas:\n- Nada rendah berat",
            ],
            [
              "Fungsi Alat Musik",
              "Pengertian:\n1. Melodis: pembawa rangkaian nada lagu\n2. Harmonis: pengiring akor\n3. Ritmis: pengatur ketukan/tempo",
              "Perbedaan:\n1. Melodis punya do-re-mi\n2. Harmonis paduan banyak nada\n3. Ritmis tak bernada mutlak",
              "Melodis:\n- Pianika, suling, biola\nHarmonis: Gitar, piano\nRitmis: Tamborin, kendang",
            ],
            [
              "Cara Memainkan",
              "5 Teknik Bunyi:\n1. Ditiup\n2. Dipetik / Digesek\n3. Dipukul\n4. Digoyangkan",
              "Ciri-ciri Alat Khas:\n1. Angklung bergetar saat digoyang\n2. Gamelan Jatim dipukul memakai tabuh",
              "Gesek: Biola\nGoyang: Angklung (Jabar)\nPukul: Saron & bonang (gamelan)",
            ],
          ],
        },
        keyPoints: [
          "Ambitus tertinggi wanita = Sopran (terendah Alto); tertinggi pria = Tenor (terendah Bas).",
          "Angklung dibunyikan dengan digoyangkan; saron dan bonang gamelan dipukul; pianika = melodis.",
        ],
        examTip: "Bedakan fungsi: Pianika (melodis) ≠ Gitar/Piano (harmonis akor) ≠ Tamborin/Kendang (ritmis ketukan).",
      },
      {
        chapterNumber: "Unit 2",
        title: "Notasi Angka, Paranada, Kunci G, Ketukan & Tangga Nada",
        summary: "Menguasai simbol notasi angka, garis paranada, nilai ketukan not balok-tanda diam, serta tangga nada diatonis & pentatonis.",
        table: {
          title: "Tabel Notasi Angka, Nilai Not Balok & Tangga Nada",
          headers: ["Materi Unit 2", "Pengertian & Simbol", "Aturan / Interval / Ketukan", "Contoh & Lagu"],
          rows: [
            [
              "Notasi Angka",
              "Simbol angka 1–7:\n1=do, 2=re, 3=mi, 4=fa,\n5=sol, 6=la, 7=si",
              "Aturan Titik Oktaf:\n1. Titik DI ATAS: naik 1 oktaf\n2. Titik DI BAWAH: turun 1 oktaf\n3. Tanpa titik: oktaf sedang",
              "Angka 5 = sol\nAngka 1̇ = do tinggi",
            ],
            [
              "Paranada & Kunci G",
              "Paranada:\n5 garis sejajar & 4 spasi tempat menulis not balok",
              "Aturan Penulisan:\n1. Dihitung dari BAWAH ke atas\n2. Kunci G mulai dari garis ke-2",
              "Fungsi:\nStandar notasi musik internasional",
            ],
            [
              "Ketukan Not & Diam",
              "Birama 4/4:\n1. Not Penuh = 4 ketuk\n2. Not Setengah = 2 ketuk\n3. Seperempat = 1 ketuk\n4. Seperdelapan = ½ ketuk",
              "Tanda Diam (Istirahat):\n- Diam penuh = 4 ketuk\n- Diam setengah = 2 ketuk\n- Diam seperempat = 1 ketuk",
              "1 birama 4/4:\n- 2 not setengah, atau\n- 4 not seperempat",
            ],
            [
              "Tangga Nada",
              "Jenis Tangga Nada:\n1. Diatonis Mayor\n2. Diatonis Minor\n3. Pentatonis (5 nada)",
              "Perbedaan:\n1. Mayor: 1-1-½-1-1-1-½ (riang)\n2. Minor: 1-½-1-1-½-1-1 (syahdu)\n3. Pentatonis: Pelog & Slendro",
              "Mayor: Garuda Pancasila\nMinor: Mengheningkan Cipta\nPentatonis: Gamelan Jawa",
            ],
          ],
        },
        keyPoints: [
          "Paranada selalu punya 5 garis sejajar dan 4 spasi; Kunci G ditulis berawal dari garis kedua dari bawah.",
          "Tangga nada Mayor berkesan riang bersemangat; Minor berkesan syahdu/khidmat; Pentatonis (Pelog-Slendro) bernada 5.",
        ],
        examTip: "Hafal ketukan 4/4: Penuh=4, Setengah=2, Seperempat=1, Seperdelapan=½. Titik atas angka = oktaf tinggi.",
      },
      {
        chapterNumber: "Unit 3",
        title: "Organ Suara, Teknik Vokal, Dinamika & Lagu Daerah Jatim",
        summary: "Menguasai 3 organ penghasil suara, teknik vokal baku, tanda dinamika volume, dan lagu daerah Jawa Timur.",
        table: {
          title: "Tabel Organ Suara Manusia, Teknik Vokal & Tanda Dinamika",
          headers: ["Materi Unit 3", "Pengertian & Bagian", "Fungsi & Ciri Khas", "Contoh Penerapan"],
          rows: [
            [
              "3 Organ Suara",
              "Organ Pembentuk:\n1. Generator: paru & diafragma\n2. Vibrator: pita suara (laring)\n3. Resonator: rongga mulut/hidung",
              "Urutan Kerja:\nTenaga napas → getar pita suara → gema pantulan suara merdu",
              "Pernapasan terbaik:\n- Pernapasan DIAFRAGMA (napas panjang & stabil)",
            ],
            [
              "Teknik Vokal Baku",
              "Unsur Teknik:\n1. Artikulasi: kejelasan ucapan kata\n2. Intonasi: ketepatan tinggi nada\n3. Phrasing: pemenggalan kalimat",
              "Perbedaan:\n1. Artikulasi salah → lirik tak jelas\n2. Intonasi meleset → sumbang (fals)\n3. Phrasing atur jeda ambil napas",
              "Latihan:\n- Ucap a-i-u-e-o jelas\n- Bidik nada tepat\n- Sikap tubuh tegak",
            ],
            [
              "Tanda Dinamika",
              "Pengertian:\nTanda keras atau lembutnya volume suara saat menyanyi",
              "Istilah Penting:\n1. f (forte) = kuat / lantang\n2. p (piano) = lembut / pelan\n3. Crescendo = makin menguat",
              "Lagu perjuangan:\n- Memakai dinamika forte (f)",
            ],
            [
              "Lagu Daerah Jatim",
              "Pengertian:\nLagu tradisional warisan budaya Provinsi Jawa Timur",
              "Ciri-ciri:\n1. Berbahasa daerah setempat\n2. Lirik ceria berisi pesan moral",
              "Judul Populer:\n- 'Rek Ayo Rek'\n- 'Tanjung Perak'\n- 'Tanduk Majeng'",
            ],
          ],
        },
        keyPoints: [
          "Paru-paru & diafragma = Generator; pita suara = Vibrator; rongga mulut & hidung = Resonator.",
          "Teknik pernapasan paling baik untuk bernyanyi adalah pernapasan diafragma karena napas panjang dan suara stabil.",
        ],
        examTip: "Artikulasi = kejelasan pelafalan huruf; Intonasi = ketepatan membidik nada; f (forte) = kuat; p (piano) = lembut.",
      },
      {
        chapterNumber: "Unit 4",
        title: "Tanda Birama, Istilah Tempo & Pertunjukan Ansambel",
        summary: "Membedakan jenis birama, istilah kecepatan tempo lagu, serta ansambel sejenis vs campuran.",
        table: {
          title: "Tabel Birama, Istilah Tempo & Musik Ansambel",
          headers: ["Materi Unit 4", "Pengertian & Pembagian", "Ciri-Ciri & Ukuran", "Contoh Penerapan"],
          rows: [
            [
              "Tanda Birama",
              "Pengertian:\nJumlah ketukan tetap dalam tiap ruas birama",
              "Jenis Birama:\n1. 2/4 = 2 ketuk (tegas berbaris)\n2. 3/4 = 3 ketuk (ayun waltz)\n3. 4/4 = 4 ketuk (umum lagu)",
              "Lagu Mars:\n- Birama 2/4 atau 4/4\nBurung Kakak Tua: 3/4",
            ],
            [
              "Istilah Tempo",
              "Pengertian:\nUkuran cepat atau lambatnya lagu dinyanyikan",
              "3 Kelompok Utama:\n1. Allegro = cepat & gembira\n2. Moderato = sedang\n3. Andante / Largo = lambat",
              "Lagu wajib semangat:\n- Tempo Allegro\nLagu khidmat: Largo",
            ],
            [
              "Ansambel Sejenis",
              "Pengertian:\nBermain musik bersama memakai SATU jenis alat musik",
              "Ciri-ciri:\n1. Warna bunyi seragam\n2. Melatih kekompakan bersama",
              "Contoh:\n- Ansambel pianika saja\n- Ansambel rekorder saja",
            ],
            [
              "Ansambel Campuran",
              "Pengertian:\nBermain musik bersama memakai BERAGAM alat musik",
              "Ciri-ciri:\nMemadukan alat melodis, harmonis, & ritmis sekaligus",
              "Contoh:\n- Pianika + gitar + tamborin mengiringi lagu daerah",
            ],
          ],
        },
        keyPoints: [
          "Tempo cepat = Allegro; tempo sedang = Moderato; tempo lambat = Andante/Largo.",
          "Ansambel sejenis = satu jenis alat musik; Ansambel campuran = paduan melodis + harmonis + ritmis.",
        ],
        examTip: "Jangan tertukar: Tempo = kecepatan lagu (Allegro/Largo); Dinamika = keras-lembut suara (forte/piano).",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Bacaan Paduan Suara SDN Sidoarjo & Fungsi Alat", keyRule: "Diafragma; pianika=melodis; tamborin=ritmis; 'Rek Ayo Rek' lagu Jawa Timur." },
      { questionRange: "Soal 5–11", topic: "Suara Manusia & Cara Memainkan Alat Musik", keyRule: "Wanita: Sopran-Mezosopran-Alto; Pria: Tenor-Bariton-Bas; Biola gesek; Angklung goyang." },
      { questionRange: "Soal 12–16", topic: "Notasi Angka, Paranada & Ketukan Not Balok", keyRule: "5=sol; titik atas=oktaf tinggi; paranada 5 garis 4 spasi; penuh=4, setengah=2." },
      { questionRange: "Soal 17–22", topic: "Kunci G, Tangga Nada Diatonis, Tempo & Organ Suara", keyRule: "Mayor 1-1-1/2-1-1-1-1/2; Minor syahdu; Allegro=cepat; Paru-paru=generator." },
      { questionRange: "Soal 23–30", topic: "Teknik Vokal, Dinamika, Ansambel & Gamelan Jatim", keyRule: "Artikulasi-Intonasi-Phrasing; forte=kuat; ansambel campuran; saron/bonang dipukul." },
    ],
    antiMisconceptionTips: [
      "Angklung dibunyikan dengan cara DIGOYANGKAN, sedangkan gamelan saron dan bonang dengan cara DIPUKUL.",
      "Artikulasi berkaitan dengan kejelasan kata, sedangkan intonasi berkaitan dengan ketepatan tinggi rendah nada.",
    ],
  },

  // 12. SENI TARI
  {
    subjectId: "senitari",
    subjectName: "Seni Tari",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Seni Tari Kelas V (CP & ATP Fase C Lengkap) · Unsur Tari, Desain Kelompok, Pola Lantai, Tari Banjar Kemuning & Kreasi",
    officialReferences: [
      "Buku Panduan Guru Seni Tari Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id) & CP/ATP Fase C",
      "Buku Pendamping Erlangga (ESPS Seni Budaya), Modul KKG Sidoarjo, Ruangguru & Zenius Edukasi",
      "Dokumentasi Budaya Khas Sidoarjo: Tari Banjar Kemuning Kecamatan Sedati (Disdikbud Kab. Sidoarjo)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Unsur Utama & Unsur Pendukung Tari Tradisi Nusantara",
        summary: "Memahami 3 unsur utama tari (wiraga-wirama-wirasa) dan perbedaan rias, busana, properti, dan musik tari.",
        table: {
          title: "Tabel Unsur Utama, Musik Iringan, Properti & Busana Tari",
          headers: ["Unsur Tari", "Pengertian Baku", "Ciri-Ciri & Perbedaan", "Contoh Penerapan"],
          rows: [
            [
              "3 Unsur Utama",
              "Tiga pilar wajib tari:\n1. Wiraga (gerak tubuh)\n2. Wirama (irama/tempo)\n3. Wirasa (penghayatan rasa)",
              "Perbedaan Fungsi:\n1. Wiraga olah keterampilan fisik\n2. Wirama ketepatan gerak-musik\n3. Wirasa ekspresi mimik wajah",
              "Sedih:\n- Gerak lembut & raut sendu\nGagah: Gerak tegas & sorot tajam",
            ],
            [
              "Musik Iringan",
              "Jenis Sumber:\n1. Musik Internal: dari tubuh penari\n2. Musik Eksternal: dari alat musik luar",
              "Perbedaan:\n1. Internal: tepuk dada/tangan, petik jari, vokal penari\n2. Eksternal: gamelan, kendang, rekaman",
              "Internal:\n- Tari Saman (Aceh)\nEksternal:\n- Tari Remo (Gamelan)",
            ],
            [
              "Properti Tari",
              "Pengertian:\nBenda perlengkapan yang dipegang dan dimainkan penari",
              "Ciri-ciri:\n1. Memperkuat cerita & tema\n2. Membentuk dinamika gerak\n3. Bukan pakaian di badan",
              "Contoh Properti:\n- Sampur / selendang\n- Kipas, payung, piring\n- Gongseng (lonceng kaki)",
            ],
            [
              "Tata Rias & Busana",
              "Pengertian:\nRias = riasan wajah karakter\nBusana = kostum pakaian penari",
              "Syarat Busana SD:\n1. Mencerminkan budaya daerah\n2. Nyaman dipakai\n3. Tidak mengganggu gerak",
              "Banjar Kemuning:\n- Busana kuning-biru cerah\n- Rias memperjelas ekspresi",
            ],
          ],
        },
        keyPoints: [
          "Tiga unsur utama tari adalah WIRAGA (raga/gerak), WIRAMA (irama), dan WIRASA (penghayatan ekspresi).",
          "Bedakan: kostum di tubuh = TATA BUSANA, sedangkan benda yang dimainkan (sampur, kipas, piring) = PROPERTI.",
        ],
        examTip: "Tari Saman memakai musik INTERNAL (tepuk dada & suara penari); fungsi musik mengatur tempo dan suasana.",
      },
      {
        chapterNumber: "Unit 2",
        title: "Desain Kelompok, Pola Lantai & Level Gerak Tari",
        summary: "Menguasai 4 desain kelompok tari, variasi pola lantai lurus-lengkung, serta 3 level tinggi rendah gerak.",
        table: {
          title: "Tabel Desain Kelompok, Pola Lantai & Level Gerak",
          headers: ["Konsep Penataan", "Pengertian & Jenis", "Ciri-Ciri & Kesan Visual", "Contoh Formasi / Tari"],
          rows: [
            [
              "Desain Kelompok",
              "4 Bentuk Desain:\n1. Serempak (Unison)\n2. Selang-seling (Canon)\n3. Berimbang (Balanced)\n4. Terpecah (Broken)",
              "Perbedaan:\n1. Unison: gerak sama & bersamaan\n2. Canon: susul-menyusul bergantian\n3. Balanced: bobot kanan-kiri rata",
              "Unison: Kompak megah\nCanon: Baris 1 hit. 1, baris 2 hit. 3\nBalanced: 3 kiri = 3 kanan",
            ],
            [
              "Pola Lantai Lurus",
              "Garis lintasan lurus:\n1. Horizontal (ke samping)\n2. Vertikal (depan-belakang)\n3. Diagonal (menyudut)\n4. Zig-zag",
              "Ciri & Kesan:\n1. Tegas, kuat, dan gagah\n2. Cocok untuk tari kepahlawanan",
              "Horizontal:\n- Penari berjajar menyamping\nDiagonal: Menyilang panggung",
            ],
            [
              "Pola Lantai Lengkung",
              "Garis lengkung:\n1. Lingkaran penuh\n2. Setengah lingkaran\n3. Angka delapan",
              "Ciri & Kesan:\n1. Lembut, akrab, dan menyatu\n2. Menghubungkan penari melingkar",
              "Tari Lingkaran:\n- Tari Kecak (Bali)\n- Tari Pendet",
            ],
            [
              "3 Level Gerak Tari",
              "Tingkatan Ketinggian:\n1. Rendah (duduk/jongkok)\n2. Sedang (berdiri sejajar)\n3. Tinggi (jinjit/melompat)",
              "Fungsi Variasi:\nMembuat tarian dinamis dan tidak membosankan dilihat",
              "Level Rendah:\n- Duduk bersimpuh pembuka tari\nLevel Tinggi: Meloncat",
            ],
          ],
        },
        keyPoints: [
          "Unison = serempak bersamaan; Canon = selang-seling susul-menyusul; Balanced = seimbang kanan-kiri.",
          "Pola lantai garis lurus berkesan tegas/gagah, sedangkan pola lantai lingkaran berkesan lembut, akrab, dan menyatu.",
        ],
        examTip: "Pola lantai menyamping = Horizontal; menyudut = Diagonal; duduk bersimpuh = Level rendah.",
      },
      {
        chapterNumber: "Unit 3",
        title: "Apresiasi Tari Sidoarjo (Banjar Kemuning), Jatim & Nusantara",
        summary: "Mengenal sejarah, makna, properti, dan daerah asal tari kebanggaan Sidoarjo, Jawa Timur, serta Nusantara.",
        table: {
          title: "Tabel Ragam Tari Daerah Sidoarjo, Jawa Timur & Nusantara",
          headers: ["Nama Tarian", "Asal Daerah & Pencipta", "Makna & Ciri Khas", "Properti & Busana"],
          rows: [
            [
              "Tari Banjar Kemuning",
              "Asal:\nDesa Banjar Kemuning, Sedati, Sidoarjo\nPencipta:\nAgustinus Heri Sugianto (1999)",
              "Makna:\nKetegaran, doa, dan semangat istri nelayan pesisir Sidoarjo saat suami melaut",
              "Properti:\n- Sampur (selendang)\nBusana: Kuning & biru cerah",
            ],
            [
              "Tari Remo",
              "Asal:\nProvinsi Jawa Timur",
              "Ciri-ciri:\n1. Jiwa kepahlawanan gagah tegas\n2. Hentakan kaki berbunyi nyaring",
              "Properti Khas:\n- Gongseng (lonceng kecil di pergelangan kaki)",
            ],
            [
              "Tari Jejer Gandrung",
              "Asal:\nBanyuwangi, Jawa Timur",
              "Fungsi:\nTari penyambutan tamu agung dengan gerakan lincah dan anggun",
              "Properti:\n- Kipas & selendang",
            ],
            [
              "Tari Nusantara Lain",
              "Ragam Daerah:\n1. Tari Piring (Sumatra Barat)\n2. Tari Saman (Aceh)\n3. Jepin Selendang (Kalbar)",
              "Ciri Khas:\n1. Tari Piring: ayun piring cepat\n2. Saman: musik internal penari\n3. Jepin: kelembutan selendang",
              "Properti:\n- Piring keramik (Piring)\n- Selendang (Jepin Selendang)",
            ],
          ],
        },
        keyPoints: [
          "Tari Banjar Kemuning lahir di Kec. Sedati Sidoarjo (1999) karya Agustinus Heri Sugianto dengan properti sampur.",
          "Tari Remo khas Jawa Timur menggunakan lonceng kaki bernama gongseng; Tari Jejer Gandrung berasal dari Banyuwangi.",
        ],
        examTip: "Gongseng pada Tari Remo dipasang di PERGELANGAN KAKI penari agar berbunyi tiap kaki dihentakkan.",
      },
      {
        chapterNumber: "Unit 4",
        title: "4 Tahap Penciptaan Gerak Tari Kreasi Berkelompok",
        summary: "Menguasai urutan sistematis menyusun karya tari kreasi baru secara gotong royong dan disiplin.",
        table: {
          title: "Tabel 4 Tahap Penciptaan Tari Kreasi (CP & ATP Fase C)",
          headers: ["Urutan Tahap", "Pengertian Kegiatan", "Aktivitas Siswa Kelas 5", "Nilai Karakter"],
          rows: [
            [
              "1. Eksplorasi",
              "Pengertian:\nTahap awal mencari & mencoba berbagai kemungkinan gerak",
              "Aktivitas:\nMengamati gerak nelayan/ombak lalu mengolah gerak kepala, tangan, & kaki",
              "Kreatif &\nrasa ingin tahu",
            ],
            [
              "2. Improvisasi",
              "Pengertian:\nMengembangkan gerak temuan secara bebas & spontan",
              "Aktivitas:\nMemvariasikan tenaga kuat-lembut, tempo cepat-lambat, & ruang gerak",
              "Berani berekspresi &\nterbuka ide baru",
            ],
            [
              "3. Evaluasi",
              "Pengertian:\nMenyeleksi gerak yang indah & membuang yang kurang pas",
              "Aktivitas:\nMemilih rangkaian gerak terbaik yang serasi dengan tema & iringan",
              "Teliti, objektif,\n& musyawarah",
            ],
            [
              "4. Komposisi",
              "Pengertian:\nMenyusun gerak terpilih menjadi tarian utuh siap pentas",
              "Aktivitas:\nMengatur urutan awal-inti-akhir, level gerak, & pola lantai kelompok",
              "Gotong royong,\ndisiplin, & kompak",
            ],
          ],
        },
        keyPoints: [
          "Urutan 4 tahap wajib hafal: 1. Eksplorasi → 2. Improvisasi → 3. Evaluasi → 4. Komposisi.",
          "Penciptaan tari berkelompok menumbuhkan gotong royong, tanggung jawab, disiplin, dan saling menghargai.",
        ],
        examTip: "Tahap pertama penciptaan tari adalah EKSPLORASI; tahap penyusunan utuh berpola lantai adalah KOMPOSISI.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–4", topic: "Bacaan Tari Banjar Kemuning Khas Sidoarjo", keyRule: "Kec. Sedati Sidoarjo; Agustinus Heri Sugianto (1999); istri nelayan; properti sampur." },
      { questionRange: "Soal 5–13", topic: "Unsur Utama (Wiraga-Wirama-Wirasa) & Pendukung Tari", keyRule: "Musik internal (Saman) vs eksternal; tata rias ekspresi; busana nyaman; gongseng Tari Remo." },
      { questionRange: "Soal 14–18", topic: "Tari Piring & Desain Kelompok (Unison, Canon, Balanced)", keyRule: "Unison=serempak; Canon=selang-seling bergantian; Balanced=seimbang kanan-kiri." },
      { questionRange: "Soal 19–24", topic: "Pola Lantai & Tari Jejer Gandrung Banyuwangi", keyRule: "Horizontal=samping; Diagonal=menyudut; Lingkaran=lembut menyatu; Jejer Gandrung=Banyuwangi." },
      { questionRange: "Soal 25–30", topic: "Level Gerak, Jepin Selendang, 4 Tahap Cipta & Busana", keyRule: "Duduk bersimpuh=level rendah; 4 tahap Eksplorasi→Komposisi; busana pesisir kuning-biru." },
    ],
    antiMisconceptionTips: [
      "Gongseng pada Tari Remo dipasang di pergelangan KAKI penari, bukan dipegang dengan tangan.",
      "Properti tari adalah benda pendukung yang dimainkan (kipas, sampur, piring), berbeda dari kostum (tata busana).",
    ],
  },

  // 13. SENI TEATER
  {
    subjectId: "seniteater",
    subjectName: "Seni Teater",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Paket Kemendikbudristek Seni Teater Kelas V (CP & ATP Fase C Lengkap) · Olah Tubuh-Imajinasi, Blocking, Naskah Drama, Ludruk & Tablo",
    officialReferences: [
      "Buku Panduan Guru Seni Teater Kelas V SD (Kemendikbudristek / SIBI: buku.kemdikbud.go.id) & CP/ATP Fase C",
      "Buku Pendamping Erlangga, Modul KKG Sidoarjo, Ruangguru & Zenius Edukasi",
      "Pedoman Apresiasi Seni Pertunjukan Tradisional Jawa Timur (Ludruk & Teater Anak)",
    ],
    chapters: [
      {
        chapterNumber: "Unit 1",
        title: "Olah Tubuh, Vokal, Imajinasi & Pantomim",
        summary: "Menguasai permainan dasar teater, fungsi peregangan tubuh, perbedaan mimik dengan pantomim, dan sikap kerja sama.",
        table: {
          title: "Tabel Aktivitas Permainan Dasar Seni Teater Kelas 5 SD",
          headers: ["Aktivitas Teater", "Pengertian Kegiatan", "Tujuan & Ciri-Ciri", "Contoh Penerapan"],
          rows: [
            [
              "Cermin Ajaib",
              "Berpasangan menirukan tepat mimik & gerak teman di depan",
              "Tujuan:\nMelatih konsentrasi & kepekaan pengamatan teman",
              "Gerak serempak bagai pantulan cermin",
            ],
            [
              "Satu Benda Beribu Sikap",
              "Mengubah fungsi benda nyata lewat daya khayal (Benda Ajaib)",
              "Tujuan:\nMelatih imajinasi kreatif & penghayatan peran",
              "Tongkat jadi dayung perahu, sapu terbang, atau mikrofon",
            ],
            [
              "Kelompok Binatang & Ular",
              "Meniru gerak-suara hewan & berjalan barisan berbelok",
              "Aturan Wajib:\nLakukan PEREGANGAN dahulu agar otot lentur bebas cedera",
              "Melatih olah tubuh, vokal, dan koordinasi kelompok",
            ],
            [
              "Mimik vs Pantomim",
              "Pengertian:\n1. Mimik: ekspresi raut wajah\n2. Pantomim: teater gerak bisu",
              "Perbedaan:\n1. Pantomim menonjolkan gerak tubuh & mimik wajah\n2. Tanpa dialog kata sedikit pun",
              "Berakting membuka pintu imajiner tanpa bicara",
            ],
          ],
        },
        keyPoints: [
          "Seni Teater SD Kelas 5 membangun percaya diri, empati, konsentrasi, imajinasi, dan kolaborasi kelompok.",
          "Peregangan wajib sebelum latihan fisik agar tubuh lentur dan terhindar dari cedera otot.",
        ],
        examTip: "Cermin Ajaib = konsentrasi; Satu Benda Beribu Sikap = imajinasi; Pantomim = gerak + mimik TANPA suara kata.",
      },
      {
        chapterNumber: "Unit 2",
        title: "Pemeranan, Proyeksi Suara, Blocking & Improvisasi",
        summary: "Menguasai kejelasan vokal panggung, posisi blocking yang benar, properti pentas, improvisasi santun, dan peran sutradara.",
        table: {
          title: "Tabel Teknik Pemeranan, Vokal, Blocking & Tugas Sutradara",
          headers: ["Teknik Pentas", "Pengertian Baku", "Ciri & Aturan Benar", "Kesalahan Dihindari"],
          rows: [
            [
              "Artikulasi & Proyeksi",
              "Artikulasi:\nKejelasan pengucapan huruf/kata\nProyeksi Suara:\nDaya jangkau suara ke penonton",
              "Aturan:\n1. Pengucapan jelas lantang\n2. Terdengar hingga bangku paling belakang",
              "Berbisik pelan atau memotong akhir kata",
            ],
            [
              "Reka Adegan & Improvisasi",
              "Improvisasi:\nBerdialog & berakting spontan tanpa teks hafalan persis",
              "Cara Jika Lupa Dialog:\n1. Tetap tenang jangan panik\n2. Dengarkan lawan main\n3. Lanjutkan alur cerita santun",
              "Diam membeku atau menyalahkan teman di panggung",
            ],
            [
              "Blocking Panggung",
              "Pengaturan posisi berdiri, duduk, & arah pindah pemain di panggung",
              "Ciri Blocking Baik:\n1. Serong/menghadap penonton\n2. Tidak saling menutupi antaraktor",
              "Membelakangi penonton terus-menerus",
            ],
            [
              "Properti & Sutradara",
              "Properti: benda pelengkap aksi\nSutradara: pemimpin latihan & pentas",
              "Tugas Sutradara:\nMengarahkan akting pemain & menyatukan unsur artistik",
              "Memakai benda pentas tak sesuai naskah",
            ],
          ],
        },
        keyPoints: [
          "Bila lupa dialog di atas panggung, tetap tenang melakukan improvisasi agar cerita terus mengalir wajar.",
          "Blocking mengatur posisi aktor agar mimik terlihat dan suara tertangkap penonton, bukan membelakangi penonton.",
        ],
        examTip: "Proyeksi suara = jangkauan suara agar penonton belakang mendengar; Blocking = tata posisi aktor di panggung.",
      },
      {
        chapterNumber: "Unit 3",
        title: "Penokohan, Struktur Naskah Drama & Teater Ludruk Jatim",
        summary: "Membedakan watak tokoh drama, bagian naskah (prolog-monolog-epilog-kramagung), dan seni teater tradisional Jawa Timur.",
        table: {
          title: "Tabel Penokohan, Bagian Naskah & Teater Tradisional Jatim",
          headers: ["Unsur Naskah / Teater", "Pengertian Baku", "Ciri-Ciri & Posisi", "Contoh Nyata"],
          rows: [
            [
              "3 Jenis Tokoh",
              "1. Protagonis: tokoh baik teladan\n2. Antagonis: tokoh penentang\n3. Tritagonis: tokoh penengah bijak",
              "Perbedaan:\n1. Protagonis pembawa nilai baik\n2. Antagonis pembuat konflik\n3. Tritagonis pendamai masalah",
              "Protagonis: Anak jujur\nTritagonis: Guru bijak",
            ],
            [
              "Prolog & Epilog",
              "1. Prolog: kata pengantar pembuka\n2. Epilog: kata penutup cerita",
              "Posisi Naskah:\n- Prolog di awal sebelum adegan 1\n- Epilog di akhir berisi pesan moral",
              "Epilog menyampaikan amanat cerita kepada penonton",
            ],
            [
              "Monolog vs Dialog",
              "1. Monolog: satu tokoh bicara sendiri\n2. Dialog: percakapan antartokoh",
              "Perbedaan dengan Pantomim:\n- Monolog BERSUARA lantang\n- Pantomim BISU tanpa suara",
              "Monolog mengungkapkan isi hati satu tokoh di panggung",
            ],
            [
              "Kramagung & Ludruk",
              "1. Kramagung: petunjuk laku gerak\n2. Ludruk: teater tradisi Jawa Timur",
              "Ciri Khas:\n1. Kramagung ditulis dalam tanda kurung & TIDAK dibaca keras\n2. Ludruk dibuka Tari Remo + gamelan",
              "Kramagung:\n'(berjalan ke pintu)'\nLudruk: Suroboyo/Sidoarjo",
            ],
          ],
        },
        keyPoints: [
          "Prolog = pembuka awal; Monolog = bicara seorang diri; Epilog = penutup pesan moral; Kramagung = petunjuk dalam kurung.",
          "Ludruk merupakan seni teater tradisional Jawa Timur yang diiringi gamelan, kidungan, dan Tari Remo.",
        ],
        examTip: "Jangan tertukar: Monolog (1 orang berbicara bersuara) ≠ Pantomim (tanpa kata). Kramagung dalam kurung TIDAK dibaca.",
      },
      {
        chapterNumber: "Unit 4",
        title: "Tata Artistik Panggung, Tablo & Apresiasi Pementasan",
        summary: "Mengenal 4 unsur tata artistik panggung, teknik adegan beku tablo, dan etika menghargai karya teater teman.",
        table: {
          title: "Tabel Unsur Tata Artistik, Tablo & Apresiasi Pertunjukan",
          headers: ["Elemen Pementasan", "Pengertian Singkat", "Fungsi & Ciri-Ciri", "Contoh di Sekolah"],
          rows: [
            [
              "Tata Panggung (Dekor)",
              "Penataan latar tempat, benda, & ruang bermain di pentas",
              "Fungsi:\nMenghidupkan suasana tempat cerita (pasar, hutan, sekolah)",
              "Dekor pohon dari kardus bekas & meja kelas",
            ],
            [
              "Rias, Kostum & Bunyi",
              "Rias-kostum penguat tokoh; Tata bunyi pengiring suara",
              "Fungsi:\n1. Bedakan karakter & usia tokoh\n2. Bangun suasana tegang/hujan",
              "Bedak keriput tokoh nenek; kentongan suara petir",
            ],
            [
              "Tablo (Gambar Hidup)",
              "Pengertian:\nAdegan membeku diam tanpa suara seperti patung",
              "Ciri-ciri:\n1. Menahan pose ekspresi tubuh\n2. Menonjolkan adegan puncak",
              "Semua pemain mematung saat peluit tanda berbunyi",
            ],
            [
              "Etika Apresiasi",
              "Sikap penonton menghargai pementasan kelompok lain",
              "Ciri Sikap Baik:\n1. Menyimak tertib tanpa ribut\n2. Beri tepuk tangan di akhir",
              "Tepuk tangan hangat menumbuhkan percaya diri teman",
            ],
          ],
        },
        keyPoints: [
          "Tablo adalah adegan membeku diam seperti patung untuk mempertegas komposisi ekspresi adegan penting.",
          "Tata artistik panggung meliputi tata dekorasi, tata rias dan kostum, tata cahaya, serta tata suara.",
        ],
        examTip: "Tablo = berhenti diam mematung; Apresiasi baik saat teman tampil = menyimak tertib lalu bertepuk tangan.",
      },
    ],
    questionMappings: [
      { questionRange: "Soal 1–7", topic: "Bacaan Cermin Ajaib, Satu Benda Beribu Sikap & Latihan Dasar", keyRule: "Cermin Ajaib=konsentrasi; Satu Benda=imajinasi; Kelompok Binatang=tubuh & vokal." },
      { questionRange: "Soal 8–15", topic: "Koordinasi, Mimik, Pantomim, Peregangan, Proyeksi & Improvisasi", keyRule: "Pantomim tanpa kata; peregangan cegah cedera; improvisasi saling dengar & santun." },
      { questionRange: "Soal 16–20", topic: "Blocking, Benda Ajaib, Properti & Tugas Sutradara", keyRule: "Blocking jangan membelakangi penonton terus; properti benda pentas; sutradara pimpin latihan." },
      { questionRange: "Soal 21–25", topic: "Protagonis, Antagonis, Tritagonis, Prolog & Monolog", keyRule: "Protagonis baik, Antagonis penentang, Tritagonis penengah; Prolog awal; Monolog bicara sendiri." },
      { questionRange: "Soal 26–30", topic: "Epilog, Kramagung, Ludruk Jawa Timur, Tablo & Apresiasi", keyRule: "Epilog penutup moral; Kramagung petunjuk di kurung; Ludruk khas Jatim; Tablo mematung." },
    ],
    antiMisconceptionTips: [
      "Monolog dilakukan oleh satu aktor dengan BERBICARA di panggung, sedangkan Pantomim sama sekali TANPA kata.",
      "Kramagung adalah teks petunjuk gerakan dalam tanda kurung pada naskah yang hanya diperagakan, tidak dibaca keras.",
    ],
  },

  // 14. KODING & KECERDASAN ARTIFISIAL
  {
    subjectId: "koding",
    subjectName: "Koding & KA",
    voiceLang: "id-ID",
    moduleSubtitle:
      "Buku Panduan Kemendikdasmen Koding & Kecerdasan Artifisial Kelas V Fase C (CP & ATP Lengkap) · Komputasional, Blok Visual, Keamanan Digital & AI",
    officialReferences: [
      "Buku Panduan Guru & CP/ATP Koding dan Kecerdasan Artifisial SD Fase C (Kemendikdasmen / SIBI: buku.kemdikbud.go.id)",
      "Modul Penguatan Literasi Digital KKG SD Kabupaten Sidoarjo & Asesmen Pusmendik",
      "Artikel Edukasi Literasi Digital & Pengenalan AI untuk Anak (Ruangguru, Zenius & Erlangga Informatika SD)",
    ],
    chapters: [
      {
        chapterNumber: "Bab 1",
        title: "Teknologi Digital, Biner & 4 Pilar Berpikir Komputasional",
        summary: "Membedakan perangkat digital vs analog, mengenal sistem biner, serta menguasai 4 pilar berpikir komputasional.",
        table: {
          title: "Tabel Perangkat Digital, Bahasa Biner & 4 Pilar Komputasional",
          headers: ["Konsep / Pilar", "Pengertian Baku", "Ciri-Ciri & Perbedaan", "Contoh Penerapan"],
          rows: [
            [
              "Digital vs Analog",
              "1. Digital: mengolah data angka biner elektronik\n2. Analog: sinyal mekanik/manual",
              "Bahasa Biner Komputer:\nHanya memakai dua angka: 0 dan 1",
              "Digital: Laptop, tablet, smartwatch\nAnalog: Jam pasir, termometer raksa",
            ],
            [
              "1. Dekomposisi",
              "Pengertian:\nMemecah masalah besar menjadi bagian-bagian kecil",
              "Ciri-ciri:\n1. Tugas berat jadi ringan\n2. Mudah dikerjakan berkelompok",
              "Memecah proyek pemilah sampah jadi 3 tugas terpisah",
            ],
            [
              "2. Pengenalan Pola",
              "Pengertian:\nMencari kesamaan ciri atau kejadian yang berulang",
              "Manfaat:\nMemprediksi langkah atau masalah serupa lebih cepat",
              "Mengenali jenis sampah organik dari warna/bentuk serupa",
            ],
            [
              "3. Abstraksi & 4. Algoritma",
              "3. Abstraksi: fokus pada inti penting & abaikan detail tak perlu\n4. Algoritma: urutan langkah logis",
              "Perbedaan:\n1. Abstraksi menyaring info kunci\n2. Algoritma harus URUT awal sampai akhir (bisa unplugged)",
              "Abstraksi: Abaikan warna bungkus\nAlgoritma: Langkah resep urut",
            ],
          ],
        },
        keyPoints: [
          "Hafal 4 pilar: DEkomposisi (pecah kecil), POla (cari kesamaan), ABstraksi (ambil inti), ALgoritma (langkah urut).",
          "Berpikir komputasional dapat dilatih tanpa komputer (unplugged), misalnya menyusun langkah resep atau daftar piket.",
        ],
        examTip: "Bahasa biner komputer hanya angka 0 dan 1; langkah memasak atau antre secara urut = Algoritma.",
      },
      {
        chapterNumber: "Bab 2",
        title: "Pemrograman Visual (Blok Kode), Event, Loop & Debugging",
        summary: "Menguasai komponen pemrograman blok visual (Scratch/Blockly), alur logika blok, dan cara memperbaiki bug.",
        table: {
          title: "Tabel Komponen & Logika Dasar Pemrograman Blok Visual",
          headers: ["Istilah Koding", "Pengertian Baku", "Fungsi & Ciri Kerja", "Contoh Blok Kode"],
          rows: [
            [
              "Sprite & Stage",
              "1. Sprite: karakter/objek yang diprogram\n2. Stage: panggung latar tampilan",
              "Perbedaan:\n- Sprite menerima & jalankan kode\n- Stage tempat latar bergerak",
              "Sprite kucing berjalan di atas Stage halaman sekolah",
            ],
            [
              "Event & Sequence",
              "1. Event: blok pemicu awal aksi\n2. Sequence: urutan perintah",
              "Aturan Kerja:\nDijalankan berurutan dari blok atas ke bawah",
              "'Ketika bendera hijau diklik' → maju 10 langkah",
            ],
            [
              "Repeat & If-Then",
              "1. Repeat: perulangan perintah\n2. If-Then: percabangan syarat",
              "Perbedaan:\n- Repeat hemat penulisan blok\n- If-Then pilih aksi jika syarat benar",
              "Repeat 5x: maju 10 langkah\nJika sampah daun → tempat hijau",
            ],
            [
              "Bug & Debugging",
              "1. Bug: kesalahan kode program\n2. Debugging: proses mencari & memperbaiki bug",
              "Langkah:\nUji program berkali-kali agar hasil berjalan akurat",
              "Memperbaiki karakter yang salah arah berjalan mundur",
            ],
          ],
        },
        keyPoints: [
          "Sprite = karakter objek yang bergerak; Stage = panggung/latar tempat karakter tampil.",
          "Bug berarti kesalahan dalam program; proses mencari dan membetulkannya disebut Debugging.",
        ],
        examTip: "Pemicu awal bendera hijau = Event; mengulang gerakan = Repeat; syarat 'Jika-Maka' = Kondisi (If-Then).",
      },
      {
        chapterNumber: "Bab 3",
        title: "Keamanan Akun, Perlindungan Data Pribadi & Literasi Digital",
        summary: "Menerapkan kata sandi kuat, melindungi privasi, mewaspadai phishing & cyberbullying, serta aturan kesehatan layar.",
        table: {
          title: "Tabel Keamanan Digital, Anti-Cyberbullying & Etika Internet",
          headers: ["Topik Digital", "Praktik Aman & Benar", "Bahaya & Larangan", "Contoh Tindakan"],
          rows: [
            [
              "Kata Sandi Kuat",
              "Syarat Sandi Kuat:\n1. Huruf besar & kecil\n2. Angka & simbol unik\n3. Minimal 8 karakter",
              "Hindari:\nTanggal lahir, nama sendiri, atau '123456'",
              "Aman: 'Bima#Sda5!92'\nLemah: '12345678'",
            ],
            [
              "Data Pribadi & Phishing",
              "Data Wajib Rahasia:\n1. Alamat rumah lengkap\n2. Nomor telepon & sandi\n3. Identitas keluarga",
              "Bahaya Phishing:\nPenipuan link hadiah palsu pencuri akun & sandi",
              "Abaikan link hadiah asing lalu segera lapor orang tua/guru",
            ],
            [
              "Etika, Hoaks & Hak Cipta",
              "Ciri Cek Fakta:\n1. Periksa ke situs resmi\n2. Cantumkan nama pembuat karya",
              "Larangan:\n1. Cyberbullying (mengejek online)\n2. Plagiarisme tanpa izin",
              "Hormati teman di grup chat & tulis sumber kutipan karya",
            ],
            [
              "Kesehatan Layar",
              "Aturan 20-20-20:\nSetiap 20 menit melihat layar",
              "Tindakan Sehat:\nLihat benda berjarak 20 kaki selama 20 detik",
              "Mencegah mata lelah dan sakit kepala saat belajar online",
            ],
          ],
        },
        keyPoints: [
          "Alamat rumah, nomor HP, dan password adalah data pribadi yang dilarang dibagikan ke sembarang orang online.",
          "Aturan 20-20-20 menjaga kesehatan mata: 20 menit menatap layar, lihat jarak 20 kaki selama 20 detik.",
        ],
        examTip: "Mendapat pesan tautan hadiah game mencurigakan: JANGAN klik/isi data, abaikan dan lapor orang tua/guru.",
      },
      {
        chapterNumber: "Bab 4",
        title: "Kecerdasan Artifisial (AI): Cara Kerja, Batasan & Etika",
        summary: "Memahami pengertian AI, pentingnya data latih, perbedaan AI dengan manusia, dan etika jujur dalam belajar.",
        table: {
          title: "Tabel Cara Kerja Kecerdasan Artifisial (AI) & Etika Belajar",
          headers: ["Aspek AI", "Pengertian & Cara Kerja", "Keunggulan vs Batasan", "Sikap Pengguna Bijak"],
          rows: [
            [
              "Pengertian & Contoh",
              "Pengertian:\nProgram komputer yang meniru cara belajar & kenali pola",
              "Contoh di Sekitar Kita:\n1. Asisten suara cerdas\n2. Filter pengenal wajah\n3. Pemilah sampah kamera",
              "Membantu pekerjaan manusia agar lebih cepat & praktis",
            ],
            [
              "Data Latih (Training)",
              "Cara Kerja AI:\nInput → Belajar dari ribuan Data Latih → Prediksi Output",
              "Aturan Akurasi:\nMakin banyak & akurat data contoh, kian tepat prediksi AI",
              "Butuh ribuan foto apel & jeruk agar AI tepat memilah",
            ],
            [
              "AI vs Manusia",
              "Perbandingan:\nAI unggul hitung cepat dan simpan data besar",
              "Batasan Mutlak AI:\n1. Tidak punya hati nurani\n2. Tidak punya empati & budi pekerti",
              "Keputusan moral, adil, dan kasih sayang tetap tugas manusia",
            ],
            [
              "Kejujuran Memakai AI",
              "Fungsi Tepat Belajar:\nSebagai alat bantu berlatih memahami materi sulit",
              "Larangan:\nMenyalin mentah jawaban AI untuk ujian atau tugas",
              "Selalu cek kebenaran hasil AI ke buku paket Kemendikbud",
            ],
          ],
        },
        keyPoints: [
          "Kecerdasan Artifisial (AI) bekerja mengenali pola dari data latih, tetapi TIDAK punya hati nurani maupun empati.",
          "Gabungan algoritma koding yang rapi dan AI aman dapat dimanfaatkan siswa untuk proyek nyata pemilah sampah sekolah.",
        ],
        examTip: "Agar AI akurat mengenali gambar benda, mesin perlu dilatih menggunakan banyak DATA CONTOH GAMBAR yang tepat.",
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
      "Berpikir Komputasional dapat dilatih tanpa menyalakan komputer (unplugged), misalnya menyusun langkah resep secara urut.",
      "Kecerdasan Artifisial (AI) tidak memiliki nurani atau empati; setiap informasi AI wajib diverifikasi dengan buku paket resmi.",
    ],
  },
];
