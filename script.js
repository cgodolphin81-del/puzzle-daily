// PuzzleDaily — Shared Utilities

const PD = (() => {
  // Seeded PRNG (mulberry32)
  function mulberry32(seed) {
    return function() {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function dateString(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }

  function dateSeed(salt) {
    const ds = dateString();
    let h = 0;
    const s = ds + (salt || '');
    for (let i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) | 0; }
    return mulberry32(h);
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pick(arr, n, rng) { return shuffle(arr, rng).slice(0, n); }

  // Streak & score tracking
  function getStats(game) {
    try { return JSON.parse(localStorage.getItem('pd_' + game) || '{}'); } catch { return {}; }
  }
  function saveStats(game, stats) {
    localStorage.setItem('pd_' + game, JSON.stringify(stats));
  }

  function recordPlay(game, score) {
    const stats = getStats(game);
    const today = dateString();
    const yesterday = dateString(new Date(Date.now() - 86400000));
    if (stats.lastDate === today) return stats; // already recorded
    stats.totalPlays = (stats.totalPlays || 0) + 1;
    stats.bestScore = Math.max(stats.bestScore || 0, score || 0);
    if (stats.lastDate === yesterday) {
      stats.streak = (stats.streak || 0) + 1;
    } else if (stats.lastDate !== today) {
      stats.streak = 1;
    }
    stats.maxStreak = Math.max(stats.maxStreak || 0, stats.streak);
    stats.lastDate = today;
    stats.lastScore = score || 0;
    saveStats(game, stats);
    return stats;
  }

  function getAllStreaks() {
    const games = ['wordsearch','sudoku','crossword','math','trivia'];
    const out = {};
    games.forEach(g => { out[g] = getStats(g); });
    return out;
  }

  // Timer
  function createTimer(el) {
    let start = Date.now(), interval;
    function update() {
      const s = Math.floor((Date.now() - start) / 1000);
      const m = Math.floor(s / 60);
      el.textContent = String(m).padStart(2,'0') + ':' + String(s % 60).padStart(2,'0');
    }
    interval = setInterval(update, 1000);
    update();
    return {
      stop() { clearInterval(interval); return Math.floor((Date.now() - start) / 1000); },
      reset() { start = Date.now(); }
    };
  }

  // Confetti celebration
  function celebrate() {
    const c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999';
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    c.width = window.innerWidth; c.height = window.innerHeight;
    const pieces = [];
    const colors = ['#FF6B6B','#4ECDC4','#45B7D1','#96CEB4','#FFEAA7','#DDA0DD','#FF8C00'];
    for (let i = 0; i < 150; i++) {
      pieces.push({ x: Math.random()*c.width, y: -20-Math.random()*c.height,
        w: 6+Math.random()*6, h: 4+Math.random()*4,
        vx: (Math.random()-0.5)*4, vy: 2+Math.random()*4,
        rot: Math.random()*Math.PI*2, vr: (Math.random()-0.5)*0.2,
        color: colors[Math.floor(Math.random()*colors.length)] });
    }
    let frame = 0;
    function draw() {
      ctx.clearRect(0,0,c.width,c.height);
      pieces.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vy += 0.05;
        ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
        ctx.restore();
      });
      if (++frame < 180) requestAnimationFrame(draw);
      else document.body.removeChild(c);
    }
    draw();
  }

  return { dateSeed, dateString, shuffle, pick, getStats, saveStats, recordPlay, getAllStreaks, createTimer, celebrate, mulberry32 };
})();
