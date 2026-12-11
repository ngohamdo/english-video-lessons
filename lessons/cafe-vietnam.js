/* Sentences marked clip are quoted from the video's YouTube captions, 0:22–2:40. */
registerLesson({
  id: "cafe-vietnam",
  unit: "Daily life · Eating out",
  title: "At a café in Vietnam",
  theme: { main: "#8a5a3c", soft: "#f3e6dc", accent: "#2f8a7a" },
  video: {
    youtubeId: "SSIpq-ny9Kc",
    title: "Café Hopping & Learning English with us | comprehensible input",
    channel: "English by Jay - Sprout",
    start: "0:22",
    end: "2:40"
  },

  describe: {
    tip: "Xem đoạn 0:22–2:40, rồi trả lời bằng tiếng Anh. Chưa cần đúng, cứ nói bằng từ mình đã biết.",
    questions: [
      { q: "Who is in the video?", starters: ["I can see…", "There are two people:…"],
        model: "There are two people: the man who is talking (an English teacher) and his friend Chang." },
      { q: "Where are they?", starters: ["They are in…", "I think they are at…"],
        model: "They are at a café called Wonderlust, in Vietnam. They sit on a balcony." },
      { q: "What are they doing?", starters: ["They are…", "First they… then he…"],
        model: "They are having drinks. He shows us things in the café, then he buys postcards in the gift shop." },
      { q: "When is it, do you think?", starters: ["Maybe it's…", "I'm not sure, but…"],
        model: "I'm not sure. Maybe it's in the afternoon." },
      { q: "How does he pay?", starters: ["He pays by…", "He uses…"],
        model: "He taps his card on the card reader. He also pays with a 50,000 dong note." }
    ]
  },

  words: [
    { w: "straw", ipa: "/strɔː/", pos: "noun", vi: "ống hút",
      clip: "I've got a salted coffee and this is a straw." },
    { w: "teaspoon", ipa: "/ˈtiːspuːn/", pos: "noun", vi: "thìa nhỏ, muỗng cà phê",
      clip: "This is a teaspoon." },
    { w: "stir", ipa: "/stɝː/", pos: "verb", vi: "khuấy",
      clip: "Now Chang is stirring her matcha coconut with a teaspoon." },
    { w: "cushion", ipa: "/ˈkʊʃən/", pos: "noun", vi: "nệm ngồi, gối tựa",
      clip: "This is a chair with a cushion on the chair." },
    { w: "balcony", ipa: "/ˈbælkəni/", pos: "noun", vi: "ban công",
      clip: "This is the rail, a metal rail, and it's on a balcony." },
    { w: "staff only", ipa: "/stæf ˈoʊnli/", pos: "phrase", vi: "chỉ dành cho nhân viên",
      clip: "This is a sign that says staff only, so don't go in there." },
    { w: "grind", ipa: "/ɡraɪnd/", pos: "verb", vi: "xay",
      clip: "That is a coffee grinder where you grind your beans." },
    { w: "tap", ipa: "/tæp/", pos: "verb", vi: "chạm, quẹt (thẻ)",
      clip: "This is where you tap your card." },
    { w: "receipt", ipa: "/rɪˈsiːt/", pos: "noun", vi: "hóa đơn, biên lai",
      clip: "This is the receipt." },
    { w: "change", ipa: "/tʃeɪndʒ/", pos: "noun", vi: "tiền thối lại",
      clip: "This is the change." }
  ],
  extras: [
    { w: "wanderlust", vi: "niềm khao khát đi du lịch" },
    { w: "barista", vi: "người pha cà phê" },
    { w: "bank note", vi: "tờ tiền giấy" },
    { w: "staircase", vi: "cầu thang" }
  ],

  drills: [
    { a: "This is a {mirror}.", label: "noun",
      subs: [
        { w: "chair", img: "assets/img/chair.svg" },
        { w: "plant", img: "assets/img/plant.svg" },
        { w: "door", img: "assets/img/door.svg" },
        { w: "window", img: "assets/img/window.svg" },
        { w: "teaspoon", img: "assets/img/spoon.svg" }
      ],
      yourTurn: [
        { vi: "Đây là cái ghế có nệm ngồi.", en: "This is a chair with a cushion on it." }
      ] },
    { a: "I've got {a salted coffee}.", label: "noun phrase",
      subs: [
        { w: "a green tea", img: "assets/img/green-tea.svg" },
        { w: "a glass of milk", img: "assets/img/milk.svg" },
        { w: "a piece of cake", img: "assets/img/cake.svg" },
        { w: "a smoothie", img: "assets/img/smoothie.svg" },
        { w: "a croissant", img: "assets/img/croissant.svg" }
      ] },
    { a: "Now Chang is {stirring} her matcha coconut.", label: "verb",
      subs: [
        { w: "drinking", hint: "đang uống" },
        { w: "tasting", hint: "đang nếm" },
        { w: "filming", hint: "đang quay phim" },
        { w: "holding", hint: "đang cầm" }
      ] },
    { a: "I'm going to buy these {postcards} from the gift shop.", label: "noun",
      subs: [
        { w: "candles", img: "assets/img/candle.svg" },
        { w: "books", img: "assets/img/books.svg" },
        { w: "bags", img: "assets/img/handbag.svg" },
        { w: "gifts", img: "assets/img/gift.svg" }
      ] },
    { a: "This is where you {tap your card}.", label: "verb phrase",
      subs: [
        { w: "pay", hint: "trả tiền" },
        { w: "order", hint: "gọi món" },
        { w: "sit", hint: "ngồi" },
        { w: "wait", hint: "chờ" }
      ],
      yourTurn: [
        { vi: "Đây là nơi khách hàng xem hàng mẫu.", en: "This is where the customers look at the samples." }
      ] },
    { a: "This is a sign that says {staff only}, so don't go in there.", label: "phrase",
      subs: [
        { w: "closed", hint: "đóng cửa" },
        { w: "private", hint: "khu vực riêng" },
        { w: "no entry", hint: "cấm vào" }
      ] }
  ],

  check: [
    { s: "I've got a salted coffee and this is a ___.", a: "straw" },
    { s: "Chang is ___ her drink with a teaspoon.", a: "stirring" },
    { s: "This is where you ___ your card.", a: "tap" },
    { s: "The sign says ___, so don't go in there.", a: "staff only" },
    { s: "This is the ___. It shows what I paid.", a: "receipt" },
    { s: "I paid 50,000 dong. This is the ___.", a: "change" }
  ],

  teacherNotes: "Câu trong clip lấy từ phụ đề YouTube của đoạn 0:22–2:40. Người nói là thầy giáo của kênh, đi cùng bạn tên Chang."
});
