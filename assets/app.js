{
const app = document.getElementById('app');
const LESSONS = {};
window.registerLesson = l => { LESSONS[l.id] = l; };

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k){ try { return localStorage.getItem(k) || ''; } catch(e){ return ''; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};

/* ---------- speech (browser voice, en-US) ---------- */
let slow = store.get('slow') === '1';
/* voices: 1 = main voice, 2 = second voice (role-play partner). Edge has many natural voices. */
const englishVoices = () => ('speechSynthesis' in window ? speechSynthesis.getVoices() : [])
  .filter(v => /^en/i.test(v.lang))
  .sort((a, b) => (/natural|online/i.test(b.name) - /natural|online/i.test(a.name)) || a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name));
function pickVoice(slot){
  const vs = englishVoices(), want = store.get('voice' + slot);
  const us = vs.filter(v => /en-US/i.test(v.lang));
  return vs.find(v => v.name === want) || (String(slot) === '2' ? (us[1] || vs[1]) : null) || us[0] || vs[0];
}
function speak(text, times = 1, slot = 1){
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const v = pickVoice(slot);
  for (let i = 0; i < times; i++){
    const u = new SpeechSynthesisUtterance(text);
    u.lang = v ? v.lang : 'en-US'; if (v) u.voice = v; u.rate = slow ? 0.7 : 0.95;
    speechSynthesis.speak(u);
  }
}
function fillVoiceMenus(){
  const vs = englishVoices();
  document.querySelectorAll('select[data-voice]').forEach(sel => {
    const slot = sel.dataset.voice, cur = (pickVoice(slot) || {}).name;
    sel.innerHTML = vs.length ? vs.map(v => `<option value="${esc(v.name)}"${v.name === cur ? ' selected' : ''}>${esc(v.name.replace(/^Microsoft\s+/,'').replace(/\s*Online \(Natural\)/,' (Natural)'))} · ${esc(v.lang)}</option>`).join('')
                          : '<option>No English voice found</option>';
  });
}
if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', fillVoiceMenus);
const SPK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const sayBtn = (text, label = 'Listen', times = 1, slot = 1) =>
  `<button class="btn" data-say="${esc(text)}" data-times="${times}" data-slot="${slot}" aria-label="${esc(label)}">${SPK}<span>${esc(label)}</span></button>`;

/* a substitute: picture (or Vietnamese hint) first, word revealed on click */
function subCard(x){
  const o = typeof x === 'string' ? { w: x } : x;
  const face = o.img ? `<img src="${esc(o.img)}" alt="" loading="lazy">`
             : o.hint ? `<span class="hintv">${esc(o.hint)}</span>`
             : `<span class="hintv">?</span>`;
  return `<button class="pic${o.img ? '' : ' txt'}" data-sub="${esc(o.w)}" aria-label="Picture: guess the word">${face}<span class="pw">${esc(o.w)}</span></button>`;
}

/* optional step 5: work role-play */
function roleplay(R){
  const T = R.roles || { teacher: 'Teacher', student: 'Student' };
  const line = l => l.who === T.student
    ? `<div class="ln me"><span class="who">${esc(l.who)}</span><div><p class="vq">${esc(l.vi)}</p>
        <details class="reveal"><summary>Model line</summary><p>${esc(l.en)}</p><div class="row" style="margin-top:8px">${sayBtn(l.en, 'Listen')}</div></details></div></div>`
    : `<div class="ln them"><span class="who">${esc(l.who)}</span><div><p class="en hide" tabindex="0" role="button" title="Click to show">${esc(l.en)}</p>
        <div class="row">${sayBtn(l.en, 'Listen', 1, 2)}</div></div></div>`;
  const scenes = R.scenes.map((sc, i) => `
    <div class="card scene"><div class="lab">Scene ${i + 1}${sc.time ? ' · ' + esc(sc.time) : ''}</div>
      <h3>${esc(sc.title)}</h3>${sc.lines.map(line).join('')}</div>`).join('');
  const ft = R.freeTalk ? `
    <div class="card scene"><div class="lab">${esc(R.freeTalk.time || '')}</div><h3>${esc(R.freeTalk.title)}</h3>
      ${R.freeTalk.items.map(f => `<div class="ln them"><span class="who">${esc(T.teacher)}</span><div>
        <p class="en hide" tabindex="0" role="button" title="Click to show">${esc(f.q)}</p><p class="vq small">${esc(f.vi || '')}</p>
        <div class="row">${sayBtn(f.q, 'Listen', 1, 2)}</div>
        <details class="reveal"><summary>Sample answer</summary><p>${esc(f.model)}</p></details></div></div>`).join('')}
    </div>` : '';
  return `<section class="step band" id="s5">
    <span class="tag">Step 5 · Role-play for work</span>
    <h2>${esc(R.title)}</h2>
    <p class="hint">${esc(R.setup)}</p>
    <p class="hint">Lời của ${esc(T.teacher)} bị làm mờ: <b>nghe trước</b>, bấm vào câu để hiện chữ.</p>
    <div class="bar"><button class="btn" data-blur="show">Show all lines</button><button class="btn" data-blur="hide">Blur all lines</button></div>
    <div class="drills">${scenes}${ft}</div>
  </section>`;
}

/* highlight the target word inside a clip sentence */
function mark(sentence, word){
  const s = esc(sentence), w = esc(word);
  const stem = w.replace(/(ed|ing|s)$/,'');
  const re = new RegExp('\\b(' + stem.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + '[a-z]*)', 'i');
  if (re.test(s)) return s.replace(re, '<mark>$1</mark>');
  const first = w.split(' ')[0].replace(/(ed|ing|s)$/,'');
  return s.replace(new RegExp('\\b(' + first + '[a-z]*)', 'i'), '<mark>$1</mark>');
}

/* ---------- home ---------- */
function home(){
  document.title = 'Learn words from videos';
  ['--main','--soft','--accent'].forEach(k => document.documentElement.style.removeProperty(k));
  const cat = window.CATALOG || [];
  const groups = [...new Set(cat.map(c => c.group))];
  const items = groups.map(g => `<h2>${esc(g)}</h2><ul class="list">` + cat.filter(c => c.group === g).map(c => `
    <li><a class="tile" href="#${esc(c.id)}">
      <small>${esc(c.topic || '')}${c.topic ? ' · ' : ''}${esc(c.words)} words</small>
      <h3>${esc(c.title)}</h3>
      <span>Start lesson →</span></a></li>`).join('') + '</ul>').join('');
  app.innerHTML = `
    <div class="hero"><div class="band">
      <h1>Learn English words from real videos</h1>
      <p class="hint">Mỗi bài: <b>xem video và mô tả</b> → <b>học 10 từ trong câu thật</b> → <b>thay từ để tạo câu mới</b> → <b>kiểm tra nhanh</b>.</p>
    </div></div>
    <div class="band">${items}</div>`;
}

/* ---------- lesson ---------- */
function loadLesson(id){
  if (LESSONS[id]) return render(LESSONS[id]);
  const entry = (window.CATALOG || []).find(c => c.id === id);
  if (!entry){ app.innerHTML = '<p class="band">Lesson not found. <a href="#">Back to lessons</a></p>'; return; }
  const s = document.createElement('script');
  s.src = 'lessons/' + encodeURIComponent(id) + '.js';
  s.onload = () => LESSONS[id] ? render(LESSONS[id]) : (app.innerHTML = '<p class="band">Could not read this lesson.</p>');
  s.onerror = () => { app.innerHTML = '<p class="band">Could not load this lesson file.</p>'; };
  document.body.appendChild(s);
}

function render(L){
  document.title = L.title + ' · Learn words from videos';
  const r = document.documentElement.style;
  if (L.theme){ r.setProperty('--main', L.theme.main); r.setProperty('--soft', L.theme.soft); r.setProperty('--accent', L.theme.accent); }
  const key = k => 'vl:' + L.id + ':' + k;
  const toSec = t => { if (t == null || t === '') return 0; return String(t).split(':').reduce((a, b) => a * 60 + (+b || 0), 0); };
  const vStart = toSec(L.video.start), vEnd = toSec(L.video.end);
  const seg = (vStart || vEnd) ? `Watch ${esc(L.video.start || '0:00')}${vEnd ? '–' + esc(L.video.end) : ''}` : '';
  const ytUrl = 'https://www.youtube.com/watch?v=' + encodeURIComponent(L.video.youtubeId) + (vStart ? '&t=' + vStart + 's' : '');

  const qs = L.describe.questions.map((q, i) => `
    <div class="card q">
      <h3>${esc(q.q)}</h3>
      <div class="starters">${q.starters.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <textarea data-k="${esc(key('d' + i))}" aria-label="${esc(q.q)}" placeholder="Type or say your answer…">${esc(store.get(key('d' + i)))}</textarea>
      <details class="reveal"><summary>Model answer</summary><p>${esc(q.model)}</p></details>
    </div>`).join('');

  const words = L.words.map((w, i) => `
    <div class="card word" style="animation-delay:${i * 50}ms">
      <div class="w">${esc(w.w)}</div>
      <div class="meta">${esc(w.ipa)} · ${esc(w.pos)} · <span class="vi" tabindex="0" role="button" title="Click to show">${esc(w.vi)}</span></div>
      <p class="clip">${mark(w.clip, w.w)}</p>
      <div class="row">${sayBtn(w.w, 'Word')}${sayBtn(w.w, '3×', 3)}${sayBtn(w.clip.replace(/…/g,''), 'Sentence')}</div>
    </div>`).join('');

  const extras = (L.extras || []).map(x => `<span><b>${esc(x.w)}</b>: ${esc(x.vi)}</span>`).join('');

  const drills = L.drills.map((d, i) => {
    const [pre, rest] = d.a.split('{'); const [slot, post] = rest.split('}');
    const turn = (d.yourTurn || []).map(t => `
      <div><p class="vq">${esc(t.vi)}</p>
      <details class="reveal"><summary>Answer</summary><p>${esc(t.en)} </p></details></div>`).join('');
    return `
    <div class="card drill" data-i="${i}">
      <div class="lab">Swap the ${esc(d.label)}</div>
      <p class="sent"><span class="ab">A</span>${esc(pre)}<mark>${esc(slot)}</mark>${esc(post)}</p>
      <div class="pics">${d.subs.map(subCard).join('')}</div>
      <p class="sent out"><span class="ab">B</span><span class="b">${esc(pre)}<span class="slot">…</span>${esc(post)}</span></p>
      <div class="row">${sayBtn(pre + slot + post, 'Say A')}<button class="btn sayb" disabled>${SPK}<span>Say B</span></button><button class="btn allw">Show all words</button></div>
      ${turn ? `<div class="turn"><div class="lab">Your turn · Nói câu này bằng tiếng Anh</div>${turn}</div>` : ''}
    </div>`;
  }).join('');

  const bank = [...new Set(L.check.map(c => c.a))].sort(() => Math.random() - .5);
  const gaps = L.check.map((c, i) => {
    const [a, b] = c.s.split('___');
    return `<div class="gap">${esc(a)}<input data-a="${esc(c.a)}" aria-label="Gap ${i + 1}" autocomplete="off" autocapitalize="off">${esc(b)}</div>`;
  }).join('');

  app.innerHTML = `
  <div class="lhead"><div class="band">
    <a href="#">← All lessons</a>
    <div class="unit" style="margin-top:12px">${esc(L.unit)}</div>
    <h1>${esc(L.title)}</h1>
    <div class="video" id="video">
      <div class="poster">
        <button class="play" id="play" aria-label="Play video here"><svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>
        <p>${esc(L.video.title)} · ${esc(L.video.channel)}</p>
        ${seg ? `<span class="seg">${seg}</span>` : ''}
        <a class="yt" href="${ytUrl}" target="_blank" rel="noopener">Open on YouTube ↗</a>
      </div>
    </div>
    <nav class="steps"><a href="#s1" data-jump>1 · Describe</a><a href="#s2" data-jump>2 · Words</a><a href="#s3" data-jump>3 · Swap</a><a href="#s4" data-jump>4 · Check</a>${L.roleplay ? '<a href="#s5" data-jump>5 · Role-play</a>' : ''}</nav>
    <div class="voicebar">
      <label>Voice <select data-voice="1" aria-label="Main voice"></select></label>
      ${L.roleplay ? `<label>${esc((L.roleplay.roles || {}).teacher || 'Partner')}'s voice <select data-voice="2" aria-label="Second voice"></select></label>` : ''}
      <label class="chk"><input type="checkbox" id="slow" ${slow ? 'checked' : ''}> Slow</label>
      <button class="btn" id="vtest">${SPK}<span>Test</span></button>
    </div>
  </div></div>

  <section class="step band" id="s1">
    <span class="tag">Step 1 · Watch and describe</span>
    <h2>What do you see?</h2>
    <p class="hint">${esc(L.describe.tip)}</p>
    <div class="qs">${qs}</div>
  </section>

  <section class="step band" id="s2">
    <span class="tag">Step 2 · Words from the clip</span>
    <h2>${L.words.length} words in real sentences</h2>
    <p class="hint">Bấm loa để nghe, nói theo 3 lần. Nghĩa tiếng Việt bị làm mờ: <b>đoán trước</b>, rồi bấm vào để xem.</p>
    <div class="words">${words}</div>
    ${extras ? `<h3 style="margin-top:22px">Bonus phrases</h3><div class="extras">${extras}</div>` : ''}
  </section>

  <section class="step band" id="s3">
    <span class="tag">Step 3 · Swap the words</span>
    <h2>Sentence A → sentence B</h2>
    <p class="hint">Câu A lấy từ video. Nhìn hình (hoặc gợi ý tiếng Việt), <b>đoán từ tiếng Anh</b> rồi bấm vào để xem từ và câu B. Đọc to câu B, sau đó tự nói câu "Your turn".</p>
    <div class="drills">${drills}</div>
  </section>

  <section class="step band" id="s4">
    <span class="tag">Step 4 · Quick check</span>
    <h2>Fill the gaps</h2>
    <div class="bank">${bank.map(b => `<span>${esc(b)}</span>`).join('')}</div>
    <div class="gaps">${gaps}</div>
    <div class="bar" style="margin-top:16px"><button class="btn solid" id="check">Check answers</button><button class="btn" id="show">Show answers</button><span class="score" id="score" aria-live="polite"></span></div>
    ${L.teacherNotes ? `<details class="reveal notes"><summary>Teacher notes</summary><p>${esc(L.teacherNotes)}</p></details>` : ''}
  </section>
  ${L.roleplay ? roleplay(L.roleplay) : ''}`;

  /* video: load the YouTube player only when asked */
  document.getElementById('play').onclick = () => {
    document.getElementById('video').innerHTML =
      `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(L.video.youtubeId)}?autoplay=1&cc_load_policy=1&rel=0${vStart ? '&start=' + vStart : ''}${vEnd ? '&end=' + vEnd : ''}" title="${esc(L.video.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  };

  /* notes saved in this browser */
  app.querySelectorAll('textarea[data-k]').forEach(t => t.addEventListener('input', () => store.set(t.dataset.k, t.value)));

  fillVoiceMenus(); setTimeout(fillVoiceMenus, 600);
  app.querySelectorAll('select[data-voice]').forEach(sel => sel.onchange = () => { store.set('voice' + sel.dataset.voice, sel.value); speak('Hello, nice to meet you.', 1, sel.dataset.voice); });
  document.getElementById('vtest').onclick = () => speak('Hello, nice to meet you.', 1, 1);
  document.getElementById('slow').onchange = e => { slow = e.target.checked; store.set('slow', slow ? '1' : '0'); };

  /* drills */
  app.querySelectorAll('.drill').forEach(card => {
    const d = L.drills[card.dataset.i];
    const [pre, rest] = d.a.split('{'); const post = rest.split('}')[1];
    const out = card.querySelector('.b'), sb = card.querySelector('.sayb');
    card.querySelector('.allw').onclick = () => card.querySelectorAll('.pic').forEach(c => c.classList.add('shown'));
    card.querySelectorAll('.pic').forEach(ch => ch.onclick = () => {
      card.querySelectorAll('.pic').forEach(c => c.classList.toggle('on', c === ch));
      ch.classList.add('shown');
      out.innerHTML = `${esc(pre)}<span class="slot flip">${esc(ch.dataset.sub)}</span>${esc(post)}`;
      sb.disabled = false; sb.dataset.say = pre + ch.dataset.sub + post;
    });
  });

  /* check */
  const norm = s => s.trim().toLowerCase().replace(/\s+/g, ' ');
  document.getElementById('check').onclick = () => {
    let n = 0; const ins = app.querySelectorAll('.gap input');
    ins.forEach(i => { const ok = norm(i.value) === norm(i.dataset.a); n += ok; i.classList.toggle('ok', ok); i.classList.toggle('no', !ok); });
    document.getElementById('score').textContent = `${n} / ${ins.length}` + (n === ins.length ? '  Great job!' : '');
  };
  document.getElementById('show').onclick = () => app.querySelectorAll('.gap input').forEach(i => { i.value = i.dataset.a; i.classList.add('ok'); i.classList.remove('no'); });

  window.scrollTo(0, 0);
}

/* shared clicks: speech, blurred meanings, in-page jumps */
app.addEventListener('click', e => {
  const b = e.target.closest('[data-say]'); if (b && !b.disabled) speak(b.dataset.say, +b.dataset.times || 1, b.dataset.slot || 1);
  const v = e.target.closest('.vi'); if (v) v.classList.toggle('on');
  const h = e.target.closest('.hide'); if (h) h.classList.toggle('on');
  const bl = e.target.closest('[data-blur]'); if (bl) app.querySelectorAll('.hide').forEach(x => x.classList.toggle('on', bl.dataset.blur === 'show'));
  const j = e.target.closest('[data-jump]');
  if (j){ e.preventDefault(); document.querySelector(j.getAttribute('href'))?.scrollIntoView({behavior:'smooth'}); }
});
app.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.vi, .hide')){ e.preventDefault(); e.target.classList.toggle('on'); } });
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};

function route(){ const id = location.hash.slice(1); id ? loadLesson(id) : home(); }
window.addEventListener('hashchange', route);
route();
}
