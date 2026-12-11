/* Copy this file to lessons/<your-id>.js, fill it in, then add the id to lessons/catalog.js.
   In drills, put {curly braces} around the part that gets swapped.
   Pictures: put image files in assets/img/ (or lessons/img/) and write the path in img. */
registerLesson({
  id: "your-id",
  unit: "Group · Topic",
  title: "Lesson title",
  theme: { main: "#2c6bd6", soft: "#e2ecfb", accent: "#e08a1e" },
  video: { youtubeId: "XXXXXXXXXXX", title: "Video title", channel: "Channel name",
           start: "5:00", end: "11:00" },   // optional: play only this part (m:ss or h:mm:ss). Delete both to play the whole video.
  describe: {
    tip: "Hướng dẫn ngắn bằng tiếng Việt.",
    questions: [
      { q: "Who is in the video?", starters: ["I can see…"], model: "Model answer." },
      { q: "Where are they?", starters: ["They are in…"], model: "Model answer." },
      { q: "What are they doing?", starters: ["They are…"], model: "Model answer." },
      { q: "When is it, do you think?", starters: ["Maybe it's…"], model: "Model answer." }
    ]
  },
  words: [
    { w: "word", ipa: "/ipa/", pos: "noun", vi: "nghĩa", clip: "Exact sentence from the video." }
  ],
  extras: [],
  drills: [
    { a: "Sentence with a {slot} from the clip.", label: "noun",
      subs: [
        { w: "lettuce", img: "assets/img/lettuce.svg" },        // picture first, word shows on click
        { w: "sofa", img: "https://example.com/sofa.jpg" },     // a picture link also works (on GitHub Pages)
        { w: "peel", hint: "bóc vỏ" }                           // no picture: show a Vietnamese hint instead
      ],
      yourTurn: [{ vi: "Câu tiếng Việt.", en: "English answer." }] }
  ],
  check: [{ s: "Sentence with a ___ gap.", a: "answer" }],
  teacherNotes: ""
});
