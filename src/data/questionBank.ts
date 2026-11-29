export type OptionKey = "A" | "B" | "C" | "D";

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface ExamQuestion {
  number: number;
  question: string;
  options: QuestionOption[];
  correctKey: OptionKey;
  passageTitle?: string;
  passageText?: string;
}

export interface ExamSubject {
  id: string;
  name: string;
  shortName: string;
  blockColor: string;
  accentLabel: string;
  voiceLang: "id-ID" | "en-US";
  iconKey: string;
  desc: string;
  questions: ExamQuestion[];
}

export const SUBJECTS: ExamSubject[] = [
  {
    "id": "pancasila",
    "name": "Pendidikan Pancasila",
    "shortName": "Pancasila",
    "blockColor": "#C83232",
    "accentLabel": "Blok Redstone",
    "voiceLang": "id-ID",
    "iconKey": "shield",
    "desc": "Sejarah BPUPKI, Nilai Sila, Norma & Musyawarah",
    "questions": [
      {
        "number": 1,
        "question": "Tokoh yang mengusulkan nama \"Pancasila\" sebagai dasar negara pada tanggal 1 Juni 1945 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Mohammad Yamin"
          },
          {
            "key": "B",
            "text": "Prof. Dr. Soepomo"
          },
          {
            "key": "C",
            "text": "Ir. Soekarno"
          },
          {
            "key": "D",
            "text": "Dr. Radjiman Wedyodiningrat"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada sidang pertama BPUPKI, para tokoh bangsa berdiskusi untuk merumuskan dasar negara Indonesia merdeka. Pada tanggal 29 Mei 1945, Mohammad Yamin menyampaikan lima asas dasar negara. Kemudian pada 31 Mei 1945, Prof. Dr. Soepomo mengusulkan paham integralistik. Pada tanggal 1 Juni 1945, Ir. Soekarno berpidato mengusulkan lima dasar negara yang diberi nama Pancasila. Selanjutnya, Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945, hingga akhirnya Pancasila resmi ditetapkan sebagai dasar negara pada 18 Agustus 1945."
      },
      {
        "number": 2,
        "question": "Naskah dasar negara yang dirumuskan oleh Panitia Sembilan pada tanggal 22 Juni 1945 dikenal dengan sebutan ....",
        "options": [
          {
            "key": "A",
            "text": "Sumpah Pemuda"
          },
          {
            "key": "B",
            "text": "Piagam Jakarta"
          },
          {
            "key": "C",
            "text": "Proklamasi Kemerdekaan"
          },
          {
            "key": "D",
            "text": "Dekrit Presiden"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada sidang pertama BPUPKI, para tokoh bangsa berdiskusi untuk merumuskan dasar negara Indonesia merdeka. Pada tanggal 29 Mei 1945, Mohammad Yamin menyampaikan lima asas dasar negara. Kemudian pada 31 Mei 1945, Prof. Dr. Soepomo mengusulkan paham integralistik. Pada tanggal 1 Juni 1945, Ir. Soekarno berpidato mengusulkan lima dasar negara yang diberi nama Pancasila. Selanjutnya, Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945, hingga akhirnya Pancasila resmi ditetapkan sebagai dasar negara pada 18 Agustus 1945."
      },
      {
        "number": 3,
        "question": "Berdasarkan teks bacaan di atas, Pancasila resmi ditetapkan sebagai dasar negara Republik Indonesia pada tanggal ....",
        "options": [
          {
            "key": "A",
            "text": "29 April 1945"
          },
          {
            "key": "B",
            "text": "29 Mei 1945"
          },
          {
            "key": "C",
            "text": "1 Juni 1945"
          },
          {
            "key": "D",
            "text": "18 Agustus 1945"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada sidang pertama BPUPKI, para tokoh bangsa berdiskusi untuk merumuskan dasar negara Indonesia merdeka. Pada tanggal 29 Mei 1945, Mohammad Yamin menyampaikan lima asas dasar negara. Kemudian pada 31 Mei 1945, Prof. Dr. Soepomo mengusulkan paham integralistik. Pada tanggal 1 Juni 1945, Ir. Soekarno berpidato mengusulkan lima dasar negara yang diberi nama Pancasila. Selanjutnya, Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945, hingga akhirnya Pancasila resmi ditetapkan sebagai dasar negara pada 18 Agustus 1945."
      },
      {
        "number": 4,
        "question": "Tokoh yang menyampaikan usulan paham integralistik pada sidang BPUPKI tanggal 31 Mei 1945 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Drs. Mohammad Hatta"
          },
          {
            "key": "B",
            "text": "Prof. Dr. Soepomo"
          },
          {
            "key": "C",
            "text": "H. Agus Salim"
          },
          {
            "key": "D",
            "text": "Achmad Soebardjo"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada sidang pertama BPUPKI, para tokoh bangsa berdiskusi untuk merumuskan dasar negara Indonesia merdeka. Pada tanggal 29 Mei 1945, Mohammad Yamin menyampaikan lima asas dasar negara. Kemudian pada 31 Mei 1945, Prof. Dr. Soepomo mengusulkan paham integralistik. Pada tanggal 1 Juni 1945, Ir. Soekarno berpidato mengusulkan lima dasar negara yang diberi nama Pancasila. Selanjutnya, Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945, hingga akhirnya Pancasila resmi ditetapkan sebagai dasar negara pada 18 Agustus 1945."
      },
      {
        "number": 5,
        "question": "Ketua Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (BPUPKI) yang dibentuk pada 29 April 1945 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Ir. Soekarno"
          },
          {
            "key": "B",
            "text": "Dr. Radjiman Wedyodiningrat"
          },
          {
            "key": "C",
            "text": "Drs. Mohammad Hatta"
          },
          {
            "key": "D",
            "text": "Mohammad Yamin"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 6,
        "question": "Tanggal 1 Juni diperingati oleh bangsa Indonesia setiap tahunnya sebagai hari ....",
        "options": [
          {
            "key": "A",
            "text": "Kebangkitan Nasional"
          },
          {
            "key": "B",
            "text": "Lahir Pancasila"
          },
          {
            "key": "C",
            "text": "Kesaktian Pancasila"
          },
          {
            "key": "D",
            "text": "Pahlawan Nasional"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 7,
        "question": "Salah satu usulan asas dasar negara yang disampaikan oleh Mohammad Yamin pada tanggal 29 Mei 1945 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Peri Kebangsaan"
          },
          {
            "key": "B",
            "text": "Paham Integralistik"
          },
          {
            "key": "C",
            "text": "Bhinneka Tunggal Ika"
          },
          {
            "key": "D",
            "text": "Trias Politika"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 8,
        "question": "Berikut ini yang merupakan anggota Panitia Sembilan perumus Piagam Jakarta adalah ....",
        "options": [
          {
            "key": "A",
            "text": "K.H. Wahid Hasyim dan H. Agus Salim"
          },
          {
            "key": "B",
            "text": "Jenderal Soedirman dan Bung Tomo"
          },
          {
            "key": "C",
            "text": "Ki Hajar Dewantara dan R.A. Kartini"
          },
          {
            "key": "D",
            "text": "Pangeran Diponegoro dan Pattimura"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 9,
        "question": "Berdoa sebelum memulai pelajaran di kelas dan menghormati teman yang berbeda agama merupakan pengamalan Pancasila sila ke-....",
        "options": [
          {
            "key": "A",
            "text": "pertama"
          },
          {
            "key": "B",
            "text": "kedua"
          },
          {
            "key": "C",
            "text": "ketiga"
          },
          {
            "key": "D",
            "text": "keempat"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 10,
        "question": "Menolong teman yang terjatuh di halaman sekolah tanpa membeda-bedakan latar belakangnya sesuai dengan nilai Pancasila sila ....",
        "options": [
          {
            "key": "A",
            "text": "Ketuhanan Yang Maha Esa"
          },
          {
            "key": "B",
            "text": "Kemanusiaan yang Adil dan Beradab"
          },
          {
            "key": "C",
            "text": "Persatuan Indonesia"
          },
          {
            "key": "D",
            "text": "Keadilan Sosial bagi Seluruh Rakyat Indonesia"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 11,
        "question": "Contoh pembiasaan perilaku yang mencerminkan sila ketiga Pancasila di lingkungan sekolah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "melaksanakan ibadah sesuai keyakinan masing-masing"
          },
          {
            "key": "B",
            "text": "melakukan pemilihan ketua kelas secara musyawarah"
          },
          {
            "key": "C",
            "text": "bergotong royong membersihkan ruang kelas bersama teman"
          },
          {
            "key": "D",
            "text": "berbagi bekal makanan kepada teman yang tidak membawa bekal"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 12,
        "question": "Pemilihan ketua kelas melalui musyawarah untuk mencapai mufakat merupakan wujud penerapan sila keempat Pancasila yang dilambangkan dengan ....",
        "options": [
          {
            "key": "A",
            "text": "bintang emas"
          },
          {
            "key": "B",
            "text": "rantai emas"
          },
          {
            "key": "C",
            "text": "pohon beringin"
          },
          {
            "key": "D",
            "text": "kepala banteng"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 13,
        "question": "Sikap adil terhadap sesama, tidak bersikap boros, dan membantu tetangga yang membutuhkan sesuai dengan sila ke-....",
        "options": [
          {
            "key": "A",
            "text": "2"
          },
          {
            "key": "B",
            "text": "3"
          },
          {
            "key": "C",
            "text": "4"
          },
          {
            "key": "D",
            "text": "5"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 14,
        "question": "Pembiasaan perilaku Pancasila di lingkungan rumah dapat ditunjukkan dengan cara ....",
        "options": [
          {
            "key": "A",
            "text": "mematuhi rambu-rambu lalu lintas di jalan raya"
          },
          {
            "key": "B",
            "text": "ikut serta dalam kegiatan kerja bakti membersihkan selokan desa"
          },
          {
            "key": "C",
            "text": "menghormati orang tua dan membantu pekerjaan rumah"
          },
          {
            "key": "D",
            "text": "datang ke sekolah tepat waktu sebelum bel berbunyi"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 15,
        "question": "Aturan atau pedoman yang mengatur perilaku manusia dalam kehidupan bermasyarakat agar tercipta ketertiban dan keharmonisan disebut ....",
        "options": [
          {
            "key": "A",
            "text": "sanksi"
          },
          {
            "key": "B",
            "text": "norma"
          },
          {
            "key": "C",
            "text": "hak"
          },
          {
            "key": "D",
            "text": "sejarah"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 16,
        "question": "Norma yang bersumber dari ajaran Tuhan Yang Maha Esa atau kitab suci adalah norma ....",
        "options": [
          {
            "key": "A",
            "text": "agama"
          },
          {
            "key": "B",
            "text": "kesusilaan"
          },
          {
            "key": "C",
            "text": "kesopanan"
          },
          {
            "key": "D",
            "text": "hukum"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 17,
        "question": "Sanksi yang diterima seseorang apabila melanggar norma kesusilaan adalah ....",
        "options": [
          {
            "key": "A",
            "text": "hukuman penjara dan denda uang"
          },
          {
            "key": "B",
            "text": "dikucilkan dan dicela oleh warga sekitar"
          },
          {
            "key": "C",
            "text": "rasa menyesal, malu, dan bersalah di dalam hati"
          },
          {
            "key": "D",
            "text": "mendapat surat tilang dari petugas kepolisian"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 18,
        "question": "Mengucapkan salam saat bertamu, berbicara santun kepada guru, dan meminta izin sebelum meminjam barang teman merupakan penerapan norma ....",
        "options": [
          {
            "key": "A",
            "text": "hukum"
          },
          {
            "key": "B",
            "text": "agama"
          },
          {
            "key": "C",
            "text": "kesopanan"
          },
          {
            "key": "D",
            "text": "kesusilaan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 19,
        "question": "Norma yang bersifat tertulis, dibuat oleh lembaga negara yang berwenang, serta memiliki sanksi tegas berupa denda atau penjara adalah norma ....",
        "options": [
          {
            "key": "A",
            "text": "kesopanan"
          },
          {
            "key": "B",
            "text": "kesusilaan"
          },
          {
            "key": "C",
            "text": "agama"
          },
          {
            "key": "D",
            "text": "hukum"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 20,
        "question": "Contoh penerapan norma hukum di lingkungan masyarakat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "memakai helm dan mematuhi rambu lalu lintas saat berkendara"
          },
          {
            "key": "B",
            "text": "mencium tangan orang tua sebelum berangkat sekolah"
          },
          {
            "key": "C",
            "text": "berdoa sebelum dan sesudah makan bersama keluarga"
          },
          {
            "key": "D",
            "text": "tidak menyontek saat mengerjakan ulangan harian"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 21,
        "question": "Segala sesuatu yang mutlak menjadi milik kita sejak lahir atau layak kita terima setelah melaksanakan kewajiban disebut ....",
        "options": [
          {
            "key": "A",
            "text": "kewajiban"
          },
          {
            "key": "B",
            "text": "hak"
          },
          {
            "key": "C",
            "text": "norma"
          },
          {
            "key": "D",
            "text": "sanksi"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 22,
        "question": "Berikut ini yang merupakan hak siswa di lingkungan sekolah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menjaga kebersihan ruang kelas dan taman sekolah"
          },
          {
            "key": "B",
            "text": "datang ke sekolah tepat waktu sesuai tata tertib"
          },
          {
            "key": "C",
            "text": "mendapatkan pengajaran dari guru dan menggunakan fasilitas sekolah"
          },
          {
            "key": "D",
            "text": "menghormati bapak dan ibu guru serta karyawan sekolah"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 23,
        "question": "Kewajiban seorang anak di lingkungan rumah antara lain ....",
        "options": [
          {
            "key": "A",
            "text": "mendapatkan kasih sayang dan perlindungan dari orang tua"
          },
          {
            "key": "B",
            "text": "memperoleh makanan bergizi dan pakaian yang layak"
          },
          {
            "key": "C",
            "text": "menghormati orang tua dan membantu merapikan rumah"
          },
          {
            "key": "D",
            "text": "mendapatkan waktu bermain dan istirahat yang cukup"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 24,
        "question": "Pelaksanaan hak dan kewajiban dalam kehidupan sehari-hari harus dilakukan secara ....",
        "options": [
          {
            "key": "A",
            "text": "mendahulukan hak daripada kewajiban"
          },
          {
            "key": "B",
            "text": "seimbang antara hak dan kewajiban"
          },
          {
            "key": "C",
            "text": "menuntut hak tanpa melakukan kewajiban"
          },
          {
            "key": "D",
            "text": "menjalankan kewajiban jika ada imbalan"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 25,
        "question": "Cara mengambil keputusan bersama dengan berunding dan saling menghargai pendapat untuk mencapai kesepakatan disebut ....",
        "options": [
          {
            "key": "A",
            "text": "voting"
          },
          {
            "key": "B",
            "text": "debat"
          },
          {
            "key": "C",
            "text": "musyawarah"
          },
          {
            "key": "D",
            "text": "kampanye"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 26,
        "question": "Salah satu manfaat utama dilaksanakannya musyawarah dalam mengambil keputusan bersama adalah ....",
        "options": [
          {
            "key": "A",
            "text": "keputusan hanya menguntungkan ketua kelompok"
          },
          {
            "key": "B",
            "text": "mencegah terjadinya konflik dan perpecahan antaranggota"
          },
          {
            "key": "C",
            "text": "memaksakan kehendak pribadi kepada orang lain"
          },
          {
            "key": "D",
            "text": "mempercepat pertengkaran antarteman"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 27,
        "question": "Apabila dalam musyawarah kelas usulan kita tidak terpilih menjadi keputusan bersama, sikap kita sebaiknya ....",
        "options": [
          {
            "key": "A",
            "text": "meninggalkan ruang kelas dengan marah"
          },
          {
            "key": "B",
            "text": "menerima hasil keputusan dengan lapang dada dan melaksanakannya"
          },
          {
            "key": "C",
            "text": "mengajak teman lain untuk menolak keputusan tersebut"
          },
          {
            "key": "D",
            "text": "menyalahkan pemimpin musyawarah"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 28,
        "question": "Contoh kegiatan musyawarah yang sering dilakukan di lingkungan masyarakat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menentukan jadwal piket kebersihan kelas"
          },
          {
            "key": "B",
            "text": "rapat RT/RW untuk merencanakan kerja bakti kampung"
          },
          {
            "key": "C",
            "text": "diskusi keluarga menentukan tujuan liburan akhir pekan"
          },
          {
            "key": "D",
            "text": "pemilihan ketua kelas di ruang belajar"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 29,
        "question": "Sila Pancasila yang menjadi landasan utama dalam kegiatan musyawarah untuk mencapai mufakat adalah sila ke-....",
        "options": [
          {
            "key": "A",
            "text": "1"
          },
          {
            "key": "B",
            "text": "2"
          },
          {
            "key": "C",
            "text": "3"
          },
          {
            "key": "D",
            "text": "4"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 30,
        "question": "Tidak menyontek saat ujian berlangsung merupakan bentuk ketaatan siswa terhadap norma ....",
        "options": [
          {
            "key": "A",
            "text": "kesusilaan dan aturan sekolah"
          },
          {
            "key": "B",
            "text": "lalu lintas di jalan raya"
          },
          {
            "key": "C",
            "text": "adat istiadat daerah lain"
          },
          {
            "key": "D",
            "text": "perdagangan antarnegara"
          }
        ],
        "correctKey": "A"
      }
    ]
  },
  {
    "id": "inggris",
    "name": "Bahasa Inggris",
    "shortName": "B. Inggris",
    "blockColor": "#1B75BC",
    "accentLabel": "Blok Lapis",
    "voiceLang": "en-US",
    "iconKey": "globe",
    "desc": "Market, Quantifiers, Kitchen Utensils, Recipes & Places",
    "questions": [
      {
        "number": 1,
        "question": "How many kilos of mangoes does Mrs. Rina want to buy?",
        "options": [
          {
            "key": "A",
            "text": "One kilo"
          },
          {
            "key": "B",
            "text": "Two kilos"
          },
          {
            "key": "C",
            "text": "Three kilos"
          },
          {
            "key": "D",
            "text": "Four kilos"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Reading Text for Questions 1–4",
        "passageText": "Today is Sunday. Mrs. Rina goes to the traditional market near her house. She wants to buy two kilos of mangoes and a bunch of bananas. One kilo of mangoes costs twenty thousand rupiah. After shopping at the market, she goes back to the kitchen to make mango juice using a blender. She puts the sliced mangoes, a glass of water, and two spoons of sugar into the blender."
      },
      {
        "number": 2,
        "question": "How much is a kilo of mangoes?",
        "options": [
          {
            "key": "A",
            "text": "Ten thousand rupiah"
          },
          {
            "key": "B",
            "text": "Fifteen thousand rupiah"
          },
          {
            "key": "C",
            "text": "Twenty thousand rupiah"
          },
          {
            "key": "D",
            "text": "Twenty-five thousand rupiah"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Reading Text for Questions 1–4",
        "passageText": "Today is Sunday. Mrs. Rina goes to the traditional market near her house. She wants to buy two kilos of mangoes and a bunch of bananas. One kilo of mangoes costs twenty thousand rupiah. After shopping at the market, she goes back to the kitchen to make mango juice using a blender. She puts the sliced mangoes, a glass of water, and two spoons of sugar into the blender."
      },
      {
        "number": 3,
        "question": "What kitchen utensil does Mrs. Rina use to make mango juice?",
        "options": [
          {
            "key": "A",
            "text": "A frying pan"
          },
          {
            "key": "B",
            "text": "A gas stove"
          },
          {
            "key": "C",
            "text": "A blender"
          },
          {
            "key": "D",
            "text": "A cutting board"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Reading Text for Questions 1–4",
        "passageText": "Today is Sunday. Mrs. Rina goes to the traditional market near her house. She wants to buy two kilos of mangoes and a bunch of bananas. One kilo of mangoes costs twenty thousand rupiah. After shopping at the market, she goes back to the kitchen to make mango juice using a blender. She puts the sliced mangoes, a glass of water, and two spoons of sugar into the blender."
      },
      {
        "number": 4,
        "question": "From the text, which one is an uncountable noun?",
        "options": [
          {
            "key": "A",
            "text": "Mangoes"
          },
          {
            "key": "B",
            "text": "Bananas"
          },
          {
            "key": "C",
            "text": "Sugar"
          },
          {
            "key": "D",
            "text": "Glasses"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Reading Text for Questions 1–4",
        "passageText": "Today is Sunday. Mrs. Rina goes to the traditional market near her house. She wants to buy two kilos of mangoes and a bunch of bananas. One kilo of mangoes costs twenty thousand rupiah. After shopping at the market, she goes back to the kitchen to make mango juice using a blender. She puts the sliced mangoes, a glass of water, and two spoons of sugar into the blender."
      },
      {
        "number": 5,
        "question": "The English name for \"belimbing\" is ....",
        "options": [
          {
            "key": "A",
            "text": "pineapple"
          },
          {
            "key": "B",
            "text": "starfruit"
          },
          {
            "key": "C",
            "text": "snake fruit"
          },
          {
            "key": "D",
            "text": "jackfruit"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 6,
        "question": "\"Salak\" in English is called ....",
        "options": [
          {
            "key": "A",
            "text": "dragon fruit"
          },
          {
            "key": "B",
            "text": "pomegranate"
          },
          {
            "key": "C",
            "text": "snake fruit"
          },
          {
            "key": "D",
            "text": "avocado"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 7,
        "question": "Buyer: \"How ... apples do you want?\"\nSeller: \"I want five apples.\"",
        "options": [
          {
            "key": "A",
            "text": "much"
          },
          {
            "key": "B",
            "text": "many"
          },
          {
            "key": "C",
            "text": "old"
          },
          {
            "key": "D",
            "text": "price"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 8,
        "question": "Buyer: \"How ... is a kilo of guava?\"\nSeller: \"It is fifteen thousand rupiah.\"",
        "options": [
          {
            "key": "A",
            "text": "many"
          },
          {
            "key": "B",
            "text": "long"
          },
          {
            "key": "C",
            "text": "much"
          },
          {
            "key": "D",
            "text": "tall"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 9,
        "question": "Which of the following is a countable noun?",
        "options": [
          {
            "key": "A",
            "text": "Milk"
          },
          {
            "key": "B",
            "text": "Flour"
          },
          {
            "key": "C",
            "text": "Carrot"
          },
          {
            "key": "D",
            "text": "Oil"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 10,
        "question": "We cannot count \"water\" directly, so we say \"a ... of water\".",
        "options": [
          {
            "key": "A",
            "text": "bunch"
          },
          {
            "key": "B",
            "text": "glass"
          },
          {
            "key": "C",
            "text": "basket"
          },
          {
            "key": "D",
            "text": "slice"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 11,
        "question": "My mother uses a ... to fry fish in the kitchen.",
        "options": [
          {
            "key": "A",
            "text": "frying pan"
          },
          {
            "key": "B",
            "text": "kettle"
          },
          {
            "key": "C",
            "text": "grater"
          },
          {
            "key": "D",
            "text": "spoon"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 12,
        "question": "We cut vegetables and fruits on a ....",
        "options": [
          {
            "key": "A",
            "text": "cup"
          },
          {
            "key": "B",
            "text": "cutting board"
          },
          {
            "key": "C",
            "text": "mixer"
          },
          {
            "key": "D",
            "text": "bowl"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 13,
        "question": "Sinta: \"Can you please pass me the salt?\"\nBudi: \"..., here it is.\"",
        "options": [
          {
            "key": "A",
            "text": "I'm sorry, I can't"
          },
          {
            "key": "B",
            "text": "Sure"
          },
          {
            "key": "C",
            "text": "No, thank you"
          },
          {
            "key": "D",
            "text": "You're welcome"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 14,
        "question": "The Indonesian meaning of \"peel\" in a cooking recipe is ....",
        "options": [
          {
            "key": "A",
            "text": "mengupas"
          },
          {
            "key": "B",
            "text": "merebus"
          },
          {
            "key": "C",
            "text": "mengukus"
          },
          {
            "key": "D",
            "text": "mengaduk"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 15,
        "question": "\"Boil the water in the kettle.\" The word \"Boil\" in that sentence means ....",
        "options": [
          {
            "key": "A",
            "text": "menggoreng"
          },
          {
            "key": "B",
            "text": "memanggang"
          },
          {
            "key": "C",
            "text": "merebus"
          },
          {
            "key": "D",
            "text": "memarut"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 16,
        "question": "The correct sequence words to start and end a cooking recipe are ....",
        "options": [
          {
            "key": "A",
            "text": "Finally ... First"
          },
          {
            "key": "B",
            "text": "First ... Finally"
          },
          {
            "key": "C",
            "text": "Next ... First"
          },
          {
            "key": "D",
            "text": "Then ... Second"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 17,
        "question": "Look at the recipe step: \"..., wash the mangoes cleanly. Next, peel the skin.\"",
        "options": [
          {
            "key": "A",
            "text": "Finally"
          },
          {
            "key": "B",
            "text": "First"
          },
          {
            "key": "C",
            "text": "After that"
          },
          {
            "key": "D",
            "text": "Last"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 18,
        "question": "A place where people save and withdraw money is a ....",
        "options": [
          {
            "key": "A",
            "text": "post office"
          },
          {
            "key": "B",
            "text": "bank"
          },
          {
            "key": "C",
            "text": "drugstore"
          },
          {
            "key": "D",
            "text": "museum"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 19,
        "question": "If someone is sick and needs a doctor, he goes to the ....",
        "options": [
          {
            "key": "A",
            "text": "harbor"
          },
          {
            "key": "B",
            "text": "railway station"
          },
          {
            "key": "C",
            "text": "hospital"
          },
          {
            "key": "D",
            "text": "airport"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 20,
        "question": "We buy medicine at the ....",
        "options": [
          {
            "key": "A",
            "text": "drugstore"
          },
          {
            "key": "B",
            "text": "zoo"
          },
          {
            "key": "C",
            "text": "park"
          },
          {
            "key": "D",
            "text": "swimming pool"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 21,
        "question": "\"Turn left\" in Indonesian means ....",
        "options": [
          {
            "key": "A",
            "text": "jalan lurus"
          },
          {
            "key": "B",
            "text": "belok kanan"
          },
          {
            "key": "C",
            "text": "belok kiri"
          },
          {
            "key": "D",
            "text": "putar balik"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 22,
        "question": "\"Go straight along Jalan Diponegoro, then turn right at the intersection.\" The word \"intersection\" means ....",
        "options": [
          {
            "key": "A",
            "text": "pertigaan"
          },
          {
            "key": "B",
            "text": "perempatan"
          },
          {
            "key": "C",
            "text": "gang sempit"
          },
          {
            "key": "D",
            "text": "jalan buntu"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 23,
        "question": "The mosque is ... the bank and the school. (di antara dua tempat)",
        "options": [
          {
            "key": "A",
            "text": "under"
          },
          {
            "key": "B",
            "text": "inside"
          },
          {
            "key": "C",
            "text": "between"
          },
          {
            "key": "D",
            "text": "behind"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 24,
        "question": "The library is ... the market. They face each other across the street.",
        "options": [
          {
            "key": "A",
            "text": "across from"
          },
          {
            "key": "B",
            "text": "under"
          },
          {
            "key": "C",
            "text": "in"
          },
          {
            "key": "D",
            "text": "on"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 25,
        "question": "\"Where is the spoon?\" \"It is ... the cabinet.\" (di dalam)",
        "options": [
          {
            "key": "A",
            "text": "behind"
          },
          {
            "key": "B",
            "text": "inside"
          },
          {
            "key": "C",
            "text": "in front of"
          },
          {
            "key": "D",
            "text": "across from"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 26,
        "question": "The opposite preposition of \"in front of\" is ....",
        "options": [
          {
            "key": "A",
            "text": "beside"
          },
          {
            "key": "B",
            "text": "between"
          },
          {
            "key": "C",
            "text": "behind"
          },
          {
            "key": "D",
            "text": "next to"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 27,
        "question": "Rina: \"Thank you so much for showing me the way to the city library.\"\nDina: \"....\"",
        "options": [
          {
            "key": "A",
            "text": "Excuse me"
          },
          {
            "key": "B",
            "text": "You're welcome"
          },
          {
            "key": "C",
            "text": "I'm sorry"
          },
          {
            "key": "D",
            "text": "Good night"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 28,
        "question": "We need a ... to grate cheese or coconut.",
        "options": [
          {
            "key": "A",
            "text": "grater"
          },
          {
            "key": "B",
            "text": "spatula"
          },
          {
            "key": "C",
            "text": "plate"
          },
          {
            "key": "D",
            "text": "tray"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 29,
        "question": "\"There are ten snake fruits in a kilo.\" The Indonesian translation is ....",
        "options": [
          {
            "key": "A",
            "text": "Ada sepuluh buah mangga dalam sekilo."
          },
          {
            "key": "B",
            "text": "Ada sepuluh buah salak dalam sekilo."
          },
          {
            "key": "C",
            "text": "Harga sekilo salak adalah sepuluh ribu."
          },
          {
            "key": "D",
            "text": "Saya ingin membeli sepuluh kilo salak."
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 30,
        "question": "A place where trains stop for passengers is a ....",
        "options": [
          {
            "key": "A",
            "text": "bus station"
          },
          {
            "key": "B",
            "text": "airport"
          },
          {
            "key": "C",
            "text": "railway station"
          },
          {
            "key": "D",
            "text": "harbor"
          }
        ],
        "correctKey": "C"
      }
    ]
  },
  {
    "id": "jawa",
    "name": "Basa Jawa",
    "shortName": "Basa Jawa",
    "blockColor": "#8C5A32",
    "accentLabel": "Blok Oak",
    "voiceLang": "id-ID",
    "iconKey": "scroll",
    "desc": "Teks Dheskripsi, Narasi, Pawarta & Crita Rakyat",
    "questions": [
      {
        "number": 1,
        "question": "Manut isine, wacan ing ndhuwur kalebu jinise teks ....",
        "options": [
          {
            "key": "A",
            "text": "pawarta"
          },
          {
            "key": "B",
            "text": "dheskripsi"
          },
          {
            "key": "C",
            "text": "pacelathon"
          },
          {
            "key": "D",
            "text": "geguritan"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Wacan kanggo Soal Nomer 1–4",
        "passageText": "Ing Kabupaten Sidoarjo ana papan wisata sejarah kang misuwur yaiku Candi Pari. Candi iki mapan ing Desa Candi Pari, Kecamatan Porong. Wangunane digawe saka bata abang kanthi arsitektur kang endah lan asri. Ing sakiwa tengene candi ana tanduran ijo royo-royo sing gawe swasana dadi ayem lan nengsemake para wisatawan sing padha plesiran."
      },
      {
        "number": 2,
        "question": "Papan wisata kang digambarake ing wacan kasebut yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "Pulo Lusi"
          },
          {
            "key": "B",
            "text": "Candi Pari"
          },
          {
            "key": "C",
            "text": "Pantai Kepetingan"
          },
          {
            "key": "D",
            "text": "Museum Mpu Tantular"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Wacan kanggo Soal Nomer 1–4",
        "passageText": "Ing Kabupaten Sidoarjo ana papan wisata sejarah kang misuwur yaiku Candi Pari. Candi iki mapan ing Desa Candi Pari, Kecamatan Porong. Wangunane digawe saka bata abang kanthi arsitektur kang endah lan asri. Ing sakiwa tengene candi ana tanduran ijo royo-royo sing gawe swasana dadi ayem lan nengsemake para wisatawan sing padha plesiran."
      },
      {
        "number": 3,
        "question": "Tembung \"plesiran\" ing wacan ndhuwur tegese padha karo ....",
        "options": [
          {
            "key": "A",
            "text": "wisata utawa piknik"
          },
          {
            "key": "B",
            "text": "nyambut gawe"
          },
          {
            "key": "C",
            "text": "sinau ing sekolah"
          },
          {
            "key": "D",
            "text": "tuku panganan"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Wacan kanggo Soal Nomer 1–4",
        "passageText": "Ing Kabupaten Sidoarjo ana papan wisata sejarah kang misuwur yaiku Candi Pari. Candi iki mapan ing Desa Candi Pari, Kecamatan Porong. Wangunane digawe saka bata abang kanthi arsitektur kang endah lan asri. Ing sakiwa tengene candi ana tanduran ijo royo-royo sing gawe swasana dadi ayem lan nengsemake para wisatawan sing padha plesiran."
      },
      {
        "number": 4,
        "question": "Tembung \"nengsemake\" nduweni teges ....",
        "options": [
          {
            "key": "A",
            "text": "medeni banget"
          },
          {
            "key": "B",
            "text": "narik kawigaten"
          },
          {
            "key": "C",
            "text": "gawe susah"
          },
          {
            "key": "D",
            "text": "ora kepenak"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Wacan kanggo Soal Nomer 1–4",
        "passageText": "Ing Kabupaten Sidoarjo ana papan wisata sejarah kang misuwur yaiku Candi Pari. Candi iki mapan ing Desa Candi Pari, Kecamatan Porong. Wangunane digawe saka bata abang kanthi arsitektur kang endah lan asri. Ing sakiwa tengene candi ana tanduran ijo royo-royo sing gawe swasana dadi ayem lan nengsemake para wisatawan sing padha plesiran."
      },
      {
        "number": 5,
        "question": "Teks kang nyritakake sawijining kedadeyan kanthi urut wektune (kronologis) saka wiwitan nganti pungkasan diarani teks ....",
        "options": [
          {
            "key": "A",
            "text": "narasi"
          },
          {
            "key": "B",
            "text": "dheskripsi"
          },
          {
            "key": "C",
            "text": "pawarta"
          },
          {
            "key": "D",
            "text": "iklan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 6,
        "question": "Struktur teks narasi kang ngemot tuwuhe masalah utawa konflik ing crita diarani ....",
        "options": [
          {
            "key": "A",
            "text": "orientasi"
          },
          {
            "key": "B",
            "text": "komplikasi"
          },
          {
            "key": "C",
            "text": "resolusi"
          },
          {
            "key": "D",
            "text": "koda"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 7,
        "question": "Perangan pungkasan ing struktur teks narasi kang ngemot amanat utawa dudutan crita diarani ....",
        "options": [
          {
            "key": "A",
            "text": "koda"
          },
          {
            "key": "B",
            "text": "orientasi"
          },
          {
            "key": "C",
            "text": "idhentifikasi"
          },
          {
            "key": "D",
            "text": "irah-irahan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 8,
        "question": "Wacan kang nggambarake sawijining objek kanthi rinci nganggo pancadriya supaya pamaca kaya-kaya weruh lan ngrasakake dhewe diarani teks ....",
        "options": [
          {
            "key": "A",
            "text": "narasi"
          },
          {
            "key": "B",
            "text": "pawarta"
          },
          {
            "key": "C",
            "text": "dheskripsi"
          },
          {
            "key": "D",
            "text": "eksposisi"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 9,
        "question": "Ukara \"Bapak lunga menyang Pulo Lusi\" yen diowahi dadi basa krama alus yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "Bapak tindak dhateng Pulo Lusi."
          },
          {
            "key": "B",
            "text": "Bapak kesah teng Pulo Lusi."
          },
          {
            "key": "C",
            "text": "Bapak budhal menyang Pulo Lusi."
          },
          {
            "key": "D",
            "text": "Bapak lunga dhateng Pulo Lusi."
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 10,
        "question": "Papan wisata ing Sidoarjo kang dumadi saka endhapan lumpur lan dadi wisata bahari yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "Candi Sumur"
          },
          {
            "key": "B",
            "text": "Pulo Lusi"
          },
          {
            "key": "C",
            "text": "Kampung Batik Jetis"
          },
          {
            "key": "D",
            "text": "Alun-alun Malang"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 11,
        "question": "Katrangan utawa informasi babagan prastawa kang nyata (faktual) lan anyar (aktual) diarani ....",
        "options": [
          {
            "key": "A",
            "text": "dongeng"
          },
          {
            "key": "B",
            "text": "pawarta"
          },
          {
            "key": "C",
            "text": "geguritan"
          },
          {
            "key": "D",
            "text": "paribasan"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 12,
        "question": "Salah siji syarat pawarta kang becik yaiku \"faktual\", tegese ....",
        "options": [
          {
            "key": "A",
            "text": "kedadeyane nyata lan ana buktine, dudu kabar apus-apus (hoaks)"
          },
          {
            "key": "B",
            "text": "crita rekaan saka khayalan pangarange"
          },
          {
            "key": "C",
            "text": "beritane wis kedadeyan puluhan taun kepungkur"
          },
          {
            "key": "D",
            "text": "mihak marang salah siji golongan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 13,
        "question": "Kalawarti (majalah) basa Jawa kang misuwur ing Jawa Timur yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "Panjebar Semangat lan Jaya Baya"
          },
          {
            "key": "B",
            "text": "Bobo lan Mentari"
          },
          {
            "key": "C",
            "text": "Kompas lan Tempo"
          },
          {
            "key": "D",
            "text": "Kartini lan Gadis"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 14,
        "question": "Unsur pawarta 5W + 1H kang nakokake sebab-musabab kedadeyane prastawa yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "What (Apa)"
          },
          {
            "key": "B",
            "text": "Who (Sapa)"
          },
          {
            "key": "C",
            "text": "Where (Ing ngendi)"
          },
          {
            "key": "D",
            "text": "Why (Geneya/Yagene)"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 15,
        "question": "Unsur pawarta kang nakokake wektu kedadeyane prastawa yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "When (Kapan)"
          },
          {
            "key": "B",
            "text": "Where (Ing ngendi)"
          },
          {
            "key": "C",
            "text": "How (Kepriye)"
          },
          {
            "key": "D",
            "text": "Who (Sapa)"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 16,
        "question": "Perangan pawarta kang mapan ing paragraf kapisan lan ngemot inti pawarta diarani ....",
        "options": [
          {
            "key": "A",
            "text": "irah-irahan (judul)"
          },
          {
            "key": "B",
            "text": "teras pawarta (lead)"
          },
          {
            "key": "C",
            "text": "surasane pawarta"
          },
          {
            "key": "D",
            "text": "panutup pawarta"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 17,
        "question": "Pawarta babagan kedadeyan bencana alam utawa kacilakan kang wektune ora bisa dipesthekake kalebu pawarta ....",
        "options": [
          {
            "key": "A",
            "text": "dadakan"
          },
          {
            "key": "B",
            "text": "padinan"
          },
          {
            "key": "C",
            "text": "crita (feature)"
          },
          {
            "key": "D",
            "text": "iklan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 18,
        "question": "Crita rakyat iku nduweni titikan \"anonim\", tegese ....",
        "options": [
          {
            "key": "A",
            "text": "dicritakake kanthi tulisan ing buku modern"
          },
          {
            "key": "B",
            "text": "ora dingerteni sapa jeneng pangarange"
          },
          {
            "key": "C",
            "text": "diduweni dening salah siji wong sugih"
          },
          {
            "key": "D",
            "text": "nyritakake babagan teknologi canggih"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 19,
        "question": "Crita rakyat sumebar ing masyarakat kanthi cara gethok tular, tegese dicritakake kanthi ....",
        "options": [
          {
            "key": "A",
            "text": "lisan saka cangkem menyang cangkem"
          },
          {
            "key": "B",
            "text": "siaran langsung ing televisi"
          },
          {
            "key": "C",
            "text": "layang elektronik ing internet"
          },
          {
            "key": "D",
            "text": "spanduk ing pinggir dalan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 20,
        "question": "Jinis crita rakyat kang nyritakake asal-usul dumadine sawijining panggonan diarani ....",
        "options": [
          {
            "key": "A",
            "text": "fabel"
          },
          {
            "key": "B",
            "text": "legendha"
          },
          {
            "key": "C",
            "text": "mite"
          },
          {
            "key": "D",
            "text": "sage"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 21,
        "question": "Crita \"Asal-usul Kutha Sidoarjo\" lan \"Dumadine Rawa Pening\" kalebu jinise crita rakyat ....",
        "options": [
          {
            "key": "A",
            "text": "legendha"
          },
          {
            "key": "B",
            "text": "fabel"
          },
          {
            "key": "C",
            "text": "mite"
          },
          {
            "key": "D",
            "text": "sage"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 22,
        "question": "Crita rakyat kang paragane kewan-kewan sing bisa guneman lan tumindak kaya manungsa diarani ....",
        "options": [
          {
            "key": "A",
            "text": "sage"
          },
          {
            "key": "B",
            "text": "mite"
          },
          {
            "key": "C",
            "text": "fabel"
          },
          {
            "key": "D",
            "text": "legendha"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 23,
        "question": "Tuladha crita rakyat kang kalebu fabel yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "Malin Kundang"
          },
          {
            "key": "B",
            "text": "Kancil lan Baya"
          },
          {
            "key": "C",
            "text": "Jaka Tarub"
          },
          {
            "key": "D",
            "text": "Damarwulan"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 24,
        "question": "Crita rakyat kang ngemot unsur sejarah lan kepahlawanan kaya dene \"Jaka Tingkir\" lan \"Damarwulan\" diarani ....",
        "options": [
          {
            "key": "A",
            "text": "sage"
          },
          {
            "key": "B",
            "text": "fabel"
          },
          {
            "key": "C",
            "text": "mite"
          },
          {
            "key": "D",
            "text": "legendha"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 25,
        "question": "Crita rakyat kang gegayutan karo alam gaib utawa dewa-dewi kaya \"Nyi Roro Kidul\" diarani ....",
        "options": [
          {
            "key": "A",
            "text": "mite"
          },
          {
            "key": "B",
            "text": "fabel"
          },
          {
            "key": "C",
            "text": "sage"
          },
          {
            "key": "D",
            "text": "pawarta"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 26,
        "question": "Paraga ing crita kang nduweni watak becik lan disenengi pamaca diarani paraga ....",
        "options": [
          {
            "key": "A",
            "text": "antagonis"
          },
          {
            "key": "B",
            "text": "protagonis"
          },
          {
            "key": "C",
            "text": "tritagonis"
          },
          {
            "key": "D",
            "text": "figuran"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 27,
        "question": "Pitutur luhur utawa piwulang becik kang bisa dijupuk saka sawijining crita diarani ....",
        "options": [
          {
            "key": "A",
            "text": "latar"
          },
          {
            "key": "B",
            "text": "alur"
          },
          {
            "key": "C",
            "text": "amanat"
          },
          {
            "key": "D",
            "text": "tema"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 28,
        "question": "Langkah pisanan nalika arep gawe ringkesan (sinopsis) crita rakyat yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "maca crita kanthi titi saka wiwitan nganti pungkasan"
          },
          {
            "key": "B",
            "text": "ngowahi jeneng paraga utama sakarepe dhewe"
          },
          {
            "key": "C",
            "text": "molak-malik urutan alur crita"
          },
          {
            "key": "D",
            "text": "nambahake crita anyar ing tengah wacan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 29,
        "question": "Nalika ngringkes crita, urutan alur crita kudu ....",
        "options": [
          {
            "key": "A",
            "text": "runtut kaya crita asline"
          },
          {
            "key": "B",
            "text": "diwiwiti saka pungkasan dhisik"
          },
          {
            "key": "C",
            "text": "diilangi bagean masalah utamane"
          },
          {
            "key": "D",
            "text": "ditulis nganggo basa asing"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 30,
        "question": "Tembung \"endah\" ing basa Jawa tegese ....",
        "options": [
          {
            "key": "A",
            "text": "apik banget"
          },
          {
            "key": "B",
            "text": "reged"
          },
          {
            "key": "C",
            "text": "peteng"
          },
          {
            "key": "D",
            "text": "amba"
          }
        ],
        "correctKey": "A"
      }
    ]
  },
  {
    "id": "indonesia",
    "name": "Bahasa Indonesia",
    "shortName": "B. Indonesia",
    "blockColor": "#D97706",
    "accentLabel": "Blok Emas",
    "voiceLang": "id-ID",
    "iconKey": "book",
    "desc": "Majas, Unsur Cerita, Imbuhan me-, Kalimat Langsung & Prosedur",
    "questions": [
      {
        "number": 1,
        "question": "Majas metafora yang terdapat pada kalimat kedua teks bacaan di atas adalah ....",
        "options": [
          {
            "key": "A",
            "text": "siswa kelas lima"
          },
          {
            "key": "B",
            "text": "si kutu buku"
          },
          {
            "key": "C",
            "text": "kesulitan belajar"
          },
          {
            "key": "D",
            "text": "buku catatan"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Nadia adalah siswa kelas lima yang sangat gemar membaca buku. Teman-temannya sering menjulukinya si kutu buku. Meskipun pendiam, Nadia sangat ramah dan penyabar saat membantu teman yang kesulitan belajar. Setiap sore, pena kesayangannya menari-nari di atas buku catatan untuk merangkum pelajaran sekolah."
      },
      {
        "number": 2,
        "question": "Kalimat terakhir pada teks bacaan tersebut mengandung majas ....",
        "options": [
          {
            "key": "A",
            "text": "hiperbola"
          },
          {
            "key": "B",
            "text": "personifikasi"
          },
          {
            "key": "C",
            "text": "metafora"
          },
          {
            "key": "D",
            "text": "repetisi"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Nadia adalah siswa kelas lima yang sangat gemar membaca buku. Teman-temannya sering menjulukinya si kutu buku. Meskipun pendiam, Nadia sangat ramah dan penyabar saat membantu teman yang kesulitan belajar. Setiap sore, pena kesayangannya menari-nari di atas buku catatan untuk merangkum pelajaran sekolah."
      },
      {
        "number": 3,
        "question": "Kata sifat berimbuhan pe- yang terdapat pada teks bacaan di atas adalah ....",
        "options": [
          {
            "key": "A",
            "text": "pelajaran"
          },
          {
            "key": "B",
            "text": "penyabar"
          },
          {
            "key": "C",
            "text": "membaca"
          },
          {
            "key": "D",
            "text": "membantu"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Nadia adalah siswa kelas lima yang sangat gemar membaca buku. Teman-temannya sering menjulukinya si kutu buku. Meskipun pendiam, Nadia sangat ramah dan penyabar saat membantu teman yang kesulitan belajar. Setiap sore, pena kesayangannya menari-nari di atas buku catatan untuk merangkum pelajaran sekolah."
      },
      {
        "number": 4,
        "question": "Sinonim dari kata \"ramah\" pada teks bacaan tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "sombong"
          },
          {
            "key": "B",
            "text": "pemarah"
          },
          {
            "key": "C",
            "text": "supel"
          },
          {
            "key": "D",
            "text": "pendiam"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Nadia adalah siswa kelas lima yang sangat gemar membaca buku. Teman-temannya sering menjulukinya si kutu buku. Meskipun pendiam, Nadia sangat ramah dan penyabar saat membantu teman yang kesulitan belajar. Setiap sore, pena kesayangannya menari-nari di atas buku catatan untuk merangkum pelajaran sekolah."
      },
      {
        "number": 5,
        "question": "Unsur intrinsik cerita yang merupakan gagasan dasar atau ide pokok pembangun cerita disebut ....",
        "options": [
          {
            "key": "A",
            "text": "alur"
          },
          {
            "key": "B",
            "text": "tema"
          },
          {
            "key": "C",
            "text": "latar"
          },
          {
            "key": "D",
            "text": "sudut pandang"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 6,
        "question": "Tokoh dalam cerita yang memiliki watak jahat atau menentang tokoh utama disebut tokoh ....",
        "options": [
          {
            "key": "A",
            "text": "protagonis"
          },
          {
            "key": "B",
            "text": "antagonis"
          },
          {
            "key": "C",
            "text": "tritagonis"
          },
          {
            "key": "D",
            "text": "pembantu"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 7,
        "question": "Apabila pengarang menggunakan kata ganti \"aku\" dalam menceritakan kisah, maka cerita tersebut menggunakan sudut pandang ....",
        "options": [
          {
            "key": "A",
            "text": "orang pertama"
          },
          {
            "key": "B",
            "text": "orang kedua"
          },
          {
            "key": "C",
            "text": "orang ketiga"
          },
          {
            "key": "D",
            "text": "campuran"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 8,
        "question": "Kata dasar yang harus dicari di dalam Kamus Besar Bahasa Indonesia (KBBI) untuk menemukan makna kata \"menghargai\" adalah ....",
        "options": [
          {
            "key": "A",
            "text": "mengharga"
          },
          {
            "key": "B",
            "text": "harga"
          },
          {
            "key": "C",
            "text": "hargai"
          },
          {
            "key": "D",
            "text": "dihargai"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 9,
        "question": "Puisi yang huruf awal setiap barisnya jika dibaca secara vertikal dari atas ke bawah membentuk sebuah kata atau nama disebut puisi ....",
        "options": [
          {
            "key": "A",
            "text": "pantun"
          },
          {
            "key": "B",
            "text": "akrostik"
          },
          {
            "key": "C",
            "text": "gurindam"
          },
          {
            "key": "D",
            "text": "syair"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 10,
        "question": "Antonim (lawan kata) dari kata \"optimis\" adalah ....",
        "options": [
          {
            "key": "A",
            "text": "yakin"
          },
          {
            "key": "B",
            "text": "percaya diri"
          },
          {
            "key": "C",
            "text": "pesimis"
          },
          {
            "key": "D",
            "text": "semangat"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 11,
        "question": "Kalimat majemuk setara pertentangan berikut ini yang menggunakan kata hubung secara tepat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Rina anak yang pendiam, tetapi ia sangat cerdas."
          },
          {
            "key": "B",
            "text": "Ayah membaca koran dan ibu memasak di dapur."
          },
          {
            "key": "C",
            "text": "Kamu ingin minum teh atau jus jeruk?"
          },
          {
            "key": "D",
            "text": "Adik menyapu lantai serta kakak mengepel teras."
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 12,
        "question": "Struktur teks deskripsi yang berisi perincian ciri fisik dan sifat objek secara mendalam disebut ....",
        "options": [
          {
            "key": "A",
            "text": "identifikasi"
          },
          {
            "key": "B",
            "text": "deskripsi bagian"
          },
          {
            "key": "C",
            "text": "simpulan"
          },
          {
            "key": "D",
            "text": "orientasi"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 13,
        "question": "Buku sering dijuluki sebagai \"jendela dunia\" karena ....",
        "options": [
          {
            "key": "A",
            "text": "harganya mahal dan dijual di toko buku besar"
          },
          {
            "key": "B",
            "text": "melalui membaca kita dapat mengetahui berbagai ilmu dan isi dunia"
          },
          {
            "key": "C",
            "text": "bentuknya persegi panjang seperti jendela rumah"
          },
          {
            "key": "D",
            "text": "hanya boleh dibaca di dekat jendela kamar"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 14,
        "question": "Tokoh pahlawan perempuan Indonesia yang gemar membaca buku dan surat kabar Eropa hingga terinspirasi memperjuangkan pendidikan perempuan adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Cut Nyak Dien"
          },
          {
            "key": "B",
            "text": "R.A. Kartini"
          },
          {
            "key": "C",
            "text": "Dewi Sartika"
          },
          {
            "key": "D",
            "text": "Fatmawati"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 15,
        "question": "Dalam proses pembuatan buku, pihak yang bertugas memeriksa ejaan, tata bahasa, dan kerapian kalimat naskah sebelum dicetak adalah ....",
        "options": [
          {
            "key": "A",
            "text": "ilustrator"
          },
          {
            "key": "B",
            "text": "editor (penyunting)"
          },
          {
            "key": "C",
            "text": "distributor"
          },
          {
            "key": "D",
            "text": "kasir toko"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 16,
        "question": "Orang yang bertugas membuat gambar-gambar menarik untuk melengkapi isi buku cerita anak disebut ....",
        "options": [
          {
            "key": "A",
            "text": "penulis"
          },
          {
            "key": "B",
            "text": "ilustrator"
          },
          {
            "key": "C",
            "text": "pencetak"
          },
          {
            "key": "D",
            "text": "pembaca"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 17,
        "question": "Ringkasan singkat isi cerita yang biasanya terdapat pada sampul belakang buku disebut ....",
        "options": [
          {
            "key": "A",
            "text": "daftar pustaka"
          },
          {
            "key": "B",
            "text": "sinopsis"
          },
          {
            "key": "C",
            "text": "kata pengantar"
          },
          {
            "key": "D",
            "text": "glosarium"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 18,
        "question": "Kalimat berikut yang mengandung majas hiperbola adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Angin malam berbisik lembut menyapa dedaunan."
          },
          {
            "key": "B",
            "text": "Suara teriakannya menggelegar membelah angkasa."
          },
          {
            "key": "C",
            "text": "Ibu membeli buah tangan dari Kota Malang."
          },
          {
            "key": "D",
            "text": "Matahari bersinar cerah pada pagi hari."
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 19,
        "question": "Buku ensiklopedia, biografi pahlawan, dan buku pelajaran IPA termasuk jenis teks ....",
        "options": [
          {
            "key": "A",
            "text": "fiksi"
          },
          {
            "key": "B",
            "text": "nonfiksi"
          },
          {
            "key": "C",
            "text": "dongeng"
          },
          {
            "key": "D",
            "text": "fabel"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 20,
        "question": "Penulisan kalimat langsung yang paling tepat sesuai kaidah tanda baca adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Ibu berkata, \"Rajinlah membaca buku setiap hari!\""
          },
          {
            "key": "B",
            "text": "Ibu berkata \"Rajinlah membaca buku setiap hari\"!"
          },
          {
            "key": "C",
            "text": "\"Ibu berkata, rajinlah membaca buku setiap hari!\""
          },
          {
            "key": "D",
            "text": "Ibu berkata, Rajinlah membaca buku setiap hari!"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 21,
        "question": "Perhatikan kalimat berikut! Ayah berpesan, \"Jangan lupa merapikan buku setelah belajar.\" Bentuk kalimat tidak langsung dari kalimat tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Ayah berpesan bahwa jangan lupa merapikan buku setelah belajar."
          },
          {
            "key": "B",
            "text": "Ayah berpesan agar aku tidak lupa merapikan buku setelah belajar."
          },
          {
            "key": "C",
            "text": "Ayah berpesan, \"Aku tidak lupa merapikan buku setelah belajar.\""
          },
          {
            "key": "D",
            "text": "Ayah bertanya kapan aku merapikan buku setelah belajar."
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 22,
        "question": "Paragraf yang kalimat utamanya terletak pada awal paragraf disebut paragraf ....",
        "options": [
          {
            "key": "A",
            "text": "induktif"
          },
          {
            "key": "B",
            "text": "deduktif"
          },
          {
            "key": "C",
            "text": "campuran"
          },
          {
            "key": "D",
            "text": "naratif"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 23,
        "question": "Untuk menggali informasi penting mengenai \"alasan terjadinya peristiwa\" dalam sebuah teks, kata tanya ADIKSIMBA yang tepat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Di mana"
          },
          {
            "key": "B",
            "text": "Kapan"
          },
          {
            "key": "C",
            "text": "Mengapa"
          },
          {
            "key": "D",
            "text": "Siapa"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 24,
        "question": "Kata dasar \"sapu\" jika mendapat awalan me- akan berubah menjadi ....",
        "options": [
          {
            "key": "A",
            "text": "mensapu"
          },
          {
            "key": "B",
            "text": "menyapu"
          },
          {
            "key": "C",
            "text": "mesapu"
          },
          {
            "key": "D",
            "text": "mengsapu"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 25,
        "question": "Kata dasar \"tulis\" jika diberi awalan me- akan luluh menjadi ....",
        "options": [
          {
            "key": "A",
            "text": "mentulis"
          },
          {
            "key": "B",
            "text": "menulis"
          },
          {
            "key": "C",
            "text": "metulis"
          },
          {
            "key": "D",
            "text": "mengtulis"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 26,
        "question": "Kata dasar bersuku satu \"cat\" jika diberi imbuhan me- menjadi ....",
        "options": [
          {
            "key": "A",
            "text": "mecat"
          },
          {
            "key": "B",
            "text": "mencat"
          },
          {
            "key": "C",
            "text": "mengecat"
          },
          {
            "key": "D",
            "text": "mengcat"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 27,
        "question": "Akhiran -kan dan partikel -lah pada kata kerja (seperti \"Siapkan bahan!\" dan \"Guntinglah kertas sesuai pola!\") berfungsi untuk membentuk kalimat ....",
        "options": [
          {
            "key": "A",
            "text": "berita"
          },
          {
            "key": "B",
            "text": "tanya"
          },
          {
            "key": "C",
            "text": "perintah atau petunjuk"
          },
          {
            "key": "D",
            "text": "larangan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 28,
        "question": "Penyajian data dan informasi penting menggunakan gabungan teks singkat serta elemen visual seperti gambar, ikon, dan grafik disebut ....",
        "options": [
          {
            "key": "A",
            "text": "infografik"
          },
          {
            "key": "B",
            "text": "surat pribadi"
          },
          {
            "key": "C",
            "text": "puisi bebas"
          },
          {
            "key": "D",
            "text": "drama panggung"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 29,
        "question": "Berikut ini yang merupakan struktur teks prosedur cara membuat kerajinan tangan adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Tujuan – Alat dan Bahan – Langkah-langkah"
          },
          {
            "key": "B",
            "text": "Orientasi – Komplikasi – Resolusi"
          },
          {
            "key": "C",
            "text": "Salam Pembuka – Isi Surat – Salam Penutup"
          },
          {
            "key": "D",
            "text": "Judul – Bait – Rima"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 30,
        "question": "Bagian surat pribadi yang berisi ucapan sapaan hangat kepada penerima surat sebelum masuk ke inti surat adalah ....",
        "options": [
          {
            "key": "A",
            "text": "tempat dan tanggal surat"
          },
          {
            "key": "B",
            "text": "salam pembuka"
          },
          {
            "key": "C",
            "text": "alamat tujuan"
          },
          {
            "key": "D",
            "text": "tanda tangan pengirim"
          }
        ],
        "correctKey": "B"
      }
    ]
  },
  {
    "id": "btq",
    "name": "Baca Tulis Al-Qur'an (BTQ)",
    "shortName": "BTQ",
    "blockColor": "#179E4C",
    "accentLabel": "Blok Zamrud",
    "voiceLang": "id-ID",
    "iconKey": "bookOpen",
    "desc": "Al-Lahab, An-Nasr, Mim & Nun Sukun, Lam & Ra Tajwid",
    "questions": [
      {
        "number": 1,
        "question": "Berdasarkan teks bacaan di atas, Surah Al-Lahab tergolong surah Makkiyah karena diturunkan di ....",
        "options": [
          {
            "key": "A",
            "text": "Kota Madinah"
          },
          {
            "key": "B",
            "text": "Kota Mekah"
          },
          {
            "key": "C",
            "text": "Kota Thaif"
          },
          {
            "key": "D",
            "text": "Baitul Maqdis"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Surah Al-Lahab merupakan surah ke-111 dalam Al-Qur'an yang terdiri atas 5 ayat dan termasuk golongan surah Makkiyah. Surah ini turun berkenaan dengan peristiwa di Bukit Shafa ketika paman Nabi Muhammad saw., yaitu Abu Lahab, menghina dan mencela dakwah Rasulullah saw. Sementara itu, Surah An-Nasr terdiri atas 3 ayat dan termasuk golongan surah Madaniyah yang turun berkaitan dengan kemenangan umat Islam saat menaklukkan Kota Mekah (Fathu Makkah) serta menjadi isyarat mendekatnya wafat Rasulullah saw. pada peristiwa Haji Wada'."
      },
      {
        "number": 2,
        "question": "Nama lain dari Surah Al-Lahab sesuai materi modul adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Al-Masad"
          },
          {
            "key": "B",
            "text": "Al-Fath"
          },
          {
            "key": "C",
            "text": "Al-Kautsar"
          },
          {
            "key": "D",
            "text": "Al-Ikhlas"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Surah Al-Lahab merupakan surah ke-111 dalam Al-Qur'an yang terdiri atas 5 ayat dan termasuk golongan surah Makkiyah. Surah ini turun berkenaan dengan peristiwa di Bukit Shafa ketika paman Nabi Muhammad saw., yaitu Abu Lahab, menghina dan mencela dakwah Rasulullah saw. Sementara itu, Surah An-Nasr terdiri atas 3 ayat dan termasuk golongan surah Madaniyah yang turun berkaitan dengan kemenangan umat Islam saat menaklukkan Kota Mekah (Fathu Makkah) serta menjadi isyarat mendekatnya wafat Rasulullah saw. pada peristiwa Haji Wada'."
      },
      {
        "number": 3,
        "question": "Surah An-Nasr terdiri atas ... ayat.",
        "options": [
          {
            "key": "A",
            "text": "3"
          },
          {
            "key": "B",
            "text": "4"
          },
          {
            "key": "C",
            "text": "5"
          },
          {
            "key": "D",
            "text": "7"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Surah Al-Lahab merupakan surah ke-111 dalam Al-Qur'an yang terdiri atas 5 ayat dan termasuk golongan surah Makkiyah. Surah ini turun berkenaan dengan peristiwa di Bukit Shafa ketika paman Nabi Muhammad saw., yaitu Abu Lahab, menghina dan mencela dakwah Rasulullah saw. Sementara itu, Surah An-Nasr terdiri atas 3 ayat dan termasuk golongan surah Madaniyah yang turun berkaitan dengan kemenangan umat Islam saat menaklukkan Kota Mekah (Fathu Makkah) serta menjadi isyarat mendekatnya wafat Rasulullah saw. pada peristiwa Haji Wada'."
      },
      {
        "number": 4,
        "question": "Peristiwa yang melatarbelakangi turunnya Surah An-Nasr adalah kemenangan umat Islam dalam penaklukan Kota Mekah yang disebut ....",
        "options": [
          {
            "key": "A",
            "text": "Perang Badar"
          },
          {
            "key": "B",
            "text": "Fathu Makkah"
          },
          {
            "key": "C",
            "text": "Hijrah ke Habasyah"
          },
          {
            "key": "D",
            "text": "Perjanjian Aqabah"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Surah Al-Lahab merupakan surah ke-111 dalam Al-Qur'an yang terdiri atas 5 ayat dan termasuk golongan surah Makkiyah. Surah ini turun berkenaan dengan peristiwa di Bukit Shafa ketika paman Nabi Muhammad saw., yaitu Abu Lahab, menghina dan mencela dakwah Rasulullah saw. Sementara itu, Surah An-Nasr terdiri atas 3 ayat dan termasuk golongan surah Madaniyah yang turun berkaitan dengan kemenangan umat Islam saat menaklukkan Kota Mekah (Fathu Makkah) serta menjadi isyarat mendekatnya wafat Rasulullah saw. pada peristiwa Haji Wada'."
      },
      {
        "number": 5,
        "question": "Apabila mim sukun (مْ) bertemu dengan huruf ba (ب), hukum bacaannya adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Izhar Syafawi"
          },
          {
            "key": "B",
            "text": "Ikhfa' Syafawi"
          },
          {
            "key": "C",
            "text": "Idgham Mimi"
          },
          {
            "key": "D",
            "text": "Iqlab"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 6,
        "question": "Cara membaca hukum bacaan Ikhfa' Syafawi adalah ....",
        "options": [
          {
            "key": "A",
            "text": "jelas dan terang di bibir tanpa dengung"
          },
          {
            "key": "B",
            "text": "samar-samar di bibir disertai dengung 2 harakat"
          },
          {
            "key": "C",
            "text": "memantul dengan kuat"
          },
          {
            "key": "D",
            "text": "dipanjangkan hingga 6 harakat"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 7,
        "question": "Lafaz لَهُمْ مَا يَشَاءُونَ mengandung hukum bacaan Idgham Mimi karena mim sukun (مْ) bertemu huruf ....",
        "options": [
          {
            "key": "A",
            "text": "ب"
          },
          {
            "key": "B",
            "text": "م"
          },
          {
            "key": "C",
            "text": "و"
          },
          {
            "key": "D",
            "text": "ف"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 8,
        "question": "Mim sukun (مْ) yang bertemu dengan salah satu dari 26 huruf hijaiyah selain م dan ب dibaca jelas tanpa dengung. Hukum bacaan ini disebut ....",
        "options": [
          {
            "key": "A",
            "text": "Izhar Halqi"
          },
          {
            "key": "B",
            "text": "Izhar Syafawi"
          },
          {
            "key": "C",
            "text": "Ikhfa' Haqiqi"
          },
          {
            "key": "D",
            "text": "Idgham Bighunnah"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 9,
        "question": "Huruf-huruf Izhar Halqi yang keluar dari tenggorokan berjumlah ....",
        "options": [
          {
            "key": "A",
            "text": "4 huruf"
          },
          {
            "key": "B",
            "text": "6 huruf"
          },
          {
            "key": "C",
            "text": "14 huruf"
          },
          {
            "key": "D",
            "text": "15 huruf"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 10,
        "question": "Lafaz مَنْ آمَنَ dibaca jelas tanpa dengung karena nun sukun (نْ) bertemu dengan huruf ....",
        "options": [
          {
            "key": "A",
            "text": "آ / أ (Hamzah)"
          },
          {
            "key": "B",
            "text": "ب (Ba)"
          },
          {
            "key": "C",
            "text": "ي (Ya)"
          },
          {
            "key": "D",
            "text": "ل (Lam)"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 11,
        "question": "Huruf Idgham Bighunnah berjumlah empat huruf yang disingkat menjadi kata ....",
        "options": [
          {
            "key": "A",
            "text": "Yanmu (ي ن م و)"
          },
          {
            "key": "B",
            "text": "Quthbujadin (ق ط ب ج د)"
          },
          {
            "key": "C",
            "text": "La-R (ل ر)"
          },
          {
            "key": "D",
            "text": "Abghi (ا ب غ)"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 12,
        "question": "Lafaz مِنْ رَبِّهِمْ dibaca melebur tanpa dengung karena nun sukun bertemu huruf ر. Hukum bacaan tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Idgham Bighunnah"
          },
          {
            "key": "B",
            "text": "Idgham Bilaghunnah"
          },
          {
            "key": "C",
            "text": "Iqlab"
          },
          {
            "key": "D",
            "text": "Izhar Halqi"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 13,
        "question": "Hukum bacaan Iqlab terjadi apabila nun sukun atau tanwin bertemu dengan huruf ....",
        "options": [
          {
            "key": "A",
            "text": "ب (Ba)"
          },
          {
            "key": "B",
            "text": "ت (Ta)"
          },
          {
            "key": "C",
            "text": "م (Mim)"
          },
          {
            "key": "D",
            "text": "ن (Nun)"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 14,
        "question": "Pada lafaz مِنْ بَعْدِ, bunyi nun sukun berubah menjadi bunyi huruf ....",
        "options": [
          {
            "key": "A",
            "text": "mim (م) disertai dengung"
          },
          {
            "key": "B",
            "text": "lam (ل) tanpa dengung"
          },
          {
            "key": "C",
            "text": "ra (ر) tebal"
          },
          {
            "key": "D",
            "text": "hamzah (أ) jelas"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 15,
        "question": "Lafaz مِنْ تَحْتِهَا mengandung hukum bacaan Ikhfa' Haqiqi karena nun sukun bertemu dengan huruf ....",
        "options": [
          {
            "key": "A",
            "text": "ت (Ta)"
          },
          {
            "key": "B",
            "text": "ع ('Ain)"
          },
          {
            "key": "C",
            "text": "ل (Lam)"
          },
          {
            "key": "D",
            "text": "ب (Ba)"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 16,
        "question": "Huruf Lam pada lafaz Allah (اللّٰهُ) dibaca tebal (Tafkhim) apabila didahului oleh huruf berharakat ....",
        "options": [
          {
            "key": "A",
            "text": "Kasrah"
          },
          {
            "key": "B",
            "text": "Fathah atau Dhammah"
          },
          {
            "key": "C",
            "text": "Sukun setelah kasrah"
          },
          {
            "key": "D",
            "text": "Tanwin kasrah"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 17,
        "question": "Lafaz بِسْمِ اللّٰهِ memiliki hukum bacaan Lam Tarqiq (tipis) karena lafaz Allah didahului oleh harakat ....",
        "options": [
          {
            "key": "A",
            "text": "Fathah"
          },
          {
            "key": "B",
            "text": "Dhammah"
          },
          {
            "key": "C",
            "text": "Kasrah"
          },
          {
            "key": "D",
            "text": "Tasydid"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 18,
        "question": "Berikut ini yang merupakan contoh bacaan Ra' Tafkhim (tebal) adalah ....",
        "options": [
          {
            "key": "A",
            "text": "رَبَّنَا"
          },
          {
            "key": "B",
            "text": "رِزْقًا"
          },
          {
            "key": "C",
            "text": "فِرْعَوْنَ"
          },
          {
            "key": "D",
            "text": "كَرِيْمٍ"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 19,
        "question": "Huruf Ra' pada lafaz رِزْقًا dibaca tipis (Tarqiq) karena berharakat ....",
        "options": [
          {
            "key": "A",
            "text": "Fathah"
          },
          {
            "key": "B",
            "text": "Dhammah"
          },
          {
            "key": "C",
            "text": "Kasrah"
          },
          {
            "key": "D",
            "text": "Dhammatain"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 20,
        "question": "Ciri tanda baca pada mushaf untuk mengenali hukum Alif Lam Qamariyah adalah terdapat tanda ... di atas huruf Lam.",
        "options": [
          {
            "key": "A",
            "text": "tasydid (ـّ)"
          },
          {
            "key": "B",
            "text": "sukun (ـْ)"
          },
          {
            "key": "C",
            "text": "fathatain (ـً)"
          },
          {
            "key": "D",
            "text": "kasratain (ـٍ)"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 21,
        "question": "Lafaz الشَّمْسُ merupakan contoh hukum bacaan ....",
        "options": [
          {
            "key": "A",
            "text": "Alif Lam Qamariyah"
          },
          {
            "key": "B",
            "text": "Alif Lam Syamsiyah"
          },
          {
            "key": "C",
            "text": "Izhar Halqi"
          },
          {
            "key": "D",
            "text": "Iqlab"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 22,
        "question": "Pada bacaan Alif Lam Syamsiyah, huruf Lam dibaca secara ....",
        "options": [
          {
            "key": "A",
            "text": "jelas dan terang"
          },
          {
            "key": "B",
            "text": "lebur atau dimasukkan ke huruf berikutnya yang bertasydid"
          },
          {
            "key": "C",
            "text": "memantul keras"
          },
          {
            "key": "D",
            "text": "panjang 4 harakat"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 23,
        "question": "Arti dari nama Surah \"Al-Lahab\" adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Pertolongan"
          },
          {
            "key": "B",
            "text": "Gejolak Api"
          },
          {
            "key": "C",
            "text": "Waktu Subuh"
          },
          {
            "key": "D",
            "text": "Manusia"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 24,
        "question": "Bunyi ayat ke-2 Surah Al-Lahab adalah ....",
        "options": [
          {
            "key": "A",
            "text": "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ"
          },
          {
            "key": "B",
            "text": "مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ"
          },
          {
            "key": "C",
            "text": "سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ"
          },
          {
            "key": "D",
            "text": "وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 25,
        "question": "Arti dari lafaz وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ dalam Surah Al-Lahab ayat 4 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Binasalah kedua tangan Abu Lahab"
          },
          {
            "key": "B",
            "text": "Tidaklah berguna baginya hartanya"
          },
          {
            "key": "C",
            "text": "Dan (begitu pula) istrinya, pembawa kayu bakar (penyebar fitnah)"
          },
          {
            "key": "D",
            "text": "Di lehernya ada tali dari sabut yang dipintal"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 26,
        "question": "Penulisan huruf-huruf Arab dalam Al-Qur'an selalu dimulai dari arah ....",
        "options": [
          {
            "key": "A",
            "text": "kiri ke kanan"
          },
          {
            "key": "B",
            "text": "kanan ke kiri"
          },
          {
            "key": "C",
            "text": "atas ke bawah"
          },
          {
            "key": "D",
            "text": "tengah ke pinggir"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 27,
        "question": "Huruf hijaiyah berikut yang tidak dapat disambung dengan huruf sesudahnya (ke kiri) adalah ....",
        "options": [
          {
            "key": "A",
            "text": "ب ت ث"
          },
          {
            "key": "B",
            "text": "س ش ص"
          },
          {
            "key": "C",
            "text": "ا د ذ ر ز و"
          },
          {
            "key": "D",
            "text": "ك ل م"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 28,
        "question": "Arti dari nama Surah \"An-Nasr\" adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Pertolongan"
          },
          {
            "key": "B",
            "text": "Pembukaan"
          },
          {
            "key": "C",
            "text": "Nikmat yang Banyak"
          },
          {
            "key": "D",
            "text": "Barang Berguna"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 29,
        "question": "Ketika memperoleh kemenangan atau keberhasilan, Surah An-Nasr ayat 3 memerintahkan kita untuk ....",
        "options": [
          {
            "key": "A",
            "text": "menyombongkan diri di depan orang lain"
          },
          {
            "key": "B",
            "text": "bertasbih memuji Allah dan memohon ampunan (beristighfar)"
          },
          {
            "key": "C",
            "text": "berpesta secara berlebihan"
          },
          {
            "key": "D",
            "text": "meremehkan orang yang kalah"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 30,
        "question": "Lafaz تَوَّابًا pada akhir ayat ke-3 Surah An-Nasr merujuk pada Asmaulhusna At-Tawwab yang artinya Allah Maha ....",
        "options": [
          {
            "key": "A",
            "text": "Penerima Tobat"
          },
          {
            "key": "B",
            "text": "Pencipta Alam"
          },
          {
            "key": "C",
            "text": "Pemberi Rezeki"
          },
          {
            "key": "D",
            "text": "Mendengar"
          }
        ],
        "correctKey": "A"
      }
    ]
  },
  {
    "id": "ipas",
    "name": "IPAS",
    "shortName": "IPAS",
    "blockColor": "#0D9488",
    "accentLabel": "Blok Prismarine",
    "voiceLang": "id-ID",
    "iconKey": "compass",
    "desc": "Kegiatan Ekonomi, Geografis Indonesia, Ekosistem & Siklus Air",
    "questions": [
      {
        "number": 1,
        "question": "Mata pencarian penduduk Sidoarjo sebagai petambak ikan bandeng dan udang mencerminkan karakteristik Indonesia sebagai negara ....",
        "options": [
          {
            "key": "A",
            "text": "agraris"
          },
          {
            "key": "B",
            "text": "maritim"
          },
          {
            "key": "C",
            "text": "industri berat"
          },
          {
            "key": "D",
            "text": "kutub"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Kabupaten Sidoarjo merupakan salah satu wilayah di Jawa Timur yang memiliki kekayaan alam daratan maupun perairan. Di wilayah pesisir timur Sidoarjo, banyak penduduk bermata pencarian sebagai petambak ikan bandeng dan udang. Hasil tambak tersebut diolah oleh perajin lokal menjadi kerupuk udang dan bandeng asap, lalu disalurkan oleh pedagang ke berbagai toko untuk dibeli masyarakat."
      },
      {
        "number": 2,
        "question": "Kegiatan perajin lokal mengolah udang menjadi kerupuk udang termasuk kegiatan ekonomi ....",
        "options": [
          {
            "key": "A",
            "text": "produksi"
          },
          {
            "key": "B",
            "text": "distribusi"
          },
          {
            "key": "C",
            "text": "konsumsi"
          },
          {
            "key": "D",
            "text": "ekspor impor"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Kabupaten Sidoarjo merupakan salah satu wilayah di Jawa Timur yang memiliki kekayaan alam daratan maupun perairan. Di wilayah pesisir timur Sidoarjo, banyak penduduk bermata pencarian sebagai petambak ikan bandeng dan udang. Hasil tambak tersebut diolah oleh perajin lokal menjadi kerupuk udang dan bandeng asap, lalu disalurkan oleh pedagang ke berbagai toko untuk dibeli masyarakat."
      },
      {
        "number": 3,
        "question": "Pedagang yang menyalurkan kerupuk udang dari perajin ke berbagai toko berperan sebagai ....",
        "options": [
          {
            "key": "A",
            "text": "produsen"
          },
          {
            "key": "B",
            "text": "distributor"
          },
          {
            "key": "C",
            "text": "konsumen"
          },
          {
            "key": "D",
            "text": "pengurai"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Kabupaten Sidoarjo merupakan salah satu wilayah di Jawa Timur yang memiliki kekayaan alam daratan maupun perairan. Di wilayah pesisir timur Sidoarjo, banyak penduduk bermata pencarian sebagai petambak ikan bandeng dan udang. Hasil tambak tersebut diolah oleh perajin lokal menjadi kerupuk udang dan bandeng asap, lalu disalurkan oleh pedagang ke berbagai toko untuk dibeli masyarakat."
      },
      {
        "number": 4,
        "question": "Masyarakat yang membeli dan memakan bandeng asap untuk memenuhi kebutuhan pangan disebut ....",
        "options": [
          {
            "key": "A",
            "text": "produsen"
          },
          {
            "key": "B",
            "text": "distributor"
          },
          {
            "key": "C",
            "text": "konsumen"
          },
          {
            "key": "D",
            "text": "agen"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Kabupaten Sidoarjo merupakan salah satu wilayah di Jawa Timur yang memiliki kekayaan alam daratan maupun perairan. Di wilayah pesisir timur Sidoarjo, banyak penduduk bermata pencarian sebagai petambak ikan bandeng dan udang. Hasil tambak tersebut diolah oleh perajin lokal menjadi kerupuk udang dan bandeng asap, lalu disalurkan oleh pedagang ke berbagai toko untuk dibeli masyarakat."
      },
      {
        "number": 5,
        "question": "Secara geografis, wilayah Indonesia terletak di antara dua benua, yaitu ....",
        "options": [
          {
            "key": "A",
            "text": "Benua Asia dan Benua Australia"
          },
          {
            "key": "B",
            "text": "Benua Eropa dan Benua Afrika"
          },
          {
            "key": "C",
            "text": "Benua Amerika dan Benua Eropa"
          },
          {
            "key": "D",
            "text": "Benua Asia dan Benua Afrika"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 6,
        "question": "Dua samudra yang mengapit wilayah kepulauan Indonesia adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Samudra Atlantik dan Samudra Arktik"
          },
          {
            "key": "B",
            "text": "Samudra Hindia dan Samudra Pasifik"
          },
          {
            "key": "C",
            "text": "Samudra Pasifik dan Samudra Atlantik"
          },
          {
            "key": "D",
            "text": "Samudra Hindia dan Samudra Arktik"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 7,
        "question": "Letak astronomis wilayah Indonesia berada pada ....",
        "options": [
          {
            "key": "A",
            "text": "6° LU – 11° LS dan 95° BT – 141° BT"
          },
          {
            "key": "B",
            "text": "6° LS – 11° LU dan 95° BB – 141° BB"
          },
          {
            "key": "C",
            "text": "0° LU – 23° LS dan 100° BT – 150° BT"
          },
          {
            "key": "D",
            "text": "10° LU – 20° LS dan 90° BT – 140° BT"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 8,
        "question": "Indonesia dijuluki sebagai \"Zamrud Khatulistiwa\" karena ....",
        "options": [
          {
            "key": "A",
            "text": "seluruh wilayahnya tertutup salju putih sepanjang tahun"
          },
          {
            "key": "B",
            "text": "dilalui garis khatulistiwa sehingga beriklim tropis dan hutannya hijau subur"
          },
          {
            "key": "C",
            "text": "tidak memiliki wilayah lautan sama sekali"
          },
          {
            "key": "D",
            "text": "hanya memiliki satu musim yaitu musim dingin"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 9,
        "question": "Kota di Indonesia yang dilalui garis khatulistiwa (0° Lintang) dan memiliki Tugu Khatulistiwa adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Surabaya"
          },
          {
            "key": "B",
            "text": "Pontianak"
          },
          {
            "key": "C",
            "text": "Denpasar"
          },
          {
            "key": "D",
            "text": "Semarang"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 10,
        "question": "Akibat letak geografis dan pengaruh angin muson, Indonesia memiliki dua musim yaitu ....",
        "options": [
          {
            "key": "A",
            "text": "musim semi dan musim gugur"
          },
          {
            "key": "B",
            "text": "musim hujan dan musim kemarau"
          },
          {
            "key": "C",
            "text": "musim dingin dan musim panas"
          },
          {
            "key": "D",
            "text": "musim salju dan musim hujan"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 11,
        "question": "Kebutuhan manusia yang paling pokok dan wajib dipenuhi agar dapat bertahan hidup disebut kebutuhan ....",
        "options": [
          {
            "key": "A",
            "text": "primer"
          },
          {
            "key": "B",
            "text": "sekunder"
          },
          {
            "key": "C",
            "text": "tersier"
          },
          {
            "key": "D",
            "text": "tambahan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 12,
        "question": "Berikut ini yang termasuk kelompok kebutuhan primer adalah ....",
        "options": [
          {
            "key": "A",
            "text": "mobil mewah, perhiasan berlian, dan liburan ke luar negeri"
          },
          {
            "key": "B",
            "text": "sandang (pakaian), pangan (makanan), dan papan (rumah)"
          },
          {
            "key": "C",
            "text": "televisi layar lebar, sepeda balap, dan jam tangan"
          },
          {
            "key": "D",
            "text": "kamera digital, laptop gaming, dan sepatu bermerek"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 13,
        "question": "Salah satu ciri pelaku ekonomi yang bijak dalam kehidupan sehari-hari adalah ....",
        "options": [
          {
            "key": "A",
            "text": "membeli semua barang yang diinginkan tanpa perencanaan"
          },
          {
            "key": "B",
            "text": "menyusun skala prioritas dengan mendahulukan kebutuhan pokok"
          },
          {
            "key": "C",
            "text": "menghabiskan seluruh uang saku dalam satu hari"
          },
          {
            "key": "D",
            "text": "menolak produk buatan perajin lokal"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 14,
        "question": "Hubungan timbal balik antara makhluk hidup dan lingkungan alamnya disebut ....",
        "options": [
          {
            "key": "A",
            "text": "populasi"
          },
          {
            "key": "B",
            "text": "ekosistem"
          },
          {
            "key": "C",
            "text": "komunitas"
          },
          {
            "key": "D",
            "text": "simbiosis"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 15,
        "question": "Komponen ekosistem yang terdiri atas benda-benda tak hidup seperti air, tanah, udara, dan cahaya matahari disebut komponen ....",
        "options": [
          {
            "key": "A",
            "text": "biotik"
          },
          {
            "key": "B",
            "text": "abiotik"
          },
          {
            "key": "C",
            "text": "produsen"
          },
          {
            "key": "D",
            "text": "konsumen"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 16,
        "question": "Urutan satuan makhluk hidup dalam ekosistem dari yang paling kecil hingga luas adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Individu – Populasi – Komunitas – Ekosistem"
          },
          {
            "key": "B",
            "text": "Populasi – Individu – Ekosistem – Komunitas"
          },
          {
            "key": "C",
            "text": "Komunitas – Populasi – Individu – Ekosistem"
          },
          {
            "key": "D",
            "text": "Ekosistem – Komunitas – Populasi – Individu"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 17,
        "question": "Pada rantai makanan di ekosistem sawah: Padi -> Tikus -> Ular -> Elang. Makhluk hidup yang berperan sebagai produsen adalah ....",
        "options": [
          {
            "key": "A",
            "text": "padi"
          },
          {
            "key": "B",
            "text": "tikus"
          },
          {
            "key": "C",
            "text": "ular"
          },
          {
            "key": "D",
            "text": "elang"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 18,
        "question": "Apabila populasi ular di sawah banyak diburu hingga berkurang drastis, dampak yang akan terjadi pada rantai makanan tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "populasi tikus meningkat pesat sehingga merusak tanaman padi"
          },
          {
            "key": "B",
            "text": "hasil panen padi meningkat berlipat ganda"
          },
          {
            "key": "C",
            "text": "populasi elang bertambah sangat banyak"
          },
          {
            "key": "D",
            "text": "tikus ikut punah seketika"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 19,
        "question": "Jamur dan bakteri dalam ekosistem berperan penting sebagai pengurai (dekomposer) yang berfungsi untuk ....",
        "options": [
          {
            "key": "A",
            "text": "memakan tumbuhan hijau secara langsung"
          },
          {
            "key": "B",
            "text": "menguraikan sisa makhluk hidup mati menjadi zat hara penyubur tanah"
          },
          {
            "key": "C",
            "text": "menghasilkan cahaya matahari bagi tumbuhan"
          },
          {
            "key": "D",
            "text": "memangsa konsumen tingkat puncak"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 20,
        "question": "Hubungan antara kupu-kupu yang mengisap nektar bunga sekaligus membantu penyerbukan bunga termasuk simbiosis ....",
        "options": [
          {
            "key": "A",
            "text": "mutualisme"
          },
          {
            "key": "B",
            "text": "komensalisme"
          },
          {
            "key": "C",
            "text": "parasitisme"
          },
          {
            "key": "D",
            "text": "predasi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 21,
        "question": "Tanaman benalu yang menempel pada pohon mangga dan menyerap sari makanan pohon mangga hingga merugikan inangnya merupakan contoh simbiosis ....",
        "options": [
          {
            "key": "A",
            "text": "mutualisme"
          },
          {
            "key": "B",
            "text": "komensalisme"
          },
          {
            "key": "C",
            "text": "parasitisme"
          },
          {
            "key": "D",
            "text": "netralisme"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 22,
        "question": "Upaya yang dapat dilakukan manusia untuk memulihkan hutan yang gundul agar ekosistem kembali seimbang adalah ....",
        "options": [
          {
            "key": "A",
            "text": "penebangan liar"
          },
          {
            "key": "B",
            "text": "reboisasi (penanaman hutan kembali)"
          },
          {
            "key": "C",
            "text": "pembakaran lahan"
          },
          {
            "key": "D",
            "text": "pembuangan limbah pabrik ke sungai"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 23,
        "question": "Sifat alami aliran air di permukaan bumi adalah mengalir dari ....",
        "options": [
          {
            "key": "A",
            "text": "tempat rendah menuju tempat yang lebih tinggi"
          },
          {
            "key": "B",
            "text": "tempat tinggi (hulu) menuju tempat yang lebih rendah (hilir)"
          },
          {
            "key": "C",
            "text": "laut menuju puncak gunung"
          },
          {
            "key": "D",
            "text": "muara sungai menuju mata air"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 24,
        "question": "Kenampakan alam perairan berupa laut sempit yang berada di antara dua pulau, seperti Selat Madura, disebut ....",
        "options": [
          {
            "key": "A",
            "text": "teluk"
          },
          {
            "key": "B",
            "text": "selat"
          },
          {
            "key": "C",
            "text": "danau"
          },
          {
            "key": "D",
            "text": "rawa"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 25,
        "question": "Tahap siklus air ketika air laut, sungai, dan danau menguap menjadi uap air karena panas sinar matahari disebut ....",
        "options": [
          {
            "key": "A",
            "text": "evaporasi"
          },
          {
            "key": "B",
            "text": "kondensasi"
          },
          {
            "key": "C",
            "text": "presipitasi"
          },
          {
            "key": "D",
            "text": "infiltrasi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 26,
        "question": "Proses perubahan uap air di atmosfer yang dingin menjadi titik-titik air membentuk awan disebut ....",
        "options": [
          {
            "key": "A",
            "text": "evaporasi"
          },
          {
            "key": "B",
            "text": "kondensasi"
          },
          {
            "key": "C",
            "text": "presipitasi"
          },
          {
            "key": "D",
            "text": "transpirasi"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 27,
        "question": "Tahap jatuhnya titik-titik air dari awan ke permukaan bumi sebagai hujan disebut ....",
        "options": [
          {
            "key": "A",
            "text": "infiltrasi"
          },
          {
            "key": "B",
            "text": "evaporasi"
          },
          {
            "key": "C",
            "text": "presipitasi"
          },
          {
            "key": "D",
            "text": "kondensasi"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 28,
        "question": "Proses meresapnya air hujan ke dalam pori-pori tanah menjadi cadangan air tanah disebut ....",
        "options": [
          {
            "key": "A",
            "text": "infiltrasi"
          },
          {
            "key": "B",
            "text": "evaporasi"
          },
          {
            "key": "C",
            "text": "kondensasi"
          },
          {
            "key": "D",
            "text": "presipitasi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 29,
        "question": "Penebangan pohon secara liar dan penutupan seluruh permukaan tanah dengan beton dapat mengganggu tahap ... sehingga memicu banjir saat hujan.",
        "options": [
          {
            "key": "A",
            "text": "evaporasi"
          },
          {
            "key": "B",
            "text": "infiltrasi"
          },
          {
            "key": "C",
            "text": "kondensasi"
          },
          {
            "key": "D",
            "text": "presipitasi"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 30,
        "question": "Syarat fisik air bersih yang layak digunakan dalam kehidupan sehari-hari adalah ....",
        "options": [
          {
            "key": "A",
            "text": "keruh, berbau menyengat, dan berwarna cokelat"
          },
          {
            "key": "B",
            "text": "tidak berwarna (jernih), tidak berbau, dan tidak berasa"
          },
          {
            "key": "C",
            "text": "mengandung banyak busa sabun dan limbah"
          },
          {
            "key": "D",
            "text": "berwarna kehijauan dan terasa asin"
          }
        ],
        "correctKey": "B"
      }
    ]
  },
  {
    "id": "matematika",
    "name": "Matematika",
    "shortName": "Matematika",
    "blockColor": "#6366F1",
    "accentLabel": "Blok Ametis",
    "voiceLang": "id-ID",
    "iconKey": "calculator",
    "desc": "Bilangan Cacah, KPK/FPB, Pecahan, Keliling & Luas Bangun",
    "questions": [
      {
        "number": 1,
        "question": "Bilangan 54.289 pada bacaan di atas dibaca ....",
        "options": [
          {
            "key": "A",
            "text": "lima puluh empat ribu dua ratus delapan puluh sembilan"
          },
          {
            "key": "B",
            "text": "lima ribu empat ratus dua puluh delapan sembilan"
          },
          {
            "key": "C",
            "text": "lima puluh empat ribu delapan ratus dua puluh sembilan"
          },
          {
            "key": "D",
            "text": "lima puluh dua ribu empat ratus delapan puluh sembilan"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Koperasi Sekolah \"Maju Jaya\" mencatat penjualan selama dua bulan. Pada bulan pertama, koperasi memperoleh pendapatan sebesar Rp47.850. Pada bulan kedua, pendapatan koperasi meningkat menjadi Rp54.289. Pengurus koperasi juga memiliki dua jenis pita untuk membungkus kado, yaitu pita merah sepanjang 12 meter dan pita biru sepanjang 18 meter yang akan dipotong menjadi beberapa bagian sama panjang."
      },
      {
        "number": 2,
        "question": "Angka 4 pada bilangan 54.289 menempati nilai tempat ....",
        "options": [
          {
            "key": "A",
            "text": "puluh ribuan"
          },
          {
            "key": "B",
            "text": "ribuan"
          },
          {
            "key": "C",
            "text": "ratusan"
          },
          {
            "key": "D",
            "text": "puluhan"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Koperasi Sekolah \"Maju Jaya\" mencatat penjualan selama dua bulan. Pada bulan pertama, koperasi memperoleh pendapatan sebesar Rp47.850. Pada bulan kedua, pendapatan koperasi meningkat menjadi Rp54.289. Pengurus koperasi juga memiliki dua jenis pita untuk membungkus kado, yaitu pita merah sepanjang 12 meter dan pita biru sepanjang 18 meter yang akan dipotong menjadi beberapa bagian sama panjang."
      },
      {
        "number": 3,
        "question": "Jumlah seluruh pendapatan koperasi pada bulan pertama dan bulan kedua adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Rp101.139"
          },
          {
            "key": "B",
            "text": "Rp102.139"
          },
          {
            "key": "C",
            "text": "Rp102.039"
          },
          {
            "key": "D",
            "text": "Rp92.139"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Koperasi Sekolah \"Maju Jaya\" mencatat penjualan selama dua bulan. Pada bulan pertama, koperasi memperoleh pendapatan sebesar Rp47.850. Pada bulan kedua, pendapatan koperasi meningkat menjadi Rp54.289. Pengurus koperasi juga memiliki dua jenis pita untuk membungkus kado, yaitu pita merah sepanjang 12 meter dan pita biru sepanjang 18 meter yang akan dipotong menjadi beberapa bagian sama panjang."
      },
      {
        "number": 4,
        "question": "Jika pita merah 12 meter dan pita biru 18 meter dipotong menjadi bagian sama panjang sebanyak-banyaknya (FPB), panjang setiap potongan pita adalah ....",
        "options": [
          {
            "key": "A",
            "text": "3 meter"
          },
          {
            "key": "B",
            "text": "4 meter"
          },
          {
            "key": "C",
            "text": "6 meter"
          },
          {
            "key": "D",
            "text": "36 meter"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Koperasi Sekolah \"Maju Jaya\" mencatat penjualan selama dua bulan. Pada bulan pertama, koperasi memperoleh pendapatan sebesar Rp47.850. Pada bulan kedua, pendapatan koperasi meningkat menjadi Rp54.289. Pengurus koperasi juga memiliki dua jenis pita untuk membungkus kado, yaitu pita merah sepanjang 12 meter dan pita biru sepanjang 18 meter yang akan dipotong menjadi beberapa bagian sama panjang."
      },
      {
        "number": 5,
        "question": "Bentuk dekomposisi (uraian) dari bilangan 73.406 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "70.000 + 3.000 + 400 + 6"
          },
          {
            "key": "B",
            "text": "70.000 + 300 + 40 + 6"
          },
          {
            "key": "C",
            "text": "7.000 + 3.000 + 400 + 60"
          },
          {
            "key": "D",
            "text": "70.000 + 3.000 + 40 + 6"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 6,
        "question": "Komposisi bilangan dari 60.000 + 5.000 + 200 + 30 + 1 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "65.321"
          },
          {
            "key": "B",
            "text": "65.231"
          },
          {
            "key": "C",
            "text": "62.531"
          },
          {
            "key": "D",
            "text": "56.231"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 7,
        "question": "Tanda perbandingan yang tepat untuk mengisi titik-titik pada 47.850 ... 47.580 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "<"
          },
          {
            "key": "B",
            "text": ">"
          },
          {
            "key": "C",
            "text": "="
          },
          {
            "key": "D",
            "text": "+"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 8,
        "question": "Urutan bilangan 34.500, 32.900, 35.100, 32.450 dari yang terkecil hingga terbesar adalah ....",
        "options": [
          {
            "key": "A",
            "text": "32.450, 32.900, 34.500, 35.100"
          },
          {
            "key": "B",
            "text": "35.100, 34.500, 32.900, 32.450"
          },
          {
            "key": "C",
            "text": "32.900, 32.450, 34.500, 35.100"
          },
          {
            "key": "D",
            "text": "32.450, 34.500, 32.900, 35.100"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 9,
        "question": "Ibu membawa uang Rp50.000 untuk berbelanja sayur seharga Rp34.750. Sisa uang kembalian Ibu adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Rp15.250"
          },
          {
            "key": "B",
            "text": "Rp16.250"
          },
          {
            "key": "C",
            "text": "Rp15.750"
          },
          {
            "key": "D",
            "text": "Rp25.250"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 10,
        "question": "Hasil dari 12.500 × 4 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "48.000"
          },
          {
            "key": "B",
            "text": "50.000"
          },
          {
            "key": "C",
            "text": "52.000"
          },
          {
            "key": "D",
            "text": "40.000"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 11,
        "question": "Hasil pembagian dari 72.000 : 8 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "8.000"
          },
          {
            "key": "B",
            "text": "9.000"
          },
          {
            "key": "C",
            "text": "7.000"
          },
          {
            "key": "D",
            "text": "6.000"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 12,
        "question": "Kelipatan Persekutuan Terkecil (KPK) dari bilangan 4 dan 6 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "8"
          },
          {
            "key": "B",
            "text": "12"
          },
          {
            "key": "C",
            "text": "18"
          },
          {
            "key": "D",
            "text": "24"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 13,
        "question": "Faktorisasi prima dari bilangan 24 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "2² × 3"
          },
          {
            "key": "B",
            "text": "2³ × 3"
          },
          {
            "key": "C",
            "text": "2 × 3²"
          },
          {
            "key": "D",
            "text": "2³ × 5"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 14,
        "question": "Lampu A menyala setiap 6 detik sekali, sedangkan lampu B menyala setiap 8 detik sekali. Jika pada pukul 08.00 kedua lampu menyala bersama, kedua lampu akan menyala bersama lagi setelah ... detik.",
        "options": [
          {
            "key": "A",
            "text": "14"
          },
          {
            "key": "B",
            "text": "24"
          },
          {
            "key": "C",
            "text": "36"
          },
          {
            "key": "D",
            "text": "48"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 15,
        "question": "Ibu memiliki 20 kue bolu dan 30 kue lemper yang akan dimasukkan ke dalam kotak dengan jumlah sama banyak. Jumlah kotak terbanyak yang dapat dibuat Ibu adalah ....",
        "options": [
          {
            "key": "A",
            "text": "5 kotak"
          },
          {
            "key": "B",
            "text": "10 kotak"
          },
          {
            "key": "C",
            "text": "15 kotak"
          },
          {
            "key": "D",
            "text": "60 kotak"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 16,
        "question": "Tanda perbandingan yang tepat untuk pecahan 2/3 ... 3/5 adalah ....",
        "options": [
          {
            "key": "A",
            "text": ">"
          },
          {
            "key": "B",
            "text": "<"
          },
          {
            "key": "C",
            "text": "="
          },
          {
            "key": "D",
            "text": "-"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 17,
        "question": "Urutan pecahan 1/2, 3/4, 2/3 dari yang terkecil hingga terbesar adalah ....",
        "options": [
          {
            "key": "A",
            "text": "1/2, 2/3, 3/4"
          },
          {
            "key": "B",
            "text": "3/4, 2/3, 1/2"
          },
          {
            "key": "C",
            "text": "2/3, 1/2, 3/4"
          },
          {
            "key": "D",
            "text": "1/2, 3/4, 2/3"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 18,
        "question": "Hasil penjumlahan pecahan 2/3 + 1/4 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "3/7"
          },
          {
            "key": "B",
            "text": "11/12"
          },
          {
            "key": "C",
            "text": "8/12"
          },
          {
            "key": "D",
            "text": "3/12"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 19,
        "question": "Hasil pengurangan pecahan 5/6 - 1/2 dalam bentuk paling sederhana adalah ....",
        "options": [
          {
            "key": "A",
            "text": "4/4"
          },
          {
            "key": "B",
            "text": "1/3"
          },
          {
            "key": "C",
            "text": "2/3"
          },
          {
            "key": "D",
            "text": "1/6"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 20,
        "question": "Hasil dari 2 1/2 + 1 1/3 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "3 2/5"
          },
          {
            "key": "B",
            "text": "3 5/6"
          },
          {
            "key": "C",
            "text": "3 1/6"
          },
          {
            "key": "D",
            "text": "4 1/6"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 21,
        "question": "Keliling sebuah segitiga sama sisi yang memiliki panjang sisi 15 cm adalah ....",
        "options": [
          {
            "key": "A",
            "text": "30 cm"
          },
          {
            "key": "B",
            "text": "45 cm"
          },
          {
            "key": "C",
            "text": "60 cm"
          },
          {
            "key": "D",
            "text": "225 cm"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 22,
        "question": "Sebuah taman berbentuk persegi memiliki keliling 36 meter. Panjang sisi taman tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "6 meter"
          },
          {
            "key": "B",
            "text": "9 meter"
          },
          {
            "key": "C",
            "text": "12 meter"
          },
          {
            "key": "D",
            "text": "18 meter"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 23,
        "question": "Keliling sebuah persegi panjang yang memiliki panjang 12 cm dan lebar 8 cm adalah ....",
        "options": [
          {
            "key": "A",
            "text": "20 cm"
          },
          {
            "key": "B",
            "text": "40 cm"
          },
          {
            "key": "C",
            "text": "48 cm"
          },
          {
            "key": "D",
            "text": "96 cm"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 24,
        "question": "Sebuah segi enam beraturan memiliki panjang sisi 7 cm. Keliling segi enam beraturan tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "35 cm"
          },
          {
            "key": "B",
            "text": "42 cm"
          },
          {
            "key": "C",
            "text": "49 cm"
          },
          {
            "key": "D",
            "text": "56 cm"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 25,
        "question": "Luas persegi dengan panjang sisi 11 cm adalah ....",
        "options": [
          {
            "key": "A",
            "text": "44 cm²"
          },
          {
            "key": "B",
            "text": "121 cm²"
          },
          {
            "key": "C",
            "text": "110 cm²"
          },
          {
            "key": "D",
            "text": "22 cm²"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 26,
        "question": "Sebuah papan tulis berbentuk persegi panjang memiliki panjang 200 cm dan lebar 100 cm. Luas papan tulis tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "300 cm²"
          },
          {
            "key": "B",
            "text": "600 cm²"
          },
          {
            "key": "C",
            "text": "20.000 cm²"
          },
          {
            "key": "D",
            "text": "2.000 cm²"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 27,
        "question": "Luas sebuah segitiga yang memiliki panjang alas 10 cm dan tinggi 6 cm adalah ....",
        "options": [
          {
            "key": "A",
            "text": "16 cm²"
          },
          {
            "key": "B",
            "text": "30 cm²"
          },
          {
            "key": "C",
            "text": "60 cm²"
          },
          {
            "key": "D",
            "text": "120 cm²"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 28,
        "question": "Sebuah layang-layang memiliki panjang diagonal d1 = 8 cm dan d2 = 12 cm. Luas layang-layang tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "20 cm²"
          },
          {
            "key": "B",
            "text": "48 cm²"
          },
          {
            "key": "C",
            "text": "96 cm²"
          },
          {
            "key": "D",
            "text": "40 cm²"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 29,
        "question": "Sebuah trapesium memiliki panjang sisi sejajar 6 cm dan 10 cm, serta tinggi 5 cm. Luas trapesium tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "30 cm²"
          },
          {
            "key": "B",
            "text": "40 cm²"
          },
          {
            "key": "C",
            "text": "80 cm²"
          },
          {
            "key": "D",
            "text": "150 cm²"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 30,
        "question": "Persegi panjang berukuran 6 cm × 2 cm memiliki keliling yang sama dengan persegi berukuran 4 cm × 4 cm, yaitu 16 cm. Pernyataan yang benar mengenai luas kedua bangun tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "luas kedua bangun sama besar yaitu 16 cm²"
          },
          {
            "key": "B",
            "text": "luas persegi lebih besar (16 cm²) daripada luas persegi panjang (12 cm²)"
          },
          {
            "key": "C",
            "text": "luas persegi panjang lebih besar daripada luas persegi"
          },
          {
            "key": "D",
            "text": "luas kedua bangun tidak dapat dihitung"
          }
        ],
        "correctKey": "B"
      }
    ]
  },
  {
    "id": "pai",
    "name": "Pendidikan Agama Islam (PAI)",
    "shortName": "PAI",
    "blockColor": "#15803D",
    "accentLabel": "Blok Lumut",
    "voiceLang": "id-ID",
    "iconKey": "star",
    "desc": "Asmaulhusna, Surah Al-Ma'un, Puasa Sunah, Fathu Makkah & Haji Wada",
    "questions": [
      {
        "number": 1,
        "question": "Sikap Zaid yang merapikan tempat tidur dan menyiapkan perlengkapan sekolah sendiri merupakan teladan dari Asmaulhusna ....",
        "options": [
          {
            "key": "A",
            "text": "Al-Qayyum"
          },
          {
            "key": "B",
            "text": "Al-Mumit"
          },
          {
            "key": "C",
            "text": "Al-Ba'its"
          },
          {
            "key": "D",
            "text": "Al-Muhyi"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Zaid adalah siswa kelas 5 SD yang rajin belajar dan beribadah. Ia mengetahui bahwa Allah Swt. memiliki Asmaulhusna Al-Qayyum dan Al-Qawiyyu. Oleh karena itu, setiap pagi Zaid merapikan tempat tidurnya sendiri dan menyiapkan buku pelajaran tanpa bergantung pada orang tuanya. Saat menghadapi ujian SAS, Zaid belajar dengan sungguh-sungguh, berdoa kepada Allah Swt., lalu menyerahkan hasilnya kepada Allah Swt."
      },
      {
        "number": 2,
        "question": "Arti dari Asmaulhusna Al-Qawiyyu adalah Allah Maha ....",
        "options": [
          {
            "key": "A",
            "text": "Mematikan"
          },
          {
            "key": "B",
            "text": "Kuat"
          },
          {
            "key": "C",
            "text": "Membangkitkan"
          },
          {
            "key": "D",
            "text": "Menghidupkan"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Zaid adalah siswa kelas 5 SD yang rajin belajar dan beribadah. Ia mengetahui bahwa Allah Swt. memiliki Asmaulhusna Al-Qayyum dan Al-Qawiyyu. Oleh karena itu, setiap pagi Zaid merapikan tempat tidurnya sendiri dan menyiapkan buku pelajaran tanpa bergantung pada orang tuanya. Saat menghadapi ujian SAS, Zaid belajar dengan sungguh-sungguh, berdoa kepada Allah Swt., lalu menyerahkan hasilnya kepada Allah Swt."
      },
      {
        "number": 3,
        "question": "Usaha sungguh-sungguh yang dilakukan Zaid dengan belajar giat sebelum ujian dalam Islam disebut ....",
        "options": [
          {
            "key": "A",
            "text": "ria"
          },
          {
            "key": "B",
            "text": "ikhtiar"
          },
          {
            "key": "C",
            "text": "suuzan"
          },
          {
            "key": "D",
            "text": "kufur"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Zaid adalah siswa kelas 5 SD yang rajin belajar dan beribadah. Ia mengetahui bahwa Allah Swt. memiliki Asmaulhusna Al-Qayyum dan Al-Qawiyyu. Oleh karena itu, setiap pagi Zaid merapikan tempat tidurnya sendiri dan menyiapkan buku pelajaran tanpa bergantung pada orang tuanya. Saat menghadapi ujian SAS, Zaid belajar dengan sungguh-sungguh, berdoa kepada Allah Swt., lalu menyerahkan hasilnya kepada Allah Swt."
      },
      {
        "number": 4,
        "question": "Sikap Zaid yang berserah diri sepenuhnya kepada keputusan Allah Swt. setelah berusaha dan berdoa disebut ....",
        "options": [
          {
            "key": "A",
            "text": "tawakal"
          },
          {
            "key": "B",
            "text": "sombong"
          },
          {
            "key": "C",
            "text": "putus asa"
          },
          {
            "key": "D",
            "text": "lalai"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Zaid adalah siswa kelas 5 SD yang rajin belajar dan beribadah. Ia mengetahui bahwa Allah Swt. memiliki Asmaulhusna Al-Qayyum dan Al-Qawiyyu. Oleh karena itu, setiap pagi Zaid merapikan tempat tidurnya sendiri dan menyiapkan buku pelajaran tanpa bergantung pada orang tuanya. Saat menghadapi ujian SAS, Zaid belajar dengan sungguh-sungguh, berdoa kepada Allah Swt., lalu menyerahkan hasilnya kepada Allah Swt."
      },
      {
        "number": 5,
        "question": "Surah Al-Ma'un merupakan surah ke-107 dalam Al-Qur'an yang terdiri atas ... ayat.",
        "options": [
          {
            "key": "A",
            "text": "5"
          },
          {
            "key": "B",
            "text": "6"
          },
          {
            "key": "C",
            "text": "7"
          },
          {
            "key": "D",
            "text": "8"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 6,
        "question": "Nama \"Al-Ma'un\" secara bahasa memiliki arti ....",
        "options": [
          {
            "key": "A",
            "text": "Barang-barang yang berguna"
          },
          {
            "key": "B",
            "text": "Pertolongan yang besar"
          },
          {
            "key": "C",
            "text": "Waktu subuh"
          },
          {
            "key": "D",
            "text": "Nikmat yang melimpah"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 7,
        "question": "Bunyi ayat ke-2 Surah Al-Ma'un yang menerangkan tentang orang yang menghardik anak yatim adalah ....",
        "options": [
          {
            "key": "A",
            "text": "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ"
          },
          {
            "key": "B",
            "text": "فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ"
          },
          {
            "key": "C",
            "text": "وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ"
          },
          {
            "key": "D",
            "text": "فَوَيْلٌ لِلْمُصَلِّينَ"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 8,
        "question": "Arti dari ayat ke-5 Surah Al-Ma'un (الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ) adalah ....",
        "options": [
          {
            "key": "A",
            "text": "yaitu orang-orang yang lalai terhadap salatnya"
          },
          {
            "key": "B",
            "text": "yang berbuat ria"
          },
          {
            "key": "C",
            "text": "dan enggan memberikan bantuan"
          },
          {
            "key": "D",
            "text": "maka celakalah orang yang salat"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 9,
        "question": "Perbuatan seseorang yang melaksanakan ibadah atau bersedekah hanya karena ingin dipuji oleh orang lain disebut ....",
        "options": [
          {
            "key": "A",
            "text": "ikhlas"
          },
          {
            "key": "B",
            "text": "ria"
          },
          {
            "key": "C",
            "text": "tawaduk"
          },
          {
            "key": "D",
            "text": "amanah"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 10,
        "question": "Anak yang ditinggal wafat oleh ayahnya sebelum usia balig (sejak kecil) disebut anak ....",
        "options": [
          {
            "key": "A",
            "text": "piatu"
          },
          {
            "key": "B",
            "text": "yatim"
          },
          {
            "key": "C",
            "text": "yatim piatu"
          },
          {
            "key": "D",
            "text": "asuh"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 11,
        "question": "Rasulullah saw. mengumpamakan kedekatan beliau di surga dengan orang yang menyantuni anak yatim seperti jarak antara ....",
        "options": [
          {
            "key": "A",
            "text": "langit dan bumi"
          },
          {
            "key": "B",
            "text": "jari telunjuk dan jari tengah"
          },
          {
            "key": "C",
            "text": "timur dan barat"
          },
          {
            "key": "D",
            "text": "gunung dan lautan"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 12,
        "question": "Asmaulhusna Al-Muhyi memiliki arti Allah Maha ....",
        "options": [
          {
            "key": "A",
            "text": "Menghidupkan"
          },
          {
            "key": "B",
            "text": "Mematikan"
          },
          {
            "key": "C",
            "text": "Berdiri Sendiri"
          },
          {
            "key": "D",
            "text": "Kuat"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 13,
        "question": "Meneladani Asmaulhusna Al-Muhyi dalam kehidupan sehari-hari dapat diwujudkan dengan cara ....",
        "options": [
          {
            "key": "A",
            "text": "merawat dan menyiram tanaman di halaman rumah"
          },
          {
            "key": "B",
            "text": "membiarkan hewan peliharaan kelaparan"
          },
          {
            "key": "C",
            "text": "merusak taman sekolah"
          },
          {
            "key": "D",
            "text": "bermalas-malasan saat belajar"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 14,
        "question": "Setiap makhluk yang bernyawa pasti akan mengalami kematian apabila ajalnya telah tiba. Hal ini membuktikan sifat Allah ....",
        "options": [
          {
            "key": "A",
            "text": "Al-Mumit"
          },
          {
            "key": "B",
            "text": "Al-Muhyi"
          },
          {
            "key": "C",
            "text": "Al-Qayyum"
          },
          {
            "key": "D",
            "text": "Al-Qawiyyu"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 15,
        "question": "Hari dibangkitkannya seluruh manusia dari alam kubur pada hari kiamat untuk mempertanggungjawabkan amalnya berkaitan dengan Asmaulhusna ....",
        "options": [
          {
            "key": "A",
            "text": "Al-Ba'its"
          },
          {
            "key": "B",
            "text": "Al-Qawiyyu"
          },
          {
            "key": "C",
            "text": "Al-Qayyum"
          },
          {
            "key": "D",
            "text": "Al-Muhyi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 16,
        "question": "Dalam Q.S. Al-Mu'min/Ghafir ayat 60, Allah Swt. memerintahkan hamba-Nya untuk berdoa. Orang yang menyombongkan diri dan enggan berdoa kepada Allah Swt. akan ....",
        "options": [
          {
            "key": "A",
            "text": "masuk neraka Jahanam dalam keadaan hina"
          },
          {
            "key": "B",
            "text": "mendapat pujian dari malaikat"
          },
          {
            "key": "C",
            "text": "ditambahkan hartanya berlipat ganda"
          },
          {
            "key": "D",
            "text": "terbebas dari segala ujian"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 17,
        "question": "Berikut ini yang termasuk adab berdoa kepada Allah Swt. adalah ....",
        "options": [
          {
            "key": "A",
            "text": "mengawali doa dengan basmalah, hamdalah, dan selawat"
          },
          {
            "key": "B",
            "text": "berdoa dengan suara berteriak-teriak kasar"
          },
          {
            "key": "C",
            "text": "memaksa Allah agar segera mengabulkan keinginan"
          },
          {
            "key": "D",
            "text": "membelakangi arah kiblat dengan sengaja"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 18,
        "question": "Hukum melaksanakan puasa sunah bagi umat Islam adalah ....",
        "options": [
          {
            "key": "A",
            "text": "wajib bagi semua orang"
          },
          {
            "key": "B",
            "text": "dikerjakan mendapat pahala, ditinggalkan tidak berdosa"
          },
          {
            "key": "C",
            "text": "haram dilakukan pada bulan Syawal"
          },
          {
            "key": "D",
            "text": "makruh dilakukan setiap minggu"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 19,
        "question": "Hari-hari berikut ini yang diharamkan bagi umat Islam untuk berpuasa adalah ....",
        "options": [
          {
            "key": "A",
            "text": "hari Senin dan Kamis"
          },
          {
            "key": "B",
            "text": "tanggal 13, 14, dan 15 bulan Hijriah"
          },
          {
            "key": "C",
            "text": "Hari Raya Idulfitri, Iduladha, dan Hari Tasyrik"
          },
          {
            "key": "D",
            "text": "tanggal 9 dan 10 Muharam"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 20,
        "question": "Puasa sunah yang dilaksanakan pada tanggal 9 Zulhijah bagi kaum muslimin yang tidak sedang menunaikan ibadah haji adalah puasa ....",
        "options": [
          {
            "key": "A",
            "text": "Asyura"
          },
          {
            "key": "B",
            "text": "Arafah"
          },
          {
            "key": "C",
            "text": "Syawal"
          },
          {
            "key": "D",
            "text": "Daud"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 21,
        "question": "Keutamaan mengerjakan puasa sunah Syawal selama enam hari setelah Idulfitri adalah mendapatkan pahala seperti ....",
        "options": [
          {
            "key": "A",
            "text": "berpuasa selama satu bulan"
          },
          {
            "key": "B",
            "text": "berpuasa selama satu tahun penuh"
          },
          {
            "key": "C",
            "text": "bersedekah seribu dinar"
          },
          {
            "key": "D",
            "text": "membangun seratus masjid"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 22,
        "question": "Puasa sunah yang dikerjakan setiap tanggal 13, 14, dan 15 pada setiap bulan Hijriah disebut puasa ....",
        "options": [
          {
            "key": "A",
            "text": "Ayyamul Bidh"
          },
          {
            "key": "B",
            "text": "Tasu'a"
          },
          {
            "key": "C",
            "text": "Arafah"
          },
          {
            "key": "D",
            "text": "Senin Kamis"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 23,
        "question": "Puasa sunah yang paling utama dengan cara sehari berpuasa dan sehari berbuka adalah puasa ....",
        "options": [
          {
            "key": "A",
            "text": "Daud"
          },
          {
            "key": "B",
            "text": "Syawal"
          },
          {
            "key": "C",
            "text": "Asyura"
          },
          {
            "key": "D",
            "text": "Muharam"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 24,
        "question": "Peristiwa penaklukan Kota Mekah secara damai oleh Rasulullah saw. dan 10.000 pasukan muslim terjadi pada bulan Ramadan tahun ....",
        "options": [
          {
            "key": "A",
            "text": "2 Hijriah"
          },
          {
            "key": "B",
            "text": "5 Hijriah"
          },
          {
            "key": "C",
            "text": "8 Hijriah"
          },
          {
            "key": "D",
            "text": "10 Hijriah"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 25,
        "question": "Sebab utama terjadinya peristiwa Fathu Makkah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "kaum kafir Quraisy melanggar Perjanjian Hudaibiyah"
          },
          {
            "key": "B",
            "text": "penduduk Madinah kekurangan bahan makanan"
          },
          {
            "key": "C",
            "text": "pasukan Romawi menyerang Kota Mekah"
          },
          {
            "key": "D",
            "text": "habisnya masa berlaku kalender Hijriah"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 26,
        "question": "Ketika memasuki Kota Mekah pada peristiwa Fathu Makkah, Rasulullah saw. memberikan jaminan keamanan kepada penduduk Mekah yang masuk ke rumah ....",
        "options": [
          {
            "key": "A",
            "text": "Abu Jahal"
          },
          {
            "key": "B",
            "text": "Abu Lahab"
          },
          {
            "key": "C",
            "text": "Abu Sufyan"
          },
          {
            "key": "D",
            "text": "Abrahah"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 27,
        "question": "Sikap akhlak mulia yang ditunjukkan Rasulullah saw. kepada penduduk Mekah yang dahulu memusuhinya saat Fathu Makkah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "memaafkan mereka semua dengan lapang dada"
          },
          {
            "key": "B",
            "text": "menghukum seluruh penduduk tanpa ampun"
          },
          {
            "key": "C",
            "text": "mengusir mereka keluar dari tanah Arab"
          },
          {
            "key": "D",
            "text": "merampas seluruh harta benda mereka"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 28,
        "question": "Ibadah haji terakhir yang dilaksanakan Rasulullah saw. bersama sekitar 100.000 kaum muslimin pada bulan Zulhijah tahun 10 Hijriah disebut ....",
        "options": [
          {
            "key": "A",
            "text": "Haji Tamattu"
          },
          {
            "key": "B",
            "text": "Haji Wada'"
          },
          {
            "key": "C",
            "text": "Haji Ifrad"
          },
          {
            "key": "D",
            "text": "Umrah Ramadan"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 29,
        "question": "Wahyu terakhir yang diturunkan kepada Rasulullah saw. ketika melaksanakan Haji Wada' adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Q.S. Al-Alaq ayat 1–5"
          },
          {
            "key": "B",
            "text": "Q.S. Al-Ma'idah ayat 3"
          },
          {
            "key": "C",
            "text": "Q.S. Al-Fatihah ayat 1–7"
          },
          {
            "key": "D",
            "text": "Q.S. Al-Ikhlas ayat 1–4"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 30,
        "question": "Salah satu pesan penting dalam Khotbah Wada' Rasulullah saw. di Padang Arafah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "semua manusia setara di hadapan Allah kecuali ketakwaannya"
          },
          {
            "key": "B",
            "text": "bangsa Arab lebih mulia daripada bangsa lainnya"
          },
          {
            "key": "C",
            "text": "diperbolehkannya praktik riba dalam jual beli"
          },
          {
            "key": "D",
            "text": "meninggalkan Al-Qur'an dan Sunah setelah Nabi wafat"
          }
        ],
        "correctKey": "A"
      }
    ]
  },
  {
    "id": "pjok",
    "name": "PJOK",
    "shortName": "PJOK",
    "blockColor": "#EA580C",
    "accentLabel": "Blok Tembaga",
    "voiceLang": "id-ID",
    "iconKey": "activity",
    "desc": "Lokomotor, Permainan Bola, Renang & Kesadaran Ruang",
    "questions": [
      {
        "number": 1,
        "question": "Gerakan Doni berlari menyusuri lapangan termasuk jenis gerak dasar ....",
        "options": [
          {
            "key": "A",
            "text": "lokomotor"
          },
          {
            "key": "B",
            "text": "nonlokomotor"
          },
          {
            "key": "C",
            "text": "manipulatif"
          },
          {
            "key": "D",
            "text": "statis"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran PJOK hari Kamis, siswa kelas 5 berlatih kombinasi gerak dasar permainan sepak bola. Doni berlari menyusuri ruang kosong di sisi lapangan agar mudah menerima operan dari Riko. Riko menendang bola mendatar menggunakan kaki bagian dalam dengan tenaga sedang menuju Doni. Doni kemudian menghentikan bola menggunakan telapak kakinya sebelum menendang keras ke arah gawang memakai punggung kaki."
      },
      {
        "number": 2,
        "question": "Teknik menendang bola yang digunakan Riko untuk memberikan operan jarak dekat yang akurat adalah menggunakan ....",
        "options": [
          {
            "key": "A",
            "text": "tumit kaki"
          },
          {
            "key": "B",
            "text": "kaki bagian dalam"
          },
          {
            "key": "C",
            "text": "ujung jari kaki"
          },
          {
            "key": "D",
            "text": "lutut"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran PJOK hari Kamis, siswa kelas 5 berlatih kombinasi gerak dasar permainan sepak bola. Doni berlari menyusuri ruang kosong di sisi lapangan agar mudah menerima operan dari Riko. Riko menendang bola mendatar menggunakan kaki bagian dalam dengan tenaga sedang menuju Doni. Doni kemudian menghentikan bola menggunakan telapak kakinya sebelum menendang keras ke arah gawang memakai punggung kaki."
      },
      {
        "number": 3,
        "question": "Tindakan Doni mencari ruang kosong di sisi lapangan agar tidak bertabrakan dan mudah menerima bola menunjukkan kemampuan ....",
        "options": [
          {
            "key": "A",
            "text": "kesadaran ruang (spatial awareness)"
          },
          {
            "key": "B",
            "text": "kekuatan otot lengan"
          },
          {
            "key": "C",
            "text": "kelenturan punggung"
          },
          {
            "key": "D",
            "text": "daya tahan jantung"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran PJOK hari Kamis, siswa kelas 5 berlatih kombinasi gerak dasar permainan sepak bola. Doni berlari menyusuri ruang kosong di sisi lapangan agar mudah menerima operan dari Riko. Riko menendang bola mendatar menggunakan kaki bagian dalam dengan tenaga sedang menuju Doni. Doni kemudian menghentikan bola menggunakan telapak kakinya sebelum menendang keras ke arah gawang memakai punggung kaki."
      },
      {
        "number": 4,
        "question": "Untuk menendang bola secara keras ke arah gawang, bagian kaki yang digunakan Doni adalah ....",
        "options": [
          {
            "key": "A",
            "text": "telapak kaki"
          },
          {
            "key": "B",
            "text": "punggung kaki"
          },
          {
            "key": "C",
            "text": "kaki bagian luar"
          },
          {
            "key": "D",
            "text": "mata kaki"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran PJOK hari Kamis, siswa kelas 5 berlatih kombinasi gerak dasar permainan sepak bola. Doni berlari menyusuri ruang kosong di sisi lapangan agar mudah menerima operan dari Riko. Riko menendang bola mendatar menggunakan kaki bagian dalam dengan tenaga sedang menuju Doni. Doni kemudian menghentikan bola menggunakan telapak kakinya sebelum menendang keras ke arah gawang memakai punggung kaki."
      },
      {
        "number": 5,
        "question": "Perbedaan utama antara gerakan berjalan dan berlari adalah pada gerakan berlari terdapat fase ....",
        "options": [
          {
            "key": "A",
            "text": "kedua kaki selalu menapak tanah bersamaan"
          },
          {
            "key": "B",
            "text": "melayang di udara (kedua kaki tidak menyentuh tanah sesaat)"
          },
          {
            "key": "C",
            "text": "tubuh diam di tempat tanpa berpindah"
          },
          {
            "key": "D",
            "text": "tangan tidak boleh diayunkan"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 6,
        "question": "Gerak menolakkan tubuh ke depan atau ke atas menggunakan tumpuan satu kaki terkuat disebut ....",
        "options": [
          {
            "key": "A",
            "text": "meloncat"
          },
          {
            "key": "B",
            "text": "melompat"
          },
          {
            "key": "C",
            "text": "berguling"
          },
          {
            "key": "D",
            "text": "merangkak"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 7,
        "question": "Gerakan menolakkan tubuh ke atas menggunakan tumpuan dua kaki secara bersamaan seperti gerakan katak disebut ....",
        "options": [
          {
            "key": "A",
            "text": "melompat"
          },
          {
            "key": "B",
            "text": "meloncat"
          },
          {
            "key": "C",
            "text": "berjalan"
          },
          {
            "key": "D",
            "text": "meluncur"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 8,
        "question": "Gerakan memainkan atau mengendalikan alat seperti melempar, menangkap, dan menendang bola disebut gerak ....",
        "options": [
          {
            "key": "A",
            "text": "lokomotor"
          },
          {
            "key": "B",
            "text": "nonlokomotor"
          },
          {
            "key": "C",
            "text": "manipulatif"
          },
          {
            "key": "D",
            "text": "keseimbangan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 9,
        "question": "Untuk mengoper bola kasti kepada teman yang berada pada jarak jauh, teknik lemparan yang paling tepat adalah lemparan ....",
        "options": [
          {
            "key": "A",
            "text": "melambung"
          },
          {
            "key": "B",
            "text": "mendatar"
          },
          {
            "key": "C",
            "text": "menyusur tanah"
          },
          {
            "key": "D",
            "text": "pantul bawah"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 10,
        "question": "Sikap kedua telapak tangan saat menangkap bola yang datang melambung tinggi adalah ....",
        "options": [
          {
            "key": "A",
            "text": "jari-jari tangan menghadap ke atas membentuk corong"
          },
          {
            "key": "B",
            "text": "jari-jari tangan menghadap ke bawah menyentuh tanah"
          },
          {
            "key": "C",
            "text": "kedua tangan mengepal erat di depan perut"
          },
          {
            "key": "D",
            "text": "satu tangan diletakkan di belakang punggung"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 11,
        "question": "Bagian kaki yang tepat digunakan untuk menghentikan bola yang menggelinding di tanah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "telapak kaki atau kaki bagian dalam"
          },
          {
            "key": "B",
            "text": "kepala bagian depan"
          },
          {
            "key": "C",
            "text": "dada bagian atas"
          },
          {
            "key": "D",
            "text": "siku lengan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 12,
        "question": "Sikap posisi tubuh yang benar saat melakukan gerakan meluncur pada aktivitas renang adalah ....",
        "options": [
          {
            "key": "A",
            "text": "kedua lengan lurus rapat ke depan mengapit telinga (streamline)"
          },
          {
            "key": "B",
            "text": "kedua lengan direntangkan lebar ke samping"
          },
          {
            "key": "C",
            "text": "kepala mendongak tinggi ke atas sepanjang waktu"
          },
          {
            "key": "D",
            "text": "kedua lutut ditekuk rapat ke perut"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 13,
        "question": "Hal wajib yang harus dilakukan sebelum masuk ke dalam kolam renang untuk mencegah terjadinya kram otot adalah ....",
        "options": [
          {
            "key": "A",
            "text": "melakukan pemanasan (warming up)"
          },
          {
            "key": "B",
            "text": "berlari kencang di pinggir kolam yang licin"
          },
          {
            "key": "C",
            "text": "makan makanan berat hingga kenyang"
          },
          {
            "key": "D",
            "text": "langsung melompat ke kolam terdalam"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 14,
        "question": "Kemampuan mengatur seberapa besar tenaga dan kecepatan gerak yang dibutuhkan sesuai situasi permainan disebut kesadaran ....",
        "options": [
          {
            "key": "A",
            "text": "ruang (spatial awareness)"
          },
          {
            "key": "B",
            "text": "usaha (effort awareness)"
          },
          {
            "key": "C",
            "text": "hubungan (relationship awareness)"
          },
          {
            "key": "D",
            "text": "waktu istirahat"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 15,
        "question": "Saat mengoper bola kepada teman yang berdiri sangat dekat, kesadaran usaha yang tepat adalah menggunakan tenaga ....",
        "options": [
          {
            "key": "A",
            "text": "ringan atau lembut"
          },
          {
            "key": "B",
            "text": "sekuat tenaga tanpa kendali"
          },
          {
            "key": "C",
            "text": "sangat lambat hingga bola berhenti"
          },
          {
            "key": "D",
            "text": "kaku dan terputus-putus"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 16,
        "question": "Kemampuan menyesuaikan gerak tubuh dalam bekerja sama dengan rekan setim, mengantisipasi lawan, dan mengendalikan bola disebut kesadaran ....",
        "options": [
          {
            "key": "A",
            "text": "ruang"
          },
          {
            "key": "B",
            "text": "usaha"
          },
          {
            "key": "C",
            "text": "hubungan"
          },
          {
            "key": "D",
            "text": "keseimbangan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 17,
        "question": "Contoh penerapan strategi menyerang (offense) dalam permainan invasi seperti sepak bola atau basket adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menyebar mencari ruang kosong dan melakukan operan cepat menuju gawang lawan"
          },
          {
            "key": "B",
            "text": "berkumpul semua di depan gawang sendiri"
          },
          {
            "key": "C",
            "text": "menendang bola keluar lapangan terus-menerus"
          },
          {
            "key": "D",
            "text": "membiarkan lawan menguasai bola dengan bebas"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 18,
        "question": "Strategi bertahan (defense) dalam permainan beregu bertujuan untuk ....",
        "options": [
          {
            "key": "A",
            "text": "menutup ruang gerak lawan dan merebut bola secara sportif"
          },
          {
            "key": "B",
            "text": "mencetak gol ke gawang sendiri"
          },
          {
            "key": "C",
            "text": "meninggalkan area pertahanan tanpa penjagaan"
          },
          {
            "key": "D",
            "text": "melakukan pelanggaran keras terhadap lawan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 19,
        "question": "Fungsi utama adanya peraturan dalam setiap permainan olahraga adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menjaga ketertiban, keamanan pemain, dan menciptakan keadilan (fair play)"
          },
          {
            "key": "B",
            "text": "menyulitkan pemain pemula agar tidak ikut bermain"
          },
          {
            "key": "C",
            "text": "membuat pertandingan cepat berakhir dengan keributan"
          },
          {
            "key": "D",
            "text": "menguntungkan salah satu tim saja"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 20,
        "question": "Permainan sepak bola, bola basket, dan futsal termasuk dalam kategori permainan ....",
        "options": [
          {
            "key": "A",
            "text": "invasi (menyerang wilayah lawan)"
          },
          {
            "key": "B",
            "text": "net atau jaring"
          },
          {
            "key": "C",
            "text": "lapangan dan pemukul"
          },
          {
            "key": "D",
            "text": "bela diri"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 21,
        "question": "Permainan bola voli dan bulu tangkis termasuk dalam kategori permainan ....",
        "options": [
          {
            "key": "A",
            "text": "invasi"
          },
          {
            "key": "B",
            "text": "net atau jaring"
          },
          {
            "key": "C",
            "text": "pemukul"
          },
          {
            "key": "D",
            "text": "atletik"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 22,
        "question": "Pengertian modifikasi permainan olahraga di sekolah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menyesuaikan aturan, alat, atau ukuran lapangan agar lebih mudah, aman, dan menarik"
          },
          {
            "key": "B",
            "text": "menghapus seluruh aturan keselamatan dalam bermain"
          },
          {
            "key": "C",
            "text": "mewajibkan siswa memakai peralatan standar atlet profesional yang berat"
          },
          {
            "key": "D",
            "text": "melarang siswa perempuan ikut bermain"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 23,
        "question": "Permainan yang bersifat \"inklusif\" memiliki makna bahwa permainan tersebut ....",
        "options": [
          {
            "key": "A",
            "text": "terbuka dan ramah bagi semua siswa tanpa membeda-bedakan kemampuan"
          },
          {
            "key": "B",
            "text": "hanya boleh diikuti oleh siswa yang paling mahir saja"
          },
          {
            "key": "C",
            "text": "khusus untuk siswa yang bertubuh tinggi"
          },
          {
            "key": "D",
            "text": "dimainkan secara individu tanpa kerja sama"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 24,
        "question": "Contoh bentuk modifikasi alat agar permainan bola voli atau kasti lebih aman bagi siswa SD adalah ....",
        "options": [
          {
            "key": "A",
            "text": "mengganti bola kulit keras dengan bola plastik atau bola spons yang ringan"
          },
          {
            "key": "B",
            "text": "menggunakan bola besi yang berat"
          },
          {
            "key": "C",
            "text": "meninggikan net hingga 4 meter"
          },
          {
            "key": "D",
            "text": "mempersempit lapangan menjadi 1 meter"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 25,
        "question": "Langkah terakhir setelah merancang aturan permainan baru bersama kelompok adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menguji coba permainan dan memperbaiki aturan jika dirasa kurang adil"
          },
          {
            "key": "B",
            "text": "menyimpan rancangan di tas tanpa pernah dimainkan"
          },
          {
            "key": "C",
            "text": "menyembunyikan aturan dari kelompok lain"
          },
          {
            "key": "D",
            "text": "membubarkan kelompok sebelum bermain"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 26,
        "question": "Nilai karakter yang dilatih ketika siswa berdiskusi menyepakati modifikasi aturan permainan bersama teman adalah ....",
        "options": [
          {
            "key": "A",
            "text": "kolaborasi dan komunikasi yang baik"
          },
          {
            "key": "B",
            "text": "sikap egois dan menang sendiri"
          },
          {
            "key": "C",
            "text": "ketidakpedulian terhadap keselamatan teman"
          },
          {
            "key": "D",
            "text": "sikap curang demi kemenangan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 27,
        "question": "Saat melakukan latihan pernapasan di kolam renang, cara menghirup udara yang benar adalah menggunakan ....",
        "options": [
          {
            "key": "A",
            "text": "mulut ketika kepala berada di atas permukaan air"
          },
          {
            "key": "B",
            "text": "hidung ketika kepala berada di dalam air"
          },
          {
            "key": "C",
            "text": "mulut ketika berada di dasar kolam"
          },
          {
            "key": "D",
            "text": "telinga saat meluncur"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 28,
        "question": "Gerakan kaki pada renang gaya bebas dilakukan dengan cara ....",
        "options": [
          {
            "key": "A",
            "text": "mengayunkan kedua kaki naik-turun secara bergantian dari pangkal paha"
          },
          {
            "key": "B",
            "text": "menendang kedua kaki ke samping secara bersamaan seperti katak"
          },
          {
            "key": "C",
            "text": "merapatkan kedua kaki tanpa digerakkan"
          },
          {
            "key": "D",
            "text": "menekuk kedua lutut ke atas permukaan air"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 29,
        "question": "Lintasan gerak dalam kesadaran ruang dapat berbentuk lurus, melengkung, maupun ....",
        "options": [
          {
            "key": "A",
            "text": "zigzag"
          },
          {
            "key": "B",
            "text": "diam di tempat"
          },
          {
            "key": "C",
            "text": "duduk bersila"
          },
          {
            "key": "D",
            "text": "berbaring"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 30,
        "question": "Apabila seorang pemain melakukan gerakan lari zigzag melewati rintangan kerucut pembatas (cone), ia sedang melatih kombinasi gerak lokomotor dan ....",
        "options": [
          {
            "key": "A",
            "text": "kelincahan serta kesadaran ruang"
          },
          {
            "key": "B",
            "text": "kekuatan mengangkat beban berat"
          },
          {
            "key": "C",
            "text": "teknik berenang gaya dada"
          },
          {
            "key": "D",
            "text": "kemampuan melempar jarak jauh"
          }
        ],
        "correctKey": "A"
      }
    ]
  },
  {
    "id": "senirupa",
    "name": "Seni Rupa",
    "shortName": "Seni Rupa",
    "blockColor": "#9333EA",
    "accentLabel": "Blok Obsidian",
    "voiceLang": "id-ID",
    "iconKey": "palette",
    "desc": "Unsur Titik & Garis, Tekstur, Prinsip Ritme, Proporsi & Komposisi",
    "questions": [
      {
        "number": 1,
        "question": "Susunan deretan pohon dan pot bunga yang berjajar rapi dengan jarak teratur pada gambar Galih menerapkan prinsip ....",
        "options": [
          {
            "key": "A",
            "text": "ritme (irama)"
          },
          {
            "key": "B",
            "text": "kontras ekstrem"
          },
          {
            "key": "C",
            "text": "abstrak bebas"
          },
          {
            "key": "D",
            "text": "acak"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran Seni Rupa, Galih menggambar suasana halaman sekolahnya. Ia menggambar deretan pohon dan pot bunga yang berjajar rapi di sepanjang jalan setapak dengan jarak yang teratur. Galih menggambar ukuran pohon jauh lebih tinggi daripada tanaman bunga di bawahnya agar terlihat wajar. Untuk memberi kesan permukaan kulit batang pohon yang kasar pada kertas gambarnya yang halus, Galih menggunakan teknik arsiran gelap terang."
      },
      {
        "number": 2,
        "question": "Penggambaran ukuran pohon yang lebih tinggi daripada tanaman bunga di bawahnya memperhatikan prinsip ....",
        "options": [
          {
            "key": "A",
            "text": "proporsi"
          },
          {
            "key": "B",
            "text": "repetisi warna"
          },
          {
            "key": "C",
            "text": "titik hilang"
          },
          {
            "key": "D",
            "text": "lipatan"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran Seni Rupa, Galih menggambar suasana halaman sekolahnya. Ia menggambar deretan pohon dan pot bunga yang berjajar rapi di sepanjang jalan setapak dengan jarak yang teratur. Galih menggambar ukuran pohon jauh lebih tinggi daripada tanaman bunga di bawahnya agar terlihat wajar. Untuk memberi kesan permukaan kulit batang pohon yang kasar pada kertas gambarnya yang halus, Galih menggunakan teknik arsiran gelap terang."
      },
      {
        "number": 3,
        "question": "Kesan permukaan kulit batang pohon yang tampak kasar pada kertas gambar yang halus disebut tekstur ....",
        "options": [
          {
            "key": "A",
            "text": "nyata"
          },
          {
            "key": "B",
            "text": "semu"
          },
          {
            "key": "C",
            "text": "cair"
          },
          {
            "key": "D",
            "text": "padat"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran Seni Rupa, Galih menggambar suasana halaman sekolahnya. Ia menggambar deretan pohon dan pot bunga yang berjajar rapi di sepanjang jalan setapak dengan jarak yang teratur. Galih menggambar ukuran pohon jauh lebih tinggi daripada tanaman bunga di bawahnya agar terlihat wajar. Untuk memberi kesan permukaan kulit batang pohon yang kasar pada kertas gambarnya yang halus, Galih menggunakan teknik arsiran gelap terang."
      },
      {
        "number": 4,
        "question": "Teknik yang digunakan Galih untuk membedakan bagian batang pohon yang terkena cahaya dan yang terbayang disebut ....",
        "options": [
          {
            "key": "A",
            "text": "gelap terang"
          },
          {
            "key": "B",
            "text": "bidang datar"
          },
          {
            "key": "C",
            "text": "titik sudut"
          },
          {
            "key": "D",
            "text": "garis putus-putus"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran Seni Rupa, Galih menggambar suasana halaman sekolahnya. Ia menggambar deretan pohon dan pot bunga yang berjajar rapi di sepanjang jalan setapak dengan jarak yang teratur. Galih menggambar ukuran pohon jauh lebih tinggi daripada tanaman bunga di bawahnya agar terlihat wajar. Untuk memberi kesan permukaan kulit batang pohon yang kasar pada kertas gambarnya yang halus, Galih menggunakan teknik arsiran gelap terang."
      },
      {
        "number": 5,
        "question": "Unsur seni rupa yang paling kecil dan menjadi awal terbentuknya sebuah gambar adalah ....",
        "options": [
          {
            "key": "A",
            "text": "garis"
          },
          {
            "key": "B",
            "text": "titik (bintik)"
          },
          {
            "key": "C",
            "text": "bidang"
          },
          {
            "key": "D",
            "text": "ruang"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 6,
        "question": "Berikut ini yang bukan termasuk fungsi titik dalam seni rupa adalah ....",
        "options": [
          {
            "key": "A",
            "text": "membentuk garis"
          },
          {
            "key": "B",
            "text": "membuat pola dan hiasan"
          },
          {
            "key": "C",
            "text": "memberi tekstur pada gambar"
          },
          {
            "key": "D",
            "text": "menghilangkan seluruh bentuk objek"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 7,
        "question": "Gabungan titik-titik yang memanjang dan memiliki arah tertentu disebut ....",
        "options": [
          {
            "key": "A",
            "text": "garis"
          },
          {
            "key": "B",
            "text": "warna"
          },
          {
            "key": "C",
            "text": "tekstur"
          },
          {
            "key": "D",
            "text": "volume"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 8,
        "question": "Pertemuan beberapa garis yang membentuk permukaan datar dua dimensi seperti segitiga, persegi, dan lingkaran disebut ....",
        "options": [
          {
            "key": "A",
            "text": "bentuk"
          },
          {
            "key": "B",
            "text": "bidang"
          },
          {
            "key": "C",
            "text": "titik"
          },
          {
            "key": "D",
            "text": "gelap terang"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 9,
        "question": "Wujud benda tiga dimensi yang memiliki volume atau isi seperti kubus, bola, dan tabung disebut ....",
        "options": [
          {
            "key": "A",
            "text": "bidang"
          },
          {
            "key": "B",
            "text": "bentuk"
          },
          {
            "key": "C",
            "text": "garis"
          },
          {
            "key": "D",
            "text": "bintik"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 10,
        "question": "Kelompok warna dasar yang tidak dapat dihasilkan dari pencampuran warna lain (warna primer) adalah ....",
        "options": [
          {
            "key": "A",
            "text": "merah, kuning, dan biru"
          },
          {
            "key": "B",
            "text": "hijau, oranye, dan ungu"
          },
          {
            "key": "C",
            "text": "hitam, putih, dan abu-abu"
          },
          {
            "key": "D",
            "text": "cokelat, merah muda, dan krem"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 11,
        "question": "Warna sekunder dihasilkan dari pencampuran dua warna primer. Campuran warna merah dan kuning menghasilkan warna ....",
        "options": [
          {
            "key": "A",
            "text": "hijau"
          },
          {
            "key": "B",
            "text": "oranye"
          },
          {
            "key": "C",
            "text": "ungu"
          },
          {
            "key": "D",
            "text": "biru tua"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 12,
        "question": "Nilai raba permukaan suatu benda baik halus, kasar, licin, maupun berbulu disebut ....",
        "options": [
          {
            "key": "A",
            "text": "tekstur"
          },
          {
            "key": "B",
            "text": "irama"
          },
          {
            "key": "C",
            "text": "proporsi"
          },
          {
            "key": "D",
            "text": "komposisi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 13,
        "question": "Kulit buah salak, batu kerikil, dan amplas yang terasa kasar saat diraba langsung oleh tangan memiliki jenis tekstur ....",
        "options": [
          {
            "key": "A",
            "text": "semu"
          },
          {
            "key": "B",
            "text": "nyata"
          },
          {
            "key": "C",
            "text": "bayangan"
          },
          {
            "key": "D",
            "text": "maya"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 14,
        "question": "Prinsip seni rupa yang mengatur keterpaduan seluruh unsur sehingga saling melengkapi dan tidak terpisah-pisah disebut ....",
        "options": [
          {
            "key": "A",
            "text": "kesatuan (unity)"
          },
          {
            "key": "B",
            "text": "penekanan (emphasis)"
          },
          {
            "key": "C",
            "text": "ritme (rhythm)"
          },
          {
            "key": "D",
            "text": "gradasi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 15,
        "question": "Memberikan warna mencolok atau ukuran yang berbeda pada satu objek utama agar menjadi pusat perhatian dalam gambar disebut prinsip ....",
        "options": [
          {
            "key": "A",
            "text": "penekanan (emphasis)"
          },
          {
            "key": "B",
            "text": "keseimbangan simetris"
          },
          {
            "key": "C",
            "text": "kesatuan"
          },
          {
            "key": "D",
            "text": "pengulangan murni"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 16,
        "question": "Pengulangan unsur seni rupa secara teratur sehingga menciptakan kesan gerak dan membuat karya terlihat hidup disebut ....",
        "options": [
          {
            "key": "A",
            "text": "ritme (irama)"
          },
          {
            "key": "B",
            "text": "proporsi"
          },
          {
            "key": "C",
            "text": "gelap terang"
          },
          {
            "key": "D",
            "text": "tekstur nyata"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 17,
        "question": "Berikut ini yang merupakan contoh penerapan prinsip ritme di lingkungan sekitar adalah ....",
        "options": [
          {
            "key": "A",
            "text": "susunan jendela yang berjajar teratur pada gedung sekolah"
          },
          {
            "key": "B",
            "text": "sebuah batu tunggal di tengah lapangan luas"
          },
          {
            "key": "C",
            "text": "tumpukan sampah yang berserakan tidak beraturan"
          },
          {
            "key": "D",
            "text": "selembar kertas putih polos tanpa gambar"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 18,
        "question": "Jenis ritme yang mengulang bentuk, ukuran, dan warna yang sama persis secara teratur seperti barisan tiang pagar disebut ritme ....",
        "options": [
          {
            "key": "A",
            "text": "repetitif (pengulangan murni)"
          },
          {
            "key": "B",
            "text": "alternatif (selang-seling)"
          },
          {
            "key": "C",
            "text": "progresif (gradasi)"
          },
          {
            "key": "D",
            "text": "acak"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 19,
        "question": "Pola papan catur yang menyusun warna hitam dan putih secara bergantian (selang-seling) menerapkan jenis ritme ....",
        "options": [
          {
            "key": "A",
            "text": "repetitif"
          },
          {
            "key": "B",
            "text": "alternatif"
          },
          {
            "key": "C",
            "text": "progresif"
          },
          {
            "key": "D",
            "text": "sentral"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 20,
        "question": "Pengulangan unsur gambar yang disertai perubahan ukuran atau warna secara bertahap dari kecil ke besar disebut ritme ....",
        "options": [
          {
            "key": "A",
            "text": "progresif"
          },
          {
            "key": "B",
            "text": "repetitif"
          },
          {
            "key": "C",
            "text": "alternatif"
          },
          {
            "key": "D",
            "text": "simetris"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 21,
        "question": "Perbandingan ukuran antara satu bagian dengan bagian lainnya pada sebuah gambar agar terlihat pas, wajar, dan serasi disebut ....",
        "options": [
          {
            "key": "A",
            "text": "proporsi"
          },
          {
            "key": "B",
            "text": "komposisi"
          },
          {
            "key": "C",
            "text": "tekstur"
          },
          {
            "key": "D",
            "text": "gradasi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 22,
        "question": "Gambar sosok manusia akan terlihat janggal dan tidak proporsional apabila ....",
        "options": [
          {
            "key": "A",
            "text": "ukuran kepalanya digambar jauh lebih besar daripada badannya"
          },
          {
            "key": "B",
            "text": "ukuran tangan seimbang dengan panjang tubuhnya"
          },
          {
            "key": "C",
            "text": "ukuran sepatu sesuai dengan ukuran kakinya"
          },
          {
            "key": "D",
            "text": "ukuran mata kanan dan kiri sama besar"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 23,
        "question": "Perbandingan proporsi ideal (± 1,618) yang sering diterapkan pada karya seni dan arsitektur indah seperti Taj Mahal dikenal sebagai ....",
        "options": [
          {
            "key": "A",
            "text": "Rasio Emas (Golden Ratio)"
          },
          {
            "key": "B",
            "text": "Garis Cakrawala"
          },
          {
            "key": "C",
            "text": "Warna Tersier"
          },
          {
            "key": "D",
            "text": "Bidang Datar"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 24,
        "question": "Cara menyusun, mengatur, dan menata berbagai unsur atau objek pada bidang gambar agar terlihat rapi dan seimbang disebut ....",
        "options": [
          {
            "key": "A",
            "text": "komposisi"
          },
          {
            "key": "B",
            "text": "proporsi"
          },
          {
            "key": "C",
            "text": "tekstur"
          },
          {
            "key": "D",
            "text": "arsiran"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 25,
        "question": "Komposisi tata letak yang menempatkan objek di sisi kiri dan kanan sama persis bentuk, ukuran, dan jaraknya seperti cermin disebut komposisi ....",
        "options": [
          {
            "key": "A",
            "text": "simetris"
          },
          {
            "key": "B",
            "text": "asimetris"
          },
          {
            "key": "C",
            "text": "sentral"
          },
          {
            "key": "D",
            "text": "diagonal"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 26,
        "question": "Komposisi yang menyusun objek di sisi kiri dan kanan berbeda bentuk atau ukurannya, tetapi diatur jarak serta warnanya sehingga tetap terasa seimbang disebut komposisi ....",
        "options": [
          {
            "key": "A",
            "text": "simetris"
          },
          {
            "key": "B",
            "text": "asimetris"
          },
          {
            "key": "C",
            "text": "terpusat"
          },
          {
            "key": "D",
            "text": "sejajar"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 27,
        "question": "Komposisi yang meletakkan pusat perhatian objek utama tepat di tengah-tengah bidang gambar disebut komposisi ....",
        "options": [
          {
            "key": "A",
            "text": "sentral (terpusat)"
          },
          {
            "key": "B",
            "text": "asimetris"
          },
          {
            "key": "C",
            "text": "pinggir"
          },
          {
            "key": "D",
            "text": "menyebar"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 28,
        "question": "Langkah pertama yang tepat sebelum membuat gambar objek dengan proporsi dan komposisi yang baik adalah ....",
        "options": [
          {
            "key": "A",
            "text": "melakukan pengamatan terhadap perbandingan ukuran asli benda"
          },
          {
            "key": "B",
            "text": "langsung mewarnai seluruh kertas dengan spidol hitam"
          },
          {
            "key": "C",
            "text": "menebalkan garis tanpa membuat sketsa terlebih dahulu"
          },
          {
            "key": "D",
            "text": "menggunting kertas gambar menjadi beberapa bagian"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 29,
        "question": "Pembuatan sketsa awal pada kertas gambar sebaiknya menggunakan pensil dengan goresan ....",
        "options": [
          {
            "key": "A",
            "text": "tipis agar mudah dihapus jika ada kesalahan proporsi"
          },
          {
            "key": "B",
            "text": "sangat tebal dan ditekan kuat hingga kertas robek"
          },
          {
            "key": "C",
            "text": "berwarna merah menyala"
          },
          {
            "key": "D",
            "text": "tidak beraturan di luar kertas"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 30,
        "question": "Perubahan warna secara bertahap dari warna gelap ke warna terang atau sebaliknya disebut ....",
        "options": [
          {
            "key": "A",
            "text": "gradasi"
          },
          {
            "key": "B",
            "text": "kontras"
          },
          {
            "key": "C",
            "text": "repetisi"
          },
          {
            "key": "D",
            "text": "tekstur"
          }
        ],
        "correctKey": "A"
      }
    ]
  }
];

export function getSubjectById(id: string): ExamSubject | undefined {
  return SUBJECTS.find((s) => s.id === id);
}
