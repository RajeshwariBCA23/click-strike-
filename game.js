(() => {
  const GRID_SIZE = 9;
  const GAME_TIME = 30; // seconds
  const SPAWN_INTERVAL = 700; // ms

  const gameEl = document.getElementById('game');
  const scoreEl = document.getElementById('score');
  const timeEl = document.getElementById('time');
  const highEl = document.getElementById('high');
  const startBtn = document.getElementById('startBtn');
  const resetBtn = document.getElementById('resetBtn');

  let score = 0;
  let timeLeft = GAME_TIME;
  let spawnTimer = null;
  let countdownTimer = null;
  let gameRunning = false;

  function createGrid() {
    for (let i = 0; i < GRID_SIZE; i++) {
      const hole = document.createElement('div');
      hole.className = 'hole';
      hole.dataset.index = i;
      const target = document.createElement('div');
      target.className = 'target';
      target.textContent = '';
      hole.appendChild(target);
      gameEl.appendChild(hole);
    }
  }

  function randomHole() {
    const holes = Array.from(document.querySelectorAll('.hole'));
    return holes[Math.floor(Math.random() * holes.length)];
  }

  function spawn() {
    const hole = randomHole();
    const target = hole.querySelector('.target');
    if (!target) return;
    // if already up, skip
    if (target.classList.contains('up')) return;
    target.classList.add('up');
    // hide after a short duration
    const upFor = 500 + Math.random() * 700;
    setTimeout(() => target.classList.remove('up'), upFor);
  }

  function startGame() {
    if (gameRunning) return;
    gameRunning = true;
    score = 0;
    timeLeft = GAME_TIME;
    scoreEl.textContent = score;
    timeEl.textContent = timeLeft;
    startBtn.disabled = true;

    spawnTimer = setInterval(spawn, SPAWN_INTERVAL);
    countdownTimer = setInterval(() => {
      timeLeft -= 1;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) endGame();
    }, 1000);
  }

  function endGame() {
    gameRunning = false;
    startBtn.disabled = false;
    clearInterval(spawnTimer);
    clearInterval(countdownTimer);
    spawnTimer = null;
    countdownTimer = null;
    saveHighScore();
    // clear any visible targets
    document.querySelectorAll('.target.up').forEach(t => t.classList.remove('up'));
  }

  function resetGame() {
    endGame();
    score = 0;
    timeLeft = GAME_TIME;
    scoreEl.textContent = score;
    timeEl.textContent = timeLeft;
  }

  function saveHighScore() {
    const prev = Number(localStorage.getItem('clickstrike_high') || 0);
    if (score > prev) {
      localStorage.setItem('clickstrike_high', String(score));
      highEl.textContent = score;
    }
  }

  function loadHighScore() {
    const prev = Number(localStorage.getItem('clickstrike_high') || 0);
    highEl.textContent = prev;
  }

  function onTargetClick(e) {
    if (!e.target.classList.contains('target')) return;
    if (!gameRunning) return;
    if (!e.target.classList.contains('up')) return;
    // hit!
    score += 1;
    scoreEl.textContent = score;
    e.target.classList.remove('up');
  }

  // init
  createGrid();
  loadHighScore();

  gameEl.addEventListener('click', onTargetClick);
  startBtn.addEventListener('click', startGame);
  resetBtn.addEventListener('click', resetGame);

})();
