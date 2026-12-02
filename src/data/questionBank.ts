import { EXTRA_SUBJECTS } from "./extraSubjects";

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
            "text": "Ir. Soekarno"
          },
          {
            "key": "C",
            "text": "Prof. Dr. Soepomo"
          },
          {
            "key": "D",
            "text": "Dr. Radjiman Wedyodiningrat"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada sidang pertama BPUPKI, para tokoh bangsa berdiskusi untuk merumuskan dasar negara Indonesia merdeka. Pada tanggal 29 Mei 1945, Mohammad Yamin menyampaikan lima asas dasar negara. Kemudian pada 31 Mei 1945, Prof. Dr. Soepomo mengusulkan paham integralistik. Pada tanggal 1 Juni 1945, Ir. Soekarno berpidato mengusulkan lima dasar negara yang diberi nama Pancasila. Selanjutnya, Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945, hingga akhirnya Pancasila resmi ditetapkan sebagai dasar negara pada 18 Agustus 1945."
      },
      {
        "number": 2,
        "question": "Naskah dasar negara yang dirumuskan oleh Panitia Sembilan pada tanggal 22 Juni 1945 dikenal dengan sebutan ....",
        "options": [
          {
            "key": "A",
            "text": "Proklamasi Kemerdekaan"
          },
          {
            "key": "B",
            "text": "Dekrit Presiden"
          },
          {
            "key": "C",
            "text": "Sumpah Pemuda"
          },
          {
            "key": "D",
            "text": "Piagam Jakarta"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada sidang pertama BPUPKI, para tokoh bangsa berdiskusi untuk merumuskan dasar negara Indonesia merdeka. Pada tanggal 29 Mei 1945, Mohammad Yamin menyampaikan lima asas dasar negara. Kemudian pada 31 Mei 1945, Prof. Dr. Soepomo mengusulkan paham integralistik. Pada tanggal 1 Juni 1945, Ir. Soekarno berpidato mengusulkan lima dasar negara yang diberi nama Pancasila. Selanjutnya, Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945, hingga akhirnya Pancasila resmi ditetapkan sebagai dasar negara pada 18 Agustus 1945."
      },
      {
        "number": 3,
        "question": "Berdasarkan teks bacaan di atas, Pancasila resmi ditetapkan sebagai dasar negara Republik Indonesia pada tanggal ....",
        "options": [
          {
            "key": "A",
            "text": "18 Agustus 1945"
          },
          {
            "key": "B",
            "text": "1 Juni 1945"
          },
          {
            "key": "C",
            "text": "29 April 1945"
          },
          {
            "key": "D",
            "text": "29 Mei 1945"
          }
        ],
        "correctKey": "A",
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
            "text": "H. Agus Salim"
          },
          {
            "key": "C",
            "text": "Prof. Dr. Soepomo"
          },
          {
            "key": "D",
            "text": "Achmad Soebardjo"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada sidang pertama BPUPKI, para tokoh bangsa berdiskusi untuk merumuskan dasar negara Indonesia merdeka. Pada tanggal 29 Mei 1945, Mohammad Yamin menyampaikan lima asas dasar negara. Kemudian pada 31 Mei 1945, Prof. Dr. Soepomo mengusulkan paham integralistik. Pada tanggal 1 Juni 1945, Ir. Soekarno berpidato mengusulkan lima dasar negara yang diberi nama Pancasila. Selanjutnya, Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945, hingga akhirnya Pancasila resmi ditetapkan sebagai dasar negara pada 18 Agustus 1945."
      },
      {
        "number": 5,
        "question": "Ketua Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (BPUPKI) yang dibentuk pada 29 April 1945 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Drs. Mohammad Hatta"
          },
          {
            "key": "B",
            "text": "Mohammad Yamin"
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
        "correctKey": "D"
      },
      {
        "number": 6,
        "question": "Tanggal 1 Juni diperingati oleh bangsa Indonesia setiap tahunnya sebagai hari ....",
        "options": [
          {
            "key": "A",
            "text": "Pahlawan Nasional"
          },
          {
            "key": "B",
            "text": "Lahir Pancasila"
          },
          {
            "key": "C",
            "text": "Kebangkitan Nasional"
          },
          {
            "key": "D",
            "text": "Kesaktian Pancasila"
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
            "text": "Ki Hajar Dewantara dan R.A. Kartini"
          },
          {
            "key": "B",
            "text": "Pangeran Diponegoro dan Pattimura"
          },
          {
            "key": "C",
            "text": "K.H. Wahid Hasyim dan H. Agus Salim"
          },
          {
            "key": "D",
            "text": "Jenderal Soedirman dan Bung Tomo"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 9,
        "question": "Berdoa sebelum memulai pelajaran di kelas dan menghormati teman yang berbeda agama merupakan pengamalan Pancasila sila ke-....",
        "options": [
          {
            "key": "A",
            "text": "keempat"
          },
          {
            "key": "B",
            "text": "pertama"
          },
          {
            "key": "C",
            "text": "kedua"
          },
          {
            "key": "D",
            "text": "ketiga"
          }
        ],
        "correctKey": "B"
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
            "text": "Persatuan Indonesia"
          },
          {
            "key": "C",
            "text": "Keadilan Sosial bagi Seluruh Rakyat Indonesia"
          },
          {
            "key": "D",
            "text": "Kemanusiaan yang Adil dan Beradab"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 11,
        "question": "Contoh pembiasaan perilaku yang mencerminkan sila ketiga Pancasila di lingkungan sekolah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "melakukan pemilihan ketua kelas secara musyawarah"
          },
          {
            "key": "B",
            "text": "berbagi bekal makanan kepada teman yang tidak membawa bekal"
          },
          {
            "key": "C",
            "text": "bergotong royong membersihkan ruang kelas bersama teman"
          },
          {
            "key": "D",
            "text": "melaksanakan ibadah sesuai keyakinan masing-masing"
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
            "text": "kepala banteng"
          },
          {
            "key": "B",
            "text": "pohon beringin"
          },
          {
            "key": "C",
            "text": "bintang emas"
          },
          {
            "key": "D",
            "text": "rantai emas"
          }
        ],
        "correctKey": "A"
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
            "text": "ikut serta dalam kegiatan kerja bakti membersihkan selokan desa"
          },
          {
            "key": "B",
            "text": "menghormati orang tua dan membantu pekerjaan rumah"
          },
          {
            "key": "C",
            "text": "datang ke sekolah tepat waktu sebelum bel berbunyi"
          },
          {
            "key": "D",
            "text": "mematuhi rambu-rambu lalu lintas di jalan raya"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 15,
        "question": "Aturan atau pedoman yang mengatur perilaku manusia dalam kehidupan bermasyarakat agar tercipta ketertiban dan keharmonisan disebut ....",
        "options": [
          {
            "key": "A",
            "text": "norma"
          },
          {
            "key": "B",
            "text": "sejarah"
          },
          {
            "key": "C",
            "text": "sanksi"
          },
          {
            "key": "D",
            "text": "hak"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 16,
        "question": "Norma yang bersumber dari ajaran Tuhan Yang Maha Esa atau kitab suci adalah norma ....",
        "options": [
          {
            "key": "A",
            "text": "kesusilaan"
          },
          {
            "key": "B",
            "text": "kesopanan"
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
        "correctKey": "C"
      },
      {
        "number": 17,
        "question": "Sanksi yang diterima seseorang apabila melanggar norma kesusilaan adalah ....",
        "options": [
          {
            "key": "A",
            "text": "dikucilkan dan dicela oleh warga sekitar"
          },
          {
            "key": "B",
            "text": "mendapat surat tilang dari petugas kepolisian"
          },
          {
            "key": "C",
            "text": "hukuman penjara dan denda uang"
          },
          {
            "key": "D",
            "text": "rasa menyesal, malu, dan bersalah di dalam hati"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 18,
        "question": "Mengucapkan salam saat bertamu, berbicara santun kepada guru, dan meminta izin sebelum meminjam barang teman merupakan penerapan norma ....",
        "options": [
          {
            "key": "A",
            "text": "kesusilaan"
          },
          {
            "key": "B",
            "text": "kesopanan"
          },
          {
            "key": "C",
            "text": "hukum"
          },
          {
            "key": "D",
            "text": "agama"
          }
        ],
        "correctKey": "B"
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
            "text": "hukum"
          },
          {
            "key": "D",
            "text": "agama"
          }
        ],
        "correctKey": "C"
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
            "text": "berdoa sebelum dan sesudah makan bersama keluarga"
          },
          {
            "key": "C",
            "text": "tidak menyontek saat mengerjakan ulangan harian"
          },
          {
            "key": "D",
            "text": "mencium tangan orang tua sebelum berangkat sekolah"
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
            "text": "sanksi"
          },
          {
            "key": "B",
            "text": "hak"
          },
          {
            "key": "C",
            "text": "kewajiban"
          },
          {
            "key": "D",
            "text": "norma"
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
            "text": "memperoleh makanan bergizi dan pakaian yang layak"
          },
          {
            "key": "B",
            "text": "mendapatkan waktu bermain dan istirahat yang cukup"
          },
          {
            "key": "C",
            "text": "mendapatkan kasih sayang dan perlindungan dari orang tua"
          },
          {
            "key": "D",
            "text": "menghormati orang tua dan membantu merapikan rumah"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 24,
        "question": "Pelaksanaan hak dan kewajiban dalam kehidupan sehari-hari harus dilakukan secara ....",
        "options": [
          {
            "key": "A",
            "text": "seimbang antara hak dan kewajiban"
          },
          {
            "key": "B",
            "text": "menjalankan kewajiban jika ada imbalan"
          },
          {
            "key": "C",
            "text": "mendahulukan hak daripada kewajiban"
          },
          {
            "key": "D",
            "text": "menuntut hak tanpa melakukan kewajiban"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 25,
        "question": "Semboyan persatuan bangsa Indonesia 'Bhinneka Tunggal Ika' diambil dari Kitab Sutasoma karya ....",
        "options": [
          {
            "key": "A",
            "text": "Mpu Prapanca pada zaman Singasari"
          },
          {
            "key": "B",
            "text": "Mpu Tantular pada zaman Majapahit"
          },
          {
            "key": "C",
            "text": "Mpu Gandring pada zaman Kediri"
          },
          {
            "key": "D",
            "text": "Mpu Sendok pada zaman Mataram"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 26,
        "question": "Perhatikan tabel keragaman budaya dan wilayah di bawah ini! Rumah adat Tongkonan dan Honai secara berurutan berasal dari provinsi ....",
        "options": [
          {
            "key": "A",
            "text": "Sumatra Barat dan Jawa Timur"
          },
          {
            "key": "B",
            "text": "Jawa Tengah dan Sumatra Barat"
          },
          {
            "key": "C",
            "text": "Kalimantan Timur dan Maluku"
          },
          {
            "key": "D",
            "text": "Sulawesi Selatan dan Papua"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 27,
        "question": "Tari Remo merupakan kesenian khas Jawa Timur. Sikap tepat siswa dalam menjaga keragaman budaya daerah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "merasa budaya daerah sendiri paling unggul"
          },
          {
            "key": "B",
            "text": "menolak mempelajari tarian dari suku lain"
          },
          {
            "key": "C",
            "text": "menghormati serta melestarikan tradisi daerah"
          },
          {
            "key": "D",
            "text": "mengejek logat bahasa teman dari luar pulau"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 28,
        "question": "Sesuai Pasal 1 Ayat (1) UUD NRI Tahun 1945, Negara Indonesia ialah negara kesatuan yang berbentuk ....",
        "options": [
          {
            "key": "A",
            "text": "Republik"
          },
          {
            "key": "B",
            "text": "Serikat"
          },
          {
            "key": "C",
            "text": "Kerajaan"
          },
          {
            "key": "D",
            "text": "Federasi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 29,
        "question": "Kabupaten Sidoarjo termasuk wilayah administratif Provinsi Jawa Timur. Di sekolah, siswa dapat melaksanakan bela negara dengan cara ....",
        "options": [
          {
            "key": "A",
            "text": "datang terlambat saat upacara bendera"
          },
          {
            "key": "B",
            "text": "memilih-milih teman bermain di kelas"
          },
          {
            "key": "C",
            "text": "mengabaikan jadwal piket kebersihan"
          },
          {
            "key": "D",
            "text": "tekun belajar serta menjaga persatuan"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 30,
        "question": "Tidak menyontek saat ujian sekolah merupakan wujud nyata ketaatan siswa terhadap norma ....",
        "options": [
          {
            "key": "A",
            "text": "perdagangan bebas internasional"
          },
          {
            "key": "B",
            "text": "kesusilaan dan tata tertib sekolah"
          },
          {
            "key": "C",
            "text": "lalu lintas di jalan raya kota"
          },
          {
            "key": "D",
            "text": "adat istiadat upacara perkawinan"
          }
        ],
        "correctKey": "B"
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
            "text": "Three kilos"
          },
          {
            "key": "B",
            "text": "Four kilos"
          },
          {
            "key": "C",
            "text": "Two kilos"
          },
          {
            "key": "D",
            "text": "One kilo"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Reading Text for Questions 1–4",
        "passageText": "Today is Sunday. Mrs. Rina goes to the traditional market near her house. She wants to buy two kilos of mangoes and a bunch of bananas. One kilo of mangoes costs twenty thousand rupiah. After shopping at the market, she goes back to the kitchen to make mango juice using a blender. She puts the sliced mangoes, a glass of water, and two spoons of sugar into the blender."
      },
      {
        "number": 2,
        "question": "How much is a kilo of mangoes?",
        "options": [
          {
            "key": "A",
            "text": "Twenty-five thousand rupiah"
          },
          {
            "key": "B",
            "text": "Ten thousand rupiah"
          },
          {
            "key": "C",
            "text": "Fifteen thousand rupiah"
          },
          {
            "key": "D",
            "text": "Twenty thousand rupiah"
          }
        ],
        "correctKey": "D",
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
            "text": "A blender"
          },
          {
            "key": "C",
            "text": "A gas stove"
          },
          {
            "key": "D",
            "text": "A cutting board"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Reading Text for Questions 1–4",
        "passageText": "Today is Sunday. Mrs. Rina goes to the traditional market near her house. She wants to buy two kilos of mangoes and a bunch of bananas. One kilo of mangoes costs twenty thousand rupiah. After shopping at the market, she goes back to the kitchen to make mango juice using a blender. She puts the sliced mangoes, a glass of water, and two spoons of sugar into the blender."
      },
      {
        "number": 4,
        "question": "From the text, which one is an uncountable noun?",
        "options": [
          {
            "key": "A",
            "text": "Sugar"
          },
          {
            "key": "B",
            "text": "Bananas"
          },
          {
            "key": "C",
            "text": "Glasses"
          },
          {
            "key": "D",
            "text": "Mangoes"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Reading Text for Questions 1–4",
        "passageText": "Today is Sunday. Mrs. Rina goes to the traditional market near her house. She wants to buy two kilos of mangoes and a bunch of bananas. One kilo of mangoes costs twenty thousand rupiah. After shopping at the market, she goes back to the kitchen to make mango juice using a blender. She puts the sliced mangoes, a glass of water, and two spoons of sugar into the blender."
      },
      {
        "number": 5,
        "question": "The English name for \"belimbing\" is ....",
        "options": [
          {
            "key": "A",
            "text": "jackfruit"
          },
          {
            "key": "B",
            "text": "pineapple"
          },
          {
            "key": "C",
            "text": "starfruit"
          },
          {
            "key": "D",
            "text": "snake fruit"
          }
        ],
        "correctKey": "C"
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
            "text": "snake fruit"
          },
          {
            "key": "C",
            "text": "pomegranate"
          },
          {
            "key": "D",
            "text": "avocado"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 7,
        "question": "Buyer: \"How ... apples do you want?\"\nSeller: \"I want five apples.\"",
        "options": [
          {
            "key": "A",
            "text": "old"
          },
          {
            "key": "B",
            "text": "price"
          },
          {
            "key": "C",
            "text": "much"
          },
          {
            "key": "D",
            "text": "many"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 8,
        "question": "Buyer: \"How ... is a kilo of guava?\"\nSeller: \"It is fifteen thousand rupiah.\"",
        "options": [
          {
            "key": "A",
            "text": "tall"
          },
          {
            "key": "B",
            "text": "many"
          },
          {
            "key": "C",
            "text": "much"
          },
          {
            "key": "D",
            "text": "long"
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
            "text": "Carrot"
          },
          {
            "key": "B",
            "text": "Milk"
          },
          {
            "key": "C",
            "text": "Flour"
          },
          {
            "key": "D",
            "text": "Oil"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 10,
        "question": "We cannot count \"water\" directly, so we say \"a ... of water\".",
        "options": [
          {
            "key": "A",
            "text": "basket"
          },
          {
            "key": "B",
            "text": "slice"
          },
          {
            "key": "C",
            "text": "bunch"
          },
          {
            "key": "D",
            "text": "glass"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 11,
        "question": "My mother uses a ... to fry fish in the kitchen.",
        "options": [
          {
            "key": "A",
            "text": "spoon"
          },
          {
            "key": "B",
            "text": "frying pan"
          },
          {
            "key": "C",
            "text": "kettle"
          },
          {
            "key": "D",
            "text": "grater"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 12,
        "question": "We cut vegetables and fruits on a ....",
        "options": [
          {
            "key": "A",
            "text": "cutting board"
          },
          {
            "key": "B",
            "text": "cup"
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
        "correctKey": "A"
      },
      {
        "number": 13,
        "question": "Sinta: \"Can you please pass me the salt?\"\nBudi: \"..., here it is.\"",
        "options": [
          {
            "key": "A",
            "text": "No, thank you"
          },
          {
            "key": "B",
            "text": "You're welcome"
          },
          {
            "key": "C",
            "text": "Sure"
          },
          {
            "key": "D",
            "text": "I'm sorry, I can't"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 14,
        "question": "The Indonesian meaning of \"peel\" in a cooking recipe is ....",
        "options": [
          {
            "key": "A",
            "text": "mengaduk"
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
            "text": "mengupas"
          }
        ],
        "correctKey": "D"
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
            "text": "merebus"
          },
          {
            "key": "C",
            "text": "memanggang"
          },
          {
            "key": "D",
            "text": "memarut"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 16,
        "question": "The correct sequence words to start and end a cooking recipe are ....",
        "options": [
          {
            "key": "A",
            "text": "Next ... First"
          },
          {
            "key": "B",
            "text": "Then ... Second"
          },
          {
            "key": "C",
            "text": "First ... Finally"
          },
          {
            "key": "D",
            "text": "Finally ... First"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 17,
        "question": "Look at the recipe step: \"..., wash the mangoes cleanly. Next, peel the skin.\"",
        "options": [
          {
            "key": "A",
            "text": "First"
          },
          {
            "key": "B",
            "text": "Last"
          },
          {
            "key": "C",
            "text": "Finally"
          },
          {
            "key": "D",
            "text": "After that"
          }
        ],
        "correctKey": "A"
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
            "text": "railway station"
          },
          {
            "key": "B",
            "text": "airport"
          },
          {
            "key": "C",
            "text": "hospital"
          },
          {
            "key": "D",
            "text": "harbor"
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
            "text": "swimming pool"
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
            "text": "drugstore"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 21,
        "question": "\"Turn left\" in Indonesian means ....",
        "options": [
          {
            "key": "A",
            "text": "belok kiri"
          },
          {
            "key": "B",
            "text": "jalan lurus"
          },
          {
            "key": "C",
            "text": "belok kanan"
          },
          {
            "key": "D",
            "text": "putar balik"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 22,
        "question": "\"Go straight along Jalan Diponegoro, then turn right at the intersection.\" The word \"intersection\" means ....",
        "options": [
          {
            "key": "A",
            "text": "gang sempit"
          },
          {
            "key": "B",
            "text": "perempatan"
          },
          {
            "key": "C",
            "text": "jalan buntu"
          },
          {
            "key": "D",
            "text": "pertigaan"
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
            "text": "behind"
          },
          {
            "key": "B",
            "text": "under"
          },
          {
            "key": "C",
            "text": "inside"
          },
          {
            "key": "D",
            "text": "between"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 24,
        "question": "The library is ... the market. They face each other across the street.",
        "options": [
          {
            "key": "A",
            "text": "under"
          },
          {
            "key": "B",
            "text": "in"
          },
          {
            "key": "C",
            "text": "across from"
          },
          {
            "key": "D",
            "text": "on"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 25,
        "question": "\"Where is the spoon?\" \"It is ... the cabinet.\" (di dalam)",
        "options": [
          {
            "key": "A",
            "text": "inside"
          },
          {
            "key": "B",
            "text": "in front of"
          },
          {
            "key": "C",
            "text": "across from"
          },
          {
            "key": "D",
            "text": "behind"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 26,
        "question": "The opposite preposition of \"in front of\" is ....",
        "options": [
          {
            "key": "A",
            "text": "next to"
          },
          {
            "key": "B",
            "text": "beside"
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
        "correctKey": "D"
      },
      {
        "number": 27,
        "question": "Look at the height table below! Bagas is 152 cm and Rani is 145 cm, so Bagas is ... than Rani.",
        "options": [
          {
            "key": "A",
            "text": "shorter"
          },
          {
            "key": "B",
            "text": "taller"
          },
          {
            "key": "C",
            "text": "smaller"
          },
          {
            "key": "D",
            "text": "younger"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 28,
        "question": "Based on the price table, the backpack costs Rp120.000, the ruler Rp8.000, and the eraser Rp3.000. The backpack is ... item.",
        "options": [
          {
            "key": "A",
            "text": "the cheapest"
          },
          {
            "key": "B",
            "text": "the most expensive"
          },
          {
            "key": "C",
            "text": "the shortest"
          },
          {
            "key": "D",
            "text": "the smallest"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 29,
        "question": "Indonesian Independence Day is celebrated every year on the seventeenth of August, written in English as ....",
        "options": [
          {
            "key": "A",
            "text": "July 7th"
          },
          {
            "key": "B",
            "text": "October 28th"
          },
          {
            "key": "C",
            "text": "June 1st"
          },
          {
            "key": "D",
            "text": "August 17th"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 30,
        "question": "A place where trains stop for passengers is a ....",
        "options": [
          {
            "key": "A",
            "text": "railway station"
          },
          {
            "key": "B",
            "text": "bus station"
          },
          {
            "key": "C",
            "text": "airport"
          },
          {
            "key": "D",
            "text": "harbor"
          }
        ],
        "correctKey": "A"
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
            "text": "dheskripsi"
          },
          {
            "key": "B",
            "text": "geguritan"
          },
          {
            "key": "C",
            "text": "pawarta"
          },
          {
            "key": "D",
            "text": "pacelathon"
          }
        ],
        "correctKey": "A",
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
            "text": "Pantai Kepetingan"
          },
          {
            "key": "C",
            "text": "Candi Pari"
          },
          {
            "key": "D",
            "text": "Museum Mpu Tantular"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Wacan kanggo Soal Nomer 1–4",
        "passageText": "Ing Kabupaten Sidoarjo ana papan wisata sejarah kang misuwur yaiku Candi Pari. Candi iki mapan ing Desa Candi Pari, Kecamatan Porong. Wangunane digawe saka bata abang kanthi arsitektur kang endah lan asri. Ing sakiwa tengene candi ana tanduran ijo royo-royo sing gawe swasana dadi ayem lan nengsemake para wisatawan sing padha plesiran."
      },
      {
        "number": 3,
        "question": "Tembung \"plesiran\" ing wacan ndhuwur tegese padha karo ....",
        "options": [
          {
            "key": "A",
            "text": "sinau ing sekolah"
          },
          {
            "key": "B",
            "text": "wisata utawa piknik"
          },
          {
            "key": "C",
            "text": "tuku panganan"
          },
          {
            "key": "D",
            "text": "nyambut gawe"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Wacan kanggo Soal Nomer 1–4",
        "passageText": "Ing Kabupaten Sidoarjo ana papan wisata sejarah kang misuwur yaiku Candi Pari. Candi iki mapan ing Desa Candi Pari, Kecamatan Porong. Wangunane digawe saka bata abang kanthi arsitektur kang endah lan asri. Ing sakiwa tengene candi ana tanduran ijo royo-royo sing gawe swasana dadi ayem lan nengsemake para wisatawan sing padha plesiran."
      },
      {
        "number": 4,
        "question": "Tembung \"nengsemake\" nduweni teges ....",
        "options": [
          {
            "key": "A",
            "text": "ora kepenak"
          },
          {
            "key": "B",
            "text": "medeni banget"
          },
          {
            "key": "C",
            "text": "gawe susah"
          },
          {
            "key": "D",
            "text": "narik kawigaten"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Wacan kanggo Soal Nomer 1–4",
        "passageText": "Ing Kabupaten Sidoarjo ana papan wisata sejarah kang misuwur yaiku Candi Pari. Candi iki mapan ing Desa Candi Pari, Kecamatan Porong. Wangunane digawe saka bata abang kanthi arsitektur kang endah lan asri. Ing sakiwa tengene candi ana tanduran ijo royo-royo sing gawe swasana dadi ayem lan nengsemake para wisatawan sing padha plesiran."
      },
      {
        "number": 5,
        "question": "Teks kang nyritakake sawijining kedadeyan kanthi urut wektune (kronologis) saka wiwitan nganti pungkasan diarani teks ....",
        "options": [
          {
            "key": "A",
            "text": "dheskripsi"
          },
          {
            "key": "B",
            "text": "pawarta"
          },
          {
            "key": "C",
            "text": "narasi"
          },
          {
            "key": "D",
            "text": "iklan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 6,
        "question": "Struktur teks narasi kang ngemot tuwuhe masalah utawa konflik ing crita diarani ....",
        "options": [
          {
            "key": "A",
            "text": "komplikasi"
          },
          {
            "key": "B",
            "text": "resolusi"
          },
          {
            "key": "C",
            "text": "koda"
          },
          {
            "key": "D",
            "text": "orientasi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 7,
        "question": "Perangan pungkasan ing struktur teks narasi kang ngemot amanat utawa dudutan crita diarani ....",
        "options": [
          {
            "key": "A",
            "text": "irah-irahan"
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
            "text": "koda"
          }
        ],
        "correctKey": "D"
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
            "text": "dheskripsi"
          },
          {
            "key": "C",
            "text": "pawarta"
          },
          {
            "key": "D",
            "text": "eksposisi"
          }
        ],
        "correctKey": "B"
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
            "text": "Bapak budhal menyang Pulo Lusi."
          },
          {
            "key": "C",
            "text": "Bapak lunga dhateng Pulo Lusi."
          },
          {
            "key": "D",
            "text": "Bapak kesah teng Pulo Lusi."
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
            "text": "Alun-alun Malang"
          },
          {
            "key": "B",
            "text": "Candi Sumur"
          },
          {
            "key": "C",
            "text": "Pulo Lusi"
          },
          {
            "key": "D",
            "text": "Kampung Batik Jetis"
          }
        ],
        "correctKey": "C"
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
            "text": "geguritan"
          },
          {
            "key": "C",
            "text": "paribasan"
          },
          {
            "key": "D",
            "text": "pawarta"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 12,
        "question": "Salah siji syarat pawarta kang becik yaiku \"faktual\", tegese ....",
        "options": [
          {
            "key": "A",
            "text": "kedadeyan lawas kang wis kelakon puluhan taun"
          },
          {
            "key": "B",
            "text": "kedadeyan nyata lan ana buktine, dudu apus-apus"
          },
          {
            "key": "C",
            "text": "kabar kang mihak marang salah siji golongan wae"
          },
          {
            "key": "D",
            "text": "crita khayalan kang mung digawe-gawe pangarange"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 13,
        "question": "Kalawarti (majalah) basa Jawa kang misuwur ing Jawa Timur yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "Media Indonesia lan Koran Republika"
          },
          {
            "key": "B",
            "text": "Kompas Muda lan Majalah Bobo"
          },
          {
            "key": "C",
            "text": "Panjebar Semangat lan Jaya Baya"
          },
          {
            "key": "D",
            "text": "Tempo Mingguan lan Majalah Kartini"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 14,
        "question": "Unsur pawarta 5W + 1H kang nakokake sebab-musabab kedadeyane prastawa yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "Why (Geneya/Yagene)"
          },
          {
            "key": "B",
            "text": "What (Apa)"
          },
          {
            "key": "C",
            "text": "Who (Sapa)"
          },
          {
            "key": "D",
            "text": "Where (Ing ngendi)"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 15,
        "question": "Unsur pawarta kang nakokake wektu kedadeyane prastawa yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "How (Kepriye)"
          },
          {
            "key": "B",
            "text": "When (Kapan)"
          },
          {
            "key": "C",
            "text": "Who (Sapa)"
          },
          {
            "key": "D",
            "text": "Where (Ing ngendi)"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 16,
        "question": "Perangan pawarta kang mapan ing paragraf kapisan lan ngemot inti pawarta diarani ....",
        "options": [
          {
            "key": "A",
            "text": "panutup pawarta"
          },
          {
            "key": "B",
            "text": "irah-irahan (judul)"
          },
          {
            "key": "C",
            "text": "teras pawarta (lead)"
          },
          {
            "key": "D",
            "text": "surasane pawarta"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 17,
        "question": "Pawarta babagan kedadeyan bencana alam utawa kacilakan kang wektune ora bisa dipesthekake kalebu pawarta ....",
        "options": [
          {
            "key": "A",
            "text": "padinan"
          },
          {
            "key": "B",
            "text": "crita (feature)"
          },
          {
            "key": "C",
            "text": "iklan"
          },
          {
            "key": "D",
            "text": "dadakan"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 18,
        "question": "Crita rakyat iku nduweni titikan \"anonim\", tegese ....",
        "options": [
          {
            "key": "A",
            "text": "ora dingerteni sapa jeneng pangarange"
          },
          {
            "key": "B",
            "text": "diduweni dening salah siji wong sugih"
          },
          {
            "key": "C",
            "text": "nyritakake babagan teknologi canggih"
          },
          {
            "key": "D",
            "text": "dicritakake kanthi tulisan ing buku modern"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 19,
        "question": "Crita rakyat sumebar ing masyarakat kanthi cara gethok tular, tegese dicritakake kanthi ....",
        "options": [
          {
            "key": "A",
            "text": "spanduk ing pinggir dalan"
          },
          {
            "key": "B",
            "text": "lisan saka cangkem menyang cangkem"
          },
          {
            "key": "C",
            "text": "siaran langsung ing televisi"
          },
          {
            "key": "D",
            "text": "layang elektronik ing internet"
          }
        ],
        "correctKey": "B"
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
            "text": "mite"
          },
          {
            "key": "C",
            "text": "sage"
          },
          {
            "key": "D",
            "text": "legendha"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 21,
        "question": "Crita \"Asal-usul Kutha Sidoarjo\" lan \"Dumadine Rawa Pening\" kalebu jinise crita rakyat ....",
        "options": [
          {
            "key": "A",
            "text": "mite"
          },
          {
            "key": "B",
            "text": "sage"
          },
          {
            "key": "C",
            "text": "legendha"
          },
          {
            "key": "D",
            "text": "fabel"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 22,
        "question": "Crita rakyat kang paragane kewan-kewan sing bisa guneman lan tumindak kaya manungsa diarani ....",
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
            "text": "sage"
          },
          {
            "key": "D",
            "text": "mite"
          }
        ],
        "correctKey": "A"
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
            "text": "Jaka Tarub"
          },
          {
            "key": "C",
            "text": "Damarwulan"
          },
          {
            "key": "D",
            "text": "Kancil lan Baya"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 24,
        "question": "Crita rakyat kang ngemot unsur sejarah lan kepahlawanan kaya dene \"Jaka Tingkir\" lan \"Damarwulan\" diarani ....",
        "options": [
          {
            "key": "A",
            "text": "mite"
          },
          {
            "key": "B",
            "text": "sage"
          },
          {
            "key": "C",
            "text": "legendha"
          },
          {
            "key": "D",
            "text": "fabel"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 25,
        "question": "Gatekna tabel paugeran tembang macapat ing ngisor iki! Cacahing larik saben sapada ing tembang Pocung yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "9 gatra"
          },
          {
            "key": "B",
            "text": "4 gatra"
          },
          {
            "key": "C",
            "text": "6 gatra"
          },
          {
            "key": "D",
            "text": "7 gatra"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 26,
        "question": "Pathokan cacahing wanda (suku kata) lan tibaning swara pungkasan saben gatra ing tembang macapat diarani ....",
        "options": [
          {
            "key": "A",
            "text": "guru gatra lan pupuh"
          },
          {
            "key": "B",
            "text": "purwakanthi lan pada"
          },
          {
            "key": "C",
            "text": "paribasan lan bebasan"
          },
          {
            "key": "D",
            "text": "guru wilangan lan guru lagu"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 27,
        "question": "Paribasan 'Becik ketitik ala ketara' nduweni teges tumindak becik lan tumindak ala ing tembe mburi bakal ....",
        "options": [
          {
            "key": "A",
            "text": "keweruhan kabeh asile"
          },
          {
            "key": "B",
            "text": "ilanging rasa tresna"
          },
          {
            "key": "C",
            "text": "njalari urip sengsara"
          },
          {
            "key": "D",
            "text": "disimpen ing sajroning ati"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 28,
        "question": "Nalika maca geguritan (puisi Jawa) ing ngarep kelas, bab kang kudu digatekake supaya pamiarsa ngerti isine yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "maca cepet-cepet tanpa mandheg"
          },
          {
            "key": "B",
            "text": "ndhingkluk terus ngguyu dhewe"
          },
          {
            "key": "C",
            "text": "lafal, intonasi, lan ekspresi trep"
          },
          {
            "key": "D",
            "text": "swara lirih banget nganti ora keprungu"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 29,
        "question": "Miturut tabel sandhangan aksara Jawa ing dhuwur, sandhangan kanggo ngowahi swara dadi muni 'u' (kaya tembung buku) yaiku ....",
        "options": [
          {
            "key": "A",
            "text": "wulu"
          },
          {
            "key": "B",
            "text": "layar"
          },
          {
            "key": "C",
            "text": "cecak"
          },
          {
            "key": "D",
            "text": "suku"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 30,
        "question": "Ing tata tulis Aksara Jawa, pigunane pasangan aksara yaiku kanggo ....",
        "options": [
          {
            "key": "A",
            "text": "mungkasi ukara ing crita rakyat"
          },
          {
            "key": "B",
            "text": "mateni swara vokal aksara ngarepe"
          },
          {
            "key": "C",
            "text": "ngganti angka taun ing prasasti"
          },
          {
            "key": "D",
            "text": "nambahi muni -ng ing pungkasan"
          }
        ],
        "correctKey": "B"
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
            "text": "kesulitan belajar"
          },
          {
            "key": "C",
            "text": "buku catatan"
          },
          {
            "key": "D",
            "text": "si kutu buku"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Nadia adalah siswa kelas lima yang sangat gemar membaca buku. Teman-temannya sering menjulukinya si kutu buku. Meskipun pendiam, Nadia sangat ramah dan penyabar saat membantu teman yang kesulitan belajar. Setiap sore, pena kesayangannya menari-nari di atas buku catatan untuk merangkum pelajaran sekolah."
      },
      {
        "number": 2,
        "question": "Kalimat terakhir pada teks bacaan tersebut mengandung majas ....",
        "options": [
          {
            "key": "A",
            "text": "metafora"
          },
          {
            "key": "B",
            "text": "repetisi"
          },
          {
            "key": "C",
            "text": "personifikasi"
          },
          {
            "key": "D",
            "text": "hiperbola"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Nadia adalah siswa kelas lima yang sangat gemar membaca buku. Teman-temannya sering menjulukinya si kutu buku. Meskipun pendiam, Nadia sangat ramah dan penyabar saat membantu teman yang kesulitan belajar. Setiap sore, pena kesayangannya menari-nari di atas buku catatan untuk merangkum pelajaran sekolah."
      },
      {
        "number": 3,
        "question": "Kata sifat berimbuhan pe- yang terdapat pada teks bacaan di atas adalah ....",
        "options": [
          {
            "key": "A",
            "text": "penyabar"
          },
          {
            "key": "B",
            "text": "membantu"
          },
          {
            "key": "C",
            "text": "pelajaran"
          },
          {
            "key": "D",
            "text": "membaca"
          }
        ],
        "correctKey": "A",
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
            "text": "pendiam"
          },
          {
            "key": "D",
            "text": "supel"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Nadia adalah siswa kelas lima yang sangat gemar membaca buku. Teman-temannya sering menjulukinya si kutu buku. Meskipun pendiam, Nadia sangat ramah dan penyabar saat membantu teman yang kesulitan belajar. Setiap sore, pena kesayangannya menari-nari di atas buku catatan untuk merangkum pelajaran sekolah."
      },
      {
        "number": 5,
        "question": "Unsur intrinsik cerita yang merupakan gagasan dasar atau ide pokok pembangun cerita disebut ....",
        "options": [
          {
            "key": "A",
            "text": "latar"
          },
          {
            "key": "B",
            "text": "tema"
          },
          {
            "key": "C",
            "text": "sudut pandang"
          },
          {
            "key": "D",
            "text": "alur"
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
            "text": "antagonis"
          },
          {
            "key": "B",
            "text": "pembantu"
          },
          {
            "key": "C",
            "text": "protagonis"
          },
          {
            "key": "D",
            "text": "tritagonis"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 7,
        "question": "Apabila pengarang menggunakan kata ganti \"aku\" dalam menceritakan kisah, maka cerita tersebut menggunakan sudut pandang ....",
        "options": [
          {
            "key": "A",
            "text": "orang kedua"
          },
          {
            "key": "B",
            "text": "orang ketiga"
          },
          {
            "key": "C",
            "text": "orang pertama"
          },
          {
            "key": "D",
            "text": "campuran"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 8,
        "question": "Kata dasar yang harus dicari di dalam Kamus Besar Bahasa Indonesia (KBBI) untuk menemukan makna kata \"menghargai\" adalah ....",
        "options": [
          {
            "key": "A",
            "text": "hargai"
          },
          {
            "key": "B",
            "text": "dihargai"
          },
          {
            "key": "C",
            "text": "mengharga"
          },
          {
            "key": "D",
            "text": "harga"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 9,
        "question": "Puisi yang huruf awal setiap barisnya jika dibaca secara vertikal dari atas ke bawah membentuk sebuah kata atau nama disebut puisi ....",
        "options": [
          {
            "key": "A",
            "text": "syair"
          },
          {
            "key": "B",
            "text": "akrostik"
          },
          {
            "key": "C",
            "text": "pantun"
          },
          {
            "key": "D",
            "text": "gurindam"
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
            "text": "Kamu ingin minum teh atau jus jeruk?"
          },
          {
            "key": "C",
            "text": "Adik menyapu lantai serta kakak mengepel teras."
          },
          {
            "key": "D",
            "text": "Ayah membaca koran dan ibu memasak di dapur."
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
            "text": "orientasi"
          },
          {
            "key": "B",
            "text": "deskripsi bagian"
          },
          {
            "key": "C",
            "text": "identifikasi"
          },
          {
            "key": "D",
            "text": "simpulan"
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
            "text": "harganya mahal dan hanya dijual di toko buku besar"
          },
          {
            "key": "B",
            "text": "bentuknya persegi panjang mirip daun jendela rumah"
          },
          {
            "key": "C",
            "text": "membaca buku membuka wawasan ilmu dan isi dunia"
          },
          {
            "key": "D",
            "text": "hanya nyaman dibaca di dekat jendela ruang belajar"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 14,
        "question": "Tokoh pahlawan perempuan Indonesia yang gemar membaca buku dan surat kabar Eropa hingga terinspirasi memperjuangkan pendidikan perempuan adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Dewi Sartika"
          },
          {
            "key": "B",
            "text": "Fatmawati"
          },
          {
            "key": "C",
            "text": "Cut Nyak Dien"
          },
          {
            "key": "D",
            "text": "R.A. Kartini"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 15,
        "question": "Dalam proses pembuatan buku, pihak yang bertugas memeriksa ejaan, tata bahasa, dan kerapian kalimat naskah sebelum dicetak adalah ....",
        "options": [
          {
            "key": "A",
            "text": "editor (penyunting)"
          },
          {
            "key": "B",
            "text": "kasir toko"
          },
          {
            "key": "C",
            "text": "ilustrator"
          },
          {
            "key": "D",
            "text": "distributor"
          }
        ],
        "correctKey": "A"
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
            "text": "kata pengantar"
          },
          {
            "key": "B",
            "text": "glosarium"
          },
          {
            "key": "C",
            "text": "daftar pustaka"
          },
          {
            "key": "D",
            "text": "sinopsis"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 18,
        "question": "Kalimat berikut yang mengandung majas hiperbola adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Matahari bersinar cerah pada pagi hari."
          },
          {
            "key": "B",
            "text": "Angin malam berbisik lembut menyapa dedaunan."
          },
          {
            "key": "C",
            "text": "Suara teriakannya menggelegar membelah angkasa."
          },
          {
            "key": "D",
            "text": "Ibu membeli buah tangan dari Kota Malang."
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 19,
        "question": "Buku ensiklopedia, biografi pahlawan, dan buku pelajaran IPA termasuk jenis teks ....",
        "options": [
          {
            "key": "A",
            "text": "nonfiksi"
          },
          {
            "key": "B",
            "text": "fiksi"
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
        "correctKey": "A"
      },
      {
        "number": 20,
        "question": "Penulisan kalimat langsung yang paling tepat sesuai kaidah tanda baca adalah ....",
        "options": [
          {
            "key": "A",
            "text": "\"Ibu berkata, rajinlah membaca buku setiap hari!\""
          },
          {
            "key": "B",
            "text": "Ibu berkata, Rajinlah membaca buku setiap hari!"
          },
          {
            "key": "C",
            "text": "Ibu berkata \"Rajinlah membaca buku setiap hari\"!"
          },
          {
            "key": "D",
            "text": "Ibu berkata, \"Rajinlah membaca buku setiap hari!\""
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 21,
        "question": "Perhatikan kalimat berikut! Ayah berpesan, \"Jangan lupa merapikan buku setelah belajar.\" Bentuk kalimat tidak langsung dari kalimat tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Ayah bertanya kapan aku merapikan buku setelah belajar."
          },
          {
            "key": "B",
            "text": "Ayah berpesan agar aku tidak lupa merapikan buku setelah belajar."
          },
          {
            "key": "C",
            "text": "Ayah berpesan bahwa jangan lupa merapikan buku setelah belajar."
          },
          {
            "key": "D",
            "text": "Ayah berpesan, \"Aku tidak lupa merapikan buku setelah belajar.\""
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
            "text": "Kapan"
          },
          {
            "key": "B",
            "text": "Siapa"
          },
          {
            "key": "C",
            "text": "Di mana"
          },
          {
            "key": "D",
            "text": "Mengapa"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 24,
        "question": "Kata dasar \"sapu\" jika mendapat awalan me- akan berubah menjadi ....",
        "options": [
          {
            "key": "A",
            "text": "menyapu"
          },
          {
            "key": "B",
            "text": "mengsapu"
          },
          {
            "key": "C",
            "text": "mensapu"
          },
          {
            "key": "D",
            "text": "mesapu"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 25,
        "question": "Perhatikan tabel perbedaan singkatan dan akronim di bawah ini! Contoh akronim yang dibaca sebagai satu kata utuh adalah ....",
        "options": [
          {
            "key": "A",
            "text": "NKRI dan KTP"
          },
          {
            "key": "B",
            "text": "UUD dan DPR"
          },
          {
            "key": "C",
            "text": "Pemilu dan Puskesmas"
          },
          {
            "key": "D",
            "text": "SDN dan SMP"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 26,
        "question": "Manakah kalimat berikut ini yang termasuk kalimat FAKTA sesuai data nyata di Provinsi Jawa Timur?",
        "options": [
          {
            "key": "A",
            "text": "Kunjungan ke museum terasa sangat membosankan."
          },
          {
            "key": "B",
            "text": "Bandeng asap merupakan hidangan paling lezat di dunia."
          },
          {
            "key": "C",
            "text": "Menurutku tugas kelompok hari ini terlalu sulit."
          },
          {
            "key": "D",
            "text": "Museum Mpu Tantular terletak di Kabupaten Sidoarjo."
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 27,
        "question": "Penulisan huruf kapital sesuai kaidah EYD V untuk nama jabatan resmi dan wilayah geografis yang benar ialah ....",
        "options": [
          {
            "key": "A",
            "text": "Kemarin gubernur jawa timur meresmikan taman kota sidoarjo."
          },
          {
            "key": "B",
            "text": "Kemarin Gubernur Jawa Timur meresmikan taman kota di Sidoarjo."
          },
          {
            "key": "C",
            "text": "Kemarin gubernur Jawa timur meresmikan taman kota di sidoarjo."
          },
          {
            "key": "D",
            "text": "Kemarin Gubernur jawa timur meresmikan taman kota di Sidoarjo."
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 28,
        "question": "'Halaman sekolah menjadi sejuk karena siswa kelas lima rajin menyiram tanaman setiap pagi.' Kalimat majemuk bertingkat tersebut menyatakan hubungan ....",
        "options": [
          {
            "key": "A",
            "text": "sebab-akibat"
          },
          {
            "key": "B",
            "text": "pertentangan"
          },
          {
            "key": "C",
            "text": "pemilihan"
          },
          {
            "key": "D",
            "text": "penjumlahan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 29,
        "question": "Pada kalimat 'Raka menjadi pelari tercepat di kelas lima', awalan ter- pada kata 'tercepat' menyatakan makna ....",
        "options": [
          {
            "key": "A",
            "text": "tidak sengaja dilakukan"
          },
          {
            "key": "B",
            "text": "sudah terjadi sebelumnya"
          },
          {
            "key": "C",
            "text": "tingkatan paling (superlatif)"
          },
          {
            "key": "D",
            "text": "saling bergantian dengan teman"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 30,
        "question": "Jalan-jalan ke Kota Sidoarjo / Jangan lupa membeli bandeng asap / Rajin belajar sejak kecil ya / Kelak hidupmu sukses dan mantap. Ciri rima pantun di atas berpola ....",
        "options": [
          {
            "key": "A",
            "text": "a-a-b-b"
          },
          {
            "key": "B",
            "text": "a-b-a-b"
          },
          {
            "key": "C",
            "text": "a-a-a-a"
          },
          {
            "key": "D",
            "text": "a-b-b-a"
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
            "text": "Kota Thaif"
          },
          {
            "key": "B",
            "text": "Baitul Maqdis"
          },
          {
            "key": "C",
            "text": "Kota Madinah"
          },
          {
            "key": "D",
            "text": "Kota Mekah"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Surah Al-Lahab merupakan surah ke-111 dalam Al-Qur'an yang terdiri atas 5 ayat dan termasuk golongan surah Makkiyah. Surah ini turun berkenaan dengan peristiwa di Bukit Shafa ketika paman Nabi Muhammad saw., yaitu Abu Lahab, menghina dan mencela dakwah Rasulullah saw. Sementara itu, Surah An-Nasr terdiri atas 3 ayat dan termasuk golongan surah Madaniyah yang turun berkaitan dengan kemenangan umat Islam saat menaklukkan Kota Mekah (Fathu Makkah) serta menjadi isyarat mendekatnya wafat Rasulullah saw. pada peristiwa Haji Wada'."
      },
      {
        "number": 2,
        "question": "Nama lain dari Surah Al-Lahab sesuai materi modul adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Al-Ikhlas"
          },
          {
            "key": "B",
            "text": "Al-Masad"
          },
          {
            "key": "C",
            "text": "Al-Fath"
          },
          {
            "key": "D",
            "text": "Al-Kautsar"
          }
        ],
        "correctKey": "B",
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
            "text": "Hijrah ke Habasyah"
          },
          {
            "key": "B",
            "text": "Perjanjian Aqabah"
          },
          {
            "key": "C",
            "text": "Fathu Makkah"
          },
          {
            "key": "D",
            "text": "Perang Badar"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Surah Al-Lahab merupakan surah ke-111 dalam Al-Qur'an yang terdiri atas 5 ayat dan termasuk golongan surah Makkiyah. Surah ini turun berkenaan dengan peristiwa di Bukit Shafa ketika paman Nabi Muhammad saw., yaitu Abu Lahab, menghina dan mencela dakwah Rasulullah saw. Sementara itu, Surah An-Nasr terdiri atas 3 ayat dan termasuk golongan surah Madaniyah yang turun berkaitan dengan kemenangan umat Islam saat menaklukkan Kota Mekah (Fathu Makkah) serta menjadi isyarat mendekatnya wafat Rasulullah saw. pada peristiwa Haji Wada'."
      },
      {
        "number": 5,
        "question": "Apabila mim sukun (مْ) bertemu dengan huruf ba (ب), hukum bacaannya adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Iqlab"
          },
          {
            "key": "B",
            "text": "Izhar Syafawi"
          },
          {
            "key": "C",
            "text": "Idgham Mimi"
          },
          {
            "key": "D",
            "text": "Ikhfa' Syafawi"
          }
        ],
        "correctKey": "D"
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
            "text": "samar di bibir disertai dengung dua harakat"
          },
          {
            "key": "C",
            "text": "memantul kuat di makhraj huruf bibir atas"
          },
          {
            "key": "D",
            "text": "dipanjangkan suara bacaannya enam harakat"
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
            "text": "و"
          },
          {
            "key": "B",
            "text": "ف"
          },
          {
            "key": "C",
            "text": "م"
          },
          {
            "key": "D",
            "text": "ب"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 8,
        "question": "Mim sukun (مْ) yang bertemu dengan salah satu dari 26 huruf hijaiyah selain م dan ب dibaca jelas tanpa dengung. Hukum bacaan ini disebut ....",
        "options": [
          {
            "key": "A",
            "text": "Izhar Syafawi"
          },
          {
            "key": "B",
            "text": "Idgham Bighunnah"
          },
          {
            "key": "C",
            "text": "Izhar Halqi"
          },
          {
            "key": "D",
            "text": "Ikhfa' Haqiqi"
          }
        ],
        "correctKey": "A"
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
            "text": "ي (Ya)"
          },
          {
            "key": "B",
            "text": "ل (Lam)"
          },
          {
            "key": "C",
            "text": "آ / أ (Hamzah)"
          },
          {
            "key": "D",
            "text": "ب (Ba)"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 11,
        "question": "Huruf Idgham Bighunnah berjumlah empat huruf yang disingkat menjadi kata ....",
        "options": [
          {
            "key": "A",
            "text": "Abghi (ا ب غ)"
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
            "text": "Yanmu (ي ن م و)"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 12,
        "question": "Lafaz مِنْ رَبِّهِمْ dibaca melebur tanpa dengung karena nun sukun bertemu huruf ر. Hukum bacaan tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Idgham Bilaghunnah"
          },
          {
            "key": "B",
            "text": "Idgham Bighunnah"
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
        "correctKey": "A"
      },
      {
        "number": 13,
        "question": "Hukum bacaan Iqlab terjadi apabila nun sukun atau tanwin bertemu dengan huruf ....",
        "options": [
          {
            "key": "A",
            "text": "م (Mim)"
          },
          {
            "key": "B",
            "text": "ب (Ba)"
          },
          {
            "key": "C",
            "text": "ن (Nun)"
          },
          {
            "key": "D",
            "text": "ت (Ta)"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 14,
        "question": "Pada lafaz مِنْ بَعْدِ, bunyi nun sukun berubah menjadi bunyi huruf ....",
        "options": [
          {
            "key": "A",
            "text": "hamzah (أ) jelas"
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
            "text": "mim (م) disertai dengung"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 15,
        "question": "Lafaz مِنْ تَحْتِهَا mengandung hukum bacaan Ikhfa' Haqiqi karena nun sukun bertemu dengan huruf ....",
        "options": [
          {
            "key": "A",
            "text": "ع ('Ain)"
          },
          {
            "key": "B",
            "text": "ل (Lam)"
          },
          {
            "key": "C",
            "text": "ت (Ta)"
          },
          {
            "key": "D",
            "text": "ب (Ba)"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 16,
        "question": "Huruf Lam pada lafaz Allah (اللّٰهُ) dibaca tebal (Tafkhim) apabila didahului oleh huruf berharakat ....",
        "options": [
          {
            "key": "A",
            "text": "Fathah atau Dhammah"
          },
          {
            "key": "B",
            "text": "Sukun setelah kasrah"
          },
          {
            "key": "C",
            "text": "Tanwin kasrah"
          },
          {
            "key": "D",
            "text": "Kasrah"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 17,
        "question": "Lafaz بِسْمِ اللّٰهِ memiliki hukum bacaan Lam Tarqiq (tipis) karena lafaz Allah didahului oleh harakat ....",
        "options": [
          {
            "key": "A",
            "text": "Tasydid"
          },
          {
            "key": "B",
            "text": "Fathah"
          },
          {
            "key": "C",
            "text": "Dhammah"
          },
          {
            "key": "D",
            "text": "Kasrah"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 18,
        "question": "Berikut ini yang merupakan contoh bacaan Ra' Tafkhim (tebal) adalah ....",
        "options": [
          {
            "key": "A",
            "text": "رِزْقًا"
          },
          {
            "key": "B",
            "text": "رَبَّنَا"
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
        "correctKey": "B"
      },
      {
        "number": 19,
        "question": "Huruf Ra' pada lafaz رِزْقًا dibaca tipis (Tarqiq) karena berharakat ....",
        "options": [
          {
            "key": "A",
            "text": "Dhammah"
          },
          {
            "key": "B",
            "text": "Kasrah"
          },
          {
            "key": "C",
            "text": "Dhammatain"
          },
          {
            "key": "D",
            "text": "Fathah"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 20,
        "question": "Ciri tanda baca pada mushaf untuk mengenali hukum Alif Lam Qamariyah adalah terdapat tanda ... di atas huruf Lam.",
        "options": [
          {
            "key": "A",
            "text": "kasratain (ـٍ)"
          },
          {
            "key": "B",
            "text": "tasydid (ـّ)"
          },
          {
            "key": "C",
            "text": "fathatain (ـً)"
          },
          {
            "key": "D",
            "text": "sukun (ـْ)"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 21,
        "question": "Lafaz الشَّمْسُ merupakan contoh hukum bacaan ....",
        "options": [
          {
            "key": "A",
            "text": "Alif Lam Syamsiyah"
          },
          {
            "key": "B",
            "text": "Alif Lam Qamariyah"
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
        "correctKey": "A"
      },
      {
        "number": 22,
        "question": "Pada bacaan Alif Lam Syamsiyah, huruf Lam dibaca secara ....",
        "options": [
          {
            "key": "A",
            "text": "memantul keras di bibir"
          },
          {
            "key": "B",
            "text": "panjang empat harakat penuh"
          },
          {
            "key": "C",
            "text": "lebur ke huruf bertasydid"
          },
          {
            "key": "D",
            "text": "jelas dan terang di lidah"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 23,
        "question": "Perhatikan tabel panjang bacaan Mad! Apabila Mad Thabi'i bertemu hamzah (ء) dalam satu kata seperti جَاءَ, panjang bacaannya ialah ....",
        "options": [
          {
            "key": "A",
            "text": "1 harakat (Mad Thabi'i)"
          },
          {
            "key": "B",
            "text": "2 harakat (Izhar Halqi)"
          },
          {
            "key": "C",
            "text": "3 harakat (Ikhfa Syafawi)"
          },
          {
            "key": "D",
            "text": "4–5 harakat (Mad Wajib)"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 24,
        "question": "Berdasarkan tabel Qalqalah (ق ط ب ج د), huruf قْ mati asli di tengah kalimat pada lafaz يَقْطَعُونَ dibaca memantul ringan yang disebut ....",
        "options": [
          {
            "key": "A",
            "text": "Qalqalah Kubra"
          },
          {
            "key": "B",
            "text": "Qalqalah Sughra"
          },
          {
            "key": "C",
            "text": "Idgham Mimi"
          },
          {
            "key": "D",
            "text": "Iqlab Syafawi"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 25,
        "question": "Lafaz قُلْ هُوَ اللَّهُ أَحَدٌ apabila diwaqafkan (dihentikan) pada huruf د di akhir ayat, pantulan keras tersebut dinamakan ....",
        "options": [
          {
            "key": "A",
            "text": "Qalqalah Kubra"
          },
          {
            "key": "B",
            "text": "Qalqalah Sughra"
          },
          {
            "key": "C",
            "text": "Izhar Qamariyah"
          },
          {
            "key": "D",
            "text": "Idgham Syamsiyah"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 26,
        "question": "Penulisan huruf-huruf Arab dalam Al-Qur'an selalu dimulai dari arah ....",
        "options": [
          {
            "key": "A",
            "text": "tengah ke pinggir"
          },
          {
            "key": "B",
            "text": "kiri ke kanan"
          },
          {
            "key": "C",
            "text": "kanan ke kiri"
          },
          {
            "key": "D",
            "text": "atas ke bawah"
          }
        ],
        "correctKey": "C"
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
            "text": "ا د ذ ر ز و"
          },
          {
            "key": "C",
            "text": "س ش ص"
          },
          {
            "key": "D",
            "text": "ك ل م"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 28,
        "question": "Ketika menjumpai tanda waqaf huruf mim kecil (مـ) di atas kata dalam Al-Qur'an, pembaca harus ....",
        "options": [
          {
            "key": "A",
            "text": "dilarang keras berhenti di tempat itu"
          },
          {
            "key": "B",
            "text": "wajib meneruskan tanpa mengambil napas"
          },
          {
            "key": "C",
            "text": "membaca dengung selama enam harakat"
          },
          {
            "key": "D",
            "text": "wajib berhenti sejenak (Waqaf Lazim)"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 29,
        "question": "Ketika memperoleh kemenangan atau keberhasilan, Surah An-Nasr ayat 3 memerintahkan kita untuk ....",
        "options": [
          {
            "key": "A",
            "text": "meremehkan usaha kelompok lain yang mengalami kalah"
          },
          {
            "key": "B",
            "text": "menyombongkan kemampuan diri di hadapan teman"
          },
          {
            "key": "C",
            "text": "bertasbih memuji Allah dan memohon ampunan-Nya"
          },
          {
            "key": "D",
            "text": "berpesta pora secara berlebihan sepanjang malam"
          }
        ],
        "correctKey": "C"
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
            "text": "kutub"
          },
          {
            "key": "B",
            "text": "agraris"
          },
          {
            "key": "C",
            "text": "maritim"
          },
          {
            "key": "D",
            "text": "industri berat"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Kabupaten Sidoarjo merupakan salah satu wilayah di Jawa Timur yang memiliki kekayaan alam daratan maupun perairan. Di wilayah pesisir timur Sidoarjo, banyak penduduk bermata pencarian sebagai petambak ikan bandeng dan udang. Hasil tambak tersebut diolah oleh perajin lokal menjadi kerupuk udang dan bandeng asap, lalu disalurkan oleh pedagang ke berbagai toko untuk dibeli masyarakat."
      },
      {
        "number": 2,
        "question": "Kegiatan perajin lokal mengolah udang menjadi kerupuk udang termasuk kegiatan ekonomi ....",
        "options": [
          {
            "key": "A",
            "text": "distribusi"
          },
          {
            "key": "B",
            "text": "konsumsi"
          },
          {
            "key": "C",
            "text": "ekspor impor"
          },
          {
            "key": "D",
            "text": "produksi"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Kabupaten Sidoarjo merupakan salah satu wilayah di Jawa Timur yang memiliki kekayaan alam daratan maupun perairan. Di wilayah pesisir timur Sidoarjo, banyak penduduk bermata pencarian sebagai petambak ikan bandeng dan udang. Hasil tambak tersebut diolah oleh perajin lokal menjadi kerupuk udang dan bandeng asap, lalu disalurkan oleh pedagang ke berbagai toko untuk dibeli masyarakat."
      },
      {
        "number": 3,
        "question": "Pedagang yang menyalurkan kerupuk udang dari perajin ke berbagai toko berperan sebagai ....",
        "options": [
          {
            "key": "A",
            "text": "konsumen"
          },
          {
            "key": "B",
            "text": "distributor"
          },
          {
            "key": "C",
            "text": "pengurai"
          },
          {
            "key": "D",
            "text": "produsen"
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
            "text": "agen"
          },
          {
            "key": "B",
            "text": "produsen"
          },
          {
            "key": "C",
            "text": "konsumen"
          },
          {
            "key": "D",
            "text": "distributor"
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
            "text": "Samudra Pasifik dan Samudra Atlantik"
          },
          {
            "key": "B",
            "text": "Samudra Hindia dan Samudra Pasifik"
          },
          {
            "key": "C",
            "text": "Samudra Hindia dan Samudra Arktik"
          },
          {
            "key": "D",
            "text": "Samudra Atlantik dan Samudra Arktik"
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
            "text": "10° LU – 20° LS dan 90° BT – 140° BT"
          },
          {
            "key": "B",
            "text": "6° LS – 11° LU dan 95° BB – 141° BB"
          },
          {
            "key": "C",
            "text": "6° LU – 11° LS dan 95° BT – 141° BT"
          },
          {
            "key": "D",
            "text": "0° LU – 23° LS dan 100° BT – 150° BT"
          }
        ],
        "correctKey": "C"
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
            "text": "tidak memiliki wilayah perairan laut maupun samudra"
          },
          {
            "key": "C",
            "text": "hanya mengalami satu musim dingin sepanjang tahunnya"
          },
          {
            "key": "D",
            "text": "dilalui khatulistiwa sehingga beriklim tropis dan subur"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 9,
        "question": "Berdasarkan pembagian Garis Wallace dan Weber pada buku IPAS Kelas 5, fauna khas Indonesia Bagian Tengah (Peralihan) adalah ....",
        "options": [
          {
            "key": "A",
            "text": "komodo dan anoa"
          },
          {
            "key": "B",
            "text": "gajah dan harimau"
          },
          {
            "key": "C",
            "text": "cenderawasih dan kasuari"
          },
          {
            "key": "D",
            "text": "orangutan dan badak jawa"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 10,
        "question": "Candi Pari di Porong Sidoarjo dan keris pusaka termasuk warisan budaya benda, sedangkan contoh warisan budaya tak benda Jawa Timur ialah ....",
        "options": [
          {
            "key": "A",
            "text": "arca batu dan prasasti kerajaan"
          },
          {
            "key": "B",
            "text": "Tari Remo dan seni membatik"
          },
          {
            "key": "C",
            "text": "benteng tua dan gapura candi"
          },
          {
            "key": "D",
            "text": "kapak perunggu dan guci keramik"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 11,
        "question": "Perhatikan tabel hasil percobaan IPAS di bawah ini! Pensil di dalam gelas berisi air jernih tampak seolah patah atau bengkok. Hal ini membuktikan sifat cahaya dapat ....",
        "options": [
          {
            "key": "A",
            "text": "diuraikan menjadi pelangi"
          },
          {
            "key": "B",
            "text": "menembus benda berwarna gelap"
          },
          {
            "key": "C",
            "text": "dipantulkan oleh permukaan datar"
          },
          {
            "key": "D",
            "text": "dibiaskan saat beda kerapatan"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 12,
        "question": "Berdasarkan tabel percobaan di kelas, dinding gedung bioskop yang sempit dilapisi karpet peredam untuk mencegah bunyi pantul hampir bersamaan dengan suara asli yang disebut ....",
        "options": [
          {
            "key": "A",
            "text": "resonansi"
          },
          {
            "key": "B",
            "text": "frekuensi"
          },
          {
            "key": "C",
            "text": "gaung"
          },
          {
            "key": "D",
            "text": "gema"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 13,
        "question": "Sesuai tabel percobaan magnet, apabila dua kutub Utara magnet batang didekatkan satu sama lain, kedua ujung magnet tersebut akan saling ....",
        "options": [
          {
            "key": "A",
            "text": "tolak-menolak menjauh"
          },
          {
            "key": "B",
            "text": "tarik-menarik menempel"
          },
          {
            "key": "C",
            "text": "berhenti bergerak diam"
          },
          {
            "key": "D",
            "text": "hilang daya tariknya"
          }
        ],
        "correctKey": "A"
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
            "text": "komunitas"
          },
          {
            "key": "C",
            "text": "simbiosis"
          },
          {
            "key": "D",
            "text": "ekosistem"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 15,
        "question": "Komponen ekosistem yang terdiri atas benda-benda tak hidup seperti air, tanah, udara, dan cahaya matahari disebut komponen ....",
        "options": [
          {
            "key": "A",
            "text": "produsen"
          },
          {
            "key": "B",
            "text": "abiotik"
          },
          {
            "key": "C",
            "text": "konsumen"
          },
          {
            "key": "D",
            "text": "biotik"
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
            "text": "Ekosistem – Komunitas – Populasi – Individu"
          },
          {
            "key": "B",
            "text": "Individu – Populasi – Komunitas – Ekosistem"
          },
          {
            "key": "C",
            "text": "Populasi – Individu – Ekosistem – Komunitas"
          },
          {
            "key": "D",
            "text": "Komunitas – Populasi – Individu – Ekosistem"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 17,
        "question": "Pada rantai makanan di ekosistem sawah: Padi -> Tikus -> Ular -> Elang. Makhluk hidup yang berperan sebagai produsen adalah ....",
        "options": [
          {
            "key": "A",
            "text": "tikus"
          },
          {
            "key": "B",
            "text": "ular"
          },
          {
            "key": "C",
            "text": "elang"
          },
          {
            "key": "D",
            "text": "padi"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 18,
        "question": "Apabila populasi ular di sawah banyak diburu hingga berkurang drastis, dampak yang akan terjadi pada rantai makanan tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "populasi tikus meningkat pesat dan merusak padi"
          },
          {
            "key": "B",
            "text": "populasi burung elang bertambah sangat banyak"
          },
          {
            "key": "C",
            "text": "populasi tikus sawah langsung berkurang drastis"
          },
          {
            "key": "D",
            "text": "hasil panen padi petani meningkat berlipat ganda"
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
            "text": "memangsa hewan karnivora tingkat puncak di hutan"
          },
          {
            "key": "B",
            "text": "memakan tumbuhan hijau di sawah secara langsung"
          },
          {
            "key": "C",
            "text": "menguraikan sisa makhluk hidup menjadi zat hara tanah"
          },
          {
            "key": "D",
            "text": "menghasilkan energi cahaya matahari bagi tumbuhan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 20,
        "question": "Hubungan antara kupu-kupu yang mengisap nektar bunga sekaligus membantu penyerbukan bunga termasuk simbiosis ....",
        "options": [
          {
            "key": "A",
            "text": "komensalisme"
          },
          {
            "key": "B",
            "text": "parasitisme"
          },
          {
            "key": "C",
            "text": "predasi"
          },
          {
            "key": "D",
            "text": "mutualisme"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 21,
        "question": "Tanaman benalu yang menempel pada pohon mangga dan menyerap sari makanan pohon mangga hingga merugikan inangnya merupakan contoh simbiosis ....",
        "options": [
          {
            "key": "A",
            "text": "komensalisme"
          },
          {
            "key": "B",
            "text": "parasitisme"
          },
          {
            "key": "C",
            "text": "netralisme"
          },
          {
            "key": "D",
            "text": "mutualisme"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 22,
        "question": "Upaya yang dapat dilakukan manusia untuk memulihkan hutan yang gundul agar ekosistem kembali seimbang adalah ....",
        "options": [
          {
            "key": "A",
            "text": "reboisasi penanaman kembali"
          },
          {
            "key": "B",
            "text": "pembuangan limbah ke sungai"
          },
          {
            "key": "C",
            "text": "penebangan pohon secara liar"
          },
          {
            "key": "D",
            "text": "pembakaran lahan hutan luas"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 23,
        "question": "Bagian penting di dalam paru-paru manusia yang berfungsi sebagai tempat pertukaran gas oksigen (O₂) dan karbon dioksida (CO₂) adalah ....",
        "options": [
          {
            "key": "A",
            "text": "kerongkongan"
          },
          {
            "key": "B",
            "text": "usus besar"
          },
          {
            "key": "C",
            "text": "alveolus"
          },
          {
            "key": "D",
            "text": "lambung"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 24,
        "question": "Kenampakan alam perairan berupa laut sempit yang berada di antara dua pulau, seperti Selat Madura, disebut ....",
        "options": [
          {
            "key": "A",
            "text": "danau"
          },
          {
            "key": "B",
            "text": "selat"
          },
          {
            "key": "C",
            "text": "rawa"
          },
          {
            "key": "D",
            "text": "teluk"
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
            "text": "infiltrasi"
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
            "text": "evaporasi"
          }
        ],
        "correctKey": "D"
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
            "text": "presipitasi"
          },
          {
            "key": "C",
            "text": "kondensasi"
          },
          {
            "key": "D",
            "text": "transpirasi"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 27,
        "question": "Tahap jatuhnya titik-titik air dari awan ke permukaan bumi sebagai hujan disebut ....",
        "options": [
          {
            "key": "A",
            "text": "presipitasi"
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
            "text": "infiltrasi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 28,
        "question": "Proses meresapnya air hujan ke dalam pori-pori tanah menjadi cadangan air tanah disebut ....",
        "options": [
          {
            "key": "A",
            "text": "presipitasi"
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
            "text": "infiltrasi"
          }
        ],
        "correctKey": "D"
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
            "text": "tidak berwarna jernih, tidak berbau, dan tidak berasa"
          },
          {
            "key": "B",
            "text": "mengandung banyak busa sabun serta limbah cair"
          },
          {
            "key": "C",
            "text": "berwarna kehijauan pekat dan terasa sangat asin"
          },
          {
            "key": "D",
            "text": "keruh, berbau menyengat, dan berwarna kecokelatan"
          }
        ],
        "correctKey": "A"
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
            "text": "lima ribu empat ratus dua puluh delapan sembilan"
          },
          {
            "key": "B",
            "text": "lima puluh empat ribu delapan ratus dua puluh sembilan"
          },
          {
            "key": "C",
            "text": "lima puluh empat ribu dua ratus delapan puluh sembilan"
          },
          {
            "key": "D",
            "text": "lima puluh dua ribu empat ratus delapan puluh sembilan"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Koperasi Sekolah \"Maju Jaya\" mencatat penjualan selama dua bulan. Pada bulan pertama, koperasi memperoleh pendapatan sebesar Rp47.850. Pada bulan kedua, pendapatan koperasi meningkat menjadi Rp54.289. Pengurus koperasi juga memiliki dua jenis pita untuk membungkus kado, yaitu pita merah sepanjang 12 meter dan pita biru sepanjang 18 meter yang akan dipotong menjadi beberapa bagian sama panjang."
      },
      {
        "number": 2,
        "question": "Angka 4 pada bilangan 54.289 menempati nilai tempat ....",
        "options": [
          {
            "key": "A",
            "text": "ribuan"
          },
          {
            "key": "B",
            "text": "ratusan"
          },
          {
            "key": "C",
            "text": "puluhan"
          },
          {
            "key": "D",
            "text": "puluh ribuan"
          }
        ],
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Koperasi Sekolah \"Maju Jaya\" mencatat penjualan selama dua bulan. Pada bulan pertama, koperasi memperoleh pendapatan sebesar Rp47.850. Pada bulan kedua, pendapatan koperasi meningkat menjadi Rp54.289. Pengurus koperasi juga memiliki dua jenis pita untuk membungkus kado, yaitu pita merah sepanjang 12 meter dan pita biru sepanjang 18 meter yang akan dipotong menjadi beberapa bagian sama panjang."
      },
      {
        "number": 3,
        "question": "Jumlah seluruh pendapatan koperasi pada bulan pertama dan bulan kedua adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Rp92.139"
          },
          {
            "key": "B",
            "text": "Rp102.139"
          },
          {
            "key": "C",
            "text": "Rp101.139"
          },
          {
            "key": "D",
            "text": "Rp102.039"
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
            "text": "7.000 + 3.000 + 400 + 60"
          },
          {
            "key": "B",
            "text": "70.000 + 3.000 + 40 + 6"
          },
          {
            "key": "C",
            "text": "70.000 + 300 + 40 + 6"
          },
          {
            "key": "D",
            "text": "70.000 + 3.000 + 400 + 6"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 6,
        "question": "Komposisi bilangan dari 60.000 + 5.000 + 200 + 30 + 1 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "65.231"
          },
          {
            "key": "B",
            "text": "56.231"
          },
          {
            "key": "C",
            "text": "65.321"
          },
          {
            "key": "D",
            "text": "62.531"
          }
        ],
        "correctKey": "A"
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
        "question": "Jarum jam dinding sekolah menunjukkan tepat pukul 03.00. Besar sudut terkecil yang dibentuk oleh kedua jarum jam tersebut ialah ....",
        "options": [
          {
            "key": "A",
            "text": "45° (sudut lancip)"
          },
          {
            "key": "B",
            "text": "120° (sudut tumpul)"
          },
          {
            "key": "C",
            "text": "180° (sudut lurus)"
          },
          {
            "key": "D",
            "text": "90° (sudut siku-siku)"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 9,
        "question": "Ibu membawa uang Rp50.000 untuk berbelanja sayur seharga Rp34.750. Sisa uang kembalian Ibu adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Rp25.250"
          },
          {
            "key": "B",
            "text": "Rp16.250"
          },
          {
            "key": "C",
            "text": "Rp15.250"
          },
          {
            "key": "D",
            "text": "Rp15.750"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 10,
        "question": "Hasil dari 12.500 × 4 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "50.000"
          },
          {
            "key": "B",
            "text": "48.000"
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
        "correctKey": "A"
      },
      {
        "number": 11,
        "question": "Diketahui besar dua sudut pada bangun segitiga ialah 65° dan 45°. Karena jumlah ketiga sudut segitiga 180°, besar sudut ketiganya adalah ....",
        "options": [
          {
            "key": "A",
            "text": "60°"
          },
          {
            "key": "B",
            "text": "80°"
          },
          {
            "key": "C",
            "text": "90°"
          },
          {
            "key": "D",
            "text": "70°"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 12,
        "question": "Kelipatan Persekutuan Terkecil (KPK) dari bilangan 4 dan 6 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "24"
          },
          {
            "key": "B",
            "text": "12"
          },
          {
            "key": "C",
            "text": "8"
          },
          {
            "key": "D",
            "text": "18"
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
            "text": "36"
          },
          {
            "key": "B",
            "text": "48"
          },
          {
            "key": "C",
            "text": "14"
          },
          {
            "key": "D",
            "text": "24"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 15,
        "question": "Ibu memiliki 20 kue bolu dan 30 kue lemper yang akan dimasukkan ke dalam kotak dengan jumlah sama banyak. Jumlah kotak terbanyak yang dapat dibuat Ibu adalah ....",
        "options": [
          {
            "key": "A",
            "text": "10 kotak"
          },
          {
            "key": "B",
            "text": "60 kotak"
          },
          {
            "key": "C",
            "text": "5 kotak"
          },
          {
            "key": "D",
            "text": "15 kotak"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 16,
        "question": "Tanda perbandingan yang tepat untuk pecahan 2/3 ... 3/5 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "<"
          },
          {
            "key": "B",
            "text": "="
          },
          {
            "key": "C",
            "text": ">"
          },
          {
            "key": "D",
            "text": "-"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 17,
        "question": "Urutan pecahan 1/2, 3/4, 2/3 dari yang terkecil hingga terbesar adalah ....",
        "options": [
          {
            "key": "A",
            "text": "2/3, 1/2, 3/4"
          },
          {
            "key": "B",
            "text": "1/2, 3/4, 2/3"
          },
          {
            "key": "C",
            "text": "3/4, 2/3, 1/2"
          },
          {
            "key": "D",
            "text": "1/2, 2/3, 3/4"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 18,
        "question": "Hasil penjumlahan pecahan 2/3 + 1/4 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "3/12"
          },
          {
            "key": "B",
            "text": "11/12"
          },
          {
            "key": "C",
            "text": "3/7"
          },
          {
            "key": "D",
            "text": "8/12"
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
            "text": "1/3"
          },
          {
            "key": "B",
            "text": "4/4"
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
        "correctKey": "A"
      },
      {
        "number": 20,
        "question": "Hasil dari 2 1/2 + 1 1/3 adalah ....",
        "options": [
          {
            "key": "A",
            "text": "3 1/6"
          },
          {
            "key": "B",
            "text": "4 1/6"
          },
          {
            "key": "C",
            "text": "3 5/6"
          },
          {
            "key": "D",
            "text": "3 2/5"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 21,
        "question": "Keliling sebuah segitiga sama sisi yang memiliki panjang sisi 15 cm adalah ....",
        "options": [
          {
            "key": "A",
            "text": "225 cm"
          },
          {
            "key": "B",
            "text": "45 cm"
          },
          {
            "key": "C",
            "text": "30 cm"
          },
          {
            "key": "D",
            "text": "60 cm"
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
            "text": "12 meter"
          },
          {
            "key": "C",
            "text": "18 meter"
          },
          {
            "key": "D",
            "text": "9 meter"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 23,
        "question": "Keliling sebuah persegi panjang yang memiliki panjang 12 cm dan lebar 8 cm adalah ....",
        "options": [
          {
            "key": "A",
            "text": "48 cm"
          },
          {
            "key": "B",
            "text": "96 cm"
          },
          {
            "key": "C",
            "text": "40 cm"
          },
          {
            "key": "D",
            "text": "20 cm"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 24,
        "question": "Perhatikan tabel penjualan buku tulis Koperasi Siswa SD Sidoarjo di bawah ini! Jumlah buku yang terjual mulai hari Senin hingga Rabu adalah ....",
        "options": [
          {
            "key": "A",
            "text": "47 buku"
          },
          {
            "key": "B",
            "text": "52 buku"
          },
          {
            "key": "C",
            "text": "43 buku"
          },
          {
            "key": "D",
            "text": "60 buku"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 25,
        "question": "Sebuah bak mandi mainan berbentuk kubus memiliki panjang rusuk 12 cm. Volume maksimal kubus tersebut ialah ....",
        "options": [
          {
            "key": "A",
            "text": "144 cm³"
          },
          {
            "key": "B",
            "text": "864 cm³"
          },
          {
            "key": "C",
            "text": "1.200 cm³"
          },
          {
            "key": "D",
            "text": "1.728 cm³"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 26,
        "question": "Perhatikan tabel piktogram hasil panen bandeng tambak Sidoarjo di bawah ini! Jika 1 ikon ikan mewakili 10 kg, selisih panen Tambak B dan Tambak C ialah ....",
        "options": [
          {
            "key": "A",
            "text": "20 kg"
          },
          {
            "key": "B",
            "text": "30 kg"
          },
          {
            "key": "C",
            "text": "40 kg"
          },
          {
            "key": "D",
            "text": "60 kg"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 27,
        "question": "Luas sebuah segitiga yang memiliki panjang alas 10 cm dan tinggi 6 cm adalah ....",
        "options": [
          {
            "key": "A",
            "text": "30 cm²"
          },
          {
            "key": "B",
            "text": "120 cm²"
          },
          {
            "key": "C",
            "text": "16 cm²"
          },
          {
            "key": "D",
            "text": "60 cm²"
          }
        ],
        "correctKey": "A"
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
            "text": "96 cm²"
          },
          {
            "key": "C",
            "text": "48 cm²"
          },
          {
            "key": "D",
            "text": "40 cm²"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 29,
        "question": "Sebuah trapesium memiliki panjang sisi sejajar 6 cm dan 10 cm, serta tinggi 5 cm. Luas trapesium tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "80 cm²"
          },
          {
            "key": "B",
            "text": "150 cm²"
          },
          {
            "key": "C",
            "text": "30 cm²"
          },
          {
            "key": "D",
            "text": "40 cm²"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 30,
        "question": "Persegi panjang berukuran 6 cm × 2 cm memiliki keliling yang sama dengan persegi berukuran 4 cm × 4 cm, yaitu 16 cm. Pernyataan yang benar mengenai luas kedua bangun tersebut adalah ....",
        "options": [
          {
            "key": "A",
            "text": "luas kedua bangun datar tersebut tidak dapat dibandingkan"
          },
          {
            "key": "B",
            "text": "luas persegi 16 cm² lebih besar dari persegi panjang 12 cm²"
          },
          {
            "key": "C",
            "text": "luas kedua bangun tersebut sama besar yaitu 16 cm²"
          },
          {
            "key": "D",
            "text": "luas persegi panjang 16 cm² lebih besar dari luas persegi"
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
            "text": "Al-Ba'its"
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
            "text": "Al-Mumit"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Zaid adalah siswa kelas 5 SD yang rajin belajar dan beribadah. Ia mengetahui bahwa Allah Swt. memiliki Asmaulhusna Al-Qayyum dan Al-Qawiyyu. Oleh karena itu, setiap pagi Zaid merapikan tempat tidurnya sendiri dan menyiapkan buku pelajaran tanpa bergantung pada orang tuanya. Saat menghadapi ujian SAS, Zaid belajar dengan sungguh-sungguh, berdoa kepada Allah Swt., lalu menyerahkan hasilnya kepada Allah Swt."
      },
      {
        "number": 2,
        "question": "Arti dari Asmaulhusna Al-Qawiyyu adalah Allah Maha ....",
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
            "text": "Membangkitkan"
          },
          {
            "key": "D",
            "text": "Kuat"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Zaid adalah siswa kelas 5 SD yang rajin belajar dan beribadah. Ia mengetahui bahwa Allah Swt. memiliki Asmaulhusna Al-Qayyum dan Al-Qawiyyu. Oleh karena itu, setiap pagi Zaid merapikan tempat tidurnya sendiri dan menyiapkan buku pelajaran tanpa bergantung pada orang tuanya. Saat menghadapi ujian SAS, Zaid belajar dengan sungguh-sungguh, berdoa kepada Allah Swt., lalu menyerahkan hasilnya kepada Allah Swt."
      },
      {
        "number": 3,
        "question": "Usaha sungguh-sungguh yang dilakukan Zaid dengan belajar giat sebelum ujian dalam Islam disebut ....",
        "options": [
          {
            "key": "A",
            "text": "ikhtiar"
          },
          {
            "key": "B",
            "text": "ria"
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
        "correctKey": "A",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Zaid adalah siswa kelas 5 SD yang rajin belajar dan beribadah. Ia mengetahui bahwa Allah Swt. memiliki Asmaulhusna Al-Qayyum dan Al-Qawiyyu. Oleh karena itu, setiap pagi Zaid merapikan tempat tidurnya sendiri dan menyiapkan buku pelajaran tanpa bergantung pada orang tuanya. Saat menghadapi ujian SAS, Zaid belajar dengan sungguh-sungguh, berdoa kepada Allah Swt., lalu menyerahkan hasilnya kepada Allah Swt."
      },
      {
        "number": 4,
        "question": "Sikap Zaid yang berserah diri sepenuhnya kepada keputusan Allah Swt. setelah berusaha dan berdoa disebut ....",
        "options": [
          {
            "key": "A",
            "text": "putus asa"
          },
          {
            "key": "B",
            "text": "tawakal"
          },
          {
            "key": "C",
            "text": "lalai"
          },
          {
            "key": "D",
            "text": "sombong"
          }
        ],
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Zaid adalah siswa kelas 5 SD yang rajin belajar dan beribadah. Ia mengetahui bahwa Allah Swt. memiliki Asmaulhusna Al-Qayyum dan Al-Qawiyyu. Oleh karena itu, setiap pagi Zaid merapikan tempat tidurnya sendiri dan menyiapkan buku pelajaran tanpa bergantung pada orang tuanya. Saat menghadapi ujian SAS, Zaid belajar dengan sungguh-sungguh, berdoa kepada Allah Swt., lalu menyerahkan hasilnya kepada Allah Swt."
      },
      {
        "number": 5,
        "question": "Surah Al-Ma'un merupakan surah ke-107 dalam Al-Qur'an yang terdiri atas ... ayat.",
        "options": [
          {
            "key": "A",
            "text": "8"
          },
          {
            "key": "B",
            "text": "5"
          },
          {
            "key": "C",
            "text": "6"
          },
          {
            "key": "D",
            "text": "7"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 6,
        "question": "Nama \"Al-Ma'un\" secara bahasa memiliki arti ....",
        "options": [
          {
            "key": "A",
            "text": "Pertolongan yang besar"
          },
          {
            "key": "B",
            "text": "Waktu subuh"
          },
          {
            "key": "C",
            "text": "Barang-barang yang berguna"
          },
          {
            "key": "D",
            "text": "Nikmat yang melimpah"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 7,
        "question": "Bunyi ayat ke-2 Surah Al-Ma'un yang menerangkan tentang orang yang menghardik anak yatim adalah ....",
        "options": [
          {
            "key": "A",
            "text": "فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ"
          },
          {
            "key": "B",
            "text": "وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ"
          },
          {
            "key": "C",
            "text": "فَوَيْلٌ لِلْمُصَلِّينَ"
          },
          {
            "key": "D",
            "text": "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 8,
        "question": "Arti dari ayat ke-5 Surah Al-Ma'un (الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ) adalah ....",
        "options": [
          {
            "key": "A",
            "text": "maka celakalah orang-orang yang melaksanakan salat"
          },
          {
            "key": "B",
            "text": "yaitu orang-orang yang berbuat ria saat amal"
          },
          {
            "key": "C",
            "text": "dan enggan memberikan bantuan kepada sesama"
          },
          {
            "key": "D",
            "text": "yaitu orang-orang yang lalai dalam salatnya"
          }
        ],
        "correctKey": "D"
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
            "text": "yatim piatu"
          },
          {
            "key": "B",
            "text": "yatim"
          },
          {
            "key": "C",
            "text": "asuh"
          },
          {
            "key": "D",
            "text": "piatu"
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
            "text": "puncak gunung dan lautan"
          },
          {
            "key": "B",
            "text": "jarak langit dan bumi"
          },
          {
            "key": "C",
            "text": "arah timur dan arah barat"
          },
          {
            "key": "D",
            "text": "jari telunjuk dan tengah"
          }
        ],
        "correctKey": "D"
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
            "text": "memetik bunga dan merusak taman sekolah bersama"
          },
          {
            "key": "B",
            "text": "bermalas-malasan dan menunda tugas sekolah harian"
          },
          {
            "key": "C",
            "text": "merawat dan menyiram tanaman di halaman rumah"
          },
          {
            "key": "D",
            "text": "membiarkan hewan peliharaan di kandang kelaparan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 14,
        "question": "Peristiwa kematian manusia, bencana gempa bumi, dan gunung meletus dalam akidah Islam merupakan contoh dari ....",
        "options": [
          {
            "key": "A",
            "text": "Yaumul Hisab"
          },
          {
            "key": "B",
            "text": "Kiamat Kubra"
          },
          {
            "key": "C",
            "text": "Yaumul Mizan"
          },
          {
            "key": "D",
            "text": "Kiamat Sughra"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 15,
        "question": "Hari dibangkitkannya seluruh manusia dari alam kubur pada hari kiamat untuk mempertanggungjawabkan amalnya berkaitan dengan Asmaulhusna ....",
        "options": [
          {
            "key": "A",
            "text": "Al-Qawiyyu"
          },
          {
            "key": "B",
            "text": "Al-Ba'its"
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
        "correctKey": "B"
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
            "text": "ditambahkan hartanya berlipat ganda"
          },
          {
            "key": "C",
            "text": "terbebas dari segala ujian"
          },
          {
            "key": "D",
            "text": "mendapat pujian dari malaikat"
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
            "text": "membelakangi arah kiblat dengan sengaja"
          },
          {
            "key": "B",
            "text": "berdoa dengan suara berteriak-teriak kasar"
          },
          {
            "key": "C",
            "text": "mengawali doa dengan basmalah, hamdalah, dan selawat"
          },
          {
            "key": "D",
            "text": "memaksa Allah agar segera mengabulkan keinginan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 18,
        "question": "Hukum melaksanakan puasa sunah bagi umat Islam adalah ....",
        "options": [
          {
            "key": "A",
            "text": "wajib dikerjakan oleh seluruh umat Islam"
          },
          {
            "key": "B",
            "text": "dikerjakan berpahala, ditinggalkan tak berdosa"
          },
          {
            "key": "C",
            "text": "haram dikerjakan pada bulan Syawal maupun Ramadan"
          },
          {
            "key": "D",
            "text": "makruh dikerjakan pada hari Senin dan Kamis"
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
            "text": "tanggal 13, 14, dan 15 bulan Hijriah"
          },
          {
            "key": "B",
            "text": "tanggal 9 dan 10 bulan Muharam Hijriah"
          },
          {
            "key": "C",
            "text": "setiap hari Senin dan hari Kamis rutin"
          },
          {
            "key": "D",
            "text": "Idulfitri, Iduladha, serta Hari Tasyrik"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 20,
        "question": "Rukun haji yang paling utama berupa berdiam diri dan berdoa di Padang Arafah pada tanggal 9 Zulhijah dinamakan ....",
        "options": [
          {
            "key": "A",
            "text": "Tawaf"
          },
          {
            "key": "B",
            "text": "Sa'i"
          },
          {
            "key": "C",
            "text": "Wukuf"
          },
          {
            "key": "D",
            "text": "Ihram"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 21,
        "question": "Keutamaan mengerjakan puasa sunah Syawal selama enam hari setelah Idulfitri adalah mendapatkan pahala seperti ....",
        "options": [
          {
            "key": "A",
            "text": "berpuasa selama satu tahun penuh"
          },
          {
            "key": "B",
            "text": "berpuasa selama satu bulan"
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
        "correctKey": "A"
      },
      {
        "number": 22,
        "question": "Puasa sunah yang dikerjakan setiap tanggal 13, 14, dan 15 pada setiap bulan Hijriah disebut puasa ....",
        "options": [
          {
            "key": "A",
            "text": "Arafah"
          },
          {
            "key": "B",
            "text": "Senin Kamis"
          },
          {
            "key": "C",
            "text": "Tasu'a"
          },
          {
            "key": "D",
            "text": "Ayyamul Bidh"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 23,
        "question": "Puasa sunah yang paling utama dengan cara sehari berpuasa dan sehari berbuka adalah puasa ....",
        "options": [
          {
            "key": "A",
            "text": "Muharam"
          },
          {
            "key": "B",
            "text": "Daud"
          },
          {
            "key": "C",
            "text": "Syawal"
          },
          {
            "key": "D",
            "text": "Asyura"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 24,
        "question": "Peristiwa penaklukan Kota Mekah secara damai oleh Rasulullah saw. dan 10.000 pasukan muslim terjadi pada bulan Ramadan tahun ....",
        "options": [
          {
            "key": "A",
            "text": "8 Hijriah"
          },
          {
            "key": "B",
            "text": "2 Hijriah"
          },
          {
            "key": "C",
            "text": "5 Hijriah"
          },
          {
            "key": "D",
            "text": "10 Hijriah"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 25,
        "question": "Sebab utama terjadinya peristiwa Fathu Makkah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "pasukan Romawi menyerang Kota Mekah"
          },
          {
            "key": "B",
            "text": "habisnya masa berlaku kalender Hijriah"
          },
          {
            "key": "C",
            "text": "kaum kafir Quraisy melanggar Perjanjian Hudaibiyah"
          },
          {
            "key": "D",
            "text": "penduduk Madinah kekurangan bahan makanan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 26,
        "question": "Ketika tetangga yang beragama lain sedang melaksanakan ibadah hari besarnya dengan khidmat, sikap toleransi (tasamuh) yang benar adalah ....",
        "options": [
          {
            "key": "A",
            "text": "ikut merayakan ritual ibadah agamanya di tempat suci"
          },
          {
            "key": "B",
            "text": "menyetel suara musik sangat keras di depan rumahnya"
          },
          {
            "key": "C",
            "text": "mengejek tradisi perayaan agama lain bersama teman"
          },
          {
            "key": "D",
            "text": "menghormati ketenangan ibadahnya tanpa mengganggu"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 27,
        "question": "Kerja bakti membersihkan selokan desa antara warga muslim dan nonmuslim sesama bangsa Indonesia mencerminkan persaudaraan ....",
        "options": [
          {
            "key": "A",
            "text": "Ukhuwah Islamiyah"
          },
          {
            "key": "B",
            "text": "Ukhuwah Wathaniyah"
          },
          {
            "key": "C",
            "text": "Ukhuwah Basyariyah"
          },
          {
            "key": "D",
            "text": "Ukhuwah Nasabiyah"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 28,
        "question": "Ibadah haji terakhir yang dilaksanakan Rasulullah saw. bersama sekitar 100.000 kaum muslimin pada bulan Zulhijah tahun 10 Hijriah disebut ....",
        "options": [
          {
            "key": "A",
            "text": "Haji Ifrad"
          },
          {
            "key": "B",
            "text": "Umrah Ramadan"
          },
          {
            "key": "C",
            "text": "Haji Wada'"
          },
          {
            "key": "D",
            "text": "Haji Tamattu"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 29,
        "question": "Wahyu terakhir yang diturunkan kepada Rasulullah saw. ketika melaksanakan Haji Wada' adalah ....",
        "options": [
          {
            "key": "A",
            "text": "Q.S. Al-Ma'idah ayat 3"
          },
          {
            "key": "B",
            "text": "Q.S. Al-Ikhlas ayat 1–4"
          },
          {
            "key": "C",
            "text": "Q.S. Al-Alaq ayat 1–5"
          },
          {
            "key": "D",
            "text": "Q.S. Al-Fatihah ayat 1–7"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 30,
        "question": "Perhatikan tabel keteladanan sahabat Khulafaur Rasyidin di bawah ini! Khalifah kedua yang tegas memisahkan kebenaran dan kebatilan sehingga digelari Al-Faruq ialah ....",
        "options": [
          {
            "key": "A",
            "text": "Abu Bakar Ash-Shiddiq"
          },
          {
            "key": "B",
            "text": "Umar bin Khattab"
          },
          {
            "key": "C",
            "text": "Utsman bin Affan"
          },
          {
            "key": "D",
            "text": "Ali bin Abi Thalib"
          }
        ],
        "correctKey": "B"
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
            "text": "statis"
          },
          {
            "key": "B",
            "text": "lokomotor"
          },
          {
            "key": "C",
            "text": "nonlokomotor"
          },
          {
            "key": "D",
            "text": "manipulatif"
          }
        ],
        "correctKey": "B",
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
            "text": "ujung jari kaki"
          },
          {
            "key": "C",
            "text": "lutut"
          },
          {
            "key": "D",
            "text": "kaki bagian dalam"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran PJOK hari Kamis, siswa kelas 5 berlatih kombinasi gerak dasar permainan sepak bola. Doni berlari menyusuri ruang kosong di sisi lapangan agar mudah menerima operan dari Riko. Riko menendang bola mendatar menggunakan kaki bagian dalam dengan tenaga sedang menuju Doni. Doni kemudian menghentikan bola menggunakan telapak kakinya sebelum menendang keras ke arah gawang memakai punggung kaki."
      },
      {
        "number": 3,
        "question": "Tindakan Doni mencari ruang kosong di sisi lapangan agar tidak bertabrakan dan mudah menerima bola menunjukkan kemampuan ....",
        "options": [
          {
            "key": "A",
            "text": "kelenturan otot punggung"
          },
          {
            "key": "B",
            "text": "daya tahan jantung"
          },
          {
            "key": "C",
            "text": "kesadaran ruang gerak"
          },
          {
            "key": "D",
            "text": "kekuatan otot lengan"
          }
        ],
        "correctKey": "C",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran PJOK hari Kamis, siswa kelas 5 berlatih kombinasi gerak dasar permainan sepak bola. Doni berlari menyusuri ruang kosong di sisi lapangan agar mudah menerima operan dari Riko. Riko menendang bola mendatar menggunakan kaki bagian dalam dengan tenaga sedang menuju Doni. Doni kemudian menghentikan bola menggunakan telapak kakinya sebelum menendang keras ke arah gawang memakai punggung kaki."
      },
      {
        "number": 4,
        "question": "Untuk menendang bola secara keras ke arah gawang, bagian kaki yang digunakan Doni adalah ....",
        "options": [
          {
            "key": "A",
            "text": "punggung kaki"
          },
          {
            "key": "B",
            "text": "mata kaki"
          },
          {
            "key": "C",
            "text": "telapak kaki"
          },
          {
            "key": "D",
            "text": "kaki bagian luar"
          }
        ],
        "correctKey": "A",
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
            "text": "tubuh diam di tempat tanpa berpindah arah"
          },
          {
            "key": "C",
            "text": "kedua tangan harus selalu dirapatkan ke badan"
          },
          {
            "key": "D",
            "text": "kedua kaki melayang sesaat di udara"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 6,
        "question": "Gerak menolakkan tubuh ke depan atau ke atas menggunakan tumpuan satu kaki terkuat disebut ....",
        "options": [
          {
            "key": "A",
            "text": "berguling"
          },
          {
            "key": "B",
            "text": "melompat"
          },
          {
            "key": "C",
            "text": "merangkak"
          },
          {
            "key": "D",
            "text": "meloncat"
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
            "text": "meluncur"
          },
          {
            "key": "B",
            "text": "meloncat"
          },
          {
            "key": "C",
            "text": "melompat"
          },
          {
            "key": "D",
            "text": "berjalan"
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
            "text": "keseimbangan"
          },
          {
            "key": "D",
            "text": "manipulatif"
          }
        ],
        "correctKey": "D"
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
            "text": "menyusur tanah"
          },
          {
            "key": "C",
            "text": "pantul bawah"
          },
          {
            "key": "D",
            "text": "mendatar"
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
            "text": "satu tangan diletakkan di belakang punggung"
          },
          {
            "key": "B",
            "text": "jari-jari tangan menghadap ke bawah menyentuh tanah"
          },
          {
            "key": "C",
            "text": "jari-jari tangan menghadap ke atas membentuk corong"
          },
          {
            "key": "D",
            "text": "kedua tangan mengepal erat di depan perut"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 11,
        "question": "Bagian kaki yang tepat digunakan untuk menghentikan bola yang menggelinding di tanah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "kepala bagian dahi atau depan"
          },
          {
            "key": "B",
            "text": "dada bagian atas dekat bahu"
          },
          {
            "key": "C",
            "text": "lengan atas atau siku tangan"
          },
          {
            "key": "D",
            "text": "telapak atau kaki bagian dalam"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 12,
        "question": "Sikap posisi tubuh yang benar saat melakukan gerakan meluncur pada aktivitas renang adalah ....",
        "options": [
          {
            "key": "A",
            "text": "kepala mendongak tinggi ke atas sepanjang waktu"
          },
          {
            "key": "B",
            "text": "kedua lengan lurus rapat ke depan mengapit telinga"
          },
          {
            "key": "C",
            "text": "kedua lutut ditekuk rapat ke arah bagian perut"
          },
          {
            "key": "D",
            "text": "kedua lengan direntangkan lebar ke arah samping"
          }
        ],
        "correctKey": "B"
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
            "text": "langsung melompat ke kolam terdalam"
          },
          {
            "key": "C",
            "text": "berlari kencang di pinggir kolam yang licin"
          },
          {
            "key": "D",
            "text": "makan makanan berat hingga kenyang"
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
            "text": "hubungan (relationship awareness)"
          },
          {
            "key": "C",
            "text": "usaha (effort awareness)"
          },
          {
            "key": "D",
            "text": "waktu istirahat"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 15,
        "question": "Saat mengoper bola kepada teman yang berdiri sangat dekat, kesadaran usaha yang tepat adalah menggunakan tenaga ....",
        "options": [
          {
            "key": "A",
            "text": "sangat lambat hingga bola berhenti"
          },
          {
            "key": "B",
            "text": "ringan atau lembut"
          },
          {
            "key": "C",
            "text": "kaku dan terputus-putus"
          },
          {
            "key": "D",
            "text": "sekuat tenaga tanpa kendali"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 16,
        "question": "Kemampuan menyesuaikan gerak tubuh dalam bekerja sama dengan rekan setim, mengantisipasi lawan, dan mengendalikan bola disebut kesadaran ....",
        "options": [
          {
            "key": "A",
            "text": "keseimbangan"
          },
          {
            "key": "B",
            "text": "ruang"
          },
          {
            "key": "C",
            "text": "usaha"
          },
          {
            "key": "D",
            "text": "hubungan"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 17,
        "question": "Contoh penerapan strategi menyerang (offense) dalam permainan invasi seperti sepak bola atau basket adalah ....",
        "options": [
          {
            "key": "A",
            "text": "berkumpul bersama di depan area gawang tim sendiri"
          },
          {
            "key": "B",
            "text": "menendang bola keluar garis lapangan secara berulang"
          },
          {
            "key": "C",
            "text": "menyebar mencari ruang kosong dan mengoper cepat ke depan"
          },
          {
            "key": "D",
            "text": "membiarkan pemain lawan menguasai bola dengan bebas"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 18,
        "question": "Dalam olahraga bela diri pencak silat, sikap dasar menapakkan kedua kaki kuat ke lantai dengan lutut ditekuk untuk menjaga keseimbangan disebut ....",
        "options": [
          {
            "key": "A",
            "text": "sikap kuda-kuda kokoh"
          },
          {
            "key": "B",
            "text": "sikap kayang lentur"
          },
          {
            "key": "C",
            "text": "sikap meluncur lurus"
          },
          {
            "key": "D",
            "text": "sikap melayang tinggi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 19,
        "question": "Saat melakukan senam lantai guling depan di atas matras, setelah telapak tangan menumpu, bagian tubuh yang menyentuh matras dengan dagu menempel dada ialah ....",
        "options": [
          {
            "key": "A",
            "text": "ubun-ubun bagian atas kepala"
          },
          {
            "key": "B",
            "text": "tulang dahi bagian depan muka"
          },
          {
            "key": "C",
            "text": "kedua lutut kaki kanan kiri"
          },
          {
            "key": "D",
            "text": "tengkuk bagian leher belakang"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 20,
        "question": "Permainan sepak bola, bola basket, dan futsal termasuk dalam kategori permainan ....",
        "options": [
          {
            "key": "A",
            "text": "net atau jaring"
          },
          {
            "key": "B",
            "text": "invasi wilayah"
          },
          {
            "key": "C",
            "text": "lapangan pemukul"
          },
          {
            "key": "D",
            "text": "bela diri tradisi"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 21,
        "question": "Permainan bola voli dan bulu tangkis termasuk dalam kategori permainan ....",
        "options": [
          {
            "key": "A",
            "text": "net atau jaring"
          },
          {
            "key": "B",
            "text": "pemukul"
          },
          {
            "key": "C",
            "text": "atletik"
          },
          {
            "key": "D",
            "text": "invasi"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 22,
        "question": "Pengertian modifikasi permainan olahraga di sekolah adalah ....",
        "options": [
          {
            "key": "A",
            "text": "melarang sebagian siswa kelas lima ikut bermain"
          },
          {
            "key": "B",
            "text": "menghapus seluruh aturan keselamatan saat bermain"
          },
          {
            "key": "C",
            "text": "menyesuaikan aturan dan alat agar aman dan mudah"
          },
          {
            "key": "D",
            "text": "mewajibkan siswa memakai peralatan standar atlet berat"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 23,
        "question": "Permainan yang bersifat \"inklusif\" memiliki makna bahwa permainan tersebut ....",
        "options": [
          {
            "key": "A",
            "text": "hanya boleh diikuti oleh siswa yang paling mahir"
          },
          {
            "key": "B",
            "text": "khusus dirancang bagi siswa bertubuh paling tinggi"
          },
          {
            "key": "C",
            "text": "dimainkan secara individu tanpa membutuhkan kerja sama"
          },
          {
            "key": "D",
            "text": "terbuka dan ramah bagi semua kemampuan siswa"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 24,
        "question": "Perhatikan tabel gerakan senam lantai di bawah ini! Gerakan menidurkan punggung lalu mengangkat kedua kaki rapat lurus ke atas sambil ditopang tangan di pinggang disebut ....",
        "options": [
          {
            "key": "A",
            "text": "sikap kapal terbang"
          },
          {
            "key": "B",
            "text": "sikap lilin"
          },
          {
            "key": "C",
            "text": "guling belakang"
          },
          {
            "key": "D",
            "text": "lompat kangkang"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 25,
        "question": "Berdasarkan tabel senam, ciri utama gerak berirama (senam irama) ialah keserasian gerak langkah kaki dan ayunan lengan yang mengikuti ....",
        "options": [
          {
            "key": "A",
            "text": "lemparan bola kasti"
          },
          {
            "key": "B",
            "text": "tiupan peluit penalti"
          },
          {
            "key": "C",
            "text": "ketukan irama atau musik"
          },
          {
            "key": "D",
            "text": "lintasan lompat jauh"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 26,
        "question": "Zat beracun utama di dalam asap rokok yang menyebabkan ketergantungan (kecanduan) serta merusak jaringan paru-paru adalah ....",
        "options": [
          {
            "key": "A",
            "text": "nikotin dan tar"
          },
          {
            "key": "B",
            "text": "oksigen dan air"
          },
          {
            "key": "C",
            "text": "kalsium dan besi"
          },
          {
            "key": "D",
            "text": "vitamin dan serat"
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
            "text": "mulut ketika tubuh berada di dasar kolam"
          },
          {
            "key": "B",
            "text": "mulut ketika kepala berada di atas air"
          },
          {
            "key": "C",
            "text": "hidung ketika meluncur cepat di dasar kolam"
          },
          {
            "key": "D",
            "text": "hidung ketika kepala berada di dalam air"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 28,
        "question": "Gerakan kaki pada renang gaya bebas dilakukan dengan cara ....",
        "options": [
          {
            "key": "A",
            "text": "menekuk kedua lutut tinggi ke atas hingga permukaan air"
          },
          {
            "key": "B",
            "text": "menendang kedua kaki ke samping bersamaan seperti gerakan katak"
          },
          {
            "key": "C",
            "text": "mengayunkan kedua kaki naik-turun bergantian dari pangkal paha"
          },
          {
            "key": "D",
            "text": "merapatkan kedua kaki lurus ke belakang tanpa digerakkan"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 29,
        "question": "Lintasan gerak dalam kesadaran ruang dapat berbentuk lurus, melengkung, maupun ....",
        "options": [
          {
            "key": "A",
            "text": "diam di tempat"
          },
          {
            "key": "B",
            "text": "duduk bersila"
          },
          {
            "key": "C",
            "text": "berbaring"
          },
          {
            "key": "D",
            "text": "zigzag"
          }
        ],
        "correctKey": "D"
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
            "text": "teknik berenang gaya dada"
          },
          {
            "key": "C",
            "text": "kemampuan melempar jarak jauh"
          },
          {
            "key": "D",
            "text": "kekuatan mengangkat beban berat"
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
            "text": "titik hilang"
          },
          {
            "key": "B",
            "text": "lipatan"
          },
          {
            "key": "C",
            "text": "repetisi warna"
          },
          {
            "key": "D",
            "text": "proporsi"
          }
        ],
        "correctKey": "D",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran Seni Rupa, Galih menggambar suasana halaman sekolahnya. Ia menggambar deretan pohon dan pot bunga yang berjajar rapi di sepanjang jalan setapak dengan jarak yang teratur. Galih menggambar ukuran pohon jauh lebih tinggi daripada tanaman bunga di bawahnya agar terlihat wajar. Untuk memberi kesan permukaan kulit batang pohon yang kasar pada kertas gambarnya yang halus, Galih menggunakan teknik arsiran gelap terang."
      },
      {
        "number": 3,
        "question": "Kesan permukaan kulit batang pohon yang tampak kasar pada kertas gambar yang halus disebut tekstur ....",
        "options": [
          {
            "key": "A",
            "text": "padat"
          },
          {
            "key": "B",
            "text": "semu"
          },
          {
            "key": "C",
            "text": "nyata"
          },
          {
            "key": "D",
            "text": "cair"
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
            "text": "bidang datar"
          },
          {
            "key": "B",
            "text": "gelap terang"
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
        "correctKey": "B",
        "passageTitle": "Teks Bacaan untuk Soal Nomor 1–4",
        "passageText": "Pada pelajaran Seni Rupa, Galih menggambar suasana halaman sekolahnya. Ia menggambar deretan pohon dan pot bunga yang berjajar rapi di sepanjang jalan setapak dengan jarak yang teratur. Galih menggambar ukuran pohon jauh lebih tinggi daripada tanaman bunga di bawahnya agar terlihat wajar. Untuk memberi kesan permukaan kulit batang pohon yang kasar pada kertas gambarnya yang halus, Galih menggunakan teknik arsiran gelap terang."
      },
      {
        "number": 5,
        "question": "Unsur seni rupa yang paling kecil dan menjadi awal terbentuknya sebuah gambar adalah ....",
        "options": [
          {
            "key": "A",
            "text": "bidang"
          },
          {
            "key": "B",
            "text": "ruang"
          },
          {
            "key": "C",
            "text": "garis"
          },
          {
            "key": "D",
            "text": "titik (bintik)"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 6,
        "question": "Berikut ini yang bukan termasuk fungsi titik dalam seni rupa adalah ....",
        "options": [
          {
            "key": "A",
            "text": "menghilangkan wujud objek"
          },
          {
            "key": "B",
            "text": "memberi tekstur permukaan"
          },
          {
            "key": "C",
            "text": "membentuk garis gambar"
          },
          {
            "key": "D",
            "text": "membuat pola dan hiasan"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 7,
        "question": "Gabungan titik-titik yang memanjang dan memiliki arah tertentu disebut ....",
        "options": [
          {
            "key": "A",
            "text": "warna"
          },
          {
            "key": "B",
            "text": "tekstur"
          },
          {
            "key": "C",
            "text": "garis"
          },
          {
            "key": "D",
            "text": "volume"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 8,
        "question": "Pertemuan beberapa garis yang membentuk permukaan datar dua dimensi seperti segitiga, persegi, dan lingkaran disebut ....",
        "options": [
          {
            "key": "A",
            "text": "titik"
          },
          {
            "key": "B",
            "text": "gelap terang"
          },
          {
            "key": "C",
            "text": "bentuk"
          },
          {
            "key": "D",
            "text": "bidang"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 9,
        "question": "Wujud benda tiga dimensi yang memiliki volume atau isi seperti kubus, bola, dan tabung disebut ....",
        "options": [
          {
            "key": "A",
            "text": "bintik"
          },
          {
            "key": "B",
            "text": "bentuk"
          },
          {
            "key": "C",
            "text": "bidang"
          },
          {
            "key": "D",
            "text": "garis"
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
            "text": "ungu"
          },
          {
            "key": "B",
            "text": "biru tua"
          },
          {
            "key": "C",
            "text": "oranye"
          },
          {
            "key": "D",
            "text": "hijau"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 12,
        "question": "Nilai raba permukaan suatu benda baik halus, kasar, licin, maupun berbulu disebut ....",
        "options": [
          {
            "key": "A",
            "text": "komposisi"
          },
          {
            "key": "B",
            "text": "tekstur"
          },
          {
            "key": "C",
            "text": "irama"
          },
          {
            "key": "D",
            "text": "proporsi"
          }
        ],
        "correctKey": "B"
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
            "text": "bayangan"
          },
          {
            "key": "C",
            "text": "maya"
          },
          {
            "key": "D",
            "text": "nyata"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 14,
        "question": "Prinsip seni rupa yang mengatur keterpaduan seluruh unsur sehingga saling melengkapi dan tidak terpisah-pisah disebut ....",
        "options": [
          {
            "key": "A",
            "text": "ritme (rhythm)"
          },
          {
            "key": "B",
            "text": "gradasi"
          },
          {
            "key": "C",
            "text": "kesatuan (unity)"
          },
          {
            "key": "D",
            "text": "penekanan (emphasis)"
          }
        ],
        "correctKey": "C"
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
            "text": "pengulangan murni"
          },
          {
            "key": "C",
            "text": "keseimbangan simetris"
          },
          {
            "key": "D",
            "text": "kesatuan"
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
            "text": "proporsi"
          },
          {
            "key": "B",
            "text": "gelap terang"
          },
          {
            "key": "C",
            "text": "tekstur nyata"
          },
          {
            "key": "D",
            "text": "ritme (irama)"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 17,
        "question": "Berikut ini yang merupakan contoh penerapan prinsip ritme di lingkungan sekitar adalah ....",
        "options": [
          {
            "key": "A",
            "text": "tumpukan sampah yang berserakan tidak beraturan"
          },
          {
            "key": "B",
            "text": "susunan jendela yang berjajar teratur pada gedung sekolah"
          },
          {
            "key": "C",
            "text": "selembar kertas putih polos tanpa gambar"
          },
          {
            "key": "D",
            "text": "sebuah batu tunggal di tengah lapangan luas"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 18,
        "question": "Jenis ritme yang mengulang bentuk, ukuran, dan warna yang sama persis secara teratur seperti barisan tiang pagar disebut ritme ....",
        "options": [
          {
            "key": "A",
            "text": "repetitif berulang"
          },
          {
            "key": "B",
            "text": "acak tidak beraturan"
          },
          {
            "key": "C",
            "text": "alternatif selang-seling"
          },
          {
            "key": "D",
            "text": "progresif bertingkat"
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
            "text": "progresif"
          },
          {
            "key": "C",
            "text": "alternatif"
          },
          {
            "key": "D",
            "text": "sentral"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 20,
        "question": "Pengulangan unsur gambar yang disertai perubahan ukuran atau warna secara bertahap dari kecil ke besar disebut ritme ....",
        "options": [
          {
            "key": "A",
            "text": "alternatif"
          },
          {
            "key": "B",
            "text": "simetris"
          },
          {
            "key": "C",
            "text": "repetitif"
          },
          {
            "key": "D",
            "text": "progresif"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 21,
        "question": "Perbandingan ukuran antara satu bagian dengan bagian lainnya pada sebuah gambar agar terlihat pas, wajar, dan serasi disebut ....",
        "options": [
          {
            "key": "A",
            "text": "gradasi"
          },
          {
            "key": "B",
            "text": "proporsi"
          },
          {
            "key": "C",
            "text": "komposisi"
          },
          {
            "key": "D",
            "text": "tekstur"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 22,
        "question": "Gambar sosok manusia akan terlihat janggal dan tidak proporsional apabila ....",
        "options": [
          {
            "key": "A",
            "text": "ukuran lengan seimbang dengan panjang keseluruhan tubuhnya"
          },
          {
            "key": "B",
            "text": "ukuran sepatu yang dipakai sesuai dengan ukuran kakinya"
          },
          {
            "key": "C",
            "text": "ukuran kepala digambar jauh lebih besar dari badannya"
          },
          {
            "key": "D",
            "text": "ukuran mata kanan dan kiri digambar sama besar seimbang"
          }
        ],
        "correctKey": "C"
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
            "text": "Warna Tersier"
          },
          {
            "key": "C",
            "text": "Bidang Datar"
          },
          {
            "key": "D",
            "text": "Garis Cakrawala"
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
            "text": "arsiran"
          },
          {
            "key": "B",
            "text": "komposisi"
          },
          {
            "key": "C",
            "text": "proporsi"
          },
          {
            "key": "D",
            "text": "tekstur"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 25,
        "question": "Komposisi tata letak yang menempatkan objek di sisi kiri dan kanan sama persis bentuk, ukuran, dan jaraknya seperti cermin disebut komposisi ....",
        "options": [
          {
            "key": "A",
            "text": "asimetris"
          },
          {
            "key": "B",
            "text": "sentral"
          },
          {
            "key": "C",
            "text": "simetris"
          },
          {
            "key": "D",
            "text": "diagonal"
          }
        ],
        "correctKey": "C"
      },
      {
        "number": 26,
        "question": "Perhatikan tabel kerajinan anyaman di bawah ini! Helai bilah bambu atau daun pandan pada anyaman yang dipasang arah vertikal (tegak lurus) disebut ....",
        "options": [
          {
            "key": "A",
            "text": "pakan"
          },
          {
            "key": "B",
            "text": "simpul"
          },
          {
            "key": "C",
            "text": "arsir"
          },
          {
            "key": "D",
            "text": "lungsi"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 27,
        "question": "Karya seni kerajinan tangan berbentuk gantungan pot dan gelang yang dibuat dari teknik merangkai simpul tali-temali disebut ....",
        "options": [
          {
            "key": "A",
            "text": "makrame"
          },
          {
            "key": "B",
            "text": "kolase"
          },
          {
            "key": "C",
            "text": "montase"
          },
          {
            "key": "D",
            "text": "mozaik"
          }
        ],
        "correctKey": "A"
      },
      {
        "number": 28,
        "question": "Berdasarkan tabel makrame, simpul dasar pembuka yang wajib dibuat pertama kali pada kayu atau cincin penggantung tali disebut simpul ....",
        "options": [
          {
            "key": "A",
            "text": "rantai"
          },
          {
            "key": "B",
            "text": "kepala"
          },
          {
            "key": "C",
            "text": "ganda"
          },
          {
            "key": "D",
            "text": "tunggal"
          }
        ],
        "correctKey": "B"
      },
      {
        "number": 29,
        "question": "Pembuatan sketsa awal pada kertas gambar sebaiknya menggunakan pensil dengan goresan ....",
        "options": [
          {
            "key": "A",
            "text": "berwarna merah terang dengan spidol permanen tebal"
          },
          {
            "key": "B",
            "text": "tidak beraturan hingga keluar dari batas tepi kertas"
          },
          {
            "key": "C",
            "text": "sangat tebal dan ditekan kuat hingga kertasnya robek"
          },
          {
            "key": "D",
            "text": "tipis agar mudah dihapus saat memperbaiki proporsi"
          }
        ],
        "correctKey": "D"
      },
      {
        "number": 30,
        "question": "Siti mengolah botol plastik bekas air mineral menjadi pot bunga gantung untuk menghias taman kelas. Kegiatan tersebut menerapkan prinsip ....",
        "options": [
          {
            "key": "A",
            "text": "reduce (membeli kemasan baru)"
          },
          {
            "key": "B",
            "text": "burning (membakar sampah)"
          },
          {
            "key": "C",
            "text": "recycle (mendaur ulang benda)"
          },
          {
            "key": "D",
            "text": "throwing (membuang ke sungai)"
          }
        ],
        "correctKey": "C"
      }
    ]
  },
  ...EXTRA_SUBJECTS,
];

export function getSubjectById(id: string): ExamSubject | undefined {
  return SUBJECTS.find((s) => s.id === id);
}
