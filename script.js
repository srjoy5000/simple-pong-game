const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');

const paddleWidth = 14;
const paddleHeight = 100;
const speed = 7;
const maxScore = 7;

const player = { x: 10, y: canvas.height / 2 - paddleHeight/2, width: paddleWidth, height: paddleHeight, dy: 0, score: 0 };
const ai = { x: canvas.width - paddleWidth - 10, y: canvas.height / 2 - paddleHeight/2, width: paddleWidth, height: paddleHeight, dy: 0, score: 0 };
const ball = { x: canvas.width / 2, y: canvas.height / 2, radius: 10, speed: 6, velocityX: 6, velocityY: 4 };

const gameOver = document.getElementById('gameOver');
const resultText = document.getElementById('resultText');
const reasonText = document.getElementById('reasonText');
const restartBtn = document.getElementById('restartBtn');

let running = true;

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
}
function drawCircle(x, y, r, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2, false); ctx.closePath(); ctx.fill();
}
function drawText(text, x, y, size = '40px', color = '#0ff') {
  ctx.fillStyle = color; ctx.font = `${size} Arial`; ctx.textAlign = 'center'; ctx.fillText(text, x, y);
}

function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.speed = 6;
  ball.velocityX = (Math.random() > 0.5 ? 1 : -1) * 6;
  ball.velocityY = (Math.random() > 0.5 ? 1 : -1) * (3 + Math.random() * 3);
}

function handleInput() {
  if (!running) return;
  if (player.dy === -1) player.y -= speed;
  if (player.dy === 1) player.y += speed;
  player.y = Math.max(Math.min(player.y, canvas.height - player.height), 0);
}

function updateAI() {
  if (!running) return;
  const mid = ai.y + ai.height / 2;
  if (ball.y < mid - 15) ai.y -= speed * 0.75;
  else if (ball.y > mid + 15) ai.y += speed * 0.75;
  ai.y = Math.max(Math.min(ai.y, canvas.height - ai.height), 0);
}

function collide(b, p) {
  return b.x - b.radius < p.x + p.width && b.x + b.radius > p.x && b.y - b.radius < p.y + p.height && b.y + b.radius > p.y;
}

function updateBall() {
  if (!running) return;
  ball.x += ball.velocityX;
  ball.y += ball.velocityY;

  if (ball.y - ball.radius < 0) {
    ball.y = ball.radius;
    ball.velocityY = -ball.velocityY;
  } else if (ball.y + ball.radius > canvas.height) {
    ball.y = canvas.height - ball.radius;
    ball.velocityY = -ball.velocityY;
  }

  const paddle = (ball.x < canvas.width / 2) ? player : ai;
  if (collide(ball, paddle)) {
    const collidePoint = (ball.y - (paddle.y + paddle.height / 2));
    const normalized = collidePoint / (paddle.height / 2);
    const angle = normalized * (Math.PI / 4);
    const direction = ball.x < canvas.width / 2 ? 1 : -1;

    ball.velocityX = direction * ball.speed * Math.cos(angle);
    ball.velocityY = ball.speed * Math.sin(angle);
    ball.speed += 0.5;
  }

  if (ball.x - ball.radius < 0) {
    ai.score++;
    checkGameOver('AI');
    resetBall();
  } else if (ball.x + ball.radius > canvas.width) {
    player.score++;
    checkGameOver('Player');
    resetBall();
  }
}

function checkGameOver(winner) {
  if (player.score >= maxScore || ai.score >= maxScore) {
    running = false;
    gameOver.style.display = 'block';
    resultText.textContent = winner === 'Player' ? 'You Win!' : 'AI Wins';
    reasonText.textContent = `${winner} reached ${maxScore} points.`;
  }
}

function drawNet() {
  const netWidth = 4;
  const netHeight = 16;
  const netX = canvas.width / 2 - netWidth / 2;
  ctx.fillStyle = '#0ff';
  for (let y = 0; y < canvas.height; y += netHeight * 1.7) {
    ctx.fillRect(netX, y, netWidth, netHeight);
  }
}

function draw() {
  drawRect(0, 0, canvas.width, canvas.height, '#000');
  drawNet();
  drawRect(player.x, player.y, player.width, player.height, '#0ff');
  drawRect(ai.x, ai.y, ai.width, ai.height, '#0ff');
  drawCircle(ball.x, ball.y, ball.radius, '#0ff');
  drawText(`${player.score}`, canvas.width * 0.25, 50);
  drawText(`${ai.score}`, canvas.width * 0.75, 50);
}

function gameLoop() {
  handleInput();
  updateAI();
  updateBall();
  draw();
  if (running) requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'Up') { player.dy = -1; e.preventDefault(); }
  if (e.key === 'ArrowDown' || e.key === 'Down') { player.dy = 1; e.preventDefault(); }
});

document.addEventListener('keyup', (e) => {
  if ((e.key === 'ArrowUp' || e.key === 'Up') && player.dy === -1) player.dy = 0;
  if ((e.key === 'ArrowDown' || e.key === 'Down') && player.dy === 1) player.dy = 0;
});

restartBtn.addEventListener('click', () => {
  player.score = 0;
  ai.score = 0;
  player.y = canvas.height / 2 - player.height / 2;
  ai.y = canvas.height / 2 - ai.height / 2;
  running = true;
  gameOver.style.display = 'none';
  resetBall();
  requestAnimationFrame(gameLoop);
});

resetBall();
requestAnimationFrame(gameLoop);