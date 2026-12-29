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
  { x: 0, y: 0, w: canvas.width, h: 20, alpha: 0 },
  { x: 0, y: canvas.height - 20, w: canvas.width, h: 20, alpha: 0 },
  { x: 0, y: 0, w: 20, h: canvas.height, alpha: 0 },
  { x: canvas.width - 20, y: 0, w: 20, h: canvas.height, alpha: 0 },

  // Inner obstacle walls
  { x: 180, y: 120, w: 24, h: 260, alpha: 0 },
  { x: 180, y: 120, w: 240, h: 24, alpha: 0 },
  { x: 420, y: 240, w: 24, h: 240, alpha: 0 },
  { x: 300, y: 460, w: 300, h: 24, alpha: 0 },
  { x: 580, y: 120, w: 24, h: 220, alpha: 0 },
];

const pulses = [];
const PULSE_SPEED = 360; // pixels per second
const PULSE_MAX_RADIUS = 520;
const RAY_COUNT = 120;
const WALL_FADE_SPEED = 0.45; // alpha lost per second

const keys = {
  w: false,
  a: false,
  s: false,
  d: false,
};

window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    if (!e.repeat) {
      emitPulse(player.x, player.y);
    }
    return;
  }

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

function raycastRect(ox, oy, dx, dy, rect) {
  const invX = dx !== 0 ? 1 / dx : Infinity;
  const invY = dy !== 0 ? 1 / dy : Infinity;

  const t1 = (rect.x - ox) * invX;
  const t2 = (rect.x + rect.w - ox) * invX;
  const t3 = (rect.y - oy) * invY;
  const t4 = (rect.y + rect.h - oy) * invY;

  const tmin = Math.max(Math.min(t1, t2), Math.min(t3, t4));
  const tmax = Math.min(Math.max(t1, t2), Math.max(t3, t4));

  if (tmax < 0 || tmin > tmax) {
    return null;
  }
  return tmin >= 0 ? tmin : tmax;
}

function emitPulse(ox, oy) {
  const hits = [];

  for (let i = 0; i < RAY_COUNT; i++) {
    const angle = (i / RAY_COUNT) * Math.PI * 2;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);

    let closestDist = PULSE_MAX_RADIUS;
    let hitWall = null;

    for (const wall of walls) {
      const dist = raycastRect(ox, oy, dx, dy, wall);
      if (dist !== null && dist < closestDist) {
        closestDist = dist;
        hitWall = wall;
      }
    }

    if (hitWall) {
      hits.push({
        dist: closestDist,
        x: ox + dx * closestDist,
        y: oy + dy * closestDist,
        wall: hitWall,
        triggered: false,
      });
    }
  }

  pulses.push({
    x: ox,
    y: oy,
    radius: 0,
    hits,
  });
}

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
    if (wall.alpha > 0) {
      wall.alpha = Math.max(0, wall.alpha - WALL_FADE_SPEED * dt);
    }
  }

  for (let i = pulses.length - 1; i >= 0; i--) {
    const pulse = pulses[i];
    pulse.radius += PULSE_SPEED * dt;

    for (const hit of pulse.hits) {
      if (!hit.triggered && pulse.radius >= hit.dist) {
        hit.triggered = true;
        hit.wall.alpha = 1;
      }
    }

    if (pulse.radius >= PULSE_MAX_RADIUS) {
      pulses.splice(i, 1);
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw revealed walls with fading alpha
  for (const wall of walls) {
    if (wall.alpha <= 0) continue;
    ctx.fillStyle = `rgba(79, 209, 197, ${wall.alpha * 0.28})`;
    ctx.strokeStyle = `rgba(79, 209, 197, ${wall.alpha * 0.85})`;
    ctx.lineWidth = 1.5;
    ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
    ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
  }

  // Draw expanding sound pulse rings and echo hit points
  for (const pulse of pulses) {
    const ringAlpha = Math.max(0, 1 - pulse.radius / PULSE_MAX_RADIUS);
    ctx.beginPath();
    ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(79, 209, 197, ${ringAlpha * 0.7})`;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.closePath();

    ctx.fillStyle = `rgba(129, 230, 217, ${ringAlpha * 0.9})`;
    for (const hit of pulse.hits) {
      if (hit.triggered) {
        ctx.fillRect(hit.x - 1.5, hit.y - 1.5, 3, 3);
      }
    }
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
