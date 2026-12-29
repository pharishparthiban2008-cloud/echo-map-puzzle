const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = {
  x: 100,
  y: 100,
  radius: 10,
  speed: 220, // pixels per second
  color: "#4fd1c5",
};

const walls = [
  // Outer boundary walls
  { x: 0, y: 0, w: canvas.width, h: 20 },
  { x: 0, y: canvas.height - 20, w: canvas.width, h: 20 },
  { x: 0, y: 0, w: 20, h: canvas.height },
  { x: canvas.width - 20, y: 0, w: 20, h: canvas.height },

  // Inner obstacle walls
  { x: 180, y: 120, w: 24, h: 260 },
  { x: 180, y: 120, w: 240, h: 24 },
  { x: 420, y: 240, w: 24, h: 240 },
  { x: 300, y: 460, w: 300, h: 24 },
  { x: 580, y: 120, w: 24, h: 220 },
];

const keys = {
  w: false,
  a: false,
  s: false,
  d: false,
};

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (key in keys) {
    keys[key] = true;
  }
});

window.addEventListener("keyup", (e) => {
  const key = e.key.toLowerCase();
  if (key in keys) {
    keys[key] = false;
  }
});

function resolveCircleRectCollision(circle, rect) {
  const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.h));

  const dx = circle.x - closestX;
  const dy = circle.y - closestY;
  const distSq = dx * dx + dy * dy;

  if (distSq < circle.radius * circle.radius) {
    const dist = Math.sqrt(distSq);
    if (dist === 0) {
      // Fallback if center is exactly inside the rect
      circle.x += circle.radius;
      return;
    }
    const overlap = circle.radius - dist;
    circle.x += (dx / dist) * overlap;
    circle.y += (dy / dist) * overlap;
  }
}

function update(dt) {
  let moveX = 0;
  let moveY = 0;

  if (keys.w) moveY -= 1;
  if (keys.s) moveY += 1;
  if (keys.a) moveX -= 1;
  if (keys.d) moveX += 1;

  // Normalize diagonal movement
  if (moveX !== 0 && moveY !== 0) {
    const inv = 1 / Math.SQRT2;
    moveX *= inv;
    moveY *= inv;
  }

  player.x += moveX * player.speed * dt;
  player.y += moveY * player.speed * dt;

  for (const wall of walls) {
    resolveCircleRectCollision(player, wall);
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw walls
  ctx.fillStyle = "#2b354b";
  for (const wall of walls) {
    ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
  }

  // Draw player dot
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
  ctx.fillStyle = player.color;
  ctx.fill();
  ctx.closePath();
}

let lastTime = performance.now();

function gameLoop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  update(dt);
  draw();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
