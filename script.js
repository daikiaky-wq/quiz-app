const questions = [
  {
    text: '日本で最も高い山はどれ？',
    choices: ['北岳', '奥穂高岳', '富士山', '槍ヶ岳'],
    correct: 2,
    explanation: '富士山は標高3,776mで、日本一高い山です。静岡・山梨両県にまたがります。'
  },
  {
    text: '2024年現在、世界で最も人口が多い国はどこ？',
    choices: ['中国', 'インド', 'アメリカ', 'インドネシア'],
    correct: 1,
    explanation: 'インドは2023年に中国を抜き、約14億人以上を擁する世界最大の人口を持つ国になりました。'
  },
  {
    text: '光が1秒間に進む距離はおよそどれくらい？',
    choices: ['約3万km', '約30万km', '約300万km', '約3,000万km'],
    correct: 1,
    explanation: '光の速度は約299,792km/秒（約30万km/秒）です。地球を約7.5周できる速さです。'
  },
  {
    text: '太陽系で最も大きい惑星はどれ？',
    choices: ['土星', '天王星', '海王星', '木星'],
    correct: 3,
    explanation: '木星は直径が地球の約11倍、体積は約1,321倍もある太陽系最大の惑星です。'
  },
  {
    text: '日本の国鳥に指定されているのは何？',
    choices: ['ツル', 'トキ', 'タンチョウ', 'キジ'],
    correct: 3,
    explanation: 'キジは1947年に日本の国鳥に指定されました。昔話「桃太郎」のお供としても有名です。'
  },
  {
    text: '世界で最も面積が大きい国はどこ？',
    choices: ['カナダ', 'アメリカ', '中国', 'ロシア'],
    correct: 3,
    explanation: 'ロシアの面積は約1,710万km²で、日本の約45倍。世界最大の国土を誇ります。'
  },
  {
    text: '人間の体内で最も大きい臓器はどれ？',
    choices: ['心臓', '肝臓', '肺', '胃'],
    correct: 1,
    explanation: '肝臓は重さ約1〜1.5kgで、体内最大の臓器です。解毒・消化・代謝など500以上の機能を担います。'
  },
  {
    text: '「モナ・リザ」を描いたのは誰？',
    choices: ['ミケランジェロ', 'ラファエロ', 'レオナルド・ダ・ヴィンチ', 'ピカソ'],
    correct: 2,
    explanation: 'レオナルド・ダ・ヴィンチが16世紀初頭に描いた作品で、現在パリのルーヴル美術館に所蔵されています。'
  },
  {
    text: '世界で最も深い湖はどれ？',
    choices: ['カスピ海', 'スペリオル湖', 'タンガニーカ湖', 'バイカル湖'],
    correct: 3,
    explanation: 'バイカル湖（ロシア）は最深部約1,642mで世界最深。世界の淡水量の約20%を占めます。'
  },
  {
    text: '日本で最も人口が多い政令指定都市はどこ？',
    choices: ['大阪市', '名古屋市', '横浜市', '神戸市'],
    correct: 2,
    explanation: '横浜市の人口は約375万人（2024年）で、東京都区部を除く日本最大の都市です。'
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const retryBtn = document.getElementById('retry-btn');
const questionText = document.getElementById('question-text');
const choicesContainer = document.getElementById('choices');
const feedback = document.getElementById('feedback');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackText = document.getElementById('feedback-text');
const questionNum = document.getElementById('question-num');
const scoreDisplay = document.getElementById('score-display');
const progressFill = document.getElementById('progress-fill');
const scoreText = document.getElementById('score-text');
const scoreMessage = document.getElementById('score-message');
const resultIcon = document.getElementById('result-icon');

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.add('hidden'));
  screen.classList.remove('hidden');
}

function loadQuestion() {
  const q = questions[currentIndex];
  answered = false;

  questionNum.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;

  questionText.textContent = q.text;

  choicesContainer.innerHTML = '';
  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => handleAnswer(i));
    choicesContainer.appendChild(btn);
  });

  feedback.className = 'feedback hidden';
  nextBtn.classList.add('hidden');
  nextBtn.textContent = currentIndex < questions.length - 1 ? '次の問題へ' : '結果を見る';
}

function handleAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const isCorrect = selectedIndex === q.correct;
  const buttons = choicesContainer.querySelectorAll('.choice-btn');

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    if (i === selectedIndex && !isCorrect) btn.classList.add('incorrect');
  });

  if (isCorrect) {
    score++;
    scoreDisplay.textContent = `正解: ${score}`;
    feedbackIcon.textContent = '⭕';
    feedbackText.textContent = `正解！　${q.explanation}`;
    feedback.className = 'feedback correct';
  } else {
    feedbackIcon.textContent = '❌';
    feedbackText.textContent = `不正解…　正解は「${q.choices[q.correct]}」です。${q.explanation}`;
    feedback.className = 'feedback incorrect';
  }

  nextBtn.classList.remove('hidden');
}

function getScoreMessage() {
  if (score === questions.length) return '🎉 完璧！全問正解です！素晴らしい知識の持ち主ですね。';
  if (score >= 9) return '惜しい！あと1問でした。もう一度挑戦して満点を目指しましょう！';
  if (score >= 7) return 'すごい！なかなかの好成績です。さらに上を目指しましょう！';
  if (score >= 5) return 'なかなかの結果です！もう一度挑戦してさらに知識を深めましょう。';
  if (score >= 3) return 'まだまだこれからです。復習してリベンジしましょう！';
  return '残念！次は頑張りましょう。クイズで楽しく知識を増やしていきましょう！';
}

function showResult() {
  progressFill.style.width = '100%';

  if (score === questions.length) {
    resultIcon.textContent = '🏆';
  } else if (score >= 7) {
    resultIcon.textContent = '👏';
  } else {
    resultIcon.textContent = '💪';
  }

  scoreText.textContent = `${questions.length}問中 ${score}問正解`;
  scoreMessage.textContent = getScoreMessage();
  showScreen(resultScreen);
}

function resetQuiz() {
  currentIndex = 0;
  score = 0;
  answered = false;
  scoreDisplay.textContent = '正解: 0';
  loadQuestion();
  showScreen(quizScreen);
}

startBtn.addEventListener('click', resetQuiz);

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

retryBtn.addEventListener('click', resetQuiz);
