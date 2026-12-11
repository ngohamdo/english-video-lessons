/* Sentences marked clip are quoted from the video's YouTube captions, 9:58–11:48. */
registerLesson({
  id: "grocery-shopping",
  unit: "Daily life · Shopping",
  title: "Grocery shopping in Los Angeles",
  theme: { main: "#2f8a4c", soft: "#dff2e4", accent: "#d9662e" },
  video: {
    youtubeId: "bBETmIYTRXg",
    title: "Coffee and Grocery Shopping in Los Angeles | Slow English Vlog (B1-C1)",
    channel: "Speak English with Bo's Slow English",
    start: "9:58",
    end: "11:48"
  },

  describe: {
    tip: "Xem đoạn 9:58–11:48, rồi trả lời bằng tiếng Anh. Chưa cần đúng, cứ nói bằng từ mình đã biết.",
    questions: [
      { q: "Who is in the video?", starters: ["I can see…", "There is a young woman…"],
        model: "A young woman is filming. She is shopping with a friend." },
      { q: "Where are they?", starters: ["They are in…", "I think they are at…"],
        model: "They are in a grocery store in Los Angeles." },
      { q: "What are they doing?", starters: ["She is…", "First she… then she…"],
        model: "She is buying fruit and vegetables. She gets blackberries and avocados, then she checks her grocery list and buys cabbage and an onion." },
      { q: "When is it, do you think?", starters: ["Maybe it's…", "I'm not sure, but…"],
        model: "I'm not sure about the time, but it's a rainy day." },
      { q: "Why does she buy cabbage?", starters: ["Because she wants to…"],
        model: "Because she wants to make stuffed cabbage this week." }
    ]
  },

  words: [
    { w: "shopping cart", ipa: "/ˈʃɑːpɪŋ kɑːrt/", pos: "noun", vi: "xe đẩy mua hàng",
      clip: "Let's get a shopping cart." },
    { w: "grocery list", ipa: "/ˈɡroʊsəri lɪst/", pos: "noun", vi: "danh sách đồ cần mua",
      clip: "Ah, I have a grocery list. I forgot." },
    { w: "deal", ipa: "/diːl/", pos: "noun", vi: "món hời, giá hời",
      clip: "Wow, four avocados for $5 is a really good deal." },
    { w: "mold", ipa: "/moʊld/", pos: "noun", vi: "nấm mốc",
      clip: "I just need to check for mold." },
    { w: "unripe", ipa: "/ʌnˈraɪp/", pos: "adjective", vi: "chưa chín, còn xanh",
      clip: "I'm looking for the unripe ones, which means that they're still really green." },
    { w: "ripe", ipa: "/raɪp/", pos: "adjective", vi: "chín",
      clip: "I'll get two unripe and then two partially ripe." },
    { w: "prefer", ipa: "/prɪˈfɝː/", pos: "verb", vi: "thích hơn",
      clip: "Do you prefer regular cabbage or napa cabbage?" },
    { w: "head of cabbage", ipa: "/hed əv ˈkæbɪdʒ/", pos: "noun", vi: "một bắp cải (nguyên bắp)",
      clip: "Look at this beautiful head of cabbage." },
    { w: "check off", ipa: "/tʃek ɔːf/", pos: "phrasal verb", vi: "đánh dấu là đã xong",
      clip: "I have garlic, so I'm going to check that off." },
    { w: "medium", ipa: "/ˈmiːdiəm/", pos: "adjective", vi: "cỡ vừa",
      clip: "We need one medium yellow onion." }
  ],
  extras: [
    { w: "two for $7", vi: "2 cái giá 7 đô" },
    { w: "a bag of", vi: "một túi…" },
    { w: "head back out", vi: "quay ra ngoài" },
    { w: "shredded carrots", vi: "cà rốt bào sợi" }
  ],

  drills: [
    { a: "Let's start with {blackberries}.", label: "noun",
      subs: [
        { w: "avocados", img: "assets/img/avocado.svg" },
        { w: "strawberries", img: "assets/img/strawberry.svg" },
        { w: "grapes", img: "assets/img/grapes.svg" },
        { w: "tomatoes", img: "assets/img/tomato.svg" },
        { w: "carrots", img: "assets/img/carrot.svg" }
      ],
      yourTurn: [
        { vi: "Chúng ta bắt đầu với mẫu sofa nhé.", en: "Let's start with the sofa." }
      ] },
    { a: "Four {avocados} for $5 is a really good deal.", label: "noun",
      subs: [
        { w: "lemons", img: "assets/img/lemon.svg" },
        { w: "apples", img: "assets/img/apple.svg" },
        { w: "mangoes", img: "assets/img/mango.svg" },
        { w: "peaches", img: "assets/img/peach.svg" }
      ],
      yourTurn: [
        { vi: "Bốn cái ghế với giá 500 đô là giá rất hời.", en: "Four chairs for $500 is a really good deal." }
      ] },
    { a: "Look at this beautiful {head of cabbage}.", label: "noun phrase",
      subs: [
        { w: "head of lettuce", img: "assets/img/lettuce.svg" },
        { w: "watermelon", img: "assets/img/watermelon.svg" },
        { w: "pineapple", img: "assets/img/pineapple.svg" },
        { w: "bunch of bananas", img: "assets/img/banana.svg" },
        { w: "bunch of grapes", img: "assets/img/grapes.svg" }
      ] },
    { a: "I have {garlic}, so I'm going to check that off.", label: "noun",
      subs: [
        { w: "onions", img: "assets/img/onion.svg" },
        { w: "eggs", img: "assets/img/egg.svg" },
        { w: "cheese", img: "assets/img/cheese.svg" },
        { w: "butter", img: "assets/img/butter.svg" },
        { w: "salt", img: "assets/img/salt.svg" }
      ],
      yourTurn: [
        { vi: "Tôi có hàng mẫu rồi, nên tôi sẽ đánh dấu xong mục đó.", en: "I have the samples, so I'm going to check that off." }
      ] },
    { a: "We need one medium {yellow onion}.", label: "noun phrase",
      subs: [
        { w: "tomato", img: "assets/img/tomato.svg" },
        { w: "potato", img: "assets/img/potato.svg" },
        { w: "carrot", img: "assets/img/carrot.svg" },
        { w: "lemon", img: "assets/img/lemon.svg" }
      ] },
    { a: "I'm looking for the {unripe} ones.", label: "adjective",
      subs: [
        { w: "ripe", hint: "chín" },
        { w: "big", hint: "to" },
        { w: "cheap", hint: "rẻ" },
        { w: "fresh", hint: "tươi" }
      ],
      yourTurn: [
        { vi: "Khách đang tìm những mẫu màu trắng.", en: "The client is looking for the white ones." }
      ] },
    { a: "Do you prefer {regular cabbage} or napa cabbage?", label: "noun phrase",
      subs: [
        { w: "red cabbage", hint: "bắp cải tím" },
        { w: "lettuce", hint: "xà lách" },
        { w: "broccoli", hint: "bông cải xanh" }
      ],
      yourTurn: [
        { vi: "Anh thích vải hay da hơn?", en: "Do you prefer fabric or leather?" }
      ] }
  ],

  check: [
    { s: "Let's get a ___.", a: "shopping cart" },
    { s: "I have a ___. Let me check it.", a: "grocery list" },
    { s: "Four avocados for $5 is a really good ___.", a: "deal" },
    { s: "These are still green. They're ___.", a: "unripe" },
    { s: "Do you ___ regular cabbage or napa cabbage?", a: "prefer" },
    { s: "I have garlic, so I'm going to check that ___.", a: "off" }
  ],

  teacherNotes: "Câu trong clip lấy từ phụ đề YouTube của đoạn 9:58–11:48. Câu trả lời mẫu ở bước 1 dựa trên phụ đề, cô xem lại video để chỉnh nếu cần."
});
