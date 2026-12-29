const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = {
  x: 100,
  y: 100,
  radius: 10,
  speed: 220, // pixels per second
  color: "#4fd1c5",
};

const TOTAL_PHASES = 20;

function tileMapToWalls(grid, tileSize = 40) {
  const result = [];
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] === "#") {
        result.push({
          x: col * tileSize,
          y: row * tileSize,
          w: tileSize,
          h: tileSize,
        });
      }
    }
  }
  return result;
}

const level2TileMap = [
  "####################",
  "#...#.......#......#",
  "#.#.#.#####.#.####.#",
  "#.#...#...#.#....#.#",
  "#.#####.#.#.####.#.#",
  "#.......#.#....#.#.#",
  "###.#####.####.#.#.#",
  "#...#.....#..#.#...#",
  "#.###.#####.##.###.#",
  "#.#...#...#....#...#",
  "#.#.###.#.######.###",
  "#.#.....#......#...#",
  "#.############.###.#",
  "#............#.....#",
  "####################",
];

const levels = [
  {
    name: "Level 1",
    playerStart: { x: 100, y: 100 },
    exitZone: { x: 680, y: 490, w: 64, h: 64 },
    walls: [
      { x: 180, y: 120, w: 24, h: 260 },
      { x: 180, y: 120, w: 240, h: 24 },
      { x: 420, y: 240, w: 24, h: 240 },
      { x: 300, y: 460, w: 300, h: 24 },
      { x: 580, y: 120, w: 24, h: 220 },
      { x: 580, y: 340, w: 24, h: 120, isGate: true, gatePeriod: 4.0, gateOpenRatio: 0.45, gateTimer: 0 },
      { x: 204, y: 260, w: 96, h: 24, isMatte: true },
    ],
    sensors: [
      { x1: 240, y1: 380, x2: 380, y2: 380, speed: 65, radius: 10, detectRadius: 95 },
    ],
  },
  {
    name: "Level 2",
    playerStart: { x: 60, y: 540 },
    exitZone: { x: 700, y: 50, w: 48, h: 48 },
    walls: tileMapToWalls(level2TileMap, 40),
  },
  {
    name: "Level 3",
    playerStart: { x: 80, y: 80 },
    exitZone: { x: 680, y: 490, w: 64, h: 64 },
    walls: [
      { x: 200, y: 20, w: 24, h: 360 },
      { x: 200, y: 380, w: 260, h: 24 },
      { x: 460, y: 180, w: 24, h: 224 },
      { x: 340, y: 180, w: 144, h: 24 },
      { x: 600, y: 120, w: 24, h: 320 },
      { x: 460, y: 490, w: 164, h: 24 },
    ],
  },
  {
    name: "Level 4",
    playerStart: { x: 400, y: 300 },
    exitZone: { x: 80, y: 80, w: 64, h: 64 },
    walls: [
      { x: 280, y: 180, w: 240, h: 24 },
      { x: 280, y: 396, w: 240, h: 24 },
      { x: 280, y: 180, w: 24, h: 140 },
      { x: 496, y: 280, w: 24, h: 140 },
      { x: 140, y: 140, w: 24, h: 320 },
      { x: 636, y: 140, w: 24, h: 320 },
      { x: 140, y: 140, w: 140, h: 24 },
    ],
  },
  {
    name: "Level 5",
    playerStart: { x: 70, y: 300 },
    exitZone: { x: 690, y: 300, w: 56, h: 56 },
    walls: [
      { x: 180, y: 100, w: 24, h: 400 },
      { x: 180, y: 100, w: 180, h: 24, isMatte: true },
      { x: 360, y: 100, w: 24, h: 180 },
      { x: 360, y: 280, w: 24, h: 120, isGate: true, gatePeriod: 3.6, gateOpenRatio: 0.45, gateTimer: 0 },
      { x: 360, y: 400, w: 24, h: 100 },
      { x: 520, y: 160, w: 24, h: 280 },
      { x: 520, y: 160, w: 140, h: 24, isMatte: true },
    ],
    sensors: [
      { x1: 260, y1: 200, x2: 260, y2: 440, speed: 75, radius: 10, detectRadius: 90 },
    ],
  },
  {
    name: "Level 6",
    playerStart: { x: 80, y: 520 },
    exitZone: { x: 690, y: 60, w: 56, h: 56 },
    walls: [
      { x: 160, y: 420, w: 240, h: 24 },
      { x: 400, y: 260, w: 24, h: 184 },
      { x: 240, y: 260, w: 160, h: 24, isMatte: true },
      { x: 240, y: 120, w: 24, h: 140 },
      { x: 240, y: 120, w: 280, h: 24 },
      { x: 520, y: 120, w: 24, h: 160, isGate: true, gatePeriod: 3.4, gateOpenRatio: 0.4, gateTimer: 1.0 },
      { x: 520, y: 280, w: 180, h: 24 },
      { x: 580, y: 380, w: 24, h: 140 },
    ],
    sensors: [
      { x1: 300, y1: 350, x2: 500, y2: 350, speed: 80, radius: 10, detectRadius: 95 },
      { x1: 620, y1: 180, x2: 620, y2: 250, speed: 60, radius: 10, detectRadius: 85 },
    ],
  },
  {
    name: "Level 7",
    playerStart: { x: 400, y: 530 },
    exitZone: { x: 372, y: 60, w: 56, h: 56 },
    walls: [
      { x: 200, y: 440, w: 160, h: 24 },
      { x: 440, y: 440, w: 160, h: 24 },
      { x: 200, y: 220, w: 24, h: 220, isMatte: true },
      { x: 576, y: 220, w: 24, h: 220, isMatte: true },
      { x: 200, y: 220, w: 140, h: 24 },
      { x: 460, y: 220, w: 140, h: 24 },
      { x: 340, y: 220, w: 120, h: 24, isGate: true, gatePeriod: 3.2, gateOpenRatio: 0.4, gateTimer: 0.5 },
      { x: 300, y: 120, w: 24, h: 100 },
      { x: 476, y: 120, w: 24, h: 100 },
    ],
    sensors: [
      { x1: 260, y1: 340, x2: 540, y2: 340, speed: 95, radius: 10, detectRadius: 95 },
      { x1: 260, y1: 160, x2: 540, y2: 160, speed: 85, radius: 10, detectRadius: 85 },
    ],
  },
];

const boundaryWalls = [
  { x: 0, y: 0, w: canvas.width, h: 20 },
  { x: 0, y: canvas.height - 20, w: canvas.width, h: 20 },
  { x: 0, y: 0, w: 20, h: canvas.height },
  { x: canvas.width - 20, y: 0, w: 20, h: canvas.height },
];

let currentLevelIndex = 0;
let walls = [];
let sensors = [];
let exitZone = { x: 0, y: 0, w: 64, h: 64, alpha: 0 };
let pulseCount = 0;
let levelTime = 0;
let alertTimer = 0;
let shakeIntensity = 0;

const STORAGE_KEY = "echoMapPuzzleStats";

function loadAllStats() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveLevelStats(levelName, timeSec, pulsesUsed) {
  const stats = loadAllStats();
  const prev = stats[levelName];
  stats[levelName] = {
    lastTime: timeSec,
    lastPulses: pulsesUsed,
    bestTime: prev ? Math.min(prev.bestTime, timeSec) : timeSec,
    bestPulses: prev ? Math.min(prev.bestPulses, pulsesUsed) : pulsesUsed,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
  return stats[levelName];
}

const pulses = [];
const directionalPings = [];
const memoryTrail = [];
const particles = [];
let trailSampleTimer = 0;
const PULSE_SPEED = 360; // pixels per second
const PULSE_MAX_RADIUS = 520;
const RAY_COUNT = 120;
const WALL_FADE_SPEED = 0.45; // alpha lost per second
const MATTE_FADE_SPEED = 1.35; // matte tiles fade faster than normal walls
const MEMORY_FADE_SPEED = 0.045; // slow decay for HUD memory map
const PULSE_COOLDOWN_DURATION = 1.8; // seconds
const PING_COOLDOWN_DURATION = 1.5; // seconds
const PING_RANGE = 420;
const PING_BOUNCE_RANGE = 240;
const WIN_OVERLAY_DURATION = 1.4; // seconds

let pulseCooldown = 0;
let pingCooldown = 0;
let won = false;
let winTimer = 0;
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playClickSound() {
  const ctxAudio = getAudioContext();
  if (!ctxAudio) return;

  const now = ctxAudio.currentTime;
  const osc = ctxAudio.createOscillator();
  const filter = ctxAudio.createBiquadFilter();
  const gain = ctxAudio.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(175, now + 0.09);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(950, now);
  filter.frequency.exponentialRampToValueAtTime(260, now + 0.09);
  filter.Q.value = 1.2;

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctxAudio.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

function playEchoSound(distance) {
  const ctxAudio = getAudioContext();
  if (!ctxAudio) return;

  const normDist = Math.min(1, distance / PULSE_MAX_RADIUS);
  const volume = Math.max(0.015, (1 - normDist) * 0.12);
  const freq = 720 - normDist * 420;
  const now = ctxAudio.currentTime;

  const osc = ctxAudio.createOscillator();
  const gain = ctxAudio.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.75, now + 0.12);

  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

  osc.connect(gain);
  gain.connect(ctxAudio.destination);
  osc.start(now);
  osc.stop(now + 0.13);
}

function playExitHarmonicEcho(distance) {
  const ctxAudio = getAudioContext();
  if (!ctxAudio) return;

  const normDist = Math.min(1, distance / PULSE_MAX_RADIUS);
  const volume = Math.max(0.015, (1 - normDist) * 0.075);
  const delay = 0.09 + normDist * 0.07;
  const start = ctxAudio.currentTime + delay;

  // Bell-like chime intervals (C5, G5, E6) scaled slightly by distance
  const pitchScale = 1.05 - normDist * 0.15;
  const freqs = [523.25 * pitchScale, 783.99 * pitchScale, 1318.51 * pitchScale];
  const weights = [1, 0.55, 0.25];
  for (let i = 0; i < freqs.length; i++) {
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freqs[i], start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume * weights[i], start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);

    osc.connect(gain);
    gain.connect(ctxAudio.destination);
    osc.start(start);
    osc.stop(start + 0.58);
  }
}

const keys = {
  w: false,
  a: false,
  s: false,
  d: false,
  shift: false,
};

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();

  if (key === "r") {
    loadLevel(currentLevelIndex);
    return;
  }

  if (won && (e.code === "Space" || e.code === "Enter")) {
    e.preventDefault();
    if (currentLevelIndex + 1 < levels.length) {
      loadLevel(currentLevelIndex + 1);
    } else if (wall.isMatte) {
      ctx.fillStyle = `rgba(113, 128, 150, ${wall.alpha * 0.25})`;
      ctx.strokeStyle = `rgba(160, 174, 192, ${wall.alpha * 0.6})`;
      ctx.lineWidth = 1.5;
      ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
      ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
    } else {
      loadLevel(0);
    }
    return;
  }

  if (e.code === "Space") {
    e.preventDefault();
    if (!e.repeat && !won && pulseCooldown <= 0) {
      emitPulse(player.x, player.y);
    }
    return;
  }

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

canvas.addEventListener("contextmenu", (e) => e.preventDefault());

canvas.addEventListener("mousedown", (e) => {
  if (e.button === 2 && !won && !alertTimer && pingCooldown <= 0) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    emitDirectionalPing(player.x, player.y, mouseX, mouseY, e.shiftKey);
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

function loadLevel(index) {
  currentLevelIndex = index;
  const level = levels[currentLevelIndex];

  player.x = level.playerStart.x;
  player.y = level.playerStart.y;
  exitZone = { ...level.exitZone, alpha: 0 };
  walls = [...boundaryWalls, ...level.walls].map((w) => ({
    ...w,
    alpha: 0,
    memoryAlpha: 0,
    isOpen: false,
  }));
  sensors = (level.sensors || []).map((s) => ({
    ...s,
    x: s.x1,
    y: s.y1,
    t: 0,
    dir: 1,
    alpha: 0,
  }));

  won = false;
  winTimer = 0;
  alertTimer = 0;
  shakeIntensity = 0;
  pulseCount = 0;
  levelTime = 0;
  pulseCooldown = 0;
  pingCooldown = 0;
  pulses.length = 0;
  directionalPings.length = 0;
  memoryTrail.length = 0;
  particles.length = 0;
  trailSampleTimer = 0;
}

function spawnSparks(x, y, color, count = 6, speed = 90) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const spd = speed * (0.4 + Math.random() * 0.8);
    particles.push({
      type: "spark",
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd,
      life: 0.25 + Math.random() * 0.2,
      maxLife: 0.45,
      color,
    });
  }
}

function spawnRipple(x, y, color, maxRadius = 26) {
  particles.push({
    type: "ripple",
    x,
    y,
    radius: 2,
    maxRadius,
    life: 0.35,
    maxLife: 0.35,
    color,
  });
}

function raycastRectWithNormal(ox, oy, dx, dy, rect) {
  const invX = dx !== 0 ? 1 / dx : Infinity;
  const invY = dy !== 0 ? 1 / dy : Infinity;

  const t1 = (rect.x - ox) * invX;
  const t2 = (rect.x + rect.w - ox) * invX;
  const t3 = (rect.y - oy) * invY;
  const t4 = (rect.y + rect.h - oy) * invY;

  const tminX = Math.min(t1, t2);
  const tmaxX = Math.max(t1, t2);
  const tminY = Math.min(t3, t4);
  const tmaxY = Math.max(t3, t4);

  const tmin = Math.max(tminX, tminY);
  const tmax = Math.min(tmaxX, tmaxY);

  if (tmax < 0 || tmin > tmax) {
    return null;
  }

  const dist = tmin >= 0 ? tmin : tmax;
  let nx = 0;
  let ny = 0;
  if (tminX > tminY) {
    nx = dx > 0 ? -1 : 1;
  } else {
    ny = dy > 0 ? -1 : 1;
  }

  return { dist, nx, ny };
}

function triggerSensorAlert(x, y) {
  alertTimer = 0.85;
  shakeIntensity = 7;
  if (x !== undefined && y !== undefined) {
    spawnSparks(x, y, "#fc8181", 16, 150);
    spawnRipple(x, y, "#fc8181", 55);
  }
}

function checkPulseSensorTrigger(ox, oy) {
  for (const sensor of sensors) {
    const dist = Math.hypot(sensor.x - ox, sensor.y - oy);
    if (dist <= sensor.detectRadius * 1.35) {
      sensor.alpha = 1;
      triggerSensorAlert(sensor.x, sensor.y);
      return;
    }
  }
}

function emitDirectionalPing(ox, oy, targetX, targetY, isWideScan = false) {
  pingCooldown = PING_COOLDOWN_DURATION;
  pulseCount += 1;
  playClickSound();
  checkPulseSensorTrigger(ox, oy);

  const baseAngle = Math.atan2(targetY - oy, targetX - ox);
  const spread = isWideScan ? Math.PI / 2.2 : Math.PI / 14; // wide ~82 deg vs narrow ~13 deg
  const range = isWideScan ? 220 : 460;
  const rayCount = isWideScan ? 25 : 11;
  const allowBounce = !isWideScan;
  const segments = [];

  for (let i = 0; i < rayCount; i++) {
    const t = rayCount === 1 ? 0.5 : i / (rayCount - 1);
    const angle = baseAngle - spread / 2 + t * spread;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);

    let closest = { dist: range, wall: null, nx: 0, ny: 0 };
    for (const wall of walls) {
      if (wall.isGate && wall.isOpen) continue;
      const hit = raycastRectWithNormal(ox, oy, dx, dy, wall);
      if (hit && hit.dist < closest.dist) {
        closest = { dist: hit.dist, wall, nx: hit.nx, ny: hit.ny };
      }
    }

    const hitX = ox + dx * closest.dist;
    const hitY = oy + dy * closest.dist;
    segments.push({ x1: ox, y1: oy, x2: hitX, y2: hitY, wall: closest.wall });

    if (closest.wall) {
      closest.wall.alpha = 1;
      closest.wall.memoryAlpha = 1;
      spawnSparks(hitX, hitY, "#f6ad55", 4, 70);
      if (!closest.wall.isMatte) {
        playEchoSound(closest.dist);
      }

      // Matte tiles dampen pulse range (no corner bounce); wide scan also skips bounce
      if (closest.wall.isMatte || !allowBounce) continue;

      // Corner bounce reflection
      const dot = dx * closest.nx + dy * closest.ny;
      const rdx = dx - 2 * dot * closest.nx;
      const rdy = dy - 2 * dot * closest.ny;

      let bounceClosest = { dist: PING_BOUNCE_RANGE, wall: null };
      const bounceOx = hitX + closest.nx * 0.5;
      const bounceOy = hitY + closest.ny * 0.5;

      for (const wall of walls) {
        if (wall.isGate && wall.isOpen) continue;
        const bHit = raycastRectWithNormal(bounceOx, bounceOy, rdx, rdy, wall);
        if (bHit && bHit.dist < bounceClosest.dist) {
          bounceClosest = { dist: bHit.dist, wall };
        }
      }

      const bHitX = bounceOx + rdx * bounceClosest.dist;
      const bHitY = bounceOy + rdy * bounceClosest.dist;
      segments.push({ x1: bounceOx, y1: bounceOy, x2: bHitX, y2: bHitY, wall: bounceClosest.wall });

      if (bounceClosest.wall) {
        bounceClosest.wall.alpha = 1;
        bounceClosest.wall.memoryAlpha = 1;
      }
    }
  }

  directionalPings.push({ segments, alpha: 1 });
}

function emitPulse(ox, oy) {
  pulseCooldown = PULSE_COOLDOWN_DURATION;
  pulseCount += 1;
  playClickSound();
  checkPulseSensorTrigger(ox, oy);
  const hits = [];

  for (let i = 0; i < RAY_COUNT; i++) {
    const angle = (i / RAY_COUNT) * Math.PI * 2;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);

    let closestDist = PULSE_MAX_RADIUS;
    let hitWall = null;

    for (const wall of walls) {
      if (wall.isGate && wall.isOpen) continue;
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
    lastEchoTime: 0,
    exitRevealed: false,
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
  if (shakeIntensity > 0) {
    shakeIntensity = Math.max(0, shakeIntensity - 18 * dt);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    if (p.type === "spark") {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.92;
      p.vy *= 0.92;
    } else if (p.type === "ripple") {
      const progress = 1 - p.life / p.maxLife;
      p.radius = 2 + (p.maxRadius - 2) * progress;
    }
  }

  if (alertTimer > 0) {
    alertTimer -= dt;
    if (alertTimer <= 0) {
      loadLevel(currentLevelIndex);
    }
    return;
  }

  if (won) {
    winTimer -= dt;
    if (winTimer <= 0) {
      if (currentLevelIndex + 1 < levels.length) {
        loadLevel(currentLevelIndex + 1);
      } else {
        loadLevel(0);
      }
    }
    return;
  }

  if (pulseCooldown > 0) {
    pulseCooldown = Math.max(0, pulseCooldown - dt);
  }
  if (pingCooldown > 0) {
    pingCooldown = Math.max(0, pingCooldown - dt);
  }

  for (let i = directionalPings.length - 1; i >= 0; i--) {
    directionalPings[i].alpha -= 1.4 * dt;
    if (directionalPings[i].alpha <= 0) {
      directionalPings.splice(i, 1);
    }
  }

  levelTime += dt;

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

  const speedMultiplier = keys.shift ? 0.45 : 1;
  const currentSpeed = player.speed * speedMultiplier;
  player.x += moveX * currentSpeed * dt;
  player.y += moveY * currentSpeed * dt;
  const isMovingFast = (moveX !== 0 || moveY !== 0) && !keys.shift;

  for (const wall of walls) {
    if (wall.isGate) {
      wall.gateTimer = (wall.gateTimer + dt) % wall.gatePeriod;
      wall.isOpen = wall.gateTimer < wall.gatePeriod * wall.gateOpenRatio;
    }
    if (!(wall.isGate && wall.isOpen)) {
      resolveCircleRectCollision(player, wall);
    }
    if (wall.alpha > 0) {
      const fadeSpeed = wall.isMatte ? MATTE_FADE_SPEED : WALL_FADE_SPEED;
      wall.alpha = Math.max(0, wall.alpha - fadeSpeed * dt);
    }
    if (wall.memoryAlpha > 0) {
      wall.memoryAlpha = Math.max(0, wall.memoryAlpha - MEMORY_FADE_SPEED * dt);
    }
  }

  // Record decaying player memory trail
  trailSampleTimer += dt;
  if ((moveX !== 0 || moveY !== 0) && trailSampleTimer >= 0.08) {
    trailSampleTimer = 0;
    memoryTrail.push({ x: player.x, y: player.y, alpha: 0.7 });
  }
  for (let i = memoryTrail.length - 1; i >= 0; i--) {
    memoryTrail[i].alpha -= 0.06 * dt;
    if (memoryTrail[i].alpha <= 0) {
      memoryTrail.splice(i, 1);
    }
  }

  if (exitZone.alpha > 0) {
    exitZone.alpha = Math.max(0, exitZone.alpha - WALL_FADE_SPEED * dt);
  }

  const nowMs = performance.now();
  // Update patrol sensors & check fast-movement trigger
  for (const sensor of sensors) {
    const pathLen = Math.hypot(sensor.x2 - sensor.x1, sensor.y2 - sensor.y1);
    if (pathLen > 0) {
      sensor.t += (sensor.speed / pathLen) * sensor.dir * dt;
      if (sensor.t >= 1) {
        sensor.t = 1;
        sensor.dir = -1;
      } else if (sensor.t <= 0) {
        sensor.t = 0;
        sensor.dir = 1;
      }
      sensor.x = sensor.x1 + (sensor.x2 - sensor.x1) * sensor.t;
      sensor.y = sensor.y1 + (sensor.y2 - sensor.y1) * sensor.t;
    }

    if (sensor.alpha > 0) {
      sensor.alpha = Math.max(0, sensor.alpha - WALL_FADE_SPEED * dt);
    }

    const distToPlayer = Math.hypot(player.x - sensor.x, player.y - sensor.y);
    if (isMovingFast && distToPlayer <= sensor.detectRadius) {
      sensor.alpha = 1;
      triggerSensorAlert(sensor.x, sensor.y);
      return;
    }
  }

  for (let i = pulses.length - 1; i >= 0; i--) {
    const pulse = pulses[i];
    pulse.radius += PULSE_SPEED * dt;

    for (const sensor of sensors) {
      const distToSensor = Math.hypot(sensor.x - pulse.x, sensor.y - pulse.y);
      if (pulse.radius >= distToSensor) {
        sensor.alpha = 1;
      }
    }

    if (!pulse.exitRevealed) {
      const exitCenterX = exitZone.x + exitZone.w / 2;
      const exitCenterY = exitZone.y + exitZone.h / 2;
      const distToExit = Math.hypot(exitCenterX - pulse.x, exitCenterY - pulse.y);
      if (pulse.radius >= distToExit) {
        pulse.exitRevealed = true;
        exitZone.alpha = 1;
        playExitHarmonicEcho(distToExit);
      }
    }

    for (const hit of pulse.hits) {
      if (!hit.triggered && pulse.radius >= hit.dist) {
        hit.triggered = true;
        hit.wall.alpha = 1;
        hit.wall.memoryAlpha = 1;
        if (nowMs - pulse.lastEchoTime > 65) {
          pulse.lastEchoTime = nowMs;
          playEchoSound(hit.dist);
          spawnRipple(hit.x, hit.y, "#4fd1c5", 18);
        }
      }
    }

    if (pulse.radius >= PULSE_MAX_RADIUS) {
      pulses.splice(i, 1);
    }
  }

  // Check if player reached the hidden exit zone
  const closestX = Math.max(exitZone.x, Math.min(player.x, exitZone.x + exitZone.w));
  const closestY = Math.max(exitZone.y, Math.min(player.y, exitZone.y + exitZone.h));
  const dx = player.x - closestX;
  const dy = player.y - closestY;
  if (dx * dx + dy * dy <= player.radius * player.radius) {
    won = true;
    winTimer = WIN_OVERLAY_DURATION;
    exitZone.alpha = 1;
    saveLevelStats(levels[currentLevelIndex].name, levelTime, pulseCount);
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  if (shakeIntensity > 0) {
    const sx = (Math.random() - 0.5) * shakeIntensity;
    const sy = (Math.random() - 0.5) * shakeIntensity;
    ctx.translate(sx, sy);
  }

  // Draw revealed walls with fading alpha
  for (const wall of walls) {
    if (wall.alpha <= 0) continue;
    if (wall.isGate) {
      if (wall.isOpen) {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = `rgba(246, 173, 85, ${wall.alpha * 0.45})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
        ctx.restore();
      } else if (wall.isMatte) {
      ctx.fillStyle = `rgba(113, 128, 150, ${wall.alpha * 0.25})`;
      ctx.strokeStyle = `rgba(160, 174, 192, ${wall.alpha * 0.6})`;
      ctx.lineWidth = 1.5;
      ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
      ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
    } else {
        ctx.fillStyle = `rgba(246, 173, 85, ${wall.alpha * 0.35})`;
        ctx.strokeStyle = `rgba(246, 173, 85, ${wall.alpha * 0.9})`;
        ctx.lineWidth = 1.5;
        ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
        ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
      }
    } else if (wall.isMatte) {
      ctx.fillStyle = `rgba(113, 128, 150, ${wall.alpha * 0.25})`;
      ctx.strokeStyle = `rgba(160, 174, 192, ${wall.alpha * 0.6})`;
      ctx.lineWidth = 1.5;
      ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
      ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
    } else {
      ctx.fillStyle = `rgba(79, 209, 197, ${wall.alpha * 0.28})`;
      ctx.strokeStyle = `rgba(79, 209, 197, ${wall.alpha * 0.85})`;
      ctx.lineWidth = 1.5;
      ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
      ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
    }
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

  // Draw directional ping rays
  for (const ping of directionalPings) {
    ctx.strokeStyle = `rgba(246, 173, 85, ${ping.alpha * 0.65})`;
    ctx.lineWidth = 1.5;
    for (const seg of ping.segments) {
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.stroke();
    }
  }

  // Draw hidden exit zone when revealed
  if (exitZone.alpha > 0) {
    ctx.fillStyle = `rgba(104, 211, 145, ${exitZone.alpha * 0.25})`;
    ctx.strokeStyle = `rgba(104, 211, 145, ${exitZone.alpha * 0.9})`;
    ctx.lineWidth = 2;
    ctx.fillRect(exitZone.x, exitZone.y, exitZone.w, exitZone.h);
    ctx.strokeRect(exitZone.x, exitZone.y, exitZone.w, exitZone.h);
  }

  // Draw spark and ripple particles
  for (const p of particles) {
    const alpha = Math.max(0, p.life / p.maxLife);
    if (p.type === "spark") {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha;
      ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      ctx.globalAlpha = 1;
    } else if (p.type === "ripple") {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = alpha * 0.75;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  // Draw patrol sensors when revealed
  for (const sensor of sensors) {
    if (sensor.alpha <= 0) continue;
    ctx.beginPath();
    ctx.arc(sensor.x, sensor.y, sensor.detectRadius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(245, 101, 101, ${sensor.alpha * 0.35})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(sensor.x, sensor.y, sensor.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(245, 101, 101, ${sensor.alpha * 0.9})`;
    ctx.fill();
  }

  // Draw player dot
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
  ctx.fillStyle = player.color;
  ctx.fill();
  ctx.closePath();

  ctx.restore();

  // Draw HUD
  const level = levels[currentLevelIndex];
  ctx.fillStyle = "rgba(11, 13, 18, 0.72)";
  ctx.fillRect(28, 28, 290, 32);
  ctx.strokeStyle = "rgba(79, 209, 197, 0.35)";
  ctx.lineWidth = 1;
  ctx.strokeRect(28, 28, 290, 32);

  ctx.fillStyle = "#cfd8e3";
  ctx.font = "600 13px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(
    `${level.name}  |  Phase ${currentLevelIndex + 1}/${TOTAL_PHASES}  |  Pulses: ${pulseCount}`,
    40,
    49
  );

  // Draw directional ping cooldown bar
  const barX = 330;
  const barY = 36;
  const barW = 110;
  const barH = 16;
  const readyRatio = 1 - pingCooldown / PING_COOLDOWN_DURATION;

  ctx.fillStyle = "rgba(11, 13, 18, 0.72)";
  ctx.fillRect(barX, barY, barW, barH);
  ctx.fillStyle = readyRatio >= 1 ? "#f6ad55" : "rgba(246, 173, 85, 0.45)";
  ctx.fillRect(barX + 2, barY + 2, (barW - 4) * readyRatio, barH - 4);
  ctx.strokeStyle = "rgba(246, 173, 85, 0.5)";
  ctx.lineWidth = 1;
  ctx.strokeRect(barX, barY, barW, barH);

  ctx.fillStyle = "#cfd8e3";
  ctx.font = "600 11px system-ui, sans-serif";
  ctx.fillText("PING", barX + barW + 8, barY + 12);

  // Draw radial pulse charge meter
  const pulseBarX = 488;
  const pulseReadyRatio = 1 - pulseCooldown / PULSE_COOLDOWN_DURATION;

  ctx.fillStyle = "rgba(11, 13, 18, 0.72)";
  ctx.fillRect(pulseBarX, barY, barW, barH);
  ctx.fillStyle = pulseReadyRatio >= 1 ? "#4fd1c5" : "rgba(79, 209, 197, 0.45)";
  ctx.fillRect(pulseBarX + 2, barY + 2, (barW - 4) * pulseReadyRatio, barH - 4);
  ctx.strokeStyle = "rgba(79, 209, 197, 0.5)";
  ctx.lineWidth = 1;
  ctx.strokeRect(pulseBarX, barY, barW, barH);

  ctx.fillStyle = "#cfd8e3";
  ctx.fillText("PULSE", pulseBarX + barW + 8, barY + 12);

  // Draw decaying memory minimap in top-right corner
  const mapScale = 0.2;
  const mapW = canvas.width * mapScale;
  const mapH = canvas.height * mapScale;
  const mapX = canvas.width - mapW - 28;
  const mapY = 28;

  ctx.fillStyle = "rgba(11, 13, 18, 0.72)";
  ctx.fillRect(mapX, mapY, mapW, mapH);
  ctx.strokeStyle = "rgba(79, 209, 197, 0.3)";
  ctx.lineWidth = 1;
  ctx.strokeRect(mapX, mapY, mapW, mapH);

  for (const wall of walls) {
    if (wall.memoryAlpha <= 0) continue;
    ctx.fillStyle = `rgba(79, 209, 197, ${wall.memoryAlpha * 0.45})`;
    ctx.fillRect(
      mapX + wall.x * mapScale,
      mapY + wall.y * mapScale,
      Math.max(1, wall.w * mapScale),
      Math.max(1, wall.h * mapScale)
    );
  }

  for (const pt of memoryTrail) {
    ctx.fillStyle = `rgba(129, 230, 217, ${pt.alpha * 0.5})`;
    ctx.fillRect(mapX + pt.x * mapScale - 1, mapY + pt.y * mapScale - 1, 2, 2);
  }

  ctx.fillStyle = "#4fd1c5";
  ctx.beginPath();
  ctx.arc(mapX + player.x * mapScale, mapY + player.y * mapScale, 2.2, 0, Math.PI * 2);
  ctx.fill();

  if (alertTimer > 0) {
    ctx.fillStyle = "rgba(245, 101, 101, 0.25)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#fc8181";
    ctx.font = "bold 28px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Sensor Triggered!", canvas.width / 2, canvas.height / 2);
  } else if (won) {
    ctx.fillStyle = "rgba(11, 13, 18, 0.72)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#68d391";
    ctx.font = "bold 32px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Phase ${currentLevelIndex + 1} Complete!`, canvas.width / 2, canvas.height / 2 - 28);

    const saved = loadAllStats()[level.name];
    ctx.fillStyle = "#cfd8e3";
    ctx.font = "15px system-ui, sans-serif";
    ctx.fillText(
      `Time: ${levelTime.toFixed(1)}s  |  Pulses: ${pulseCount}`,
      canvas.width / 2,
      canvas.height / 2 + 4
    );
    if (saved) {
      ctx.fillStyle = "#8291a8";
      ctx.font = "13px system-ui, sans-serif";
      ctx.fillText(
        `Best: ${saved.bestTime.toFixed(1)}s  |  ${saved.bestPulses} pulses`,
        canvas.width / 2,
        canvas.height / 2 + 26
      );
    }

    ctx.fillStyle = "#cfd8e3";
    ctx.font = "15px system-ui, sans-serif";
    const nextPrompt =
      currentLevelIndex + 1 < levels.length
        ? `Unlocking ${levels[currentLevelIndex + 1].name}...`
        : "All phases complete! Restarting...";
    ctx.fillText(nextPrompt, canvas.width / 2, canvas.height / 2 + 54);
  }
}

loadLevel(0);

document.getElementById("restartBtn").addEventListener("click", () => {
  loadLevel(currentLevelIndex);
});

document.getElementById("level1Btn").addEventListener("click", () => {
  loadLevel(0);
});

document.getElementById("level2Btn").addEventListener("click", () => {
  loadLevel(1);
});

let lastTime = performance.now();

function gameLoop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  update(dt);
  draw();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
