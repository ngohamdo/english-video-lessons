/* Lesson data. Copy lessons/_template.js to make a new lesson.
   Sentences marked "clip" are quoted from the video's YouTube auto-captions
   (punctuation added; captions have none). */
registerLesson({
  id: "cooking-tacos",
  unit: "Daily life · Food and cooking",
  title: "Cooking tacos at home",
  theme: { main: "#d9412e", soft: "#fde3dc", accent: "#3f8f3a" },
  video: {
    youtubeId: "wXCbPsNcsfA",
    title: "Cook with us in American English (subtitles)",
    channel: "English with Brittany",
    start: "",   /* optional, e.g. "5:00": play from here */
    end: ""      /* optional, e.g. "11:00": stop here */
  },

  /* Step 1: describe the video before learning any words */
  describe: {
    tip: "Xem video (tắt phụ đề nếu được), rồi trả lời bằng tiếng Anh. Chưa cần đúng, cứ nói bằng từ mình đã biết.",
    questions: [
      { q: "Who is in the video?", starters: ["I can see…", "There are two people:…"],
        model: "There are two people: a mom and her young child, Dory. They are cooking together." },
      { q: "Where are they?", starters: ["They are in…", "I think they are at…"],
        model: "They are at home, in their kitchen." },
      { q: "What are they doing?", starters: ["They are…", "First they… then they…"],
        model: "They are cooking beef tacos from a meal kit. First they wash and cut the vegetables, then they cook the beef and make the tacos." },
      { q: "When is it, do you think?", starters: ["Maybe it's…", "I'm not sure, but…"],
        model: "I'm not sure. Maybe it's lunchtime or dinnertime." },
      { q: "How do they feel at the end?", starters: ["They look…", "They think the tacos are…"],
        model: "They look happy. They think the tacos are yummy." }
    ]
  },

  /* Step 2: about 10 key words, each in a sentence from the clip */
  words: [
    { w: "ingredients", ipa: "/ɪnˈɡriːdiənts/", pos: "noun", vi: "nguyên liệu",
      clip: "They send you prepackaged ingredients, and you cook the recipe yourself at home." },
    { w: "recipe card", ipa: "/ˈresəpi kɑːrd/", pos: "noun", vi: "thẻ công thức nấu ăn",
      clip: "It comes with this recipe card that lists all of the ingredients." },
    { w: "wash", ipa: "/wɑːʃ/", pos: "verb", vi: "rửa",
      clip: "We need to wash our hands first." },
    { w: "peel", ipa: "/piːl/", pos: "verb", vi: "bóc vỏ, gọt vỏ",
      clip: "…to peel and then cut the onion." },
    { w: "chopped", ipa: "/tʃɑːpt/", pos: "adjective", vi: "đã thái nhỏ, băm nhỏ",
      clip: "We've got our chopped tomatoes, chopped jalapeño peppers and chopped onions ready to go." },
    { w: "cutting board", ipa: "/ˈkʌtɪŋ bɔːrd/", pos: "noun", vi: "cái thớt",
      clip: "This is a cutting board." },
    { w: "heat", ipa: "/hiːt/", pos: "verb / noun", vi: "làm nóng; nhiệt, lửa",
      clip: "In a large non-stick pan, heat 2 tablespoons oil over medium-high heat." },
    { w: "add", ipa: "/æd/", pos: "verb", vi: "thêm vào, cho vào",
      clip: "Add chili cumin spice blend." },
    { w: "stir", ipa: "/stɝː/", pos: "verb", vi: "khuấy, đảo",
      clip: "Cook for 1 minute, stirring often, until fragrant." },
    { w: "spicy", ipa: "/ˈspaɪsi/", pos: "adjective", vi: "cay",
      clip: "They're spicy." }
  ],
  extras: [
    { w: "ready to go", vi: "sẵn sàng", clip: "…ready to go." },
    { w: "remove the pan from heat", vi: "nhấc chảo ra khỏi bếp", clip: "Remove the pan from heat." },
    { w: "shredded", vi: "bào sợi (phô mai, bắp cải)", clip: "We've got shredded cheddar cheese and some shredded cabbage." },
    { w: "yummy", vi: "ngon (cách nói thân mật)", clip: "It's so yummy!" }
  ],

  /* Step 3: sentence A from the clip -> swap the {slot} -> sentence B.
     Every substitute is the same word class, so B is always correct.
     Each substitute: { w: "word", img: "picture path or URL" }  or  { w: "word", hint: "Vietnamese hint" }.
     Pictures in assets/img are Twemoji (CC-BY 4.0). */
  drills: [
    { a: "We need to wash {our hands} first.", label: "noun phrase",
      subs: [
        { w: "the tomatoes", img: "assets/img/tomato.svg" },
        { w: "the jalapeños", img: "assets/img/chili-pepper.svg" },
        { w: "the lettuce", img: "assets/img/lettuce.svg" },
        { w: "the potatoes", img: "assets/img/potato.svg" },
        { w: "the carrots", img: "assets/img/carrot.svg" }
      ],
      yourTurn: [
        { vi: "Chúng ta cần rửa rau trước.", en: "We need to wash the vegetables first." },
        { vi: "Chúng ta cần kiểm tra hàng mẫu trước.", en: "We need to check the samples first." }
      ] },
    { a: "We're going to cut {the tomato}.", label: "noun phrase",
      subs: [
        { w: "the onion", img: "assets/img/onion.svg" },
        { w: "the cucumber", img: "assets/img/cucumber.svg" },
        { w: "the garlic", img: "assets/img/garlic.svg" },
        { w: "the lemon", img: "assets/img/lemon.svg" },
        { w: "the bread", img: "assets/img/bread.svg" }
      ],
      yourTurn: [
        { vi: "Chúng ta sẽ gọt khoai tây.", en: "We're going to peel the potatoes." },
        { vi: "Chúng tôi sẽ gửi báo giá vào ngày mai.", en: "We're going to send the quotation tomorrow." }
      ] },
    { a: "We're going to {cut} the onion.", label: "verb",
      subs: [
        { w: "peel", hint: "bóc vỏ" },
        { w: "chop", hint: "băm nhỏ" },
        { w: "wash", hint: "rửa" },
        { w: "cook", hint: "nấu" }
      ] },
    { a: "Add {chili cumin spice blend}.", label: "noun phrase",
      subs: [
        { w: "some salt", img: "assets/img/salt.svg" },
        { w: "some cheese", img: "assets/img/cheese.svg" },
        { w: "an egg", img: "assets/img/egg.svg" },
        { w: "some butter", img: "assets/img/butter.svg" },
        { w: "the garlic", img: "assets/img/garlic.svg" }
      ],
      yourTurn: [
        { vi: "Cho thêm một ít đường.", en: "Add some sugar." }
      ] },
    { a: "Cook for {1 minute}, stirring often.", label: "time",
      subs: [
        { w: "2 minutes", hint: "2 phút" },
        { w: "4 to 5 minutes", hint: "4 đến 5 phút" },
        { w: "10 minutes", hint: "10 phút" },
        { w: "half an hour", hint: "nửa tiếng" }
      ],
      yourTurn: [
        { vi: "Nấu 3 phút, đảo thường xuyên.", en: "Cook for 3 minutes, stirring often." }
      ] },
    { a: "They're {spicy}.", label: "adjective",
      subs: [
        { w: "hot", img: "assets/img/hot.svg" },
        { w: "sweet", img: "assets/img/honey.svg" },
        { w: "salty", img: "assets/img/salt.svg" },
        { w: "cold", img: "assets/img/ice.svg" },
        { w: "yummy", img: "assets/img/yummy.svg" }
      ],
      yourTurn: [
        { vi: "Chúng (những cái ghế này) rất thoải mái.", en: "They're very comfortable." }
      ] },
    { a: "We can't {touch} this because it's very, very hot.", label: "verb",
      subs: [
        { w: "eat", hint: "ăn" },
        { w: "hold", hint: "cầm" },
        { w: "taste", hint: "nếm" },
        { w: "drink", hint: "uống" }
      ],
      yourTurn: [
        { vi: "Chúng ta chưa thể giao hàng vì nhà máy nghỉ Tết.", en: "We can't ship the order because the factory is closed for Tết." }
      ] },
    { a: "It comes with this recipe card that lists all of the {ingredients}.", label: "noun",
      subs: [
        { w: "steps", hint: "các bước" },
        { w: "spices", hint: "gia vị" },
        { w: "vegetables", hint: "rau củ" },
        { w: "cooking times", hint: "thời gian nấu" }
      ],
      yourTurn: [
        { vi: "Chiếc sofa đi kèm một tấm thẻ liệt kê tất cả chất liệu.", en: "The sofa comes with a card that lists all of the materials." },
        { vi: "Lô hàng đi kèm một phiếu đóng gói liệt kê tất cả sản phẩm.", en: "The shipment comes with a packing list that lists all of the products." }
      ] }
  ],

  /* Step 4: quick check, fill the gap */
  check: [
    { s: "We need to ___ our hands first.", a: "wash" },
    { s: "First, ___ the onion, then cut it.", a: "peel" },
    { s: "Put the tomatoes on the ___ and cut them.", a: "cutting board" },
    { s: "___ 2 tablespoons oil over medium-high heat.", a: "heat" },
    { s: "Cook for 1 minute, ___ often.", a: "stirring" },
    { s: "These jalapeños are very ___.", a: "spicy" },
    { s: "The recipe card lists all of the ___.", a: "ingredients" }
  ],

  teacherNotes: "Câu trong clip lấy từ phụ đề tự động của YouTube, đã thêm dấu câu. Phần 'model answer' ở bước 1 dựa trên phụ đề, cô nên xem lại video để chỉnh cho đúng hình ảnh. Câu 'Your turn' cuối mỗi bài nối sang công việc bán nội thất. Hình minh họa: Twemoji (CC-BY 4.0)."
});
