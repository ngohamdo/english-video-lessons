/* Sentences marked clip are quoted from the video's YouTube captions (whole video, 2:53). */
registerLesson({
  id: "apartment-tour",
  unit: "Daily life · Homes",
  title: "A tour of a new apartment",
  theme: { main: "#b5446e", soft: "#f8e3eb", accent: "#3b8a6e" },
  video: {
    youtubeId: "Hn5oe5S7Gxo",
    title: "OTTAWA APARTMENT TOUR | my dream apartment",
    channel: "Maaya Carlisle",
    start: "",
    end: ""
  },

  describe: {
    tip: "Xem cả video (khoảng 3 phút), rồi trả lời bằng tiếng Anh. Chưa cần đúng, cứ nói bằng từ mình đã biết.",
    questions: [
      { q: "Who is in the video?", starters: ["I can see…", "Her name is…"],
        model: "A young woman named Maya. She lives with Jack." },
      { q: "Where is she?", starters: ["She is in…"],
        model: "She is in her new apartment in Ottawa, Canada." },
      { q: "What is she doing?", starters: ["She is showing…"],
        model: "She is showing us each room: the entryway, Jack's office, the bathroom, the kitchen, the bedroom and the balcony." },
      { q: "When is it, do you think?", starters: ["Maybe it's…", "I think it's before…"],
        model: "I think it's in the fall, because their couch comes in November." },
      { q: "What does she love about the apartment?", starters: ["She loves…"],
        model: "She loves the light, the view of the Ottawa River and the kitchen island." }
    ]
  },

  words: [
    { w: "entryway", ipa: "/ˈentriweɪ/", pos: "noun", vi: "lối vào, sảnh nhỏ",
      clip: "It's our entryway. We have places for shoes." },
    { w: "hook", ipa: "/hʊk/", pos: "noun", vi: "cái móc treo",
      clip: "We're eventually going to put hooks here in the winter for jackets." },
    { w: "bench", ipa: "/bentʃ/", pos: "noun", vi: "ghế dài",
      clip: "We have a bench." },
    { w: "view", ipa: "/vjuː/", pos: "noun", vi: "tầm nhìn, cảnh nhìn ra",
      clip: "He's got a view of the Ottawa River, which is pretty sick." },
    { w: "kitchen island", ipa: "/ˈkɪtʃən ˈaɪlənd/", pos: "noun", vi: "bàn đảo bếp",
      clip: "The kitchen island is amazing." },
    { w: "counter space", ipa: "/ˈkaʊntər speɪs/", pos: "noun", vi: "mặt bàn bếp (chỗ để làm bếp)",
      clip: "It's so nice to cook with counter space." },
    { w: "cabinet", ipa: "/ˈkæbɪnət/", pos: "noun", vi: "tủ (bếp)",
      clip: "Somehow we managed to fill all the cabinets already." },
    { w: "bed frame", ipa: "/ˈbed freɪm/", pos: "noun", vi: "khung giường",
      clip: "We're waiting on the bed frame. It's supposed to come in a couple weeks." },
    { w: "closet", ipa: "/ˈklɑːzɪt/", pos: "noun", vi: "tủ quần áo âm tường",
      clip: "But we have the bed, dresser, closet." },
    { w: "balcony", ipa: "/ˈbælkəni/", pos: "noun", vi: "ban công",
      clip: "It's a wraparound balcony. So we can walk all the way around." }
  ],
  extras: [
    { w: "pretty sick", vi: "rất đỉnh (tiếng lóng)" },
    { w: "dresser", vi: "tủ ngăn kéo" },
    { w: "work in progress", vi: "đang làm dở" },
    { w: "bear with us", vi: "mong mọi người kiên nhẫn" },
    { w: "corner unit", vi: "căn góc" }
  ],

  drills: [
    { a: "We have a {bench}.", label: "noun",
      subs: [
        { w: "couch", img: "assets/img/couch.svg" },
        { w: "bed", img: "assets/img/bed.svg" },
        { w: "mirror", img: "assets/img/mirror.svg" },
        { w: "bathtub", img: "assets/img/bathtub.svg" },
        { w: "plant", img: "assets/img/plant.svg" }
      ] },
    { a: "We have places for {shoes}.", label: "noun",
      subs: [
        { w: "jackets", img: "assets/img/jacket.svg" },
        { w: "bags", img: "assets/img/handbag.svg" },
        { w: "books", img: "assets/img/books.svg" },
        { w: "keys", img: "assets/img/key.svg" }
      ] },
    { a: "He's got a view of the {Ottawa River}.", label: "noun",
      subs: [
        { w: "sea", img: "assets/img/ocean.svg" },
        { w: "mountains", img: "assets/img/mountain.svg" },
        { w: "city", img: "assets/img/city.svg" },
        { w: "park", img: "assets/img/park.svg" }
      ],
      yourTurn: [
        { vi: "Phòng trưng bày có tầm nhìn ra sông Sài Gòn.", en: "The showroom has a view of the Saigon River." }
      ] },
    { a: "We're waiting on the {bed frame}.", label: "noun",
      subs: [
        { w: "couch", img: "assets/img/couch.svg" },
        { w: "chairs", img: "assets/img/chair.svg" },
        { w: "TV", img: "assets/img/tv.svg" },
        { w: "mirror", img: "assets/img/mirror.svg" }
      ],
      yourTurn: [
        { vi: "Khách đang chờ hàng mẫu.", en: "The client is waiting on the samples." }
      ] },
    { a: "It's supposed to come in {a couple weeks}.", label: "time",
      subs: [
        { w: "two days", hint: "2 ngày nữa" },
        { w: "a month", hint: "1 tháng nữa" },
        { w: "November", hint: "tháng 11" }
      ],
      yourTurn: [
        { vi: "Hàng dự kiến về trong 60 ngày.", en: "The order is supposed to come in 60 days." }
      ] },
    { a: "The kitchen island is {amazing}.", label: "adjective",
      subs: [
        { w: "big", hint: "to" },
        { w: "small", hint: "nhỏ" },
        { w: "new", hint: "mới" },
        { w: "beautiful", hint: "đẹp" }
      ] }
  ],

  check: [
    { s: "This is our ___. We have places for shoes.", a: "entryway" },
    { s: "We're going to put ___ here for jackets.", a: "hooks" },
    { s: "He's got a ___ of the river.", a: "view" },
    { s: "It's so nice to cook with counter ___.", a: "space" },
    { s: "We're waiting on the bed ___.", a: "frame" },
    { s: "It's a wraparound ___, so we can walk all the way around.", a: "balcony" }
  ],

  teacherNotes: "Câu trong clip lấy từ phụ đề YouTube của cả video. Phụ đề có vài chỗ sai: 'our coach' thực ra là 'our couch'. Câu 'pretty sick' là tiếng lóng nghĩa là rất đẹp, rất đỉnh."
});
