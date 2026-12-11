/* Sentences marked clip are quoted from the video's YouTube captions, 8:29–11:29. */
registerLesson({
  id: "furniture-shopping",
  unit: "Daily life · Shopping",
  title: "Shopping for a new apartment",
  theme: { main: "#2a5fb8", soft: "#e1eafa", accent: "#e0a020" },
  video: {
    youtubeId: "Xt6QK40eBY4",
    title: "APARTMENT SHOPPING FOR MY NEW SPACE (i bought everything) | ikea shopping + haul",
    channel: "Zhirelle",
    start: "8:29",
    end: "11:29"
  },

  describe: {
    tip: "Xem đoạn 8:29–11:29, rồi trả lời bằng tiếng Anh. Chưa cần đúng, cứ nói bằng từ mình đã biết.",
    questions: [
      { q: "Who is in the video?", starters: ["I can see…", "There is a young woman…"],
        model: "A young woman is filming. She is shopping for her new apartment." },
      { q: "Where is she?", starters: ["She is in…", "I think she is at…"],
        model: "She is in a big furniture store, IKEA. At the end she is at her car." },
      { q: "What is she doing?", starters: ["She is looking at…", "First she… then she…"],
        model: "She looks at rugs, a basket, lamps, light bulbs and candles. Then she buys a shelf and tries to fit it in her car." },
      { q: "How much does she spend?", starters: ["She spends…"],
        model: "She spends over $300." },
      { q: "How does she feel at the end?", starters: ["She feels…", "She is…"],
        model: "She is excited, but also a little nervous because the boxes are big." }
    ]
  },

  words: [
    { w: "rug", ipa: "/rʌɡ/", pos: "noun", vi: "thảm trải sàn",
      clip: "I really need to find a cute living room rug for under my couch." },
    { w: "couch", ipa: "/kaʊtʃ/", pos: "noun", vi: "ghế sofa",
      clip: "I feel like a big plain rug under my couch and then I'll decorate would make it look really nice." },
    { w: "plain", ipa: "/pleɪn/", pos: "adjective", vi: "trơn, không hoa văn",
      clip: "This one, it's just plain white." },
    { w: "soft", ipa: "/sɔːft/", pos: "adjective", vi: "mềm",
      clip: "It's so soft." },
    { w: "basket", ipa: "/ˈbæskɪt/", pos: "noun", vi: "cái giỏ",
      clip: "This basket is so cute." },
    { w: "lamp", ipa: "/læmp/", pos: "noun", vi: "đèn (bàn, cây)",
      clip: "I really want to get a couple different lamps, especially for nighttime." },
    { w: "light bulb", ipa: "/ˈlaɪt bʌlb/", pos: "noun", vi: "bóng đèn",
      clip: "These are the light bulbs I've been looking for." },
    { w: "shelf", ipa: "/ʃelf/", pos: "noun", vi: "kệ",
      clip: "The only thing I kind of want to look at is that shelf just to see if it'll fit in my car." },
    { w: "fit", ipa: "/fɪt/", pos: "verb", vi: "vừa, lọt; nhét vừa",
      clip: "We could totally fit this." },
    { w: "check out", ipa: "/tʃek aʊt/", pos: "phrasal verb", vi: "thanh toán (ở quầy)",
      clip: "All right, we checked out and now is the moment of truth." }
  ],
  extras: [
    { w: "piece of furniture", vi: "một món đồ nội thất" },
    { w: "remote control", vi: "điều khiển từ xa" },
    { w: "smell like", vi: "có mùi như" },
    { w: "moment of truth", vi: "thời khắc quyết định" },
    { w: "expensive", vi: "đắt" }
  ],

  drills: [
    { a: "I really need to find a cute living room {rug}.", label: "noun",
      subs: [
        { w: "couch", img: "assets/img/couch.svg" },
        { w: "chair", img: "assets/img/chair.svg" },
        { w: "mirror", img: "assets/img/mirror.svg" },
        { w: "plant", img: "assets/img/plant.svg" }
      ],
      yourTurn: [
        { vi: "Khách thật sự cần tìm một cái bàn ăn đẹp.", en: "The client really needs to find a nice dining table." }
      ] },
    { a: "This basket is so {cute}.", label: "adjective",
      subs: [
        { w: "big", hint: "to" },
        { w: "cheap", hint: "rẻ" },
        { w: "heavy", hint: "nặng" },
        { w: "expensive", hint: "đắt" }
      ] },
    { a: "I think it could be so nice to hold {blankets} next to the couch.", label: "noun",
      subs: [
        { w: "books", img: "assets/img/books.svg" },
        { w: "toys", img: "assets/img/teddy-bear.svg" },
        { w: "shoes", img: "assets/img/shoes.svg" },
        { w: "pillows", hint: "gối" }
      ] },
    { a: "Will this fit in my {car}?", label: "noun",
      subs: [
        { w: "bag", img: "assets/img/handbag.svg" },
        { w: "box", img: "assets/img/box.svg" },
        { w: "suitcase", img: "assets/img/suitcase.svg" },
        { w: "bedroom", img: "assets/img/bed.svg" }
      ],
      yourTurn: [
        { vi: "Cái sofa này có vừa container 40 feet không?", en: "Will this sofa fit in a 40-foot container?" }
      ] },
    { a: "This one, it's just plain {white}.", label: "colour",
      subs: [
        { w: "black", hint: "đen" },
        { w: "grey", hint: "xám" },
        { w: "beige", hint: "be" },
        { w: "brown", hint: "nâu" }
      ],
      yourTurn: [
        { vi: "Mẫu ghế này chỉ có màu xám trơn.", en: "This chair is just plain grey." }
      ] },
    { a: "That's kind of the only {piece of furniture} that I found today that I definitely want.", label: "noun",
      subs: [
        { w: "lamp", img: "assets/img/light-bulb.svg" },
        { w: "couch", img: "assets/img/couch.svg" },
        { w: "chair", img: "assets/img/chair.svg" },
        { w: "mirror", img: "assets/img/mirror.svg" }
      ],
      yourTurn: [
        { vi: "Đây là món nội thất duy nhất mà khách chắc chắn muốn mua.", en: "This is the only piece of furniture that the client definitely wants." }
      ] }
  ],

  check: [
    { s: "I need a big ___ under my couch.", a: "rug" },
    { s: "It has no pattern. It's just ___ white.", a: "plain" },
    { s: "This blanket is so ___.", a: "soft" },
    { s: "I want a couple different ___ for nighttime.", a: "lamps" },
    { s: "Will this shelf ___ in my car?", a: "fit" },
    { s: "We ___ out and paid over $300.", a: "checked" }
  ],

  teacherNotes: "Câu trong clip lấy từ phụ đề YouTube của đoạn 8:29–11:29. Chủ đề gần công việc của Tracy: cô có thể cho học sinh đóng vai người bán giới thiệu thảm, đèn, kệ."
});
