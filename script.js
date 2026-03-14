const Q = [
  {
    category: "Science",
    q: "What celestial body sits at the center of our solar system?",
    opts: ["The Moon", "Jupiter", "The Sun", "Sirius"],
    ans: 2,
    expl: "The Sun is a G-type main-sequence star containing over 99.8% of the solar system's total mass, keeping all planets in orbit."
  },
  {
    category: "History",
    q: "Which ancient wonder was located in Alexandria, Egypt?",
    opts: ["The Colossus of Rhodes", "The Lighthouse of Alexandria", "The Hanging Gardens", "The Statue of Zeus"],
    ans: 1,
    expl: "The Lighthouse of Alexandria, built around 280 BC on the island of Pharos, stood between 100–140m tall and guided sailors for centuries."
  },
  {
    category: "Language",
    q: "How many official languages does Switzerland have?",
    opts: ["2", "3", "4", "5"],
    ans: 2,
    expl: "Switzerland has four official languages: German, French, Italian, and Romansh — reflecting its rich multicultural identity."
  },
  {
    category: "Science",
    q: "What is the hardest natural substance on Earth?",
    opts: ["Quartz", "Titanium", "Diamond", "Graphene"],
    ans: 2,
    expl: "Diamond scores 10 on the Mohs hardness scale. Its exceptional strength comes from its tetrahedral crystal lattice of pure carbon atoms."
  },
  {
    category: "Geography",
    q: "Which country contains the most natural lakes in the world?",
    opts: ["Russia", "USA", "Finland", "Canada"],
    ans: 3,
    expl: "Canada holds roughly 879,800 lakes larger than 10 km² — more than all other countries combined, around 60% of the world's total."
  },
  {
    category: "Technology",
    q: "In what year was the first iPhone released to the public?",
    opts: ["2005", "2006", "2007", "2008"],
    ans: 2,
    expl: "Steve Jobs unveiled the original iPhone on January 9, 2007 at Macworld, describing it as 'an iPod, a phone, and an internet communicator.'"
  },
  {
    category: "Biology",
    q: "Which organ is responsible for producing insulin in the human body?",
    opts: ["Liver", "Kidney", "Pancreas", "Spleen"],
    ans: 2,
    expl: "The pancreas produces insulin through beta cells in the Islets of Langerhans, regulating blood glucose levels throughout the body."
  },
  {
    category: "Art",
    q: "Who painted the famous ceiling of the Sistine Chapel?",
    opts: ["Leonardo da Vinci", "Raphael", "Donatello", "Michelangelo"],
    ans: 3,
    expl: "Michelangelo painted the Sistine Chapel ceiling between 1508 and 1512, working high on scaffolding under commission from Pope Julius II."
  },
  {
    category: "Mathematics",
    q: "What is the only even prime number?",
    opts: ["0", "1", "2", "4"],
    ans: 2,
    expl: "2 is the only even prime number. All other even numbers are divisible by 2, making them composite. It is also the smallest prime."
  },
  {
    category: "Literature",
    q: "Which Shakespeare play contains the line 'To be, or not to be'?",
    opts: ["Macbeth", "Othello", "King Lear", "Hamlet"],
    ans: 3,
    expl: "The iconic soliloquy appears in Act 3, Scene 1 of Hamlet (c. 1600), as the Prince of Denmark contemplates existence and mortality."
  }
];

let cur       = 0;
let score     = 0;
let chosen    = null;
let confirmed = false;
let streak    = 0;
let bestStreak = 0;

const LETTERS = ['A', 'B', 'C', 'D'];

function loadQ() {
  const d = Q[cur];
  confirmed = false;
  chosen    = null;

  document.getElementById('cat-tag').textContent      = d.category;
  document.getElementById('q-num').textContent        = 'Question ' + (cur + 1);
  document.getElementById('question-text').textContent = d.q;
  document.getElementById('prog-label').textContent   = 'Q ' + (cur + 1) + ' of ' + Q.length;
  document.getElementById('prog-fill').style.width    = ((cur / Q.length) * 100) + '%';

  const btn = document.getElementById('action-btn');
  document.getElementById('btn-text').textContent = 'Pick an answer';
  btn.disabled = true;

  document.getElementById('verdict').className = 'verdict';

  const wrap = document.getElementById('options-wrap');
  wrap.innerHTML = '';

  d.opts.forEach((txt, i) => {
    const el = document.createElement('button');
    el.className = 'option';
    el.innerHTML = `<span class="opt-letter">${LETTERS[i]}</span><span class="opt-text">${txt}</span>`;
    el.onclick = () => pick(el, i);
    wrap.appendChild(el);
  });
}

function pick(el, idx) {
  if (confirmed) return;
  chosen = idx;

  document.querySelectorAll('.option').forEach(o => o.classList.remove('chosen'));
  el.classList.add('chosen');

  document.getElementById('btn-text').textContent =
    cur < Q.length - 1 ? 'Confirm' : 'Submit';
  document.getElementById('action-btn').disabled = false;
}

function confirmAnswer() {
  if (chosen === null || confirmed) return;
  confirmed = true;

  const d    = Q[cur];
  const opts = document.querySelectorAll('.option');
  opts.forEach(o => o.classList.add('locked'));

  const isRight = chosen === d.ans;

  opts[d.ans].classList.add('correct-ans', 'pop');

  if (!isRight) {
    opts[chosen].classList.remove('chosen');
    opts[chosen].classList.add('wrong-ans', 'shake');
    setTimeout(() => opts[chosen].classList.remove('shake'), 400);
    streak = 0;
  } else {
    score++;
    streak++;
    bestStreak = Math.max(bestStreak, streak);
    document.getElementById('live-score').textContent = score;
  }

  const verdict = document.getElementById('verdict');
  verdict.className = 'verdict show ' + (isRight ? 'v-correct' : 'v-wrong');
  document.getElementById('verdict-icon').textContent = isRight ? '✓' : '✗';
  document.getElementById('verdict-head').textContent = isRight ? 'Correct!' : 'Not quite.';
  document.getElementById('verdict-expl').textContent = d.expl;

  document.getElementById('btn-text').textContent =
    cur < Q.length - 1 ? 'Next Question' : 'See Results';
  document.getElementById('action-btn').disabled = false;
}


function next() {
  if (!confirmed) {
    confirmAnswer();
    return;
  }

  if (cur < Q.length - 1) {
    const card = document.getElementById('main-card');
    card.classList.add('slide-out-left');

    setTimeout(() => {
      cur++;
      loadQ();
      card.classList.remove('slide-out-left');
      card.classList.add('slide-in-right');
      setTimeout(() => card.classList.remove('slide-in-right'), 400);
    }, 280);

  } else {
    showScore();
  }
}

function showScore() {
  document.getElementById('quiz-screen').style.display  = 'none';
  document.getElementById('score-screen').style.display = 'block';

  const pct = Math.round((score / Q.length) * 100);

  document.getElementById('sc-big').innerHTML        = pct + '<sup>%</sup>';
  document.getElementById('sc-denom').textContent    = score + ' of ' + Q.length + ' correct';
  document.getElementById('sc-correct').textContent  = score;
  document.getElementById('sc-wrong').textContent    = Q.length - score;
  document.getElementById('sc-streak').textContent   = bestStreak;

  let title, sub;
  if      (pct === 100) { title = 'Absolutely Flawless.';  sub = 'A perfect score — every answer was correct. You command an impressive breadth of general knowledge.'; }
  else if (pct >= 80)   { title = 'Brilliantly Done.';     sub = 'You crushed it. A handful of misses, but your depth across these categories is genuinely impressive.'; }
  else if (pct >= 60)   { title = 'Solid Performance.';    sub = "A good all-rounder. A little more attention to the tricky topics and you'll be unstoppable next time."; }
  else if (pct >= 40)   { title = 'Room to Grow.';         sub = 'A decent start with real potential. Revisit the explanations after each question and try again.'; }
  else                  { title = 'Keep Exploring.';       sub = 'Every wrong answer is something new to discover. Curiosity is the engine of knowledge — give it another go.'; }

  document.getElementById('sc-title').textContent = title;
  document.getElementById('sc-sub').textContent   = sub;
}

function restartQuiz() {
  cur        = 0;
  score      = 0;
  chosen     = null;
  confirmed  = false;
  streak     = 0;
  bestStreak = 0;

  document.getElementById('score-screen').style.display = 'none';
  document.getElementById('quiz-screen').style.display  = 'block';
  document.getElementById('live-score').textContent     = '0';
  document.getElementById('prog-fill').style.width      = '0%';

  loadQ();
}


document.getElementById('action-btn').addEventListener('click', next);
loadQ();