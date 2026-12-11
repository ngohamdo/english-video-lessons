/* Sentences marked clip are quoted from the video's YouTube captions, 0:00–2:37
   (the airport part, before the lounge). */
registerLesson({
  id: "airport",
  unit: "Daily life · Travel",
  title: "At the airport",
  theme: { main: "#1f7ab8", soft: "#dff0fb", accent: "#e65a3a" },
  video: {
    youtubeId: "CqPtmnzdqS8",
    title: "Learn English at the AIRPORT · Vietnam to Seoul · Comprehensible Input",
    channel: "English by Jay - Sprout",
    start: "0:00",
    end: "2:37"
  },

  describe: {
    tip: "Xem đoạn 0:00–2:37, rồi trả lời bằng tiếng Anh. Chưa cần đúng, cứ nói bằng từ mình đã biết.",
    questions: [
      { q: "Who is in the video?", starters: ["I can see…", "There are two people:…"],
        model: "There are two people: the man who is talking (an English teacher) and his friend Chang." },
      { q: "Where are they?", starters: ["They are at…"],
        model: "They are at an airport in Vietnam." },
      { q: "Where are they going?", starters: ["They are going to…"],
        model: "They are going to Seoul, in Korea." },
      { q: "What do they do at the airport?", starters: ["First they… then they…"],
        model: "First they arrive by taxi. Then they check in their suitcases, get their boarding passes, go through security and look for their gate." },
      { q: "When is it, do you think?", starters: ["Maybe it's…", "I'm not sure, but…"],
        model: "I'm not sure. It's the day of their trip." }
    ]
  },

  words: [
    { w: "luggage", ipa: "/ˈlʌɡɪdʒ/", pos: "noun (uncountable)", vi: "hành lý",
      clip: "Luggage is all your bags when you travel." },
    { w: "suitcase", ipa: "/ˈsuːtkeɪs/", pos: "noun", vi: "va li",
      clip: "Chang is wheeling two suitcases into the entrance." },
    { w: "departure board", ipa: "/dɪˈpɑːrtʃər bɔːrd/", pos: "noun", vi: "bảng giờ khởi hành",
      clip: "This is the departure board with your flight information and times." },
    { w: "departure", ipa: "/dɪˈpɑːrtʃər/", pos: "noun", vi: "chuyến đi, sự khởi hành",
      clip: "A departure is when you leave a place." },
    { w: "arrival", ipa: "/əˈraɪvəl/", pos: "noun", vi: "chuyến đến, sự đến nơi",
      clip: "An arrival is when you come to a place, the plane lands and you exit the airport." },
    { w: "check in", ipa: "/tʃek ɪn/", pos: "phrasal verb", vi: "làm thủ tục, gửi hành lý",
      clip: "We just checked in our suitcases, our luggage, and we got our tickets or boarding passes with us." },
    { w: "boarding pass", ipa: "/ˈbɔːrdɪŋ pæs/", pos: "noun", vi: "thẻ lên máy bay",
      clip: "We got our tickets or boarding passes with us." },
    { w: "carry-on baggage", ipa: "/ˈkæri ɑːn ˈbæɡɪdʒ/", pos: "noun", vi: "hành lý xách tay",
      clip: "Here we have our carry-on baggage. This is the luggage that you take on the plane." },
    { w: "go through security", ipa: "/ɡoʊ θruː sɪˈkjʊrəti/", pos: "phrase", vi: "qua cửa an ninh",
      clip: "Next step is to go through security and I can't film through there." },
    { w: "gate", ipa: "/ɡeɪt/", pos: "noun", vi: "cửa ra máy bay",
      clip: "After going through security, I need to check the boarding gate and my ticket." }
  ],
  extras: [
    { w: "check-in desk", vi: "quầy làm thủ tục" },
    { w: "conveyor belt", vi: "băng chuyền" },
    { w: "metal detector", vi: "máy dò kim loại" },
    { w: "checked baggage", vi: "hành lý ký gửi" }
  ],

  drills: [
    { a: "We have arrived. The {taxi} is leaving.", label: "noun",
      subs: [
        { w: "bus", img: "assets/img/bus.svg" },
        { w: "train", img: "assets/img/train.svg" },
        { w: "plane", img: "assets/img/airplane.svg" },
        { w: "car", img: "assets/img/car.svg" }
      ] },
    { a: "Here we have our {carry-on baggage}.", label: "noun",
      subs: [
        { w: "tickets", img: "assets/img/ticket.svg" },
        { w: "suitcases", img: "assets/img/suitcase.svg" },
        { w: "backpacks", img: "assets/img/backpack.svg" },
        { w: "phones", img: "assets/img/phone.svg" }
      ] },
    { a: "We just {checked in} our suitcases.", label: "verb",
      subs: [
        { w: "weighed", hint: "đã cân" },
        { w: "packed", hint: "đã xếp đồ vào" },
        { w: "opened", hint: "đã mở" },
        { w: "lost", hint: "đã làm mất" }
      ],
      yourTurn: [
        { vi: "Chúng tôi vừa kiểm tra hàng mẫu.", en: "We just checked the samples." }
      ] },
    { a: "We put our stuff in these {blue trays}.", label: "noun",
      subs: [
        { w: "bags", img: "assets/img/handbag.svg" },
        { w: "boxes", img: "assets/img/box.svg" },
        { w: "baskets", img: "assets/img/basket.svg" }
      ] },
    { a: "Now I'm not wearing my {shoes}.", label: "noun",
      subs: [
        { w: "jacket", img: "assets/img/jacket.svg" },
        { w: "glasses", img: "assets/img/glasses.svg" },
        { w: "watch", img: "assets/img/watch.svg" },
        { w: "cap", img: "assets/img/cap.svg" }
      ] },
    { a: "An arrival is when you {come to a place}.", label: "definition",
      subs: [
        { w: "get to the airport", hint: "đến sân bay" },
        { w: "land in a new city", hint: "hạ cánh ở thành phố mới" },
        { w: "reach the port", hint: "đến cảng" }
      ],
      yourTurn: [
        { vi: "Ngày tàu đến dự kiến (ETA) là 15 tháng 3.", en: "The estimated arrival date is March 15th." },
        { vi: "Tàu khởi hành vào thứ Hai.", en: "The vessel departs on Monday." }
      ] }
  ],

  check: [
    { s: "___ is all your bags when you travel.", a: "luggage" },
    { s: "Look at the departure ___ for your flight times.", a: "board" },
    { s: "We checked ___ our suitcases.", a: "in" },
    { s: "You need your boarding ___ to get on the plane.", a: "pass" },
    { s: "Next, we go through ___.", a: "security" },
    { s: "My flight leaves from ___ five.", a: "gate" }
  ],

  teacherNotes: "Câu trong clip lấy từ phụ đề YouTube của đoạn 0:00–2:37 (phần ở sân bay, trước phòng chờ VIP). Video dài khoảng 9 phút; nếu muốn dạy thêm từ đồ ăn trong phòng chờ thì đổi end thành khoảng 3:30."
});
