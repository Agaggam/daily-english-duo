// Daily English Duo — Curriculum Database (American English)
// Strictly validated: 0 duplicate vocabulary words and 0 duplicate daily sentences across all days.
// Extensible to Day 100+ via Settings -> Curriculum Manager or by appending day objects below.

const LEVELS = [
  { id: 'Beginner', label: 'Beginner', minEvalScore: 0, desc: 'Kosakata dasar, kalimat sederhana, sapaan, perkenalan, dan percakapan sehari-hari.' },
  { id: 'Elementary', label: 'Elementary', minEvalScore: 75, desc: 'Percakapan lebih beragam, penyusunan kalimat, Simple Present/Past/Future, tanya jawab.' },
  { id: 'Intermediate', label: 'Intermediate', minEvalScore: 78, desc: 'Percakapan lebih kompleks, grammar mendalam, mengungkapkan pendapat, memahami konteks.' },
  { id: 'Upper Intermediate', label: 'Upper Intermediate', minEvalScore: 82, desc: 'Komunikasi natural, percakapan spontan, kosakata luas, ekspresi native speaker.' }
];

const SRS_INTERVALS = [1, 3, 7, 14, 30];

const BASE_CURRICULUM = [
  {
    "day": 1,
    "theme": "Basic Everyday Words",
    "themeId": "Kata-Kata Dasar Sehari-hari",
    "recommendedLevel": "Beginner",
    "summary": "Kosakata inti yang paling sering dipakai dalam percakapan harian di Amerika Serikat.",
    "vocab": [
      {
        "word": "need",
        "meaning": "butuh / perlu",
        "pron": "nid",
        "example": "I need some water right now.",
        "translation": "Saya butuh air sekarang juga."
      },
      {
        "word": "want",
        "meaning": "ingin / mau",
        "pron": "want",
        "example": "Do you want to go with us?",
        "translation": "Apakah kamu mau pergi bersama kami?"
      },
      {
        "word": "know",
        "meaning": "tahu / mengenal",
        "pron": "nou",
        "example": "I don't know his phone number.",
        "translation": "Saya tidak tahu nomor teleponnya."
      },
      {
        "word": "think",
        "meaning": "berpikir / menurutku",
        "pron": "thingk",
        "example": "I think this place is really nice.",
        "translation": "Menurutku tempat ini sangat bagus."
      },
      {
        "word": "help",
        "meaning": "membantu / bantuan",
        "pron": "help",
        "example": "Can you help me carry this box?",
        "translation": "Bisakah kamu membantuku mengangkat kotak ini?"
      },
      {
        "word": "ready",
        "meaning": "siap",
        "pron": "RE-di",
        "example": "Are you ready to leave?",
        "translation": "Apakah kamu sudah siap berangkat?"
      },
      {
        "word": "sure",
        "meaning": "yakin / tentu saja",
        "pron": "syur",
        "example": "Sure, I can do that for you.",
        "translation": "Tentu saja, saya bisa melakukannya untukmu."
      },
      {
        "word": "wait",
        "meaning": "menunggu",
        "pron": "weit",
        "example": "Please wait a second outside.",
        "translation": "Tolong tunggu sebentar di luar."
      },
      {
        "word": "again",
        "meaning": "lagi",
        "pron": "uh-GEN",
        "example": "Could you say that again, please?",
        "translation": "Bisakah kamu mengatakannya lagi?"
      },
      {
        "word": "maybe",
        "meaning": "mungkin",
        "pron": "MEI-bi",
        "example": "Maybe we can meet tomorrow afternoon.",
        "translation": "Mungkin kita bisa bertemu besok sore."
      },
      {
        "word": "right",
        "meaning": "benar / kanan / langsung",
        "pron": "rait",
        "example": "You're right about the schedule.",
        "translation": "Kamu benar tentang jadwalnya."
      },
      {
        "word": "better",
        "meaning": "lebih baik",
        "pron": "BE-ter",
        "example": "This coffee tastes much better.",
        "translation": "Kopi ini rasanya jauh lebih enak."
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "I ___ a glass of cold water, please.",
        "options": [
          "need",
          "needs",
          "needing",
          "needed"
        ],
        "answer": "need",
        "explanation": "Subjek 'I' menggunakan kata kerja bentuk dasar (verb 1) tanpa akhiran -s pada Simple Present."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'She don't know the answer.'",
        "options": [
          "She doesn't know the answer.",
          "She don't knows the answer.",
          "She isn't know the answer.",
          "She not know the answer."
        ],
        "answer": "She doesn't know the answer.",
        "explanation": "Untuk subjek tunggal 'she/he/it' dalam kalimat negatif Simple Present, gunakan 'doesn't' diikuti verb 1."
      },
      {
        "type": "order",
        "prompt": "Susun kata menjadi kalimat yang benar:",
        "words": [
          "you",
          "Are",
          "to",
          "ready",
          "go?"
        ],
        "answer": "Are you ready to go?",
        "explanation": "Kalimat tanya dengan kata sifat 'ready' diawali 'Are + subjek + ready + to + verb 1?'."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Saya butuh bantuanmu sekarang.",
        "answer": "I need your help right now.",
        "keywords": [
          "need",
          "help"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Maybe we can try again tomorrow.",
        "answer": "Mungkin kita bisa mencoba lagi besok.",
        "keywords": [
          "mungkin",
          "lagi",
          "besok"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Temanmu bertanya apakah kamu siap berangkat. Jawab dengan yakin bahwa kamu sudah siap.",
        "sample": "Sure, I'm ready right now!",
        "keywords": [
          "ready",
          "sure"
        ]
      }
    ],
    "conversation": {
      "title": "Checking Before Leaving",
      "context": "Orang 1 dan Orang 2 bersiap pergi keluar rumah.",
      "turns": [
        {
          "speaker": 1,
          "line": "Hey, are you ready to go?",
          "hint": "Jawab apakah kamu sudah siap atau butuh waktu sebentar.",
          "choices": [
            "Sure, I'm ready right now!",
            "Wait a second, I need my keys.",
            "Maybe we should wait five minutes."
          ]
        },
        {
          "speaker": 2,
          "line": "Wait a second, I think I forgot my wallet. Can you help me look for it?",
          "hint": "Tawarkan bantuan dengan sopan.",
          "choices": [
            "Sure, I can help you look!",
            "I think it's on the table.",
            "No problem, I'll wait here."
          ]
        },
        {
          "speaker": 1,
          "line": "Oh, there it is! You're right, it was on the table.",
          "hint": "Tutup percakapan dan ajak berangkat.",
          "choices": [
            "Great! Let's go now.",
            "Better late than never, let's head out!",
            "Awesome, are you ready now?"
          ]
        }
      ]
    }
  },
  {
    "day": 2,
    "theme": "Greetings and Introductions",
    "themeId": "Sapaan dan Perkenalan",
    "recommendedLevel": "Beginner",
    "summary": "Cara menyapa, memperkenalkan diri, dan menanyakan kabar secara natural seperti native speaker Amerika.",
    "vocab": [
      {
        "word": "greet",
        "meaning": "menyapa",
        "pron": "grit",
        "example": "Always greet people with a warm smile.",
        "translation": "Selalu sapa orang dengan senyuman hangat."
      },
      {
        "word": "introduce",
        "meaning": "memperkenalkan",
        "pron": "in-truh-DUS",
        "example": "Let me introduce my friend to you.",
        "translation": "Izinkan saya memperkenalkan temanku padamu."
      },
      {
        "word": "name",
        "meaning": "nama",
        "pron": "neim",
        "example": "What's your first name?",
        "translation": "Siapa nama depanmu?"
      },
      {
        "word": "meet",
        "meaning": "bertemu",
        "pron": "mit",
        "example": "It's really nice to meet you.",
        "translation": "Senang sekali bisa bertemu denganmu."
      },
      {
        "word": "from",
        "meaning": "berasal dari",
        "pron": "fram",
        "example": "Where are you from originally?",
        "translation": "Kamu aslinya berasal dari mana?"
      },
      {
        "word": "live",
        "meaning": "tinggal",
        "pron": "liv",
        "example": "I live in Malang with my family.",
        "translation": "Saya tinggal di Malang bersama keluargaku."
      },
      {
        "word": "doing",
        "meaning": "kabar / sedang melakukan",
        "pron": "DU-ing",
        "example": "Hey, how are you doing today?",
        "translation": "Hai, bagaimana kabarmu hari ini?"
      },
      {
        "word": "glad",
        "meaning": "senang / lega",
        "pron": "gled",
        "example": "I'm so glad you could make it.",
        "translation": "Saya sangat senang kamu bisa datang."
      },
      {
        "word": "call",
        "meaning": "memanggil / menelepon",
        "pron": "kol",
        "example": "You can just call me Alex.",
        "translation": "Kamu bisa memanggilku Alex saja."
      },
      {
        "word": "welcome",
        "meaning": "selamat datang / sama-sama",
        "pron": "WEL-kam",
        "example": "Welcome to our study group!",
        "translation": "Selamat datang di kelompok belajar kami!"
      },
      {
        "word": "later",
        "meaning": "nanti",
        "pron": "LEI-ter",
        "example": "Catch you later this evening!",
        "translation": "Sampai ketemu nanti malam!"
      }
    ],
    "sentences": {
      "title": "Natural American Greetings",
      "items": [
        {
          "en": "How's it going?",
          "id": "Gimana kabarnya?",
          "usage": "Sapaan santai pengganti 'How are you?' yang jauh lebih sering dipakai di AS.",
          "context": "Saat bertemu teman, rekan kerja, atau kenalan baru.",
          "pron": "hauz it GOU-ing"
        },
        {
          "en": "Pretty good, how about you?",
          "id": "Baik banget, kalau kamu gimana?",
          "usage": "Jawaban standar yang natural saat ditanya kabar, lalu langsung menanyakan balik.",
          "context": "Membalas sapaan santai sehari-hari.",
          "pron": "PRI-ti gud, hau uh-BAUT yu"
        },
        {
          "en": "Nice to finally meet you in person.",
          "id": "Senang akhirnya bisa ketemu langsung.",
          "usage": "Dipakai saat bertemu langsung dengan orang yang sebelumnya hanya dikenal lewat chat atau online.",
          "context": "Pertemuan pertama secara tatap muka.",
          "pron": "nais tu FAI-nuh-li mit yu in PER-sen"
        },
        {
          "en": "Where are you originally from?",
          "id": "Kamu aslinya berasal dari mana?",
          "usage": "Menanyakan kota atau daerah asal seseorang secara sopan.",
          "context": "Obrolan perkenalan awal.",
          "pron": "wer ar yu uh-RI-ji-nuh-li fram"
        },
        {
          "en": "It was great talking to you. See you around!",
          "id": "Seru banget ngobrol sama kamu. Sampai ketemu lagi!",
          "usage": "Cara sopan dan akrab untuk mengakhiri obrolan singkat.",
          "context": "Berpamitan setelah berkenalan.",
          "pron": "it waz greit TO-king tu yu. si yu uh-RAUND"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "Hey! How's it going? I don't think we've met yet.",
          "id": "Hai! Gimana kabarnya? Kayaknya kita belum kenalan ya."
        },
        {
          "speaker": 2,
          "en": "Pretty good, thanks! I'm new here. You can call me Sam.",
          "id": "Baik banget, makasih! Aku baru di sini. Panggil aja Sam."
        },
        {
          "speaker": 1,
          "en": "Nice to meet you, Sam! Where are you originally from?",
          "id": "Senang kenalan sama kamu, Sam! Aslinya dari mana?"
        },
        {
          "speaker": 2,
          "en": "I'm from Surabaya, but I live here now. How about you?",
          "id": "Aku dari Surabaya, tapi sekarang tinggal di sini. Kalau kamu?"
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "Nice to ___ you! Welcome to the team.",
        "options": [
          "meet",
          "meets",
          "meeting",
          "met"
        ],
        "answer": "meet",
        "explanation": "Setelah 'to' (infinitive), selalu gunakan kata kerja bentuk dasar: 'to meet'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'Where you are from?'",
        "options": [
          "Where are you from?",
          "Where is you from?",
          "Where do you from?",
          "Where are from you?"
        ],
        "answer": "Where are you from?",
        "explanation": "Pada kalimat tanya dengan 'to be', letakkan 'are' sebelum subjek 'you'."
      },
      {
        "type": "order",
        "prompt": "Susun kata menjadi kalimat perkenalan:",
        "words": [
          "can",
          "You",
          "me",
          "call",
          "Dani."
        ],
        "answer": "You can call me Dani.",
        "explanation": "Struktur kalimat: Subjek (You) + modal (can) + verb 1 (call) + objek (me) + nama."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Senang bertemu denganmu, aku tinggal di Malang.",
        "answer": "Nice to meet you, I live in Malang.",
        "keywords": [
          "meet",
          "live"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Let me introduce my best friend to you.",
        "answer": "Izinkan saya memperkenalkan sahabatku padamu.",
        "keywords": [
          "memperkenalkan",
          "teman"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Seseorang berkata 'How's it going?'. Balas dengan ramah dan tanya balik kabarnya.",
        "sample": "Pretty good, thanks! How about you?",
        "keywords": [
          "good",
          "you"
        ]
      }
    ],
    "conversation": {
      "title": "First Time Meeting at a Coffee Shop",
      "context": "Orang 1 dan Orang 2 baru pertama kali berkenalan di acara komunitas.",
      "turns": [
        {
          "speaker": 1,
          "line": "Hi there! How's it going? I'm glad to meet someone new here.",
          "hint": "Sapa balik dan sebutkan namamu.",
          "choices": [
            "Pretty good! Nice to meet you too.",
            "I'm doing great! You can call me Alex.",
            "Hey! Glad to meet you in person."
          ]
        },
        {
          "speaker": 2,
          "line": "Where are you originally from? Do you live nearby?",
          "hint": "Ceritakan asalmu dan tempat tinggalmu sekarang.",
          "choices": [
            "I'm from Malang, and I live near campus.",
            "I grew up nearby, just ten minutes away.",
            "I'm originally from East Java, and I just moved here."
          ]
        },
        {
          "speaker": 1,
          "line": "That's awesome! It was great talking to you. Catch you later!",
          "hint": "Pamit dengan hangat.",
          "choices": [
            "See you around! Have a great day!",
            "Catch you later, nice meeting you!",
            "Same here! Let's chat again soon."
          ]
        }
      ]
    }
  },
  {
    "day": 3,
    "theme": "Daily Activities",
    "themeId": "Aktivitas Sehari-hari",
    "recommendedLevel": "Beginner",
    "summary": "Kosakata penting untuk menceritakan rutinitas harian dari bangun tidur sampai malam.",
    "vocab": [
      {
        "word": "wake up",
        "meaning": "bangun tidur",
        "pron": "weik ap",
        "example": "I usually wake up at six in the morning.",
        "translation": "Saya biasanya bangun tidur jam enam pagi."
      },
      {
        "word": "shower",
        "meaning": "mandi (shower)",
        "pron": "SYAU-er",
        "example": "I take a quick shower before breakfast.",
        "translation": "Saya mandi cepat sebelum sarapan."
      },
      {
        "word": "brush",
        "meaning": "menyikat (gigi/rambut)",
        "pron": "brasy",
        "example": "Don't forget to brush your teeth.",
        "translation": "Jangan lupa menyikat gigimu."
      },
      {
        "word": "commute",
        "meaning": "perjalanan pulang-pergi kerja/kuliah",
        "pron": "kuh-MYUT",
        "example": "My daily commute takes about twenty minutes.",
        "translation": "Perjalanan harianku memakan waktu sekitar dua puluh menit."
      },
      {
        "word": "check",
        "meaning": "memeriksa / mengecek",
        "pron": "cek",
        "example": "I check my messages right after lunch.",
        "translation": "Saya mengecek pesanku tepat setelah makan siang."
      },
      {
        "word": "clean",
        "meaning": "membersihkan / bersih",
        "pron": "klin",
        "example": "We clean the room every weekend.",
        "translation": "Kami membersihkan kamar setiap akhir pekan."
      },
      {
        "word": "cook",
        "meaning": "memasak",
        "pron": "kuk",
        "example": "Do you cook dinner at home?",
        "translation": "Apakah kamu memasak makan malam di rumah?"
      },
      {
        "word": "wash",
        "meaning": "mencuci",
        "pron": "wosy",
        "example": "I'll wash the dishes after we eat.",
        "translation": "Saya akan mencuci piring setelah kita makan."
      },
      {
        "word": "rest",
        "meaning": "beristirahat",
        "pron": "rest",
        "example": "You should rest for a bit.",
        "translation": "Kamu sebaiknya beristirahat sebentar."
      },
      {
        "word": "sleep",
        "meaning": "tidur",
        "pron": "slip",
        "example": "I try to sleep before eleven every night.",
        "translation": "Saya berusaha tidur sebelum jam sebelas setiap malam."
      },
      {
        "word": "routine",
        "meaning": "rutinitas",
        "pron": "ru-TIN",
        "example": "A good morning routine keeps me focused.",
        "translation": "Rutinitas pagi yang baik membuatku tetap fokus."
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "She ___ up at 5:30 AM every weekday.",
        "options": [
          "wakes",
          "wake",
          "waking",
          "woke"
        ],
        "answer": "wakes",
        "explanation": "Untuk kebiasaan rutin dengan subjek 'she', tambahkan akhiran -s pada kata kerja: 'wakes up'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I am usually cook dinner at 7 PM.'",
        "options": [
          "I usually cook dinner at 7 PM.",
          "I am usually cooking dinner at 7 PM.",
          "I usually cooks dinner at 7 PM.",
          "I usually to cook dinner at 7 PM."
        ],
        "answer": "I usually cook dinner at 7 PM.",
        "explanation": "Jangan menggabungkan 'am' dengan verb 1 untuk kebiasaan rutin; cukup 'I usually cook'."
      },
      {
        "type": "order",
        "prompt": "Susun kata menjadi kalimat rutinitas:",
        "words": [
          "dishes",
          "I",
          "the",
          "wash",
          "dinner.",
          "after"
        ],
        "answer": "I wash the dishes after dinner.",
        "explanation": "Subjek (I) + verb (wash) + objek (the dishes) + keterangan waktu (after dinner)."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Saya biasanya bangun tidur jam enam pagi.",
        "answer": "I usually wake up at six in the morning.",
        "keywords": [
          "wake",
          "morning"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "My daily commute takes twenty minutes.",
        "answer": "Perjalanan harianku memakan waktu dua puluh menit.",
        "keywords": [
          "perjalanan",
          "menit"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Ceritakan satu hal yang biasa kamu lakukan sebelum tidur malam.",
        "sample": "I usually brush my teeth and check my phone before I sleep.",
        "keywords": [
          "sleep",
          "before"
        ]
      }
    ],
    "conversation": {
      "title": "Sharing Morning Routines",
      "context": "Orang 1 dan Orang 2 saling bercerita tentang kebiasaan pagi mereka.",
      "turns": [
        {
          "speaker": 1,
          "line": "What time do you usually wake up on weekdays?",
          "hint": "Sebutkan jam bangunmu dan aktivitas pertamamu.",
          "choices": [
            "I usually wake up at six and take a shower.",
            "Around seven, then I brush my teeth right away.",
            "I wake up pretty early so I can cook breakfast."
          ]
        },
        {
          "speaker": 2,
          "line": "How long is your daily commute?",
          "hint": "Jelaskan berapa lama perjalananmu.",
          "choices": [
            "It only takes about fifteen minutes.",
            "My commute is around thirty minutes by motorbike.",
            "I work from home, so I don't commute much."
          ]
        },
        {
          "speaker": 1,
          "line": "Nice! What do you do to rest at night?",
          "hint": "Ceritakan cara istirahatmu di malam hari.",
          "choices": [
            "I clean up a little and sleep early.",
            "I just rest on the couch and watch a video.",
            "I wash the dishes, then read before I sleep."
          ]
        }
      ]
    }
  },
  {
    "day": 4,
    "theme": "Food and Drinks",
    "themeId": "Makanan dan Minuman",
    "recommendedLevel": "Beginner",
    "summary": "Kosakata praktis untuk memesan makanan, menjelaskan rasa, dan makan bersama teman.",
    "vocab": [
      {
        "word": "hungry",
        "meaning": "lapar",
        "pron": "HANG-gri",
        "example": "I'm starving, I'm so hungry right now.",
        "translation": "Saya kelaparan, saya sangat lapar sekarang."
      },
      {
        "word": "thirsty",
        "meaning": "haus",
        "pron": "THERS-ti",
        "example": "Are you thirsty? Let's grab a drink.",
        "translation": "Apakah kamu haus? Yuk beli minuman."
      },
      {
        "word": "order",
        "meaning": "memesan / pesanan",
        "pron": "OR-der",
        "example": "Are we ready to order our food?",
        "translation": "Apakah kita sudah siap memesan makanan?"
      },
      {
        "word": "spicy",
        "meaning": "pedas",
        "pron": "SPAI-si",
        "example": "I love spicy noodles for lunch.",
        "translation": "Saya suka mi pedas untuk makan siang."
      },
      {
        "word": "sweet",
        "meaning": "manis",
        "pron": "swit",
        "example": "This iced tea isn't too sweet.",
        "translation": "Es teh ini tidak terlalu manis."
      },
      {
        "word": "fresh",
        "meaning": "segar",
        "pron": "fresy",
        "example": "The fruit here tastes super fresh.",
        "translation": "Buah di sini rasanya sangat segar."
      },
      {
        "word": "snack",
        "meaning": "camilan",
        "pron": "snek",
        "example": "Let's buy a quick snack for the road.",
        "translation": "Ayo beli camilan cepat untuk di jalan."
      },
      {
        "word": "menu",
        "meaning": "daftar menu",
        "pron": "MEN-yu",
        "example": "Could we look at the menu, please?",
        "translation": "Bolehkah kami melihat menunya?"
      },
      {
        "word": "taste",
        "meaning": "rasa / mencicipi",
        "pron": "teist",
        "example": "Do you want to taste my soup?",
        "translation": "Apakah kamu mau mencicipi supku?"
      },
      {
        "word": "full",
        "meaning": "kenyang / penuh",
        "pron": "ful",
        "example": "That was delicious, I'm completely full.",
        "translation": "Itu enak sekali, saya benar-benar kenyang."
      },
      {
        "word": "bill",
        "meaning": "tagihan / bon",
        "pron": "bil",
        "example": "Excuse me, could we get the bill?",
        "translation": "Permisi, boleh kami minta tagihannya?"
      }
    ],
    "sentences": {
      "title": "Ordering Food Like a Native",
      "items": [
        {
          "en": "Can I get an iced coffee to go?",
          "id": "Boleh saya pesan es kopi untuk dibawa pulang?",
          "usage": "Di Amerika, 'Can I get...' jauh lebih umum dan natural daripada 'I want to buy...'.",
          "context": "Memesan minuman di kafe atau restoran cepat saji.",
          "pron": "ken ai get en aist KO-fi tu gou"
        },
        {
          "en": "What do you recommend on the menu?",
          "id": "Menu apa yang kamu rekomendasikan?",
          "usage": "Pertanyaan sopan kepada pelayan atau teman saat bingung memilih makanan.",
          "context": "Di restoran baru.",
          "pron": "wat du yu re-kuh-MEND on dhe MEN-yu"
        },
        {
          "en": "Could we split the bill?",
          "id": "Boleh kita bayar patungan / pisah tagihan?",
          "usage": "Ungkapan sangat umum saat makan bersama teman dan ingin membagi biaya.",
          "context": "Saat akan membayar di restoran.",
          "pron": "kud wi split dhe bil"
        },
        {
          "en": "This hits the spot!",
          "id": "Ini pas banget / mantap banget!",
          "usage": "Idiom Amerika saat makanan atau minuman terasa sangat memuaskan tepat saat lapar/haus.",
          "context": "Setelah mencicipi makanan yang enak.",
          "pron": "dhis hits dhe spat"
        },
        {
          "en": "I'm stuffed, I can't eat another bite.",
          "id": "Aku kekenyangan banget, udah gak kuat makan sesuap lagi.",
          "usage": "Cara santai mengatakan sangat kenyang selain 'I'm full'.",
          "context": "Selesai makan besar bersama teman.",
          "pron": "aim staft, ai kent it uh-NA-dher bait"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "I'm so hungry! What do you feel like eating?",
          "id": "Aku lapar banget! Kamu lagi pengen makan apa?"
        },
        {
          "speaker": 2,
          "en": "Let's get something spicy. Can we check the menu first?",
          "id": "Yuk makan sesuatu yang pedas. Kita lihat menunya dulu yuk?"
        },
        {
          "speaker": 1,
          "en": "Sure! I'll get the fried rice and an iced tea to go.",
          "id": "Boleh! Aku pesan nasi goreng sama es teh buat dibawa pulang."
        },
        {
          "speaker": 2,
          "en": "Sounds great! Should we split the bill later?",
          "id": "Mantap! Nanti kita bayar patungan ya?"
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "Can I ___ a bottle of water, please?",
        "options": [
          "get",
          "gets",
          "getting",
          "got"
        ],
        "answer": "get",
        "explanation": "Setelah modal 'Can', kata kerja selalu kembali ke bentuk dasar (verb 1): 'Can I get'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I am very thirst today.'",
        "options": [
          "I am very thirsty today.",
          "I have very thirsty today.",
          "I am very thirsting today.",
          "I very thirsty today."
        ],
        "answer": "I am very thirsty today.",
        "explanation": "'Thirsty' adalah kata sifat (haus), sedangkan 'thirst' adalah kata benda (rasa haus)."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat untuk meminta tagihan:",
        "words": [
          "get",
          "we",
          "Could",
          "bill,",
          "the",
          "please?"
        ],
        "answer": "Could we get the bill, please?",
        "explanation": "'Could we get + objek + please?' adalah cara sopan meminta sesuatu di restoran."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Boleh saya pesan es kopi untuk dibawa pulang?",
        "answer": "Can I get an iced coffee to go?",
        "keywords": [
          "iced",
          "coffee",
          "go"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "This spicy soup tastes really fresh.",
        "answer": "Sup pedas ini rasanya sangat segar.",
        "keywords": [
          "pedas",
          "segar"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Kamu sudah sangat kenyang setelah makan malam. Katakan pada temanmu dalam bahasa Inggris.",
        "sample": "That was delicious, I'm completely full!",
        "keywords": [
          "full",
          "stuffed"
        ]
      }
    ],
    "conversation": {
      "title": "Ordering Lunch Together",
      "context": "Orang 1 dan Orang 2 sedang memilih menu makan siang di kafe.",
      "turns": [
        {
          "speaker": 1,
          "line": "Are you hungry? What looks good on the menu?",
          "hint": "Pilih makanan dan sebutkan rasa yang kamu suka.",
          "choices": [
            "I'm super hungry! I want something spicy.",
            "Let's order fresh salad and a snack.",
            "I'm mostly thirsty, can I get an iced tea?"
          ]
        },
        {
          "speaker": 2,
          "line": "Want to taste my noodles? They're not too spicy.",
          "hint": "Respons tawaran temanmu.",
          "choices": [
            "Sure! Wow, this really hits the spot!",
            "Thanks! It tastes super fresh.",
            "Maybe just a little bite, I'm almost full."
          ]
        },
        {
          "speaker": 1,
          "line": "I'm totally full now. Should we ask for the bill?",
          "hint": "Setuju dan ajak membagi tagihan.",
          "choices": [
            "Yeah, let's split the bill.",
            "Sure, excuse me, could we get the bill?",
            "I got this one, you can pay next time!"
          ]
        }
      ]
    }
  },
  {
    "day": 5,
    "theme": "Family and Relationships",
    "themeId": "Keluarga dan Hubungan",
    "recommendedLevel": "Beginner",
    "summary": "Kosakata untuk membicarakan anggota keluarga, sahabat, dan kedekatan hubungan.",
    "vocab": [
      {
        "word": "parents",
        "meaning": "orang tua",
        "pron": "PE-rents",
        "example": "My parents visit me every month.",
        "translation": "Orang tuaku mengunjungiku setiap bulan."
      },
      {
        "word": "sibling",
        "meaning": "saudara kandung",
        "pron": "SIB-ling",
        "example": "Do you have any siblings?",
        "translation": "Apakah kamu punya saudara kandung?"
      },
      {
        "word": "cousin",
        "meaning": "sepupu",
        "pron": "KA-zen",
        "example": "My cousin is getting married next month.",
        "translation": "Sepupuku akan menikah bulan depan."
      },
      {
        "word": "relative",
        "meaning": "kerabat / saudara",
        "pron": "RE-luh-tiv",
        "example": "All our relatives gather for the holiday.",
        "translation": "Semua kerabat kami berkumpul saat hari raya."
      },
      {
        "word": "close",
        "meaning": "dekat / akrab",
        "pron": "klous",
        "example": "I'm really close with my older sister.",
        "translation": "Saya sangat akrab dengan kakak perempuanku."
      },
      {
        "word": "support",
        "meaning": "mendukung / dukungan",
        "pron": "suh-PORT",
        "example": "My family always supports my goals.",
        "translation": "Keluargaku selalu mendukung tujuanku."
      },
      {
        "word": "trust",
        "meaning": "percaya / kepercayaan",
        "pron": "trast",
        "example": "Good friendships are built on trust.",
        "translation": "Persahabatan yang baik dibangun atas kepercayaan."
      },
      {
        "word": "share",
        "meaning": "berbagi",
        "pron": "syer",
        "example": "We share everything with each other.",
        "translation": "Kami berbagi segalanya satu sama lain."
      },
      {
        "word": "care",
        "meaning": "peduli / merawat",
        "pron": "ker",
        "example": "She really cares about her friends.",
        "translation": "Dia sangat peduli pada teman-temannya."
      },
      {
        "word": "partner",
        "meaning": "pasangan / rekan",
        "pron": "PART-ner",
        "example": "Having a study partner makes learning fun.",
        "translation": "Memiliki rekan belajar membuat belajar jadi menyenangkan."
      },
      {
        "word": "visit",
        "meaning": "mengunjungi",
        "pron": "VI-zit",
        "example": "Let's visit our grandparents this Sunday.",
        "translation": "Ayo kunjungi kakek-nenek kita hari Minggu ini."
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "My parents ___ in a small town.",
        "options": [
          "live",
          "lives",
          "living",
          "is live"
        ],
        "answer": "live",
        "explanation": "'My parents' adalah subjek jamak (plural), sehingga kata kerjanya tidak memakai -s."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'She have two younger siblings.'",
        "options": [
          "She has two younger siblings.",
          "She having two younger siblings.",
          "She is have two younger siblings.",
          "She haves two younger siblings."
        ],
        "answer": "She has two younger siblings.",
        "explanation": "Subjek tunggal 'she' menggunakan 'has', bukan 'have'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat tentang hubungan keluarga:",
        "words": [
          "close",
          "really",
          "I'm",
          "my",
          "with",
          "cousin."
        ],
        "answer": "I'm really close with my cousin.",
        "explanation": "Ungkapan 'close with someone' berarti sangat akrab dengan seseorang."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Apakah kamu punya saudara kandung?",
        "answer": "Do you have any siblings?",
        "keywords": [
          "have",
          "siblings"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "My family always supports my goals.",
        "answer": "Keluargaku selalu mendukung tujuanku.",
        "keywords": [
          "keluarga",
          "mendukung"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Ceritakan siapa anggota keluarga yang paling dekat denganmu.",
        "sample": "I'm really close with my parents because they always support me.",
        "keywords": [
          "close",
          "family"
        ]
      }
    ],
    "conversation": {
      "title": "Talking About Family",
      "context": "Orang 1 dan Orang 2 mengobrol santai tentang keluarga masing-masing.",
      "turns": [
        {
          "speaker": 1,
          "line": "Do you have any siblings, or are you an only child?",
          "hint": "Jawab jumlah saudaramu dan kedekatan kalian.",
          "choices": [
            "I have one younger sibling, and we're pretty close.",
            "I have two older brothers who always support me.",
            "I'm an only child, but I'm super close with my cousins."
          ]
        },
        {
          "speaker": 2,
          "line": "How often do you visit your parents or relatives?",
          "hint": "Ceritakan seberapa sering kamu berkunjung.",
          "choices": [
            "I visit them almost every weekend.",
            "We usually gather on holidays and share meals.",
            "I live with my parents, so I see them every day."
          ]
        },
        {
          "speaker": 1,
          "line": "It's great having people who care about you.",
          "hint": "Setuju dan tambahkan komentar hangat.",
          "choices": [
            "Totally! Family support means everything.",
            "Yes, and having a great study partner helps too!",
            "I agree, trust and care make life much better."
          ]
        }
      ]
    }
  },
  {
    "day": 6,
    "theme": "School and Campus",
    "themeId": "Sekolah dan Kampus",
    "recommendedLevel": "Beginner",
    "summary": "Kosakata kampus, kelas, tugas, dan kehidupan mahasiswa sehari-hari.",
    "vocab": [
      {
        "word": "class",
        "meaning": "kelas / mata kuliah",
        "pron": "kles",
        "example": "My morning class starts at eight.",
        "translation": "Kelas pagiku mulai jam delapan."
      },
      {
        "word": "assignment",
        "meaning": "tugas kuliah/sekolah",
        "pron": "uh-SAIN-ment",
        "example": "We have a group assignment due Friday.",
        "translation": "Kami punya tugas kelompok yang tenggatnya hari Jumat."
      },
      {
        "word": "deadline",
        "meaning": "tenggat waktu",
        "pron": "DED-lain",
        "example": "Don't miss the deadline for the report.",
        "translation": "Jangan sampai melewati tenggat waktu laporannya."
      },
      {
        "word": "library",
        "meaning": "perpustakaan",
        "pron": "LAI-bre-ri",
        "example": "Let's study at the campus library.",
        "translation": "Ayo belajar di perpustakaan kampus."
      },
      {
        "word": "notes",
        "meaning": "catatan pelajaran",
        "pron": "nouts",
        "example": "Can I borrow your lecture notes?",
        "translation": "Bolehkah saya meminjam catatan kuliahmu?"
      },
      {
        "word": "exam",
        "meaning": "ujian",
        "pron": "ig-ZEM",
        "example": "I'm preparing for my final exam.",
        "translation": "Saya sedang bersiap untuk ujian akhirku."
      },
      {
        "word": "professor",
        "meaning": "dosen / profesor",
        "pron": "pruh-FE-ser",
        "example": "The professor explained the topic clearly.",
        "translation": "Dosennya menjelaskan topiknya dengan jelas."
      },
      {
        "word": "group",
        "meaning": "kelompok",
        "pron": "grup",
        "example": "Our study group meets every Tuesday.",
        "translation": "Kelompok belajar kami bertemu setiap Selasa."
      },
      {
        "word": "submit",
        "meaning": "mengumpulkan (tugas)",
        "pron": "sub-MIT",
        "example": "Did you submit your essay online?",
        "translation": "Apakah kamu sudah mengumpulkan esaimu secara online?"
      },
      {
        "word": "grade",
        "meaning": "nilai (akademik)",
        "pron": "greid",
        "example": "I got a great grade on the project.",
        "translation": "Saya mendapat nilai bagus di proyek itu."
      },
      {
        "word": "campus",
        "meaning": "kampus",
        "pron": "KEM-pus",
        "example": "The campus is really quiet on Sundays.",
        "translation": "Kampusnya sangat sepi di hari Minggu."
      }
    ],
    "sentences": {
      "title": "Campus & Study Talk",
      "items": [
        {
          "en": "When is the assignment due?",
          "id": "Tugasnya dikumpulkan kapan?",
          "usage": "Kata 'due' sangat sering dipakai native speaker untuk menanyakan tenggat waktu.",
          "context": "Bertanya ke teman sekelas tentang deadline tugas.",
          "pron": "wen iz dhe uh-SAIN-ment du"
        },
        {
          "en": "Let's cram at the library later.",
          "id": "Yuk belajar ngebut di perpus nanti.",
          "usage": "'Cram' adalah kata santai untuk belajar intensif menjelang ujian.",
          "context": "Mengajak teman belajar sebelum ujian.",
          "pron": "lets krem et dhe LAI-bre-ri LEI-ter"
        },
        {
          "en": "Could you share your notes from today's class?",
          "id": "Boleh minta catatan kelas hari ini gak?",
          "usage": "Cara sopan meminta catatan kuliah saat tertinggal materi.",
          "context": "Chat atau bicara dengan teman kelas.",
          "pron": "kud yu syer yor nouts fram tuh-DEIZ kles"
        },
        {
          "en": "I barely passed that exam!",
          "id": "Aku nyaris gak lulus ujian itu!",
          "usage": "'Barely passed' berarti lulus tipis / pas-pasan.",
          "context": "Bercerita setelah hasil ujian keluar.",
          "pron": "ai BER-li pest dhet ig-ZEM"
        },
        {
          "en": "Let's split the work so we finish faster.",
          "id": "Yuk bagi tugas biar lebih cepat selesai.",
          "usage": "Ungkapan praktis saat kerja kelompok.",
          "context": "Diskusi tugas kelompok di kampus.",
          "pron": "lets split dhe werk sou wi FI-nisy FES-ter"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "Hey, when is our group assignment due?",
          "id": "Hei, tugas kelompok kita dikumpulkan kapan ya?"
        },
        {
          "speaker": 2,
          "en": "It's due this Friday at midnight. We should submit it early.",
          "id": "Tenggatnya Jumat ini tengah malam. Kita harus kumpulin lebih awal."
        },
        {
          "speaker": 1,
          "en": "Good idea. Let's meet at the library and split the work.",
          "id": "Ide bagus. Yuk ketemu di perpus terus bagi tugas."
        },
        {
          "speaker": 2,
          "en": "Sounds like a plan! Bring your class notes too.",
          "id": "Oke sip! Bawa catatan kelasmu juga ya."
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "Did you ___ the report before the deadline?",
        "options": [
          "submit",
          "submitted",
          "submitting",
          "submits"
        ],
        "answer": "submit",
        "explanation": "Pada kalimat tanya Simple Past dengan 'Did', kata kerja kembali ke bentuk dasar (verb 1)."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'When the assignment is due?'",
        "options": [
          "When is the assignment due?",
          "When does the assignment due?",
          "When are the assignment due?",
          "When is due the assignment?"
        ],
        "answer": "When is the assignment due?",
        "explanation": "Setelah kata tanya 'When', letakkan 'is' sebelum subjek tunggal 'the assignment'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat ajakan belajar:",
        "words": [
          "study",
          "the",
          "Let's",
          "at",
          "library."
        ],
        "answer": "Let's study at the library.",
        "explanation": "'Let's' selalu diikuti kata kerja dasar (study) lalu keterangan tempat (at the library)."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Tugas kelompoknya dikumpulkan hari Jumat.",
        "answer": "The group assignment is due on Friday.",
        "keywords": [
          "assignment",
          "due"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Could you share your notes from today's class?",
        "answer": "Bisakah kamu membagikan catatan dari kelas hari ini?",
        "keywords": [
          "catatan",
          "kelas"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Ajak temanmu belajar bersama di perpustakaan sebelum ujian.",
        "sample": "Let's study together at the library before the exam.",
        "keywords": [
          "library",
          "exam"
        ]
      }
    ],
    "conversation": {
      "title": "Preparing for a Group Project",
      "context": "Orang 1 dan Orang 2 mengatur strategi menyelesaikan tugas kuliah.",
      "turns": [
        {
          "speaker": 1,
          "line": "Did you check when our assignment is due?",
          "hint": "Beri tahu tenggat waktunya.",
          "choices": [
            "Yeah, the deadline is this Friday.",
            "It's due tomorrow, we need to submit it soon!",
            "The professor moved the deadline to Monday."
          ]
        },
        {
          "speaker": 2,
          "line": "Should we meet at the campus library after class?",
          "hint": "Setuju dan sarankan pembagian kerja.",
          "choices": [
            "Sure! Let's split the work so we finish faster.",
            "Great idea, I'll bring my lecture notes.",
            "Yes, let's get a good grade on this project!"
          ]
        },
        {
          "speaker": 1,
          "line": "Awesome! Once we submit it, let's grab coffee.",
          "hint": "Respons dengan antusias.",
          "choices": [
            "Deal! That sounds like a great reward.",
            "Count me in! I'll need coffee after studying.",
            "Sounds like a plan!"
          ]
        }
      ]
    }
  },
  {
    "day": 7,
    "theme": "Shopping and Money",
    "themeId": "Belanja dan Keuangan",
    "recommendedLevel": "Beginner",
    "summary": "Kosakata penting saat berbelanja, menawar harga, membayar, dan mengatur anggaran.",
    "vocab": [
      {
        "word": "price",
        "meaning": "harga",
        "pron": "prais",
        "example": "The price of that jacket is pretty reasonable.",
        "translation": "Harga jaket itu cukup masuk akal."
      },
      {
        "word": "cheap",
        "meaning": "murah",
        "pron": "cip",
        "example": "We found a cheap spot for lunch.",
        "translation": "Kami menemukan tempat makan siang yang murah."
      },
      {
        "word": "expensive",
        "meaning": "mahal",
        "pron": "ik-SPEN-siv",
        "example": "Those shoes are way too expensive.",
        "translation": "Sepatu itu terlalu mahal."
      },
      {
        "word": "discount",
        "meaning": "diskon / potongan harga",
        "pron": "DIS-kaunt",
        "example": "Is there a student discount available?",
        "translation": "Apakah ada diskon pelajar yang tersedia?"
      },
      {
        "word": "cash",
        "meaning": "uang tunai",
        "pron": "kesy",
        "example": "Do you take cash or only card?",
        "translation": "Apakah menerima tunai atau kartu saja?"
      },
      {
        "word": "receipt",
        "meaning": "struk / kuitansi",
        "pron": "ri-SIT",
        "example": "Keep the receipt in case you need to return it.",
        "translation": "Simpan struknya kalau-kalau perlu mengembalikannya."
      },
      {
        "word": "budget",
        "meaning": "anggaran",
        "pron": "BA-jet",
        "example": "I'm trying to stick to my monthly budget.",
        "translation": "Saya berusaha tetap sesuai anggaran bulananku."
      },
      {
        "word": "save",
        "meaning": "menabung / menghemat",
        "pron": "seiv",
        "example": "We want to save money for a trip.",
        "translation": "Kami ingin menabung untuk jalan-jalan."
      },
      {
        "word": "spend",
        "meaning": "menghabiskan (uang/waktu)",
        "pron": "spend",
        "example": "Don't spend too much on snacks.",
        "translation": "Jangan habiskan terlalu banyak uang untuk camilan."
      },
      {
        "word": "afford",
        "meaning": "mampu membeli",
        "pron": "uh-FORD",
        "example": "I can't afford a new laptop right now.",
        "translation": "Saya belum mampu membeli laptop baru sekarang."
      },
      {
        "word": "size",
        "meaning": "ukuran",
        "pron": "saiz",
        "example": "Do you have this shirt in a medium size?",
        "translation": "Apakah ada kaus ini dalam ukuran M?"
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "How much ___ this jacket cost?",
        "options": [
          "does",
          "do",
          "is",
          "are"
        ],
        "answer": "does",
        "explanation": "Karena ada kata kerja 'cost' dan subjek tunggal 'this jacket', gunakan auxiliary 'does'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I am save money for my trip.'",
        "options": [
          "I am saving money for my trip.",
          "I am saves money for my trip.",
          "I saving money for my trip.",
          "I am saved money for my trip."
        ],
        "answer": "I am saving money for my trip.",
        "explanation": "Pada Present Continuous (sedang berlangsung), setelah 'am' gunakan verb-ing ('saving')."
      },
      {
        "type": "order",
        "prompt": "Susun pertanyaan saat belanja:",
        "words": [
          "you",
          "Do",
          "a",
          "have",
          "discount?",
          "student"
        ],
        "answer": "Do you have a student discount?",
        "explanation": "Kalimat tanya Simple Present: 'Do + subjek + verb 1 + objek?'."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Apakah kalian menerima uang tunai?",
        "answer": "Do you take cash?",
        "keywords": [
          "cash"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "I'm trying to stick to my monthly budget.",
        "answer": "Saya berusaha tetap sesuai anggaran bulananku.",
        "keywords": [
          "anggaran",
          "bulanan"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Kamu melihat jaket bagus tetapi harganya terlalu mahal untuk anggaranmu. Jelaskan ke temanmu.",
        "sample": "I like it, but it's too expensive for my budget right now.",
        "keywords": [
          "expensive",
          "budget"
        ]
      }
    ],
    "conversation": {
      "title": "Shopping at a Clothing Store",
      "context": "Orang 1 dan Orang 2 melihat-lihat pakaian dan membandingkan harga.",
      "turns": [
        {
          "speaker": 1,
          "line": "Hey, what do you think of this jacket? The price isn't bad.",
          "hint": "Berikan pendapat tentang harga atau diskonnya.",
          "choices": [
            "It looks great! Let's check if there's a discount.",
            "It's nice, but a bit expensive for my budget.",
            "Ask if they have it in your size!"
          ]
        },
        {
          "speaker": 2,
          "line": "I'm trying to save money this month, so I shouldn't spend too much.",
          "hint": "Dukung keputusan temanmu untuk berhemat.",
          "choices": [
            "Smart move! Let's look for something cheaper.",
            "Same here, I'm sticking to my budget too.",
            "We can just window shop today."
          ]
        },
        {
          "speaker": 1,
          "line": "Good call! Always remember to keep the receipt if we buy anything.",
          "hint": "Respons santai.",
          "choices": [
            "Definitely! Cash or card?",
            "Right, just in case the size doesn't fit.",
            "Agreed! Let's grab a cheap snack instead."
          ]
        }
      ]
    }
  },
  {
    "day": 8,
    "theme": "Time and Schedules",
    "themeId": "Waktu dan Jadwal",
    "recommendedLevel": "Elementary",
    "summary": "Kosakata untuk mengatur janji, menanyakan jadwal, dan membicarakan ketepatan waktu.",
    "vocab": [
      {
        "word": "schedule",
        "meaning": "jadwal",
        "pron": "SKE-jul",
        "example": "My schedule is pretty packed this week.",
        "translation": "Jadwalku cukup padat minggu ini."
      },
      {
        "word": "early",
        "meaning": "lebih awal / pagi-pagi",
        "pron": "ER-li",
        "example": "Let's arrive ten minutes early.",
        "translation": "Ayo datang sepuluh menit lebih awal."
      },
      {
        "word": "late",
        "meaning": "terlambat / larut",
        "pron": "leit",
        "example": "Sorry I'm running a little late.",
        "translation": "Maaf saya agak terlambat."
      },
      {
        "word": "busy",
        "meaning": "sibuk",
        "pron": "BI-zi",
        "example": "Are you busy this Thursday evening?",
        "translation": "Apakah kamu sibuk Kamis malam ini?"
      },
      {
        "word": "free",
        "meaning": "luang / gratis",
        "pron": "fri",
        "example": "I'm totally free after four o'clock.",
        "translation": "Saya benar-benar luang setelah jam empat."
      },
      {
        "word": "reschedule",
        "meaning": "menjadwalkan ulang",
        "pron": "ri-SKE-jul",
        "example": "Can we reschedule our meeting to tomorrow?",
        "translation": "Bisakah kita menjadwalkan ulang rapat kita ke besok?"
      },
      {
        "word": "remind",
        "meaning": "mengingatkan",
        "pron": "ri-MAIND",
        "example": "Please remind me to send the email.",
        "translation": "Tolong ingatkan saya untuk mengirim emailnya."
      },
      {
        "word": "appointment",
        "meaning": "janji temu",
        "pron": "uh-POINT-ment",
        "example": "I have a dentist appointment at two.",
        "translation": "Saya punya janji dokter gigi jam dua."
      },
      {
        "word": "prompt",
        "meaning": "tepat waktu / cepat",
        "pron": "prampt",
        "example": "Thanks for your prompt reply!",
        "translation": "Terima kasih atas balasan cepatmu!"
      },
      {
        "word": "duration",
        "meaning": "durasi / lamanya waktu",
        "pron": "du-REI-syen",
        "example": "What's the duration of the workshop?",
        "translation": "Berapa durasi lokakaryanya?"
      },
      {
        "word": "weekend",
        "meaning": "akhir pekan",
        "pron": "WIK-end",
        "example": "Do you have any plans for the weekend?",
        "translation": "Apakah kamu punya rencana untuk akhir pekan?"
      }
    ],
    "sentences": {
      "title": "Making & Changing Schedules",
      "items": [
        {
          "en": "Sorry, I'm running a few minutes late.",
          "id": "Maaf, aku agak telat beberapa menit.",
          "usage": "'Running late' adalah ekspresi paling natural di Amerika saat akan datang terlambat.",
          "context": "Mengirim pesan ke teman saat masih di jalan.",
          "pron": "SO-ri, aim RA-ning uh fyu MI-nits leit"
        },
        {
          "en": "Does Tuesday afternoon work for you?",
          "id": "Selasa sore cocok gak buat kamu?",
          "usage": "'Work for you' artinya apakah jadwal tersebut pas/bisa buat kamu.",
          "context": "Menentukan waktu pertemuan atau belajar bersama.",
          "pron": "daz TUZ-dei ef-ter-NUN werk for yu"
        },
        {
          "en": "Let's play it by ear.",
          "id": "Kita lihat situasi nanti aja ya.",
          "usage": "Idiom sangat populer saat belum mau menentukan jadwal kaku.",
          "context": "Merencanakan kegiatan santai akhir pekan.",
          "pron": "lets plei it bai ir"
        },
        {
          "en": "Something came up, can we reschedule?",
          "id": "Ada urusan mendadak, bisa kita atur ulang jadwalnya?",
          "usage": "'Something came up' dipakai untuk menjelaskan ada hal tak terduga dengan sopan.",
          "context": "Menggeser janji temu.",
          "pron": "SAM-thing keim ap, ken wi ri-SKE-jul"
        },
        {
          "en": "I'll pencil you in for Friday at three.",
          "id": "Aku catat dulu jadwal kita Jumat jam tiga ya.",
          "usage": "'Pencil in' berarti mencatat jadwal sementara yang masih bisa disesuaikan.",
          "context": "Menyusun jadwal bareng teman/rekan.",
          "pron": "ail PEN-sel yu in for FRAI-dei et thri"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "Hey, does Thursday afternoon work for our English practice?",
          "id": "Hei, Kamis sore cocok gak buat latihan bahasa Inggris kita?"
        },
        {
          "speaker": 2,
          "en": "Actually, I have an appointment at three. Can we reschedule to Friday?",
          "id": "Sebenarnya aku ada janji jam tiga. Bisa kita geser ke Jumat?"
        },
        {
          "speaker": 1,
          "en": "Friday works! I'm completely free after four.",
          "id": "Jumat bisa! Aku benar-benar luang setelah jam empat."
        },
        {
          "speaker": 2,
          "en": "Awesome, I'll pencil you in for Friday at four thirty.",
          "id": "Mantap, aku catat buat Jumat jam setengah lima ya."
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "Does Saturday morning ___ for you?",
        "options": [
          "work",
          "works",
          "working",
          "worked"
        ],
        "answer": "work",
        "explanation": "Setelah 'Does', kata kerja selalu bentuk dasar (verb 1): 'Does ... work?'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I will remind to you tomorrow.'",
        "options": [
          "I will remind you tomorrow.",
          "I will reminding you tomorrow.",
          "I will reminds you tomorrow.",
          "I will remind for you tomorrow."
        ],
        "answer": "I will remind you tomorrow.",
        "explanation": "Kata kerja 'remind' langsung diikuti objek orang tanpa preposisi 'to': 'remind you'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat permintaan jadwal ulang:",
        "words": [
          "our",
          "Can",
          "reschedule",
          "we",
          "meeting?"
        ],
        "answer": "Can we reschedule our meeting?",
        "explanation": "Modal 'Can' + subjek (we) + verb 1 (reschedule) + objek (our meeting)."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Maaf, saya agak terlambat beberapa menit.",
        "answer": "Sorry, I'm running a few minutes late.",
        "keywords": [
          "running",
          "late"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Does Tuesday afternoon work for you?",
        "answer": "Apakah Selasa sore cocok untukmu?",
        "keywords": [
          "Selasa",
          "cocok"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Ada urusan mendadak sehingga kamu harus menggeser jadwal belajar ke akhir pekan.",
        "sample": "Something came up, can we reschedule our session to the weekend?",
        "keywords": [
          "reschedule",
          "weekend"
        ]
      }
    ],
    "conversation": {
      "title": "Scheduling a Study Session",
      "context": "Orang 1 dan Orang 2 mencocokkan jadwal untuk belajar bersama.",
      "turns": [
        {
          "speaker": 1,
          "line": "Are you free tomorrow evening to practice English?",
          "hint": "Jawab ketersediaan waktumu.",
          "choices": [
            "I'm a bit busy tomorrow, how about Friday?",
            "Yeah, I'm totally free after six!",
            "Let's play it by ear, my schedule is packed."
          ]
        },
        {
          "speaker": 2,
          "line": "Does Saturday at 10 AM work for you instead?",
          "hint": "Konfirmasi apakah jadwal itu cocok.",
          "choices": [
            "Saturday at ten works great for me!",
            "Sure, please remind me on Friday night.",
            "Can we do eleven? I want to sleep in a bit."
          ]
        },
        {
          "speaker": 1,
          "line": "Deal! I'll arrive early so we can start right on time.",
          "hint": "Tutup percakapan dengan semangat.",
          "choices": [
            "Awesome, see you Saturday!",
            "Thanks for being so prompt!",
            "Sounds good, I'll pencil you in."
          ]
        }
      ]
    }
  },
  {
    "day": 9,
    "theme": "Feelings and Emotions",
    "themeId": "Perasaan dan Emosi",
    "recommendedLevel": "Elementary",
    "summary": "Kosakata untuk mengekspresikan suasana hati, rasa syukur, stres, dan empati secara alami.",
    "vocab": [
      {
        "word": "excited",
        "meaning": "bersemangat / antusias",
        "pron": "ik-SAI-tid",
        "example": "I'm so excited about our upcoming trip!",
        "translation": "Saya sangat bersemangat tentang perjalanan kita nanti!"
      },
      {
        "word": "nervous",
        "meaning": "gugup",
        "pron": "NER-vus",
        "example": "I always get nervous before a presentation.",
        "translation": "Saya selalu gugup sebelum presentasi."
      },
      {
        "word": "relieved",
        "meaning": "lega",
        "pron": "ri-LIVD",
        "example": "I felt so relieved when the exam ended.",
        "translation": "Saya merasa sangat lega saat ujiannya selesai."
      },
      {
        "word": "frustrated",
        "meaning": "frustrasi / kesal",
        "pron": "FRAS-trei-tid",
        "example": "He got frustrated with the slow internet.",
        "translation": "Dia kesal dengan internet yang lambat."
      },
      {
        "word": "proud",
        "meaning": "bangga",
        "pron": "praud",
        "example": "You should be proud of your progress.",
        "translation": "Kamu harus bangga dengan perkembanganmu."
      },
      {
        "word": "stressed",
        "meaning": "stres / tertekan",
        "pron": "strest",
        "example": "She's been pretty stressed about work lately.",
        "translation": "Dia akhir-akhir ini cukup stres soal pekerjaan."
      },
      {
        "word": "grateful",
        "meaning": "bersyukur",
        "pron": "GREIT-ful",
        "example": "I'm really grateful for your patience.",
        "translation": "Saya sangat bersyukur atas kesabaranmu."
      },
      {
        "word": "confused",
        "meaning": "bingung",
        "pron": "ken-FYUZD",
        "example": "I'm a little confused about this grammar rule.",
        "translation": "Saya sedikit bingung tentang aturan grammar ini."
      },
      {
        "word": "exhausted",
        "meaning": "sangat lelah",
        "pron": "ig-ZOS-tid",
        "example": "After a long day, I'm completely exhausted.",
        "translation": "Setelah hari yang panjang, saya benar-benar kelelahan."
      },
      {
        "word": "confident",
        "meaning": "percaya diri",
        "pron": "KAN-fi-dent",
        "example": "Practice helps you feel more confident.",
        "translation": "Latihan membantumu merasa lebih percaya diri."
      },
      {
        "word": "cheerful",
        "meaning": "ceria",
        "pron": "CIR-ful",
        "example": "Her cheerful attitude brightens the room.",
        "translation": "Sikap cerianya mencerahkan ruangan."
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "I felt really ___ after finishing the big project.",
        "options": [
          "relieved",
          "relieving",
          "relief",
          "relieve"
        ],
        "answer": "relieved",
        "explanation": "Untuk menjelaskan perasaan seseorang, gunakan kata sifat berakhiran -ed ('relieved', 'excited', 'confused')."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I am very exciting for the concert!'",
        "options": [
          "I am very excited for the concert!",
          "I am very excite for the concert!",
          "I very excited for the concert!",
          "I am exciting very for the concert!"
        ],
        "answer": "I am very excited for the concert!",
        "explanation": "'Excited' menggambarkan perasaan orang, sedangkan 'exciting' menggambarkan hal/acara yang seru."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat dukungan:",
        "words": [
          "be",
          "should",
          "You",
          "your",
          "proud",
          "of",
          "progress."
        ],
        "answer": "You should be proud of your progress.",
        "explanation": "Setelah 'should be', gunakan frasa kata sifat 'proud of + objek'."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Saya sangat bangga dengan perkembanganmu.",
        "answer": "I'm really proud of your progress.",
        "keywords": [
          "proud",
          "progress"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "I always get nervous before a presentation.",
        "answer": "Saya selalu gugup sebelum presentasi.",
        "keywords": [
          "gugup",
          "presentasi"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Temanmu gugup sebelum berbicara bahasa Inggris. Berikan semangat agar ia lebih percaya diri.",
        "sample": "Don't be nervous! You should be proud and confident.",
        "keywords": [
          "nervous",
          "confident"
        ]
      }
    ],
    "conversation": {
      "title": "Checking In on Mood",
      "context": "Orang 1 dan Orang 2 saling menanyakan perasaan setelah hari yang sibuk.",
      "turns": [
        {
          "speaker": 1,
          "line": "How are you feeling today? You look a little exhausted.",
          "hint": "Ungkapkan perasaanmu dengan jujur.",
          "choices": [
            "Yeah, I'm pretty stressed about my tasks.",
            "A bit tired, but relieved that class is over!",
            "Actually, I'm excited to practice English!"
          ]
        },
        {
          "speaker": 2,
          "line": "I get nervous sometimes when I speak English too fast.",
          "hint": "Berikan empati dan dukungan.",
          "choices": [
            "That's totally normal! You're getting more confident.",
            "Don't worry, I'm proud of how far we've come.",
            "I feel confused sometimes too, that's why we practice."
          ]
        },
        {
          "speaker": 1,
          "line": "I'm really grateful we're doing this together.",
          "hint": "Balas rasa syukur temanmu.",
          "choices": [
            "Me too! Having a partner keeps me cheerful.",
            "Same here, we've got this!",
            "Definitely! Let's keep going strong."
          ]
        }
      ]
    }
  },
  {
    "day": 10,
    "theme": "Places and Directions",
    "themeId": "Tempat dan Arah",
    "recommendedLevel": "Elementary",
    "summary": "Kosakata untuk menanyakan lokasi, memberi petunjuk arah, dan mengenali tempat umum.",
    "vocab": [
      {
        "word": "corner",
        "meaning": "sudut / pojokan jalan",
        "pron": "KOR-ner",
        "example": "The bakery is right around the corner.",
        "translation": "Toko rotinya ada tepat di belokan sudut jalan."
      },
      {
        "word": "straight",
        "meaning": "lurus",
        "pron": "streit",
        "example": "Go straight for two blocks.",
        "translation": "Jalan lurus selama dua blok."
      },
      {
        "word": "turn",
        "meaning": "belok",
        "pron": "tern",
        "example": "Turn left at the traffic light.",
        "translation": "Belok kiri di lampu lalu lintas."
      },
      {
        "word": "across",
        "meaning": "di seberang",
        "pron": "uh-KROS",
        "example": "The pharmacy is right across from the bank.",
        "translation": "Apoteknya ada tepat di seberang bank."
      },
      {
        "word": "nearby",
        "meaning": "di dekat sini",
        "pron": "nir-BAI",
        "example": "Is there an ATM nearby?",
        "translation": "Apakah ada ATM di dekat sini?"
      },
      {
        "word": "intersection",
        "meaning": "persimpangan jalan",
        "pron": "in-ter-SEK-syen",
        "example": "Stop carefully at the next intersection.",
        "translation": "Berhenti dengan hati-hati di persimpangan berikutnya."
      },
      {
        "word": "entrance",
        "meaning": "pintu masuk",
        "pron": "EN-trens",
        "example": "Let's meet by the main entrance.",
        "translation": "Ayo bertemu di dekat pintu masuk utama."
      },
      {
        "word": "downtown",
        "meaning": "pusat kota",
        "pron": "daun-TAUN",
        "example": "Downtown gets super crowded on Saturdays.",
        "translation": "Pusat kota jadi sangat ramai di hari Sabtu."
      },
      {
        "word": "neighborhood",
        "meaning": "lingkungan tempat tinggal",
        "pron": "NEI-ber-hud",
        "example": "This is a quiet, friendly neighborhood.",
        "translation": "Ini adalah lingkungan tempat tinggal yang tenang dan ramah."
      },
      {
        "word": "shortcut",
        "meaning": "jalan pintas",
        "pron": "SYORT-kat",
        "example": "I know a shortcut that avoids traffic.",
        "translation": "Saya tahu jalan pintas yang menghindari macet."
      },
      {
        "word": "landmark",
        "meaning": "penanda tempat / ikon kota",
        "pron": "LEND-mark",
        "example": "The town square is a famous landmark here.",
        "translation": "Alun-alun kota adalah penanda terkenal di sini."
      }
    ],
    "sentences": {
      "title": "Asking & Giving Directions",
      "items": [
        {
          "en": "Excuse me, how do I get to the train station?",
          "id": "Permisi, bagaimana cara saya ke stasiun kereta?",
          "usage": "'How do I get to...' adalah cara paling standar menanyakan arah.",
          "context": "Bertanya arah kepada orang di jalan.",
          "pron": "ik-SKYUZ mi, hau du ai get tu dhe trein STEI-syen"
        },
        {
          "en": "It's just a five-minute walk from here.",
          "id": "Cuma jalan kaki lima menit dari sini.",
          "usage": "Memberikan estimasi jarak berdasarkan waktu jalan kaki.",
          "context": "Menjelaskan lokasi tempat yang dekat.",
          "pron": "its jast uh faiv-MI-nit wok fram hir"
        },
        {
          "en": "You can't miss it!",
          "id": "Kamu pasti langsung kelihatan / gak bakal kelewat!",
          "usage": "Ungkapan ramah di akhir petunjuk arah jika bangunannya sangat mencolok.",
          "context": "Menyakinkan orang bahwa tempatnya mudah ditemukan.",
          "pron": "yu kent mis it"
        },
        {
          "en": "Go straight ahead and take a right at the corner.",
          "id": "Jalan lurus terus lalu belok kanan di pojokan.",
          "usage": "'Take a right/left' sering dipakai bergantian dengan 'Turn right/left'.",
          "context": "Memberi petunjuk jalan.",
          "pron": "gou streit uh-HED end teik uh rait et dhe KOR-ner"
        },
        {
          "en": "Is it within walking distance?",
          "id": "Apakah bisa dijangkau dengan jalan kaki?",
          "usage": "Cara alami menanyakan apakah lokasi cukup dekat untuk jalan kaki.",
          "context": "Saat merencanakan perjalanan di kota.",
          "pron": "iz it wi-DHIN WO-king DIS-tens"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "Excuse me, is there a good coffee shop nearby?",
          "id": "Permisi, apakah ada kedai kopi enak di dekat sini?"
        },
        {
          "speaker": 2,
          "en": "Yes! Go straight for one block and turn left at the intersection.",
          "id": "Ada! Jalan lurus satu blok lalu belok kiri di persimpangan."
        },
        {
          "speaker": 1,
          "en": "Got it. Is it within walking distance?",
          "id": "Paham. Bisa dijangkau jalan kaki kan?"
        },
        {
          "speaker": 2,
          "en": "Totally! It's right across from the park—you can't miss it.",
          "id": "Bisa banget! Tepat di seberang taman—pasti langsung kelihatan."
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "The bookstore is right ___ from the library.",
        "options": [
          "across",
          "between",
          "under",
          "through"
        ],
        "answer": "across",
        "explanation": "Pasangan preposisi yang benar untuk 'di seberang' adalah 'across from'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'How I can get to downtown?'",
        "options": [
          "How can I get to downtown?",
          "How can I getting to downtown?",
          "How I get to downtown?",
          "How do can I get to downtown?"
        ],
        "answer": "How can I get to downtown?",
        "explanation": "Dalam kalimat tanya, modal 'can' diletakkan sebelum subjek 'I'."
      },
      {
        "type": "order",
        "prompt": "Susun petunjuk arah:",
        "words": [
          "at",
          "Turn",
          "the",
          "left",
          "corner.",
          "next"
        ],
        "answer": "Turn left at the next corner.",
        "explanation": "Kalimat perintah (imperative) langsung diawali kata kerja dasar: 'Turn left...'."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Jalan lurus lalu belok kiri di persimpangan.",
        "answer": "Go straight and turn left at the intersection.",
        "keywords": [
          "straight",
          "turn",
          "left"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Let's meet by the main entrance.",
        "answer": "Ayo bertemu di dekat pintu masuk utama.",
        "keywords": [
          "pintu masuk",
          "utama"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Beri tahu temanmu bahwa tokonya ada di seberang taman dan sangat mudah ditemukan.",
        "sample": "It's right across from the park, you can't miss it!",
        "keywords": [
          "across",
          "miss"
        ]
      }
    ],
    "conversation": {
      "title": "Finding a New Cafe Downtown",
      "context": "Orang 1 bertanya arah ke kafe baru kepada Orang 2.",
      "turns": [
        {
          "speaker": 1,
          "line": "Hey, how do I get to that new cafe downtown?",
          "hint": "Berikan petunjuk arah sederhana.",
          "choices": [
            "Go straight past the intersection, then turn right.",
            "It's right around the corner from the town square.",
            "Take the shortcut near our neighborhood."
          ]
        },
        {
          "speaker": 2,
          "line": "Is it within walking distance from the main entrance?",
          "hint": "Jawab perkiraan waktu jalan kakinya.",
          "choices": [
            "Yeah, it's just a five-minute walk.",
            "Yes, it's right across from the bank—you can't miss it!",
            "It's a bit far, better to go by motorbike."
          ]
        },
        {
          "speaker": 1,
          "line": "Awesome, thanks! Let's meet by the entrance at four.",
          "hint": "Konfirmasi lokasi pertemuan.",
          "choices": [
            "Sounds good! See you at the main entrance.",
            "Perfect, I'll be there early!",
            "Got it, text me when you're nearby."
          ]
        }
      ]
    }
  },
  {
    "day": 11,
    "theme": "Hobbies and Interests",
    "themeId": "Hobi dan Minat",
    "recommendedLevel": "Elementary",
    "summary": "Kosakata untuk membahas kegemaran, waktu luang, hiburan, dan aktivitas favorit.",
    "vocab": [
      {
        "word": "hobby",
        "meaning": "hobi",
        "pron": "HA-bi",
        "example": "Photography became my favorite hobby.",
        "translation": "Fotografi menjadi hobi favoritku."
      },
      {
        "word": "enjoy",
        "meaning": "menikmati",
        "pron": "in-JOI",
        "example": "I really enjoy listening to podcasts.",
        "translation": "Saya sangat menikmati mendengarkan podcast."
      },
      {
        "word": "binge-watch",
        "meaning": "menonton maraton (serial)",
        "pron": "binj-wocy",
        "example": "We binge-watched that series over the weekend.",
        "translation": "Kami menonton maraton serial itu sepanjang akhir pekan."
      },
      {
        "word": "workout",
        "meaning": "olahraga / latihan fisik",
        "pron": "WERK-aut",
        "example": "A quick morning workout boosts my energy.",
        "translation": "Olahraga pagi singkat meningkatkan energiku."
      },
      {
        "word": "creative",
        "meaning": "kreatif",
        "pron": "kri-EI-tiv",
        "example": "Drawing is a great creative outlet.",
        "translation": "Menggambar adalah saluran kreatif yang bagus."
      },
      {
        "word": "outdoor",
        "meaning": "luar ruangan",
        "pron": "aut-DOR",
        "example": "He prefers outdoor activities like hiking.",
        "translation": "Dia lebih suka aktivitas luar ruangan seperti mendaki."
      },
      {
        "word": "playlist",
        "meaning": "daftar putar lagu",
        "pron": "PLEI-list",
        "example": "Send me your study playlist!",
        "translation": "Kirimkan saya daftar putar lagu belajarmu!"
      },
      {
        "word": "chill",
        "meaning": "santai",
        "pron": "cil",
        "example": "I just want to chill at home tonight.",
        "translation": "Saya cuma ingin santai di rumah malam ini."
      },
      {
        "word": "skill",
        "meaning": "keterampilan / keahlian",
        "pron": "skil",
        "example": "Cooking is a super useful life skill.",
        "translation": "Memasak adalah keterampilan hidup yang sangat berguna."
      },
      {
        "word": "passionate",
        "meaning": "sangat antusias / bersemangat tinggi",
        "pron": "PE-syuh-nit",
        "example": "She's passionate about indie music.",
        "translation": "Dia sangat antusias dengan musik indie."
      },
      {
        "word": "unwind",
        "meaning": "melepas penat / bersantai",
        "pron": "an-WAIND",
        "example": "Reading helps me unwind after work.",
        "translation": "Membaca membantuku melepas penat setelah bekerja."
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "I really enjoy ___ movies in English.",
        "options": [
          "watching",
          "watch",
          "to watch",
          "watched"
        ],
        "answer": "watching",
        "explanation": "Kata kerja 'enjoy' selalu diikuti gerund (verb-ing): 'enjoy watching'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'She is passionate for music.'",
        "options": [
          "She is passionate about music.",
          "She is passionate on music.",
          "She is passionate to music.",
          "She passionate about music."
        ],
        "answer": "She is passionate about music.",
        "explanation": "Pasangan preposisi yang benar adalah 'passionate about'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat tentang melepas penat:",
        "words": [
          "me",
          "Music",
          "helps",
          "after",
          "unwind",
          "class."
        ],
        "answer": "Music helps me unwind after class.",
        "explanation": "Struktur 'help + objek + verb 1': 'helps me unwind'."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Saya sangat menikmati mendengarkan musik untuk melepas penat.",
        "answer": "I really enjoy listening to music to unwind.",
        "keywords": [
          "enjoy",
          "unwind"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "We binge-watched that series over the weekend.",
        "answer": "Kami menonton maraton serial itu sepanjang akhir pekan.",
        "keywords": [
          "maraton",
          "serial"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Ceritakan hobimu di waktu luang dan mengapa kamu menyukainya.",
        "sample": "I enjoy outdoor workouts because they help me unwind.",
        "keywords": [
          "enjoy",
          "hobby"
        ]
      }
    ],
    "conversation": {
      "title": "What Do You Do for Fun?",
      "context": "Orang 1 dan Orang 2 berbagi tentang hobi dan cara melepas penat.",
      "turns": [
        {
          "speaker": 1,
          "line": "What do you usually do to unwind on weekends?",
          "hint": "Sebutkan hobi atau aktivitas santaimu.",
          "choices": [
            "I like to chill and binge-watch a good show.",
            "I enjoy outdoor activities like jogging or hiking.",
            "I make playlists and learn new creative skills."
          ]
        },
        {
          "speaker": 2,
          "line": "That sounds fun! Are you into workouts or mostly indoor hobbies?",
          "hint": "Jelaskan preferensimu.",
          "choices": [
            "A mix of both! Morning workouts keep me energized.",
            "Mostly indoor hobbies like gaming and reading.",
            "I'm passionate about photography, so I go outside a lot."
          ]
        },
        {
          "speaker": 1,
          "line": "We should definitely share our favorite playlists sometime!",
          "hint": "Setuju dengan antusias.",
          "choices": [
            "For sure! I'll send you mine tonight.",
            "Yes! I'm always looking for new songs.",
            "Deal! Let's trade movie recommendations too."
          ]
        }
      ]
    }
  },
  {
    "day": 12,
    "theme": "Travel and Transportation",
    "themeId": "Perjalanan dan Transportasi",
    "recommendedLevel": "Elementary",
    "summary": "Kosakata penting untuk perjalanan, naik transportasi umum, memesan tiket, dan berwisata.",
    "vocab": [
      {
        "word": "ticket",
        "meaning": "tiket",
        "pron": "TI-kit",
        "example": "I booked our train tickets online.",
        "translation": "Saya memesan tiket kereta kita secara online."
      },
      {
        "word": "luggage",
        "meaning": "bagasi / koper",
        "pron": "LA-gij",
        "example": "Try to pack light luggage for the weekend.",
        "translation": "Usahakan bawa bagasi ringan untuk akhir pekan."
      },
      {
        "word": "delay",
        "meaning": "penundaan / terlambat",
        "pron": "di-LEI",
        "example": "Our flight had a two-hour delay.",
        "translation": "Penerbangan kami mengalami penundaan dua jam."
      },
      {
        "word": "board",
        "meaning": "naik (pesawat/kereta/bus)",
        "pron": "bord",
        "example": "We're about to board the train.",
        "translation": "Kami sebentar lagi naik kereta."
      },
      {
        "word": "traffic",
        "meaning": "lalu lintas / macet",
        "pron": "TRE-fik",
        "example": "Traffic gets crazy during rush hour.",
        "translation": "Lalu lintas jadi sangat padat saat jam sibuk."
      },
      {
        "word": "route",
        "meaning": "rute / jalur",
        "pron": "raut / rut",
        "example": "Let's take the scenic route to Batu.",
        "translation": "Ayo ambil rute yang pemandangannya bagus ke Batu."
      },
      {
        "word": "destination",
        "meaning": "tujuan perjalanan",
        "pron": "des-ti-NEI-syen",
        "example": "Bali is a popular vacation destination.",
        "translation": "Bali adalah tujuan liburan yang populer."
      },
      {
        "word": "pack",
        "meaning": "mengemas barang",
        "pron": "pek",
        "example": "Have you started to pack your bag?",
        "translation": "Apakah kamu sudah mulai mengemas tasmu?"
      },
      {
        "word": "itinerary",
        "meaning": "rencana perjalanan",
        "pron": "ai-TI-ne-re-ri",
        "example": "Let's plan a simple itinerary for three days.",
        "translation": "Ayo buat rencana perjalanan sederhana untuk tiga hari."
      },
      {
        "word": "ride",
        "meaning": "tumpangan / naik kendaraan",
        "pron": "raid",
        "example": "Can you give me a ride to the station?",
        "translation": "Bisakah kamu memberiku tumpangan ke stasiun?"
      },
      {
        "word": "depart",
        "meaning": "berangkat",
        "pron": "di-PART",
        "example": "The bus departs promptly at seven.",
        "translation": "Busnya berangkat tepat jam tujuh."
      }
    ],
    "sentences": {
      "title": "Travel & Getting Around",
      "items": [
        {
          "en": "Let's hit the road early to beat the traffic.",
          "id": "Yuk berangkat pagi-pagi biar gak kena macet.",
          "usage": "'Hit the road' = mulai berangkat; 'beat the traffic' = menghindari macet.",
          "context": "Sebelum melakukan perjalanan darat.",
          "pron": "lets hit dhe roud ER-li tu bit dhe TRE-fik"
        },
        {
          "en": "Can you give me a ride to the station?",
          "id": "Bisa anterin aku ke stasiun gak?",
          "usage": "'Give someone a ride' adalah cara paling umum meminta tumpangan di AS.",
          "context": "Meminta tumpangan ke teman atau keluarga.",
          "pron": "ken yu giv mi uh raid tu dhe STEI-syen"
        },
        {
          "en": "We're stuck in bumper-to-bumper traffic.",
          "id": "Kita kejebak macet total nih.",
          "usage": "'Bumper-to-bumper traffic' menggambarkan kemacetan parah di mana mobil saling berdempetan.",
          "context": "Mengabari teman saat terjebak macet.",
          "pron": "wir stak in BAM-per-tu-BAM-per TRE-fik"
        },
        {
          "en": "Make sure you pack light!",
          "id": "Pastikan kamu bawa barang seperlunya aja!",
          "usage": "'Pack light' berarti tidak membawa terlalu banyak barang/koper.",
          "context": "Persiapan liburan singkat.",
          "pron": "meik syur yu pek lait"
        },
        {
          "en": "Text me when you make it home safely.",
          "id": "Kabari aku kalau udah sampai rumah dengan selamat ya.",
          "usage": "'Make it home' sangat natural untuk mengatakan 'sampai di rumah'.",
          "context": "Berpamitan setelah bertemu teman.",
          "pron": "tekst mi wen yu meik it houm SEIF-li"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "Did you already pack for our weekend trip?",
          "id": "Kamu udah beres-beres buat jalan-jalan akhir pekan kita?"
        },
        {
          "speaker": 2,
          "en": "Almost! I'm trying to pack light so we don't carry heavy luggage.",
          "id": "Hampir! Aku usahain bawa ringan biar gak gotong koper berat."
        },
        {
          "speaker": 1,
          "en": "Smart! Let's hit the road by seven to beat the traffic.",
          "id": "Cerdas! Yuk berangkat jam tujuh biar gak kena macet."
        },
        {
          "speaker": 2,
          "en": "Sounds good. I've got our tickets and itinerary ready.",
          "id": "Oke sip. Aku udah siapin tiket sama rencana perjalanan kita."
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "Have you ___ your luggage yet?",
        "options": [
          "packed",
          "pack",
          "packing",
          "packs"
        ],
        "answer": "packed",
        "explanation": "Present Perfect menggunakan 'Have/Has + verb 3 (past participle)': 'Have you packed'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I have many luggages for this trip.'",
        "options": [
          "I have a lot of luggage for this trip.",
          "I have many luggage for this trip.",
          "I have much luggages for this trip.",
          "I have a luggages for this trip."
        ],
        "answer": "I have a lot of luggage for this trip.",
        "explanation": "'Luggage' adalah uncountable noun (tidak bisa dijamakkan menjadi 'luggages')."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat ajakan berangkat:",
        "words": [
          "early",
          "hit",
          "Let's",
          "road",
          "the",
          "tomorrow."
        ],
        "answer": "Let's hit the road early tomorrow.",
        "explanation": "Idiom 'hit the road' diikuti keterangan waktu 'early tomorrow'."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Yuk berangkat pagi-pagi biar tidak kena macet.",
        "answer": "Let's hit the road early to beat the traffic.",
        "keywords": [
          "road",
          "traffic"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Our flight had a two-hour delay.",
        "answer": "Penerbangan kami mengalami penundaan dua jam.",
        "keywords": [
          "penerbangan",
          "penundaan"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Minta temanmu mengabari jika ia sudah sampai di rumah dengan selamat.",
        "sample": "Text me when you make it home safely!",
        "keywords": [
          "home",
          "safely"
        ]
      }
    ],
    "conversation": {
      "title": "Planning a Weekend Road Trip",
      "context": "Orang 1 dan Orang 2 menyiapkan perjalanan akhir pekan bersama.",
      "turns": [
        {
          "speaker": 1,
          "line": "What's our main destination for Saturday?",
          "hint": "Sebutkan tujuan dan rutenya.",
          "choices": [
            "Let's take the scenic route up to the hills!",
            "How about the beach? I already made an itinerary.",
            "Anywhere outside the city to avoid traffic."
          ]
        },
        {
          "speaker": 2,
          "line": "Should we depart early so we don't get stuck in traffic?",
          "hint": "Setuju dan ingatkan untuk membawa barang secukupnya.",
          "choices": [
            "Yes! Let's hit the road at six and pack light.",
            "Definitely, weekend traffic gets crazy after nine.",
            "Good idea! Can you give me a ride from my place?"
          ]
        },
        {
          "speaker": 1,
          "line": "Sure thing! I'll check our tickets tonight.",
          "hint": "Tutup persiapan dengan antusias.",
          "choices": [
            "Awesome, can't wait for this trip!",
            "Thanks! Text me before you head over.",
            "Great, I'll finish packing my bag now."
          ]
        }
      ]
    }
  },
  {
    "day": 13,
    "theme": "Work and Jobs",
    "themeId": "Pekerjaan dan Karier",
    "recommendedLevel": "Elementary",
    "summary": "Kosakata dunia kerja, kerja paruh waktu, kolaborasi tim, dan tanggung jawab profesional.",
    "vocab": [
      {
        "word": "colleague",
        "meaning": "rekan kerja",
        "pron": "KA-lig",
        "example": "My colleagues are super supportive.",
        "translation": "Rekan-rekan kerjaku sangat mendukung."
      },
      {
        "word": "shift",
        "meaning": "giliran jam kerja",
        "pron": "syift",
        "example": "I'm working the afternoon shift today.",
        "translation": "Saya bekerja di shift sore hari ini."
      },
      {
        "word": "task",
        "meaning": "tugas / pekerjaan",
        "pron": "tesk",
        "example": "Let's prioritize the most urgent task.",
        "translation": "Ayo prioritaskan tugas yang paling mendesak."
      },
      {
        "word": "manager",
        "meaning": "manajer / atasan",
        "pron": "ME-ni-jer",
        "example": "The manager gave us helpful feedback.",
        "translation": "Manajernya memberi kami masukan yang bermanfaat."
      },
      {
        "word": "salary",
        "meaning": "gaji",
        "pron": "SE-luh-ri",
        "example": "They offer a fair starting salary.",
        "translation": "Mereka menawarkan gaji awal yang adil."
      },
      {
        "word": "remote",
        "meaning": "kerja jarak jauh",
        "pron": "ri-MOUT",
        "example": "She loves her remote software job.",
        "translation": "Dia menyukai pekerjaan perangkat lunak jarak jauhnya."
      },
      {
        "word": "hire",
        "meaning": "merekrut / mempekerjakan",
        "pron": "haier",
        "example": "That cafe is looking to hire part-time staff.",
        "translation": "Kafe itu sedang mencari staf paruh waktu."
      },
      {
        "word": "resume",
        "meaning": "daftar riwayat hidup (CV)",
        "pron": "RE-zu-mei",
        "example": "I updated my resume last night.",
        "translation": "Saya memperbarui CV saya tadi malam."
      },
      {
        "word": "meeting",
        "meaning": "rapat",
        "pron": "MI-ting",
        "example": "We have a quick team meeting at ten.",
        "translation": "Kami ada rapat tim singkat jam sepuluh."
      },
      {
        "word": "experience",
        "meaning": "pengalaman",
        "pron": "ik-SPI-ri-ens",
        "example": "Hands-on experience teaches you a lot.",
        "translation": "Pengalaman praktik langsung mengajarkan banyak hal."
      },
      {
        "word": "reliable",
        "meaning": "dapat diandalkan",
        "pron": "ri-LAI-uh-bel",
        "example": "Every team appreciates a reliable worker.",
        "translation": "Setiap tim menghargai pekerja yang dapat diandalkan."
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "She has been ___ remotely since last year.",
        "options": [
          "working",
          "work",
          "worked",
          "works"
        ],
        "answer": "working",
        "explanation": "Present Perfect Continuous menggunakan 'has been + verb-ing' untuk aktivitas yang masih berlanjut."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I have many work experiences.'",
        "options": [
          "I have a lot of work experience.",
          "I have many work experience.",
          "I have much work experiences.",
          "I am having work experience."
        ],
        "answer": "I have a lot of work experience.",
        "explanation": "'Experience' dalam arti pengalaman kerja adalah uncountable noun (tanpa -s)."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat kerja tim:",
        "words": [
          "urgent",
          "prioritize",
          "Let's",
          "task.",
          "most",
          "the"
        ],
        "answer": "Let's prioritize the most urgent task.",
        "explanation": "Superlative 'the most urgent' diletakkan sebelum kata benda 'task'."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Saya bekerja di shift sore hari ini.",
        "answer": "I'm working the afternoon shift today.",
        "keywords": [
          "working",
          "shift"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "The manager gave us helpful feedback.",
        "answer": "Manajernya memberi kami masukan yang bermanfaat.",
        "keywords": [
          "manajer",
          "masukan"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Ceritakan pekerjaan atau peran impianmu di masa depan dalam satu kalimat.",
        "sample": "I'd love a remote job with supportive colleagues.",
        "keywords": [
          "job",
          "work"
        ]
      }
    ],
    "conversation": {
      "title": "Talking About Part-Time Jobs",
      "context": "Orang 1 dan Orang 2 berdiskusi tentang melamar pekerjaan dan pengalaman kerja.",
      "turns": [
        {
          "speaker": 1,
          "line": "Did you hear that the new bookstore is looking to hire?",
          "hint": "Tunjukkan ketertarikan atau tanyakan detail shift-nya.",
          "choices": [
            "Really? I just updated my resume yesterday!",
            "Nice! Do they offer flexible part-time shifts?",
            "Sounds cool, I'd love more work experience."
          ]
        },
        {
          "speaker": 2,
          "line": "Yeah, the manager seems really friendly and reliable.",
          "hint": "Tanyakan tentang jenis tugasnya.",
          "choices": [
            "What kind of tasks would we handle?",
            "Is it on-site or partially remote?",
            "Great! Good colleagues make any job better."
          ]
        },
        {
          "speaker": 1,
          "line": "Let's review our resumes together after our meeting.",
          "hint": "Setuju untuk saling bantu.",
          "choices": [
            "Count me in! Two pairs of eyes are better than one.",
            "Thanks, I'd really appreciate your feedback!",
            "Sounds like a plan!"
          ]
        }
      ]
    }
  },
  {
    "day": 14,
    "theme": "Health and Lifestyle",
    "themeId": "Kesehatan dan Gaya Hidup",
    "recommendedLevel": "Elementary",
    "summary": "Kosakata untuk membicarakan kebugaran, pola makan, istirahat, dan kondisi kesehatan.",
    "vocab": [
      {
        "word": "healthy",
        "meaning": "sehat",
        "pron": "HEL-thi",
        "example": "Small habits build a healthy lifestyle.",
        "translation": "Kebiasaan kecil membangun gaya hidup sehat."
      },
      {
        "word": "hydrate",
        "meaning": "menghidrasi / cukup minum air",
        "pron": "HAI-dreit",
        "example": "Remember to hydrate throughout the day.",
        "translation": "Ingat untuk cukup minum air sepanjang hari."
      },
      {
        "word": "headache",
        "meaning": "sakit kepala",
        "pron": "HE-deik",
        "example": "I have a slight headache from staring at screens.",
        "translation": "Saya agak sakit kepala karena menatap layar."
      },
      {
        "word": "stretch",
        "meaning": "peregangan",
        "pron": "strec",
        "example": "Take five minutes to stretch your back.",
        "translation": "Luangkan lima menit untuk meregangkan punggungmu."
      },
      {
        "word": "energy",
        "meaning": "energi / tenaga",
        "pron": "E-ner-ji",
        "example": "Sleeping well gives me way more energy.",
        "translation": "Tidur nyenyak memberiku jauh lebih banyak energi."
      },
      {
        "word": "balanced",
        "meaning": "seimbang",
        "pron": "BE-lenst",
        "example": "A balanced diet doesn't have to be boring.",
        "translation": "Pola makan seimbang tidak harus membosankan."
      },
      {
        "word": "recover",
        "meaning": "pulih / sembuh",
        "pron": "ri-KA-ver",
        "example": "I hope you recover quickly!",
        "translation": "Semoga kamu cepat pulih!"
      },
      {
        "word": "habit",
        "meaning": "kebiasaan",
        "pron": "HE-bit",
        "example": "Drinking water in the morning is a great habit.",
        "translation": "Minum air di pagi hari adalah kebiasaan yang bagus."
      },
      {
        "word": "medicine",
        "meaning": "obat",
        "pron": "ME-di-sen",
        "example": "Did you take your medicine after lunch?",
        "translation": "Apakah kamu sudah minum obat setelah makan siang?"
      },
      {
        "word": "sore",
        "meaning": "pegal / nyeri",
        "pron": "sor",
        "example": "My legs are super sore after jogging.",
        "translation": "Kakiku sangat pegal setelah lari pagi."
      },
      {
        "word": "wellness",
        "meaning": "kebugaran / kesejahteraan tubuh",
        "pron": "WEL-nes",
        "example": "Mental wellness is just as important as fitness.",
        "translation": "Kesehatan mental sama pentingnya dengan kebugaran fisik."
      }
    ],
    "sentences": {
      "title": "Health & Everyday Well-Being",
      "items": [
        {
          "en": "I'm feeling a bit under the weather today.",
          "id": "Aku lagi merasa kurang enak badan hari ini.",
          "usage": "'Under the weather' adalah idiom Amerika yang sangat umum untuk mengatakan kurang fit.",
          "context": "Menjelaskan kondisi badan yang mulai meriang atau lelah.",
          "pron": "aim FI-ling uh bit AN-der dhe WE-dher tuh-DEI"
        },
        {
          "en": "Make sure you get plenty of rest.",
          "id": "Pastikan kamu istirahat yang cukup ya.",
          "usage": "Ucapan perhatian yang hangat untuk teman yang sakit atau kecapekan.",
          "context": "Menyemangati teman yang sedang tidak enak badan.",
          "pron": "meik syur yu get PLEN-ti av rest"
        },
        {
          "en": "I'm trying to cut back on sugar.",
          "id": "Aku lagi berusaha mengurangi gula.",
          "usage": "'Cut back on' artinya mengurangi konsumsi sesuatu.",
          "context": "Ngobrol soal pola makan sehat.",
          "pron": "aim TRAI-ing tu kat bek on SYU-ger"
        },
        {
          "en": "Take a quick breather and stretch.",
          "id": "Istirahat napas sebentar terus peregangan yuk.",
          "usage": "'Take a breather' artinya jeda singkat untuk menyegarkan diri.",
          "context": "Di sela-sela belajar atau kerja lama.",
          "pron": "teik uh kwik BRI-dher end strec"
        },
        {
          "en": "Hope you feel better soon!",
          "id": "Semoga cepat sembuh ya!",
          "usage": "Ucapan paling natural untuk mendoakan kesembuhan.",
          "context": "Kepada teman atau keluarga yang sakit.",
          "pron": "houp yu fil BE-ter sun"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "Hey, how are you holding up? You mentioned having a headache earlier.",
          "id": "Hei, gimana kondisimu? Tadi kamu bilang agak sakit kepala."
        },
        {
          "speaker": 2,
          "en": "Yeah, I'm feeling a bit under the weather, probably from too much screen time.",
          "id": "Iya, lagi agak kurang enak badan, mungkin kebanyakan lihat layar."
        },
        {
          "speaker": 1,
          "en": "Take a quick breather, hydrate, and get plenty of rest tonight.",
          "id": "Istirahat sebentar, banyak minum air, terus tidur cukup malam ini."
        },
        {
          "speaker": 2,
          "en": "Thanks! I'll take some medicine if it doesn't go away. Appreciate it!",
          "id": "Makasih! Nanti aku minum obat kalau belum hilang. Makasih perhatiannya!"
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "You should ___ back on late-night coffee.",
        "options": [
          "cut",
          "cuts",
          "cutting",
          "cutted"
        ],
        "answer": "cut",
        "explanation": "Modal 'should' selalu diikuti verb 1: 'should cut back on'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I am having a headache right now.'",
        "options": [
          "I have a headache right now.",
          "I am have a headache right now.",
          "I has a headache right now.",
          "I having a headache right now."
        ],
        "answer": "I have a headache right now.",
        "explanation": "Untuk menyatakan kondisi sakit saat ini, gunakan 'I have a headache' (stative verb), bukan 'am having'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat saran kesehatan:",
        "words": [
          "plenty",
          "get",
          "Make",
          "rest.",
          "of",
          "you",
          "sure"
        ],
        "answer": "Make sure you get plenty of rest.",
        "explanation": "Frasa 'Make sure + subjek + verb 1' digunakan untuk memberi pengingat hangat."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Saya lagi merasa kurang enak badan hari ini.",
        "answer": "I'm feeling a bit under the weather today.",
        "keywords": [
          "weather",
          "feeling"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "I'm trying to cut back on sugar.",
        "answer": "Saya sedang berusaha mengurangi gula.",
        "keywords": [
          "mengurangi",
          "gula"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Temanmu pegal setelah olahraga dan kurang minum. Berikan saran singkat.",
        "sample": "Make sure you hydrate, stretch, and get plenty of rest!",
        "keywords": [
          "hydrate",
          "rest"
        ]
      }
    ],
    "conversation": {
      "title": "Building Better Daily Habits",
      "context": "Orang 1 dan Orang 2 saling mengingatkan untuk menjaga kesehatan.",
      "turns": [
        {
          "speaker": 1,
          "line": "I'm trying to build a healthier habit this month. Any tips?",
          "hint": "Berikan satu tips gaya hidup sehat.",
          "choices": [
            "Start simple—hydrate more and stretch every morning.",
            "Try to cut back on sugary drinks and sleep earlier.",
            "A balanced lunch gives you way more energy."
          ]
        },
        {
          "speaker": 2,
          "line": "My shoulders get so sore from studying at a desk all day.",
          "hint": "Sarankan jeda singkat dan peregangan.",
          "choices": [
            "Take a quick breather every hour and stretch!",
            "Same! Standing up for five minutes really helps.",
            "Don't forget to rest your eyes too."
          ]
        },
        {
          "speaker": 1,
          "line": "Good point! Mental and physical wellness go hand in hand.",
          "hint": "Setuju dan buat komitmen bareng.",
          "choices": [
            "Totally! Let's remind each other to drink water.",
            "Yes! Let's go for a walk after our study session.",
            "Agreed—small habits make a huge difference."
          ]
        }
      ]
    }
  },
  {
    "day": 15,
    "theme": "Weather and Seasons",
    "themeId": "Cuaca dan Musim",
    "recommendedLevel": "Intermediate",
    "summary": "Kosakata untuk membicarakan perubahan cuaca, prakiraan cuaca, dan rencana saat hujan atau panas.",
    "vocab": [
      {
        "word": "forecast",
        "meaning": "prakiraan cuaca",
        "pron": "FOR-kest",
        "example": "Did you check the weather forecast for tomorrow?",
        "translation": "Apakah kamu sudah cek prakiraan cuaca untuk besok?"
      },
      {
        "word": "humid",
        "meaning": "lembap (gerah)",
        "pron": "HYU-mid",
        "example": "It feels super humid right before it rains.",
        "translation": "Rasanya sangat lembap tepat sebelum hujan."
      },
      {
        "word": "breeze",
        "meaning": "angin sepoi-sepoi",
        "pron": "briz",
        "example": "There's a lovely cool breeze tonight.",
        "translation": "Ada angin sepoi-sepoi yang sejuk malam ini."
      },
      {
        "word": "pour",
        "meaning": "hujan deras / menuang",
        "pron": "por",
        "example": "Grab an umbrella—it's starting to pour!",
        "translation": "Ambil payung—hujannya mulai deras!"
      },
      {
        "word": "drizzle",
        "meaning": "gerimis",
        "pron": "DRI-zel",
        "example": "It's just a light drizzle outside.",
        "translation": "Di luar cuma gerimis ringan."
      },
      {
        "word": "chilly",
        "meaning": "agak dingin / sejuk dingin",
        "pron": "CI-li",
        "example": "Malang gets pretty chilly in the evening.",
        "translation": "Malang jadi cukup dingin di malam hari."
      },
      {
        "word": "sunshine",
        "meaning": "sinar matahari",
        "pron": "SAN-syain",
        "example": "I love waking up to bright sunshine.",
        "translation": "Saya suka bangun disambut sinar matahari cerah."
      },
      {
        "word": "overcast",
        "meaning": "mendung",
        "pron": "OU-ver-kest",
        "example": "The sky looks overcast all afternoon.",
        "translation": "Langit terlihat mendung sepanjang sore."
      },
      {
        "word": "thunder",
        "meaning": "guntur / petir",
        "pron": "THAN-der",
        "example": "Did you hear that loud thunder?",
        "translation": "Apakah kamu mendengar guntur keras itu?"
      },
      {
        "word": "season",
        "meaning": "musim",
        "pron": "SI-zen",
        "example": "Rainy season usually peaks in January.",
        "translation": "Musim hujan biasanya mencapai puncaknya di bulan Januari."
      },
      {
        "word": "umbrella",
        "meaning": "payung",
        "pron": "am-BRE-luh",
        "example": "I always keep a compact umbrella in my bag.",
        "translation": "Saya selalu menyimpan payung lipat di tasku."
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "If it ___ later, we'll study indoors instead.",
        "options": [
          "pours",
          "will pour",
          "poured",
          "pouring"
        ],
        "answer": "pours",
        "explanation": "Pada First Conditional (If + Simple Present, will + verb 1), klausa 'if' memakai Simple Present ('pours')."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'It is very rain outside right now.'",
        "options": [
          "It is raining heavily outside right now.",
          "It is very raining outside right now.",
          "It very rains outside right now.",
          "It raining very outside right now."
        ],
        "answer": "It is raining heavily outside right now.",
        "explanation": "Untuk menjelaskan hujan sedang turun, gunakan 'It is raining' atau 'It is pouring'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat prakiraan cuaca:",
        "words": [
          "gets",
          "chilly",
          "It",
          "pretty",
          "at",
          "night."
        ],
        "answer": "It gets pretty chilly at night.",
        "explanation": "'It gets + kata sifat' umum dipakai untuk menjelaskan perubahan cuaca."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Ambil payung, hujannya mulai deras!",
        "answer": "Grab an umbrella, it's starting to pour!",
        "keywords": [
          "umbrella",
          "pour"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Malang gets pretty chilly in the evening.",
        "answer": "Malang menjadi cukup dingin di malam hari.",
        "keywords": [
          "dingin",
          "malam"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Langit mendung dan agak gerah. Ingatkan temanmu membawa payung.",
        "sample": "It looks overcast and humid—you should bring an umbrella!",
        "keywords": [
          "overcast",
          "umbrella"
        ]
      }
    ],
    "conversation": {
      "title": "Checking the Weather Before Going Out",
      "context": "Orang 1 dan Orang 2 mengecek cuaca sebelum keluar.",
      "turns": [
        {
          "speaker": 1,
          "line": "Did you check the forecast? The sky looks super overcast.",
          "hint": "Beri tahu kondisi cuaca sekarang.",
          "choices": [
            "Yeah, it's already starting to drizzle.",
            "The forecast says it might pour around five.",
            "It's humid now, so rain is definitely coming."
          ]
        },
        {
          "speaker": 2,
          "line": "Good thing I brought my umbrella! Should we bring a jacket too?",
          "hint": "Beri saran soal suhu malam.",
          "choices": [
            "Definitely, it gets pretty chilly after rain.",
            "Yes, there's a cool breeze tonight.",
            "You'll be fine, it's not too cold."
          ]
        },
        {
          "speaker": 1,
          "line": "If it starts to pour, let's just study at a cozy cafe.",
          "hint": "Setuju dengan rencana cadangan.",
          "choices": [
            "Sounds like the best plan for rainy season!",
            "Deal! Hot tea during a storm is unbeatable.",
            "Agreed, let's head out before the thunder hits."
          ]
        }
      ]
    }
  },
  {
    "day": 16,
    "theme": "Technology and Social Media",
    "themeId": "Teknologi dan Media Sosial",
    "recommendedLevel": "Intermediate",
    "summary": "Kosakata modern seputar gawai, aplikasi, notifikasi, keamanan digital, dan fokus kerja.",
    "vocab": [
      {
        "word": "update",
        "meaning": "pembaruan / memperbarui",
        "pron": "AP-deit",
        "example": "My phone needs a quick software update.",
        "translation": "Ponselku butuh pembaruan perangkat lunak cepat."
      },
      {
        "word": "notification",
        "meaning": "notifikasi / pemberitahuan",
        "pron": "nou-ti-fi-KEI-syen",
        "example": "I mute notifications when I'm studying.",
        "translation": "Saya membisukan notifikasi saat sedang belajar."
      },
      {
        "word": "backup",
        "meaning": "cadangan data",
        "pron": "BEK-ap",
        "example": "Always keep a backup of your important files.",
        "translation": "Selalu simpan cadangan dari berkas pentingmu."
      },
      {
        "word": "battery",
        "meaning": "baterai",
        "pron": "BE-te-ri",
        "example": "My laptop battery is almost dead.",
        "translation": "Baterai laptopku hampir habis."
      },
      {
        "word": "scroll",
        "meaning": "menggulir layar",
        "pron": "skroul",
        "example": "I accidentally scrolled for an hour last night.",
        "translation": "Saya tidak sengaja menggulir layar selama sejam tadi malam."
      },
      {
        "word": "password",
        "meaning": "kata sandi",
        "pron": "PES-werd",
        "example": "Use a strong password for every account.",
        "translation": "Gunakan kata sandi yang kuat untuk setiap akun."
      },
      {
        "word": "glitch",
        "meaning": "gangguan teknis kecil",
        "pron": "glic",
        "example": "The app had a weird glitch, so I restarted it.",
        "translation": "Aplikasinya mengalami gangguan aneh, jadi saya mulai ulang."
      },
      {
        "word": "stream",
        "meaning": "menonton/mendengar secara streaming",
        "pron": "strim",
        "example": "We can stream English podcasts while commuting.",
        "translation": "Kita bisa memutar podcast bahasa Inggris saat di perjalanan."
      },
      {
        "word": "feature",
        "meaning": "fitur",
        "pron": "FI-cer",
        "example": "This app has a really handy review feature.",
        "translation": "Aplikasi ini punya fitur ulasan yang sangat praktis."
      },
      {
        "word": "disconnect",
        "meaning": "memutus koneksi / rehat dari layar",
        "pron": "dis-kuh-NEKT",
        "example": "It feels refreshing to disconnect for a day.",
        "translation": "Rasanya menyegarkan bisa rehat dari gawai sehari."
      },
      {
        "word": "download",
        "meaning": "mengunduh",
        "pron": "DAUN-loud",
        "example": "Download the file before we lose Wi-Fi.",
        "translation": "Unduh berkasnya sebelum Wi-Fi kita terputus."
      }
    ],
    "sentences": {
      "title": "Tech & Digital Life Expressions",
      "items": [
        {
          "en": "My phone is about to die, do you have a charger?",
          "id": "HP-ku mau mati nih, kamu bawa charger gak?",
          "usage": "'About to die' adalah cara paling umum mengatakan baterai hampir habis.",
          "context": "Saat baterai ponsel tinggal sedikit.",
          "pron": "mai foun iz uh-BAUT tu dai, du yu hev uh CAR-jer"
        },
        {
          "en": "Try restarting it—that fixes most glitches.",
          "id": "Coba restart dulu—biasanya itu menyelesaikan kebanyakan error ringan.",
          "usage": "Saran klasik sehari-hari saat ada gangguan aplikasi atau laptop.",
          "context": "Membantu teman yang aplikasinya bermasalah.",
          "pron": "trai ri-STAR-ting it—dhet FIK-siz moust GLI-ciz"
        },
        {
          "en": "I'm trying to cut down on mindless scrolling.",
          "id": "Aku lagi berusaha mengurangi kebiasaan scroll tanpa tujuan.",
          "usage": "'Mindless scrolling' merujuk pada kebiasaan membuka media sosial tanpa sadar waktu.",
          "context": "Membahas kebiasaan digital.",
          "pron": "aim TRAI-ing tu kat daun on MAIND-les SKROU-ling"
        },
        {
          "en": "Make sure you back up your files before updating.",
          "id": "Pastikan kamu cadangkan file-mu sebelum update ya.",
          "usage": "Kata kerja 'back up' (terpisah) = mencadangkan; kata benda 'backup' (digabung) = cadangan.",
          "context": "Sebelum melakukan pembaruan sistem.",
          "pron": "meik syur yu bek ap yor failz bi-FOR ap-DEI-ting"
        },
        {
          "en": "I'm putting my phone on Do Not Disturb while we study.",
          "id": "Aku aktifin mode Jangan Ganggu di HP pas kita belajar ya.",
          "usage": "Frasa modern untuk menjaga fokus tanpa notifikasi.",
          "context": "Memulai sesi belajar bersama.",
          "pron": "aim PU-ting mai foun on du nat dis-TERB wail wi STA-di"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "Wait, my phone is about to die. Do you have a spare charger?",
          "id": "Sebentar, HP-ku mau mati. Kamu punya charger cadangan gak?"
        },
        {
          "speaker": 2,
          "en": "Yeah, here you go! Also, I muted my notifications so we can focus.",
          "id": "Ada, nih! Oh iya, aku juga udah matiin notifikasi biar kita bisa fokus."
        },
        {
          "speaker": 1,
          "en": "Smart! I've been doing way too much mindless scrolling lately.",
          "id": "Cerdas! Akhir-akhir ini aku kebanyakan scroll gak jelas."
        },
        {
          "speaker": 2,
          "en": "Same here. Let's disconnect from social media for the next hour!",
          "id": "Sama banget. Yuk rehat dari medsos selama satu jam ke depan!"
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "I mute notifications ___ I'm studying.",
        "options": [
          "while",
          "during",
          "for",
          "since"
        ],
        "answer": "while",
        "explanation": "'While' diikuti klausa (subjek + verb: 'I'm studying'), sedangkan 'during' diikuti kata benda."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I downloaded the update before two days.'",
        "options": [
          "I downloaded the update two days ago.",
          "I downloaded the update since two days.",
          "I download the update two days ago.",
          "I have downloaded the update two days ago."
        ],
        "answer": "I downloaded the update two days ago.",
        "explanation": "Untuk menyatakan '... hari yang lalu' pada Simple Past, gunakan 'two days ago'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat pengingat cadangan data:",
        "words": [
          "your",
          "Always",
          "up",
          "back",
          "files.",
          "important"
        ],
        "answer": "Always back up your important files.",
        "explanation": "Phrasal verb 'back up' diletakkan setelah 'Always' sebelum objek."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Saya membisukan notifikasi saat sedang belajar.",
        "answer": "I mute notifications while I'm studying.",
        "keywords": [
          "notifications",
          "studying"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "My phone is about to die, do you have a charger?",
        "answer": "HP-ku mau mati, apakah kamu punya charger?",
        "keywords": [
          "mati",
          "charger"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Ajak temanmu menjauh sejenak dari media sosial agar bisa fokus belajar.",
        "sample": "Let's put our phones on mute and disconnect while we study.",
        "keywords": [
          "disconnect",
          "study"
        ]
      }
    ],
    "conversation": {
      "title": "Digital Detox Before Studying",
      "context": "Orang 1 dan Orang 2 mengatur perangkat sebelum mulai belajar.",
      "turns": [
        {
          "speaker": 1,
          "line": "Ugh, I keep getting distracted by notifications today.",
          "hint": "Sarankan cara mengurangi gangguan HP.",
          "choices": [
            "Try putting your phone on Do Not Disturb!",
            "Let's mute notifications and disconnect for an hour.",
            "Same! I'm trying to cut down on mindless scrolling."
          ]
        },
        {
          "speaker": 2,
          "line": "By the way, did you download the audio files for today?",
          "hint": "Jawab dan ingatkan tentang backup.",
          "choices": [
            "Yep, and I saved a backup just in case.",
            "Almost done—my Wi-Fi had a quick glitch.",
            "Yes! We can stream them or play them offline."
          ]
        },
        {
          "speaker": 1,
          "line": "Awesome, my battery is charged and I'm ready to focus.",
          "hint": "Ajak mulai sesi belajar.",
          "choices": [
            "Let's jump right in!",
            "Great, no scrolling until we finish the quiz!",
            "Awesome, let's get started!"
          ]
        }
      ]
    }
  },
  {
    "day": 17,
    "theme": "Making Plans and Invitations",
    "themeId": "Membuat Rencana dan Ajakan",
    "recommendedLevel": "Intermediate",
    "summary": "Kosakata untuk mengajak teman, menerima atau menolak undangan secara sopan, dan merencanakan acara.",
    "vocab": [
      {
        "word": "invite",
        "meaning": "mengundang / mengajak",
        "pron": "in-VAIT",
        "example": "Let's invite our study group to dinner.",
        "translation": "Ayo undang kelompok belajar kita untuk makan malam."
      },
      {
        "word": "hang out",
        "meaning": "nongkrong / main bareng",
        "pron": "heng aut",
        "example": "Do you want to hang out this Saturday?",
        "translation": "Mau nongkrong Sabtu ini?"
      },
      {
        "word": "cancel",
        "meaning": "membatalkan",
        "pron": "KEN-sel",
        "example": "I hate to cancel at the last minute.",
        "translation": "Saya tidak enak membatalkan di menit terakhir."
      },
      {
        "word": "confirm",
        "meaning": "memastikan / mengonfirmasi",
        "pron": "ken-FERM",
        "example": "Let me confirm the time with everyone.",
        "translation": "Biar saya pastikan waktunya dengan semua orang."
      },
      {
        "word": "available",
        "meaning": "tersedia / bisa hadir",
        "pron": "uh-VEI-luh-bel",
        "example": "Are you available next Friday night?",
        "translation": "Apakah kamu bisa hadir Jumat malam depan?"
      },
      {
        "word": "suggest",
        "meaning": "menyarankan",
        "pron": "sug-JEST",
        "example": "I suggest we book a table ahead of time.",
        "translation": "Saya sarankan kita pesan meja lebih awal."
      },
      {
        "word": "celebrate",
        "meaning": "merayakan",
        "pron": "SE-luh-breit",
        "example": "Let's celebrate finishing Week 3!",
        "translation": "Ayo rayakan selesainya Minggu ke-3!"
      },
      {
        "word": "spontaneous",
        "meaning": "spontan",
        "pron": "span-TEI-ni-us",
        "example": "Sometimes spontaneous trips are the best.",
        "translation": "Kadang perjalanan spontan justru yang paling seru."
      },
      {
        "word": "raincheck",
        "meaning": "menunda ajakan ke lain waktu",
        "pron": "REIN-cek",
        "example": "Can I take a raincheck on coffee today?",
        "translation": "Boleh aku tunda ajakan ngopinya ke lain waktu ya?"
      },
      {
        "word": "gather",
        "meaning": "berkumpul",
        "pron": "GE-dher",
        "example": "We usually gather at the park on Sundays.",
        "translation": "Kami biasanya berkumpul di taman hari Minggu."
      },
      {
        "word": "host",
        "meaning": "menjadi tuan rumah",
        "pron": "houst",
        "example": "I can host the movie night at my place.",
        "translation": "Saya bisa jadi tuan rumah malam nonton di tempatku."
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "I suggest ___ a table before we go.",
        "options": [
          "booking",
          "to book",
          "booked",
          "books"
        ],
        "answer": "booking",
        "explanation": "'Suggest' dapat diikuti gerund ('suggest booking') atau 'that + subjek + verb 1' ('suggest we book')."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'Do you want hang out this weekend?'",
        "options": [
          "Do you want to hang out this weekend?",
          "Do you wanting to hang out this weekend?",
          "Are you want to hang out this weekend?",
          "Do you want hanging out this weekend?"
        ],
        "answer": "Do you want to hang out this weekend?",
        "explanation": "Setelah 'want', gunakan 'to + verb 1': 'want to hang out'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat menunda ajakan secara sopan:",
        "words": [
          "take",
          "Can",
          "a",
          "I",
          "raincheck",
          "today?"
        ],
        "answer": "Can I take a raincheck today?",
        "explanation": "Idiom 'take a raincheck' artinya menolak ajakan dengan sopan sambil berjanji lain kali ikut."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Mau nongkrong Sabtu ini untuk merayakan progres kita?",
        "answer": "Do you want to hang out this Saturday to celebrate our progress?",
        "keywords": [
          "hang out",
          "celebrate"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Can I take a raincheck on coffee today?",
        "answer": "Boleh aku tunda ajakan ngopinya ke lain waktu hari ini?",
        "keywords": [
          "tunda",
          "ngopi"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Tawarkan tempatmu sebagai tuan rumah malam nonton film bahasa Inggris.",
        "sample": "I can host an English movie night at my place this weekend!",
        "keywords": [
          "host",
          "weekend"
        ]
      }
    ],
    "conversation": {
      "title": "Inviting a Friend to Celebrate",
      "context": "Orang 1 mengajak Orang 2 merayakan pencapaian belajar mereka.",
      "turns": [
        {
          "speaker": 1,
          "line": "Hey, are you available this Saturday to hang out and celebrate?",
          "hint": "Terima ajakan atau tawarkan waktu alternatif.",
          "choices": [
            "I'm totally in! Where do you suggest we go?",
            "I'd love to! I can even host a movie night.",
            "I might need a raincheck on Saturday—how about Sunday?"
          ]
        },
        {
          "speaker": 2,
          "line": "Should we keep it just the two of us or invite a couple more friends?",
          "hint": "Berikan preferensimu.",
          "choices": [
            "Let's invite a few friends and gather at the cafe!",
            "Just us two is great, easy to confirm.",
            "Let's be spontaneous and see who's free."
          ]
        },
        {
          "speaker": 1,
          "line": "Awesome! I'll confirm the time with you on Friday.",
          "hint": "Konfirmasi dengan hangat.",
          "choices": [
            "Sounds great, can't wait!",
            "Perfect, I promise I won't cancel!",
            "Deal! Looking forward to it."
          ]
        }
      ]
    }
  },
  {
    "day": 18,
    "theme": "Solving Everyday Problems",
    "themeId": "Menyelesaikan Masalah Sehari-hari",
    "recommendedLevel": "Intermediate",
    "summary": "Kosakata untuk menjelaskan kendala, mencari solusi, dan bernegosiasi dengan tenang.",
    "vocab": [
      {
        "word": "issue",
        "meaning": "masalah / kendala",
        "pron": "I-syu",
        "example": "We ran into a small issue with the printer.",
        "translation": "Kami menemui kendala kecil pada printernya."
      },
      {
        "word": "figure out",
        "meaning": "mencari tahu / memecahkan",
        "pron": "FI-gyer aut",
        "example": "Don't worry, we'll figure it out together.",
        "translation": "Jangan khawatir, kita akan memecahkannya bersama."
      },
      {
        "word": "solution",
        "meaning": "solusi",
        "pron": "suh-LU-syen",
        "example": "That's a really practical solution.",
        "translation": "Itu solusi yang sangat praktis."
      },
      {
        "word": "mistake",
        "meaning": "kesalahan",
        "pron": "mi-STEIK",
        "example": "Everyone makes mistakes when learning.",
        "translation": "Semua orang membuat kesalahan saat belajar."
      },
      {
        "word": "handle",
        "meaning": "menangani",
        "pron": "HEN-del",
        "example": "She knows how to handle stressful situations.",
        "translation": "Dia tahu cara menangani situasi yang penuh tekanan."
      },
      {
        "word": "alternative",
        "meaning": "alternatif / pilihan lain",
        "pron": "ol-TER-nuh-tiv",
        "example": "Let's look for a cheaper alternative.",
        "translation": "Ayo cari alternatif yang lebih murah."
      },
      {
        "word": "prevent",
        "meaning": "mencegah",
        "pron": "pri-VENT",
        "example": "Double-checking helps prevent silly errors.",
        "translation": "Mengecek ulang membantu mencegah kesalahan sepele."
      },
      {
        "word": "compromise",
        "meaning": "kompromi / jalan tengah",
        "pron": "KAM-pruh-maiz",
        "example": "We found a fair compromise that works for both.",
        "translation": "Kami menemukan jalan tengah adil yang cocok untuk keduanya."
      },
      {
        "word": "fix",
        "meaning": "memperbaiki",
        "pron": "fiks",
        "example": "Can you help me fix this broken link?",
        "translation": "Bisakah kamu membantuku memperbaiki tautan rusak ini?"
      },
      {
        "word": "patience",
        "meaning": "kesabaran",
        "pron": "PEI-syens",
        "example": "Solving tough problems takes patience.",
        "translation": "Menyelesaikan masalah sulit membutuhkan kesabaran."
      },
      {
        "word": "smoothly",
        "meaning": "dengan lancar",
        "pron": "SMUDH-li",
        "example": "Everything went smoothly after the fix.",
        "translation": "Semuanya berjalan lancar setelah perbaikannya."
      }
    ],
    "sentences": {
      "title": "Troubleshooting & Problem Solving",
      "items": [
        {
          "en": "We ran into a small snag, but we'll figure it out.",
          "id": "Kita kena kendala kecil, tapi pasti bisa kita bereskan.",
          "usage": "'Run into a snag' adalah idiom santai untuk menemui hambatan kecil.",
          "context": "Saat rencana atau tugas mengalami sedikit masalah.",
          "pron": "wi ren in-tu uh smol sneg, bat wil FI-gyer it aut"
        },
        {
          "en": "Let's take a step back and look at the big picture.",
          "id": "Yuk mundur sejenak dan lihat gambaran besarnya.",
          "usage": "Ungkapan profesional dan tenang saat sedang buntu.",
          "context": "Diskusi pemecahan masalah.",
          "pron": "lets teik uh step bek end luk et dhe big PIK-cer"
        },
        {
          "en": "What's our backup plan if this doesn't work?",
          "id": "Apa rencana cadangan kita kalau ini gak berhasil?",
          "usage": "Mengajak berpikir antisipatif secara natural.",
          "context": "Menyiapkan alternatif solusi.",
          "pron": "wats aur BEK-ap plen if dhis DA-zent werk"
        },
        {
          "en": "That's a fair compromise—I'm good with that.",
          "id": "Itu jalan tengah yang adil—aku setuju.",
          "usage": "'I'm good with that' sangat sering dipakai native speaker untuk menyatakan setuju.",
          "context": "Menyepakati solusi bersama.",
          "pron": "dhets uh fer KAM-pruh-maiz—aim gud widh dhet"
        },
        {
          "en": "At least we caught the mistake early.",
          "id": "Setidaknya kita sadar kesalahannya lebih awal.",
          "usage": "Cara positif merespons kesalahan yang masih bisa diperbaiki.",
          "context": "Saat menemukan error sebelum deadline.",
          "pron": "et list wi kot dhe mi-STEIK ER-li"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "Hey, we ran into a small issue—the audio file won't play.",
          "id": "Hei, kita kena kendala kecil—file audionya gak mau diputar."
        },
        {
          "speaker": 2,
          "en": "No worries, let's figure it out. Have we tried an alternative browser?",
          "id": "Santai aja, yuk kita cari tahu. Udah coba browser alternatif belum?"
        },
        {
          "speaker": 1,
          "en": "Good call! I just switched browsers and it works smoothly now.",
          "id": "Ide bagus! Aku baru ganti browser dan sekarang jalan lancar."
        },
        {
          "speaker": 2,
          "en": "Awesome! At least we caught it before our presentation.",
          "id": "Mantap! Setidaknya ketahuan sebelum presentasi kita."
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "Don't worry, we'll ___ it out together.",
        "options": [
          "figure",
          "figuring",
          "figured",
          "figures"
        ],
        "answer": "figure",
        "explanation": "Setelah 'we'll' (we will), selalu gunakan verb 1: 'figure it out'."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'She made a big mistake, but she fixed smooth.'",
        "options": [
          "She made a big mistake, but she fixed it smoothly.",
          "She did a big mistake, but she fixed smoothly.",
          "She made a big mistake, but she fix it smoothly.",
          "She made big mistake, but she fixed it smooth."
        ],
        "answer": "She made a big mistake, but she fixed it smoothly.",
        "explanation": "Gunakan kata keterangan (adverb) 'smoothly' untuk menjelaskan kata kerja 'fixed', dan sertakan objek 'it'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat mencari solusi:",
        "words": [
          "practical",
          "a",
          "That's",
          "really",
          "solution."
        ],
        "answer": "That's a really practical solution.",
        "explanation": "Urutan: 'That's + a + adverb (really) + adjective (practical) + noun (solution)'."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Jangan khawatir, kita akan memecahkannya bersama.",
        "answer": "Don't worry, we'll figure it out together.",
        "keywords": [
          "figure",
          "together"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "That's a fair compromise—I'm good with that.",
        "answer": "Itu jalan tengah yang adil—saya setuju.",
        "keywords": [
          "kompromi",
          "setuju"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Ada kesalahan kecil di proyekmu, tapi untungnya ketahuan cepat. Katakan dengan tenang.",
        "sample": "It's just a small mistake, at least we caught it early and can fix it!",
        "keywords": [
          "mistake",
          "fix"
        ]
      }
    ],
    "conversation": {
      "title": "Handling a Last-Minute Problem",
      "context": "Orang 1 dan Orang 2 menyelesaikan kendala teknis dengan tenang.",
      "turns": [
        {
          "speaker": 1,
          "line": "Uh oh, we ran into an issue—the cafe we planned to visit is closed.",
          "hint": "Tawarkan alternatif solusi.",
          "choices": [
            "No problem! Let's find an alternative nearby.",
            "Don't worry, we'll figure it out—what's our backup plan?",
            "At least we noticed before walking all the way there!"
          ]
        },
        {
          "speaker": 2,
          "line": "How about we study at the library first, then grab food later?",
          "hint": "Respons usulan kompromi tersebut.",
          "choices": [
            "That's a fair compromise—I'm good with that!",
            "Really practical solution, let's do it.",
            "Works for me! Everything will go smoothly."
          ]
        },
        {
          "speaker": 1,
          "line": "Thanks for handling it with so much patience.",
          "hint": "Balas dengan ramah.",
          "choices": [
            "Anytime! That's what partners are for.",
            "No stress at all, let's head over!",
            "Glad we solved it fast!"
          ]
        }
      ]
    }
  },
  {
    "day": 19,
    "theme": "Expressing Opinions and Discussions",
    "themeId": "Mengungkapkan Pendapat dan Diskusi",
    "recommendedLevel": "Intermediate",
    "summary": "Kosakata untuk berdiskusi, menyampaikan argumen secara sopan, serta menyetujui atau berbeda pendapat.",
    "vocab": [
      {
        "word": "opinion",
        "meaning": "pendapat",
        "pron": "uh-PIN-yen",
        "example": "In my opinion, daily practice beats cramming.",
        "translation": "Menurut pendapatku, latihan harian mengalahkan belajar ngebut."
      },
      {
        "word": "agree",
        "meaning": "setuju",
        "pron": "uh-GRI",
        "example": "I totally agree with your point.",
        "translation": "Saya sangat setuju dengan poinmu."
      },
      {
        "word": "perspective",
        "meaning": "sudut pandang",
        "pron": "per-SPEK-tiv",
        "example": "That gives me a whole new perspective.",
        "translation": "Itu memberiku sudut pandang yang sama sekali baru."
      },
      {
        "word": "reason",
        "meaning": "alasan",
        "pron": "RI-zen",
        "example": "The main reason is consistency.",
        "translation": "Alasan utamanya adalah konsistensi."
      },
      {
        "word": "prefer",
        "meaning": "lebih memilih",
        "pron": "pri-FER",
        "example": "I prefer learning with a partner over studying alone.",
        "translation": "Saya lebih memilih belajar dengan rekan daripada sendiri."
      },
      {
        "word": "consider",
        "meaning": "mempertimbangkan",
        "pron": "ken-SI-der",
        "example": "We should consider both sides before deciding.",
        "translation": "Kita harus mempertimbangkan kedua sisi sebelum memutuskan."
      },
      {
        "word": "convince",
        "meaning": "meyakinkan",
        "pron": "ken-VINS",
        "example": "You've convinced me—let's try your method!",
        "translation": "Kamu sudah meyakinkanku—ayo coba metodemu!"
      },
      {
        "word": "reasonable",
        "meaning": "masuk akal",
        "pron": "RI-zuh-nuh-bel",
        "example": "That sounds like a reasonable argument.",
        "translation": "Itu terdengar seperti argumen yang masuk akal."
      },
      {
        "word": "honestly",
        "meaning": "jujur saja",
        "pron": "A-nest-li",
        "example": "Honestly, I think speaking is the hardest part.",
        "translation": "Jujur saja, menurutku berbicara adalah bagian tersulit."
      },
      {
        "word": "clarify",
        "meaning": "memperjelas",
        "pron": "KLE-ruh-fai",
        "example": "Could you clarify what you mean by that?",
        "translation": "Bisakah kamu memperjelas maksudmu?"
      },
      {
        "word": "debate",
        "meaning": "berdebat / diskusi pro-kontra",
        "pron": "di-BEIT",
        "example": "We had a fun debate about movies vs. books.",
        "translation": "Kami punya diskusi seru soal film vs buku."
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "I totally agree ___ your perspective on this.",
        "options": [
          "with",
          "to",
          "on",
          "for"
        ],
        "answer": "with",
        "explanation": "Gunakan 'agree with' untuk seseorang, pendapat, atau sudut pandang."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'I am agree with your opinion.'",
        "options": [
          "I agree with your opinion.",
          "I am agreeing with your opinion.",
          "I agree to your opinion.",
          "I agrees with your opinion."
        ],
        "answer": "I agree with your opinion.",
        "explanation": "'Agree' adalah kata kerja (verb), bukan kata sifat—jadi jangan pakai 'am' sebelum 'agree'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat meminta penjelasan:",
        "words": [
          "what",
          "you",
          "Could",
          "clarify",
          "mean?",
          "you"
        ],
        "answer": "Could you clarify what you mean?",
        "explanation": "Kalimat sopan untuk memastikan pemahaman dalam diskusi."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Jujur saja, menurutku latihan setiap hari jauh lebih efektif.",
        "answer": "Honestly, I think practicing every day is much more effective.",
        "keywords": [
          "honestly",
          "think"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "That gives me a whole new perspective.",
        "answer": "Itu memberiku sudut pandang yang sama sekali baru.",
        "keywords": [
          "sudut pandang",
          "baru"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Sampaikan pendapatmu apakah belajar berdua lebih baik daripada belajar sendiri.",
        "sample": "In my opinion, I prefer learning with a partner because it keeps us consistent.",
        "keywords": [
          "opinion",
          "prefer"
        ]
      }
    ],
    "conversation": {
      "title": "Movies vs. Podcasts for Learning English",
      "context": "Orang 1 dan Orang 2 berdiskusi tentang media belajar bahasa Inggris terbaik.",
      "turns": [
        {
          "speaker": 1,
          "line": "Honestly, I prefer watching American movies over listening to podcasts. What's your opinion?",
          "hint": "Sampaikan pendapatmu dengan sopan.",
          "choices": [
            "I see your perspective, though podcasts are great while commuting.",
            "I totally agree! Seeing expressions helps me understand better.",
            "That's reasonable, I think combining both works best."
          ]
        },
        {
          "speaker": 2,
          "line": "Could you clarify why you find movies easier to follow?",
          "hint": "Jelaskan alasanmu.",
          "choices": [
            "The main reason is visual context makes new words obvious.",
            "Because you hear natural speed and see body language.",
            "Honestly, movies just keep me more entertained!"
          ]
        },
        {
          "speaker": 1,
          "line": "Fair point! You've convinced me to try both this week.",
          "hint": "Tutup diskusi dengan positif.",
          "choices": [
            "Glad we considered both sides!",
            "Awesome, let's pick a show and a podcast!",
            "Love a good friendly debate!"
          ]
        }
      ]
    }
  },
  {
    "day": 20,
    "theme": "Career Goals and Interviews",
    "themeId": "Target Karier dan Wawancara",
    "recommendedLevel": "Upper Intermediate",
    "summary": "Kosakata profesional untuk menjelaskan kekuatan diri, tujuan karier, dan menjawab pertanyaan wawancara.",
    "vocab": [
      {
        "word": "strength",
        "meaning": "kelebihan / kekuatan diri",
        "pron": "strengkth",
        "example": "My biggest strength is staying calm under pressure.",
        "translation": "Kekuatan terbesarku adalah tetap tenang di bawah tekanan."
      },
      {
        "word": "achieve",
        "meaning": "mencapai",
        "pron": "uh-CIV",
        "example": "What goal do you hope to achieve this year?",
        "translation": "Tujuan apa yang ingin kamu capai tahun ini?"
      },
      {
        "word": "collaborate",
        "meaning": "berkolaborasi",
        "pron": "kuh-LE-buh-reit",
        "example": "I love collaborating with creative teammates.",
        "translation": "Saya suka berkolaborasi dengan rekan tim yang kreatif."
      },
      {
        "word": "adaptable",
        "meaning": "mudah beradaptasi",
        "pron": "uh-DEP-tuh-bel",
        "example": "Being adaptable is huge in a fast-paced team.",
        "translation": "Mudah beradaptasi sangat penting di tim yang serba cepat."
      },
      {
        "word": "initiative",
        "meaning": "inisiatif",
        "pron": "i-NI-syuh-tiv",
        "example": "Managers notice when you take initiative.",
        "translation": "Manajer memperhatikan saat kamu mengambil inisiatif."
      },
      {
        "word": "portfolio",
        "meaning": "portofolio karya",
        "pron": "port-FOU-li-ou",
        "example": "I added two new web projects to my portfolio.",
        "translation": "Saya menambahkan dua proyek web baru ke portofolioku."
      },
      {
        "word": "mentor",
        "meaning": "mentor / pembimbing",
        "pron": "MEN-tor",
        "example": "Finding a good mentor accelerates your growth.",
        "translation": "Menemukan mentor yang baik mempercepat perkembanganmu."
      },
      {
        "word": "ambitious",
        "meaning": "ambisius / bercita-cita tinggi",
        "pron": "em-BI-syus",
        "example": "She set an ambitious career target for herself.",
        "translation": "Dia menetapkan target karier yang ambisius untuk dirinya."
      },
      {
        "word": "communicate",
        "meaning": "berkomunikasi",
        "pron": "kuh-MYU-ni-keit",
        "example": "Clear teams communicate expectations early.",
        "translation": "Tim yang baik mengomunikasikan ekspektasi sejak awal."
      },
      {
        "word": "feedback",
        "meaning": "umpan balik",
        "pron": "FID-bek",
        "example": "Constructive feedback helps me improve faster.",
        "translation": "Umpan balik yang membangun membantuku berkembang lebih cepat."
      },
      {
        "word": "milestone",
        "meaning": "tonggak pencapaian",
        "pron": "MAIL-stoun",
        "example": "Launching our first app was a huge milestone.",
        "translation": "Meluncurkan aplikasi pertama kami adalah tonggak pencapaian besar."
      }
    ],
    "sentences": {
      "title": "Interview & Career Confidence",
      "items": [
        {
          "en": "I thrive in environments where I can collaborate and learn.",
          "id": "Saya berkembang pesat di lingkungan di mana saya bisa berkolaborasi dan belajar.",
          "usage": "'Thrive' berarti berkembang sangat baik; kalimat favorit pewawancara di AS.",
          "context": "Menjawab pertanyaan gaya kerja saat interview.",
          "pron": "ai thraiv in in-VAI-ren-ments wer ai ken kuh-LE-buh-reit end lern"
        },
        {
          "en": "I'm a quick learner and pretty adaptable.",
          "id": "Saya cepat belajar dan cukup mudah beradaptasi.",
          "usage": "Cara percaya diri namun tetap rendah hati menjelaskan keunggulan diri.",
          "context": "Menjawab 'What are your strengths?'.",
          "pron": "aim uh kwik LER-ner end PRI-ti uh-DEP-tuh-bel"
        },
        {
          "en": "I always welcome constructive feedback.",
          "id": "Saya selalu terbuka terhadap masukan yang membangun.",
          "usage": "Menunjukkan sikap profesional dan growth mindset.",
          "context": "Diskusi evaluasi atau wawancara kerja.",
          "pron": "ai OL-weiz WEL-kam ken-STRAK-tiv FID-bek"
        },
        {
          "en": "Taking initiative helped our team hit that milestone.",
          "id": "Mengambil inisiatif membantu tim kami mencapai tonggak itu.",
          "usage": "Format cerita pencapaian singkat yang kuat.",
          "context": "Menceritakan pengalaman proyek saat interview.",
          "pron": "TEI-king i-NI-syuh-tiv helpt aur tim hit dhet MAIL-stoun"
        },
        {
          "en": "Where do you see yourself in three years?",
          "id": "Di mana kamu melihat dirimu tiga tahun ke depan?",
          "usage": "Pertanyaan klasik wawancara tentang rencana karier.",
          "context": "Simulasi wawancara kerja.",
          "pron": "wer du yu si yor-SELF in thri yirz"
        }
      ],
      "dialogue": [
        {
          "speaker": 1,
          "en": "Let's practice an interview question: What would you say is your biggest strength?",
          "id": "Yuk latihan pertanyaan interview: Menurutmu apa kelebihan terbesarmu?"
        },
        {
          "speaker": 2,
          "en": "I'd say I'm adaptable and I thrive when collaborating with a team.",
          "id": "Menurutku aku mudah beradaptasi dan berkembang saat berkolaborasi dengan tim."
        },
        {
          "speaker": 1,
          "en": "Nice answer! And how do you handle constructive feedback?",
          "id": "Jawaban bagus! Terus gimana kamu menyikapi masukan yang membangun?"
        },
        {
          "speaker": 2,
          "en": "I always welcome feedback—it's the fastest way to achieve my milestones.",
          "id": "Aku selalu terbuka pada masukan—itu cara tercepat mencapai targetku."
        }
      ]
    },
    "grammar": [
      {
        "type": "fill",
        "prompt": "I love ___ with teammates who communicate clearly.",
        "options": [
          "collaborating",
          "collaborate",
          "collaborated",
          "collaborates"
        ],
        "answer": "collaborating",
        "explanation": "Setelah 'love', gunakan gerund ('collaborating') untuk menekankan kesenangan terhadap aktivitas."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'She gave me a good feedbacks on my portfolio.'",
        "options": [
          "She gave me good feedback on my portfolio.",
          "She gave me many feedbacks on my portfolio.",
          "She gave me a feedbacks on my portfolio.",
          "She give me good feedback on my portfolio."
        ],
        "answer": "She gave me good feedback on my portfolio.",
        "explanation": "'Feedback' adalah uncountable noun (tidak memakai 'a' dan tidak ditambah '-s')."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat wawancara:",
        "words": [
          "always",
          "I",
          "feedback.",
          "constructive",
          "welcome"
        ],
        "answer": "I always welcome constructive feedback.",
        "explanation": "Adverb frekuensi 'always' diletakkan sebelum kata kerja utama 'welcome'."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Saya cepat belajar dan cukup mudah beradaptasi.",
        "answer": "I'm a quick learner and pretty adaptable.",
        "keywords": [
          "learner",
          "adaptable"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Launching our first app was a huge milestone.",
        "answer": "Meluncurkan aplikasi pertama kami adalah tonggak pencapaian besar.",
        "keywords": [
          "aplikasi",
          "pencapaian"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Jawab pertanyaan wawancara: 'What is your biggest strength?'",
        "sample": "My biggest strength is taking initiative and communicating clearly.",
        "keywords": [
          "strength",
          "initiative"
        ]
      }
    ],
    "conversation": {
      "title": "Mock Job Interview Practice",
      "context": "Orang 1 menjadi pewawancara dan Orang 2 menjadi kandidat.",
      "turns": [
        {
          "speaker": 1,
          "line": "Thanks for coming in! Tell me about one milestone you're proud of.",
          "hint": "Ceritakan pencapaian proyek atau belajarmu.",
          "choices": [
            "Building my portfolio from scratch was a huge milestone.",
            "Leading a team project and communicating clearly to finish on time.",
            "Staying consistent with daily English practice for three weeks!"
          ]
        },
        {
          "speaker": 2,
          "line": "Great! What kind of work environment do you thrive in?",
          "hint": "Jelaskan lingkungan kerja idealmu.",
          "choices": [
            "I thrive in collaborative teams that welcome feedback.",
            "Somewhere ambitious where taking initiative is valued.",
            "A supportive team with a great mentor."
          ]
        },
        {
          "speaker": 1,
          "line": "Awesome job! Your answers sounded natural and confident.",
          "hint": "Berikan respons positif dan tukar peran.",
          "choices": [
            "Thanks! Now let's switch roles and practice yours.",
            "Appreciate the feedback! That felt much smoother.",
            "Glad to hear it—practice really pays off!"
          ]
        }
      ]
    }
  },
  {
    "day": 21,
    "theme": "Natural Native Expressions and Idioms",
    "themeId": "Ekspresi Natural Native Speaker",
    "recommendedLevel": "Upper Intermediate",
    "summary": "Ungkapan spontan dan idiom sehari-hari yang membuat bahasa Inggrismu terdengar luwes seperti penutur asli Amerika.",
    "vocab": [
      {
        "word": "no-brainer",
        "meaning": "keputusan yang sangat jelas / mudah",
        "pron": "nou-BREI-ner",
        "example": "Practicing ten minutes a day is a no-brainer.",
        "translation": "Latihan sepuluh menit sehari adalah keputusan yang sudah pasti bagus."
      },
      {
        "word": "wrap up",
        "meaning": "menyelesaikan / menutup",
        "pron": "rep ap",
        "example": "Let's wrap up this session with a quick quiz.",
        "translation": "Ayo tutup sesi ini dengan kuis singkat."
      },
      {
        "word": "catch up",
        "meaning": "mengejar ketertinggalan / temu kangen",
        "pron": "kec ap",
        "example": "Let's grab coffee and catch up soon!",
        "translation": "Yuk ngopi sambil temu kangen sebentar lagi!"
      },
      {
        "word": "spot-on",
        "meaning": "tepat sekali / akurat banget",
        "pron": "spat-on",
        "example": "Your pronunciation on that word was spot-on!",
        "translation": "Pengucapanmu pada kata itu tepat sekali!"
      },
      {
        "word": "hang in there",
        "meaning": "bertahanlah / semangat terus",
        "pron": "heng in dher",
        "example": "Hang in there—you're almost done!",
        "translation": "Semangat terus—kamu hampir selesai!"
      },
      {
        "word": "on the same page",
        "meaning": "sepaham / sejalan",
        "pron": "on dhe seim peij",
        "example": "Glad we're on the same page about the plan.",
        "translation": "Senang kita sepaham soal rencananya."
      },
      {
        "word": "pay off",
        "meaning": "membuahkan hasil",
        "pron": "pei of",
        "example": "All your hard work is starting to pay off.",
        "translation": "Semua kerja kerasmu mulai membuahkan hasil."
      },
      {
        "word": "touch base",
        "meaning": "menghubungi singkat untuk update",
        "pron": "tac beis",
        "example": "Let's touch base tomorrow morning.",
        "translation": "Yuk saling kontak sebentar besok pagi."
      },
      {
        "word": "wing it",
        "meaning": "improvisasi tanpa persiapan kaku",
        "pron": "wing it",
        "example": "I didn't memorize a script, I'll just wing it.",
        "translation": "Saya tidak menghafal naskah, saya improvisasi saja."
      },
      {
        "word": "game-changer",
        "meaning": "pengubah keadaan / terobosan besar",
        "pron": "GEIM-cein-jer",
        "example": "Spaced repetition is a total game-changer.",
        "translation": "Pengulangan berkala benar-benar terobosan besar."
      },
      {
        "word": "keep it up",
        "meaning": "pertahankan terus",
        "pron": "kip it ap",
        "example": "You're doing amazing—keep it up!",
        "translation": "Kamu melakukannya dengan luar biasa—pertahankan terus!"
      }
    ],
    "grammar": [
      {
        "type": "fill",
        "prompt": "All our daily practice is finally starting to ___ off!",
        "options": [
          "pay",
          "paying",
          "paid",
          "pays"
        ],
        "answer": "pay",
        "explanation": "Setelah 'starting to', gunakan verb 1: 'pay off' (membuahkan hasil)."
      },
      {
        "type": "fix",
        "prompt": "Perbaiki kalimat: 'Let's wrap up it and take a break.'",
        "options": [
          "Let's wrap it up and take a break.",
          "Let's wrapping it up and take a break.",
          "Let's wrap up this it and take a break.",
          "Let's wrapped it up and take a break."
        ],
        "answer": "Let's wrap it up and take a break.",
        "explanation": "Untuk phrasal verb yang bisa dipisah dengan kata ganti 'it', letakkan 'it' di tengah: 'wrap it up'."
      },
      {
        "type": "order",
        "prompt": "Susun kalimat sepaham:",
        "words": [
          "the",
          "Glad",
          "on",
          "we're",
          "page!",
          "same"
        ],
        "answer": "Glad we're on the same page!",
        "explanation": "Idiom 'on the same page' berarti memiliki pemahaman yang sama."
      }
    ],
    "translation": [
      {
        "direction": "ID-EN",
        "prompt": "Semua kerja keras kita mulai membuahkan hasil!",
        "answer": "All our hard work is starting to pay off!",
        "keywords": [
          "pay off",
          "work"
        ]
      },
      {
        "direction": "EN-ID",
        "prompt": "Your pronunciation on that word was spot-on!",
        "answer": "Pengucapanmu pada kata itu tepat sekali!",
        "keywords": [
          "pengucapan",
          "tepat"
        ]
      },
      {
        "direction": "SITUATION",
        "prompt": "Beri semangat ke rekan belajarmu untuk mempertahankan kebiasaan belajar setiap hari.",
        "sample": "Your progress is spot-on—keep it up, it's really paying off!",
        "keywords": [
          "keep it up",
          "pay off"
        ]
      }
    ],
    "conversation": {
      "title": "Wrapping Up Week 3 Together",
      "context": "Orang 1 dan Orang 2 merefleksikan kemajuan belajar mereka setelah 3 minggu.",
      "turns": [
        {
          "speaker": 1,
          "line": "Can you believe we made it to Day 21? Practicing together was a total game-changer!",
          "hint": "Respons dengan ekspresi natural.",
          "choices": [
            "Seriously, it's a no-brainer! All our effort is paying off.",
            "Your pronunciation has been spot-on lately—keep it up!",
            "Right? I don't even feel scared to wing it anymore."
          ]
        },
        {
          "speaker": 2,
          "line": "Let's wrap up today's session and touch base before our Weekly Evaluation.",
          "hint": "Tunjukkan bahwa kalian sepaham.",
          "choices": [
            "Glad we're on the same page! Let's crush the quiz.",
            "Deal! Let's also catch up over coffee after.",
            "Sounds great—hang in there, almost done!"
          ]
        },
        {
          "speaker": 1,
          "line": "Let's keep it up all the way to Day 100!",
          "hint": "Tutup dengan penuh semangat.",
          "choices": [
            "100%! We've got this!",
            "Count me in—sky's the limit!",
            "Definitely, let's keep building this habit!"
          ]
        }
      ]
    }
  }
];

const FUTURE_ROADMAP = [
  {
    "day": 22,
    "theme": "Cooking and Kitchen Talk",
    "recommendedLevel": "Elementary"
  },
  {
    "day": 23,
    "theme": "Movies, Music, and Pop Culture",
    "recommendedLevel": "Elementary"
  },
  {
    "day": 24,
    "theme": "Sports and Staying Active",
    "recommendedLevel": "Elementary"
  },
  {
    "day": 25,
    "theme": "At the Doctor and Pharmacy",
    "recommendedLevel": "Elementary"
  },
  {
    "day": 26,
    "theme": "Banking and Online Payments",
    "recommendedLevel": "Elementary"
  },
  {
    "day": 27,
    "theme": "Housing, Renting, and Roommates",
    "recommendedLevel": "Elementary"
  },
  {
    "day": 28,
    "theme": "Pets and Animals",
    "recommendedLevel": "Elementary"
  },
  {
    "day": 29,
    "theme": "Festivals, Holidays, and Traditions",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 30,
    "theme": "Online Shopping and Customer Service",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 31,
    "theme": "Time Management and Productivity",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 32,
    "theme": "Networking and Small Talk",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 33,
    "theme": "Describing People and Personalities",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 34,
    "theme": "News and Current Events",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 35,
    "theme": "Environment and Sustainability",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 36,
    "theme": "Public Speaking and Presentations",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 37,
    "theme": "Negotiating and Compromising",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 38,
    "theme": "Storytelling and Past Memories",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 39,
    "theme": "Travel Emergencies and Problem Solving",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 40,
    "theme": "Digital Privacy and Cybersecurity",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 41,
    "theme": "Personal Finance and Investing Basics",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 42,
    "theme": "Teamwork and Leadership",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 43,
    "theme": "Food Culture and Restaurant Reviews",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 44,
    "theme": "Mental Health and Mindfulness",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 45,
    "theme": "Learning Styles and Study Hacks",
    "recommendedLevel": "Intermediate"
  },
  {
    "day": 46,
    "theme": "Entrepreneurship and Side Hustles",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 47,
    "theme": "Artificial Intelligence in Daily Life",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 48,
    "theme": "Cross-Cultural Communication",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 49,
    "theme": "Handling Criticism Gracefully",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 50,
    "theme": "Halfway Milestone: Conversational Fluency",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 51,
    "theme": "Humor, Sarcasm, and Wordplay",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 52,
    "theme": "Debating Ethics and Technology",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 53,
    "theme": "Remote Work and Global Teams",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 54,
    "theme": "Creative Problem Solving",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 55,
    "theme": "Art, Design, and Aesthetics",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 56,
    "theme": "Science and Everyday Curiosities",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 57,
    "theme": "Urban Living vs. Quiet Towns",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 58,
    "theme": "Volunteering and Community Impact",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 59,
    "theme": "Minimalism and Intentional Living",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 60,
    "theme": "Two-Month Fluency Checkpoint",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 61,
    "theme": "Persuasive Speaking and Pitching",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 62,
    "theme": "Conflict Resolution in Relationships",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 63,
    "theme": "Books, Podcasts, and Lifelong Learning",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 64,
    "theme": "Travel Stories and Cultural Shocks",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 65,
    "theme": "Career Transitions and Upskilling",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 66,
    "theme": "Workplace Idioms and Phrasal Verbs",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 67,
    "theme": "Consumer Psychology and Smart Choices",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 68,
    "theme": "Future Trends and Innovation",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 69,
    "theme": "Media Literacy and Fact-Checking",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 70,
    "theme": "Spontaneous Storytelling Challenge",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 71,
    "theme": "Emotional Intelligence at Work",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 72,
    "theme": "Hosting Guests and Hospitality",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 73,
    "theme": "Fitness Goals and Nutrition Myths",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 74,
    "theme": "Photography, Video, and Content Creation",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 75,
    "theme": "Three-Quarter Milestone Review",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 76,
    "theme": "Expressing Nuance and Politeness",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 77,
    "theme": "Handling Unexpected Changes",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 78,
    "theme": "Mentorship and Giving Advice",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 79,
    "theme": "Global Economy in Simple Terms",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 80,
    "theme": "American Slang vs. Everyday Politeness",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 81,
    "theme": "Building Long-Term Habits",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 82,
    "theme": "Comparing Cultures and Perspectives",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 83,
    "theme": "Project Planning and Deadlines",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 84,
    "theme": "Customer Experience and Service",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 85,
    "theme": "Philosophy of Happiness",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 86,
    "theme": "Outdoor Adventures and Nature",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 87,
    "theme": "Modern Architecture and Smart Cities",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 88,
    "theme": "Music Genres and Live Concerts",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 89,
    "theme": "Productivity Tools and Workflows",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 90,
    "theme": "Three-Month Mastery Checkpoint",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 91,
    "theme": "Impromptu Q&A and Rapid Responses",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 92,
    "theme": "Summarizing Articles and Videos",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 93,
    "theme": "Negotiating Offers and Salaries",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 94,
    "theme": "Hosting a Podcast Episode",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 95,
    "theme": "Giving Constructive Reviews",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 96,
    "theme": "Nuanced Phrasal Verbs in Action",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 97,
    "theme": "Real-World Case Discussions",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 98,
    "theme": "Expressing Hypothetical Scenarios",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 99,
    "theme": "Reflecting on Growth and Lessons Learned",
    "recommendedLevel": "Upper Intermediate"
  },
  {
    "day": 100,
    "theme": "Day 100 Celebration: Natural American Fluency",
    "recommendedLevel": "Upper Intermediate"
  }
];
