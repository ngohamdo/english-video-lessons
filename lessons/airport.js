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

  /* Step 5 (optional): work role-play. Mark's lines are read by the teacher;
     Tracy answers from the Vietnamese hint, then clicks to see a model line. */
  roleplay: {
    title: "Picking up a client at the airport",
    setup: "Tracy ra sân bay Tân Sơn Nhất đón Mark, khách mua nội thất từ Mỹ. Cô đọc lời Mark (hoặc bấm loa); Tracy nhìn gợi ý tiếng Việt và nói, rồi bấm để so với câu mẫu. Làm xong thì đổi vai.",
    roles: { teacher: "Mark", student: "Tracy" },
    scenes: [
      { title: "Before Mark lands (phone call)", time: "3 min", lines: [
        { who: "Mark", en: "Hi Tracy, I'm at the gate in Singapore. We're boarding now." },
        { who: "Tracy", vi: "Chào anh Mark. Chuyến bay của anh mấy giờ đến ạ?", en: "Hi Mark. What time does your flight arrive?" },
        { who: "Mark", en: "At 2:30, but the departure board says it's delayed by 40 minutes." },
        { who: "Tracy", vi: "Không sao ạ. Em sẽ xem giờ đến và đợi anh ở cửa ra.", en: "No problem. I'll check the arrival time and wait for you at the exit." }
      ] },
      { title: "At arrivals", time: "5 min", lines: [
        { who: "Tracy", vi: "Chào anh Mark! Chào mừng anh đến TP. Hồ Chí Minh. Chuyến bay thế nào ạ?", en: "Hi Mark! Welcome to Ho Chi Minh City. How was your flight?" },
        { who: "Mark", en: "Long, but OK. Going through security in Singapore took forever." },
        { who: "Tracy", vi: "Anh có hành lý ký gửi không, hay chỉ có hành lý xách tay?", en: "Do you have any checked baggage, or just carry-on baggage?" },
        { who: "Mark", en: "I checked in one suitcase. I'm still waiting for my luggage." },
        { who: "Tracy", vi: "Hành lý ở băng chuyền số 3. Để em giúp anh với cái va li.", en: "Your luggage is on belt number 3. Let me help you with your suitcase." }
      ] },
      { title: "To the hotel", time: "4 min", lines: [
        { who: "Tracy", vi: "Xe công ty đang đợi bên ngoài. Về khách sạn mất khoảng 30 phút.", en: "Our company car is waiting outside. It's about 30 minutes to the hotel." },
        { who: "Mark", en: "Great. When can I see the samples?" },
        { who: "Tracy", vi: "9 giờ sáng mai em đón anh đi xem hàng mẫu ở showroom.", en: "I'll pick you up at 9 tomorrow morning to see the samples at the showroom." },
        { who: "Mark", en: "Perfect. My departure is on Friday, so we have three days." },
        { who: "Tracy", vi: "Dạ, tối nay em sẽ gửi anh lịch làm việc.", en: "Sure. I'll send you the schedule tonight." }
      ] }
    ],
    freeTalk: {
      title: "Mark asks, Tracy answers freely",
      time: "3 min",
      items: [
        { q: "Where can I buy a SIM card?", vi: "Mua SIM ở đâu?",
          model: "There's a shop near the exit, next to arrivals." },
        { q: "How long is the drive to the factory?", vi: "Đi xe đến nhà máy mất bao lâu?",
          model: "It's about one hour by car." },
        { q: "Can I take some small samples home in my carry-on baggage?", vi: "Mang mẫu nhỏ về bằng hành lý xách tay được không?",
          model: "Yes, the small ones are fine. We can ship the big ones to you." },
        { q: "What time should I leave for the airport on Friday?", vi: "Thứ Sáu nên đi ra sân bay lúc mấy giờ?",
          model: "Your flight leaves at 6 p.m., so let's leave the hotel at 3. You need time to check in and go through security." }
      ]
    }
  },

  teacherNotes: "Bước 5 (role-play) khoảng 15 phút, nối bài với công việc của Tracy; dùng khi còn thời gian. Câu trong clip lấy từ phụ đề YouTube của đoạn 0:00–2:37 (phần ở sân bay, trước phòng chờ VIP). Video dài khoảng 9 phút; nếu muốn dạy thêm từ đồ ăn trong phòng chờ thì đổi end thành khoảng 3:30."
});
