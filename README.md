# Learn words from videos

A static website (no build step) for vocabulary lessons built around YouTube videos.
Each lesson: 1) watch and describe (who/what/where/when), 2) ~10 words in sentences from the clip,
3) substitution drills (sentence A → sentence B), 4) fill-the-gap check.

## Files
- `index.html` – the site (home page + lesson view, routed by `#lesson-id`)
- `assets/style.css`, `assets/app.js` – look and logic, shared by every lesson
- `lessons/catalog.js` – list of lessons on the home page
- `lessons/<id>.js` – one file per lesson (data only)
- `lessons/_template.js` – copy this to make a new lesson

## Add a lesson
1. Copy `lessons/_template.js` to `lessons/my-topic.js` and fill it in.
   In drills, wrap the swappable part in `{ }`, e.g. `"We need to wash {our hands} first."`
2. Add a line to `lessons/catalog.js` with the same `id`.
3. Open `index.html#my-topic` to check it.

## Play only part of a long video
In the lesson file, add `start` and `end` to `video`, e.g. `start: "5:00", end: "11:00"`.
The player starts at 5:00 and stops at 11:00. Leave them empty to play the whole video.

## Pictures in the swap step
Each substitute is shown as a picture first; students guess, then click to see the word.
- `{ w: "lettuce", img: "assets/img/lettuce.svg" }` uses a picture file in the repo (best: always loads).
- `img` can also be a full https link to a picture; it works on GitHub Pages.
- `{ w: "peel", hint: "bóc vỏ" }` shows a Vietnamese hint when a word has no good picture (verbs, times).
- Pictures in `assets/img/` are Twemoji (https://github.com/jdecked/twemoji), free under CC-BY 4.0 (keep the credit in the footer).
  More: https://emojipedia.org/twitter shows them; free photos: Unsplash, Pexels, Openverse.

## Put it on GitHub Pages
1. Create a public repository on GitHub and upload all these files (keep the folders).
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. After a minute the site is at `https://<your-username>.github.io/<repo-name>/`.
   A lesson link looks like `.../#cooking-tacos`.

Videos are embedded from YouTube, never copied into the repository.
The listen buttons use the browser's built-in English voice.
