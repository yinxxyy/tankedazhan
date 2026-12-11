(function () {
  'use strict';

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');

  const W = canvas.width;
  const H = canvas.height;
  const TILE = 32;
  const GRID = 13;
  const FIELD = GRID * TILE;
  const OFFSET = (W - FIELD) / 2;
  const TANK_SIZE = 28;
  const HALF_TANK = TANK_SIZE / 2;
  const BASE_X = OFFSET + 6.5 * TILE;
  const BASE_Y = OFFSET + 12.5 * TILE;

  const TILE_TYPE = {
    EMPTY: 0,
    BRICK: 1,
    STEEL: 2,
    WATER: 3,
    GRASS: 4,
    BASE: 5
  };

  const MAPS = [
    [
      '.............',
      '..#...#...#..',
      '..#...#...#..',
      '...#.#.#.#...',
      '##.........##',
      '....#.#.#....',
      '..#.......#..',
      '....#.#.#....',
      '##.........##',
      '...#.#.#.#...',
      '..#...#...#..',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.#...#...#...',
      '.#...#...#...',
      '..#..~..#....',
      '.##..~..##...',
      '.....~~~.....',
      '..#..~..#....',
      '.....~~~.....',
      '.##..~..##...',
      '..#..~..#....',
      '.#...#...#...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..*..#..*....',
      '..*..#..*....',
      '...#.#.#.....',
      '.##.....##...',
      '...*..*......',
      '..#..S..#....',
      '...*..*......',
      '.##.....##...',
      '...#.#.#.....',
      '..*..#..*....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '...#.S.#.....',
      '...#.S.#.....',
      '.#.......#...',
      '.##.###.##...',
      '.....S.......',
      '..#..S..#....',
      '.....S.......',
      '.##.###.##...',
      '.#.......#...',
      '...#.S.#.....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.####.####...',
      '....#.#......',
      '.##.#.#.##...',
      '..#.....#....',
      '.##.###.##...',
      '....#S#......',
      '.##.###.##...',
      '..#.....#....',
      '.##.#.#.##...',
      '....#.#......',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..##...##....',
      '..##...##....',
      '...~...~.....',
      '..~~~.~~~....',
      '....~~~~.....',
      '..#......#...',
      '....~~~~.....',
      '..~~~.~~~....',
      '...~...~.....',
      '..##...##....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.#..###..#...',
      '.#..S#S..#...',
      '..#.###.#....',
      '...#...#.....',
      '.#.#.#.#.#...',
      '.#.......#...',
      '.#.#.#.#.#...',
      '...#...#.....',
      '..#.###.#....',
      '.#..###..#...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#.....#....',
      '..#.....#....',
      '...*.#.*.....',
      '##.......##..',
      '....*.*......',
      '..#.....#....',
      '....*.*......',
      '##.......##..',
      '...*.#.*.....',
      '..#.....#....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.#########...',
      '.........#...',
      '.#####.#.#...',
      '.....#.#.#...',
      '.###.#.#.#...',
      '...#.#.#.#...',
      '.###.#.#.#...',
      '.....#.#.#...',
      '.#####.#.....',
      '.........#...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#..S..#....',
      '..#..S..#....',
      '...#.S.#.....',
      '.##.S.S.##...',
      '.....S.......',
      '..S..S..S....',
      '.....S.......',
      '.##.S.S.##...',
      '...#.S.#.....',
      '..#..S..#....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.#...~...#...',
      '.#...~...#...',
      '..#..~..#....',
      '...#.~.#.....',
      '..~~~~~~~....',
      '...#.~.#.....',
      '..#..~..#....',
      '.#...~...#...',
      '.#...~...#...',
      '.....~.......',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#..*..#....',
      '..#..*..#....',
      '...#.*.#.....',
      '.##...*.##...',
      '....*S*......',
      '..#..*..#....',
      '....*S*......',
      '.##...*.##...',
      '...#.*.#.....',
      '..#..*..#....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.###...###...',
      '...#...#.....',
      '.#.#.#.#.#...',
      '.#.......#...',
      '.##.###.##...',
      '.....S.......',
      '.##.###.##...',
      '.#.......#...',
      '.#.#.#.#.#...',
      '...#...#.....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..~..#..~....',
      '..~..#..~....',
      '...~.#.~.....',
      '##..~.~..##..',
      '....~~~......',
      '..#..~..#....',
      '....~~~......',
      '##..~.~..##..',
      '...~.#.~.....',
      '..~..#..~....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '#..#.###.#..#',
      '#..#..#..#..#',
      '...#..#..#...',
      '.#.#.###.#.#.',
      '#...#.S.#...#',
      '..S..S.S..S..',
      '#...#.S.#...#',
      '.#.#.###.#.#.',
      '...#..#..#...',
      '#..#..#..#..#',
      '....###......',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#.....#....',
      '..#.###.#....',
      '...#.S.#.....',
      '.#..S.S..#...',
      '.##.....##...',
      '....#.#......',
      '.##.....##...',
      '.#..S.S..#...',
      '...#.S.#.....',
      '..#.###.#....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '...#...#.....',
      '...#...#.....',
      '.#.......#...',
      '.##~~~~~##...',
      '...~~~~~.....',
      '..S~~~~~S....',
      '...~~~~~.....',
      '.##~~~~~##...',
      '.#.......#...',
      '...#...#.....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.#..###..#...',
      '.#..#.#..#...',
      '..#.#.#.#....',
      '...#...#.....',
      '.#.#.#.#.#...',
      '.#.......#...',
      '.#.#.#.#.#...',
      '...#...#.....',
      '..#.#.#.#....',
      '.#..###..#...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..*.*.*.*....',
      '..#...#......',
      '...#.#.#.....',
      '.##.....##...',
      '....S.S......',
      '..#.....#....',
      '....S.S......',
      '.##.....##...',
      '...#.#.#.....',
      '..#...#......',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.S..###..S...',
      '.S..#.#..S...',
      '..#.#.#.#....',
      '...#...#.....',
      '.#.#.#.#.#...',
      '.#.......#...',
      '.#.#.#.#.#...',
      '...#...#.....',
      '..#.#.#.#....',
      '.S..###..S...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#.~.~.#....',
      '..#.~.~.#....',
      '...#.~.#.....',
      '.##.~~~.##...',
      '.....~.......',
      '..#..~..#....',
      '.....~.......',
      '.##.~~~.##...',
      '...#.~.#.....',
      '..#.~.~.#....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.###...###...',
      '.#.*...*.#...',
      '...#.#.#.....',
      '.##.....##...',
      '....*S*......',
      '..#.....#....',
      '....*S*......',
      '.##.....##...',
      '...#.#.#.....',
      '.#.*...*.#...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#..S..#....',
      '..#..S..#....',
      '...#.S.#.....',
      '.##.S.S.##...',
      '..~~~~~~~....',
      '..#..S..#....',
      '..~~~~~~~....',
      '.##.S.S.##...',
      '...#.S.#.....',
      '..#..S..#....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.#..#.#..#...',
      '.#..#.#..#...',
      '..#.#.#.#....',
      '...#...#.....',
      '.#.#####.#...',
      '.#.......#...',
      '.#.#####.#...',
      '...#...#.....',
      '..#.#.#.#....',
      '.#..#.#..#...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..*..#..*....',
      '.###.#.###...',
      '...#.#.#.....',
      '.##.....##...',
      '....~S~......',
      '..#..~..#....',
      '....~S~......',
      '.##.....##...',
      '...#.#.#.....',
      '.###.#.###...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.#.#.#.#.#...',
      '.#.#.#.#.#...',
      '..#.#.#.#....',
      '...#...#.....',
      '.##.###.##...',
      '.....S.......',
      '.##.###.##...',
      '...#...#.....',
      '..#.#.#.#....',
      '.#.#.#.#.#...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#######....',
      '......#......',
      '.###..#..###.',
      '...#..#..#...',
      '.#.#..#..#.#.',
      '.#....#....#.',
      '.#.#..#..#.#.',
      '...#..#..#...',
      '.###..#..###.',
      '......#......',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.~.~.~.~.~...',
      '.#.#.#.#.#...',
      '..~.~.~.~....',
      '...#.#.#.....',
      '.##.....##...',
      '....*S*......',
      '.##.....##...',
      '...#.#.#.....',
      '..~.~.~.~....',
      '.#.#.#.#.#...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '#..#.###.#..#',
      '#..#..#..#..#',
      '...#..#..#...',
      '.#.#.###.#.#.',
      '#...#.S.#...#',
      '..~..S.S..~..',
      '#...#.S.#...#',
      '.#.#.###.#.#.',
      '...#..#..#...',
      '#..#..#..#..#',
      '....###......',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#..#..#....',
      '..#..#..#....',
      '...#.#.#.....',
      '.##.###.##...',
      '.............',
      '..S..#..S....',
      '.............',
      '.##.###.##...',
      '...#.#.#.....',
      '..#..#..#....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.#########...',
      '.#.......#...',
      '.#.#####.#...',
      '.#.#...#.#...',
      '.#.#.S.#.#...',
      '.#.#...#.#...',
      '.#.#####.#...',
      '.#.......#...',
      '.#########...',
      '.............',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#.*.*.#....',
      '..#.#.#.#....',
      '...#.#.#.....',
      '.##.....##...',
      '....~S~......',
      '..#..~..#....',
      '....~S~......',
      '.##.....##...',
      '...#.#.#.....',
      '..#.#.#.#....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '.S..###..S...',
      '.S..#.#..S...',
      '..#.#.#.#....',
      '...#...#.....',
      '.#.#####.#...',
      '.#..~S~..#...',
      '.#.#####.#...',
      '...#...#.....',
      '..#.#.#.#....',
      '.S..###..S...',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '..#.~.~.#....',
      '..#.#.#.#....',
      '...#.#.#.....',
      '.##.....##...',
      '..*..S..*....',
      '..#..~..#....',
      '..*..S..*....',
      '.##.....##...',
      '...#.#.#.....',
      '..#.~.~.#....',
      '.....###.....',
      '.....#B#.....'
    ],
    [
      '.............',
      '#.#.#.#.#.#.#',
      '#.#.#.#.#.#.#',
      '..#.#.#.#.#..',
      '.#.........#.',
      '.##.#####.##.',
      '...#..S..#...',
      '.##.#####.##.',
      '.#.........#.',
      '..#.#.#.#.#..',
      '#.#.#.#.#.#.#',
      '....###......',
      '.....#B#.....'
    ]
  ];

  const DIRS = {
    up: { x: 0, y: -1, angle: 0 },
    right: { x: 1, y: 0, angle: Math.PI / 2 },
    down: { x: 0, y: 1, angle: Math.PI },
    left: { x: -1, y: 0, angle: -Math.PI / 2 }
  };

  const ENEMY_TYPES = [
    { hp: 1, speed: 66, score: 100, color: '#df7b62' },
    { hp: 1, speed: 104, score: 200, color: '#e0c85a' },
    { hp: 3, speed: 58, score: 400, color: '#c77dff' },
    { hp: 4, speed: 82, score: 500, color: '#ff4d4d' }
  ];

  const dom = {
    hudLevel: document.getElementById('hud-level'),
    hudLives: document.getElementById('hud-lives'),
    hudScore: document.getElementById('hud-score'),
    hudEnemy: document.getElementById('hud-enemy'),
    overlay: document.getElementById('overlay'),
    overlayTitle: document.getElementById('overlay-title'),
    overlayDesc: document.getElementById('overlay-desc'),
    overlayBtn: document.getElementById('overlay-btn'),
    soundBtn: document.getElementById('sound-btn'),
    pauseBtn: document.getElementById('pause-btn'),
    restartBtn: document.getElementById('restart-btn'),
    joystick: document.getElementById('joystick'),
    joystickKnob: document.getElementById('joystick-knob'),
    fireBtn: document.getElementById('fire-btn')
  };

  const input = {
    keys: new Set(),
    keyDir: null,
    touchDir: null,
    touchFiring: false
  };

  const game = {
    mode: 'menu',
    level: 0,
    score: 0,
    lives: 3,
    spawned: 0,
    total: 0,
    maxAlive: 4,
    spawnTimer: 0,
    respawnTimer: 0,
    shake: 0,
    time: 0
  };

  let map = null;
  let player = null;
  let enemies = [];
  let bullets = [];
  let particles = [];

  const Sound = {
    ac: null,
    muted: false,

    init: function () {
      if (!window.AudioContext && !window.webkitAudioContext) return;
      if (!this.ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ac = new AC();
      }
      if (this.ac.state === 'suspended') this.ac.resume();
    },

    tone: function (freq, dur, type, vol, endFreq) {
      if (this.muted) return;
      this.init();
      if (!this.ac) return;
      const now = this.ac.currentTime;
      const osc = this.ac.createOscillator();
      const gain = this.ac.createGain();
      osc.type = type || 'square';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + dur);
      }
      gain.gain.setValueAtTime(vol || 0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(this.ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },

    play: function (name) {
      if (this.muted) return;
      switch (name) {
        case 'shoot':
          this.tone(430, 0.06, 'square', 0.028, 190);
          break;
        case 'hit':
          this.tone(210, 0.07, 'triangle', 0.045, 95);
          break;
        case 'explode':
          this.tone(105, 0.28, 'sawtooth', 0.06, 38);
          this.tone(160, 0.16, 'square', 0.025, 55);
          break;
        case 'start':
          this.tone(330, 0.09, 'square', 0.035, 500);
          setTimeout(() => this.tone(520, 0.12, 'square', 0.035, 760), 90);
          break;
        case 'win':
          this.tone(440, 0.10, 'square', 0.035, 660);
          setTimeout(() => this.tone(660, 0.18, 'square', 0.035, 990), 110);
          break;
        case 'lose':
          this.tone(260, 0.18, 'sawtooth', 0.05, 120);
          setTimeout(() => this.tone(140, 0.32, 'sawtooth', 0.05, 55), 170);
          break;
        default:
          break;
      }
    }
  };

  function buildMap(rows) {
    const tiles = [];
    const parts = Object.create(null);

    for (let y = 0; y < GRID; y++) {
      tiles[y] = [];
      const row = (rows[y] || '').padEnd(GRID, '.');
      for (let x = 0; x < GRID; x++) {
        const ch = row[x] || '.';
        let tile = TILE_TYPE.EMPTY;
        if (ch === '#') {
          tile = TILE_TYPE.BRICK;
          parts[x + ',' + y] = [1, 1, 1, 1];
        } else if (ch === 'S') {
          tile = TILE_TYPE.STEEL;
        } else if (ch === '~') {
          tile = TILE_TYPE.WATER;
        } else if (ch === '*') {
          tile = TILE_TYPE.GRASS;
        } else if (ch === 'B') {
          tile = TILE_TYPE.BASE;
        }
        tiles[y][x] = tile;
      }
    }

    return { tiles: tiles, parts: parts };
  }

  function inGrid(x, y) {
    return x >= 0 && y >= 0 && x < GRID && y < GRID;
  }

  function hasBrick(x, y) {
    if (!inGrid(x, y)) return false;
    const part = map.parts[x + ',' + y];
    return !!part && part.some(function (v) { return v === 1; });
  }

  function blockedTile(x, y) {
    if (!inGrid(x, y)) return true;
    const tile = map.tiles[y][x];
    if (tile === TILE_TYPE.STEEL || tile === TILE_TYPE.WATER || tile === TILE_TYPE.BASE) {
      return true;
    }
    if (tile === TILE_TYPE.BRICK) return hasBrick(x, y);
    return false;
  }

  function canTankMove(x, y, self) {
    const half = HALF_TANK - 1;
    if (x - half < OFFSET || x + half > OFFSET + FIELD ||
        y - half < OFFSET || y + half > OFFSET + FIELD) {
      return false;
    }

    const minTx = Math.floor((x - half - OFFSET) / TILE);
    const maxTx = Math.floor((x + half - OFFSET) / TILE);
    const minTy = Math.floor((y - half - OFFSET) / TILE);
    const maxTy = Math.floor((y + half - OFFSET) / TILE);

    for (let ty = minTy; ty <= maxTy; ty++) {
      for (let tx = minTx; tx <= maxTx; tx++) {
        if (blockedTile(tx, ty)) return false;
      }
    }

    const others = [];
    if (player && player.alive && player !== self) others.push(player);
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      if (e.alive && e !== self) others.push(e);
    }
    for (let i = 0; i < others.length; i++) {
      if (Math.abs(x - others[i].x) < TANK_SIZE - 3 &&
          Math.abs(y - others[i].y) < TANK_SIZE - 3) {
        return false;
      }
    }
    return true;
  }

  function createPlayer() {
    return {
      owner: 'player',
      x: OFFSET + 4.5 * TILE,
      y: OFFSET + 12.5 * TILE,
      dir: 'up',
      speed: 112,
      cooldown: 0,
      shield: 2.2,
      alive: true,
      color: '#38d9ff'
    };
  }

  function setupLevel() {
    map = buildMap(MAPS[game.level]);
    player = createPlayer();
    enemies = [];
    bullets = [];
    particles = [];
    game.spawned = 0;
    game.total = 20;
    game.maxAlive = 4;
    game.spawnTimer = 0.9;
    game.respawnTimer = 0;
    game.shake = 0;
    updateHUD();
  }

  function startGame(reset) {
    if (reset) {
      game.level = 0;
      game.score = 0;
      game.lives = 3;
    }
    setupLevel();
    game.mode = 'playing';
    hideOverlay();
    Sound.init();
    Sound.play('start');
    updateHUD();
  }

  function nextLevel() {
    game.level++;
    setupLevel();
    game.mode = 'playing';
    hideOverlay();
    Sound.play('start');
  }

  function respawnPlayer() {
    player = createPlayer();
    player.shield = 2.4;
    updateHUD();
  }

  function spawnEnemy() {
    const spots = [1, 6, 11];
    const freeSpots = [];

    for (let i = 0; i < spots.length; i++) {
      const x = OFFSET + spots[i] * TILE + TILE / 2;
      const y = OFFSET + TILE / 2;
      let free = true;
      if (player && player.alive &&
          Math.abs(player.x - x) < 46 && Math.abs(player.y - y) < 46) {
        free = false;
      }
      for (let j = 0; j < enemies.length; j++) {
        const e = enemies[j];
        if (e.alive && Math.abs(e.x - x) < 34 && Math.abs(e.y - y) < 34) {
          free = false;
          break;
        }
      }
      if (free) freeSpots.push({ x: x, y: y });
    }
    if (!freeSpots.length) return false;

    const spot = freeSpots[Math.floor(Math.random() * freeSpots.length)];
    let type = 0;
    if (game.spawned === game.total - 1) {
      type = 3;
    } else {
      const r = Math.random();
      const fast = Math.min(0.45, 0.08 + game.level * 0.012);
      const armor = Math.min(0.40, 0.02 + game.level * 0.013);
      if (r < armor) type = 2;
      else if (r < armor + fast) type = 1;
      else type = 0;
    }
    const cfg = ENEMY_TYPES[type];

    enemies.push({
      owner: 'enemy',
      x: spot.x,
      y: spot.y,
      dir: 'down',
      speed: cfg.speed,
      hp: cfg.hp,
      maxHp: cfg.hp,
      score: cfg.score,
      color: cfg.color,
      cooldown: 0.5 + Math.random() * 1.0,
      thinkTimer: 0,
      shield: 0.8,
      alive: true,
      type: type
    });

    game.spawned++;
    updateHUD();
    return true;
  }

  function moveTank(tank, dir, step) {
    const v = DIRS[dir];
    const nx = tank.x + v.x * step;
    const ny = tank.y + v.y * step;
    if (canTankMove(nx, ny, tank)) {
      tank.x = nx;
      tank.y = ny;
      return true;
    }
    return false;
  }

  function chooseEnemyDir(enemy) {
    const order = ['up', 'down', 'left', 'right'].sort(function () {
      return Math.random() - 0.5;
    });

    if (player && player.alive && Math.random() < 0.55) {
      const dx = player.x - enemy.x;
      const dy = player.y - enemy.y;
      const preferred = Math.abs(dx) > Math.abs(dy)
        ? (dx > 0 ? 'right' : 'left')
        : (dy > 0 ? 'down' : 'up');
      order.unshift(preferred);
    }

    for (let i = 0; i < order.length; i++) {
      const d = order[i];
      const v = DIRS[d];
      if (canTankMove(enemy.x + v.x * 10, enemy.y + v.y * 10, enemy)) {
        return d;
      }
    }
    return enemy.dir;
  }

  function fire(tank) {
    const v = DIRS[tank.dir];
    const offset = HALF_TANK + 9;
    bullets.push({
      x: tank.x + v.x * offset,
      y: tank.y + v.y * offset,
      vx: v.x * 300,
      vy: v.y * 300,
      dir: tank.dir,
      owner: tank.owner,
      color: tank.owner === 'player' ? '#a9f6ff' : '#ffd166',
      alive: true
    });
    if (tank.owner === 'player') Sound.play('shoot');
  }

  function update(dt) {
    game.time += dt;
    if (game.shake > 0) game.shake = Math.max(0, game.shake - dt * 2.8);
    updateParticles(dt);

    if (game.mode !== 'playing') return;

    const dir = input.touchDir || input.keyDir;
    const firing = input.touchFiring || input.keys.has('Space') || input.keys.has('KeyJ');

    if (player.alive) {
      if (player.shield > 0) player.shield = Math.max(0, player.shield - dt);
      if (dir) {
        player.dir = dir;
        moveTank(player, dir, player.speed * dt);
      }
      player.cooldown -= dt;
      if (firing && player.cooldown <= 0) {
        fire(player);
        player.cooldown = 0.34;
      }
    } else {
      game.respawnTimer -= dt;
      if (game.respawnTimer <= 0) respawnPlayer();
    }

    game.spawnTimer -= dt;
    let aliveEnemies = 0;
    for (let i = 0; i < enemies.length; i++) {
      if (enemies[i].alive) aliveEnemies++;
    }
    if (game.spawnTimer <= 0 && game.spawned < game.total && aliveEnemies < game.maxAlive) {
      if (spawnEnemy()) {
        game.spawnTimer = 2.0 - Math.min(0.7, game.level * 0.14) + Math.random() * 0.6;
      } else {
        game.spawnTimer = 0.35;
      }
    }

    updateEnemies(dt);
    updateBullets(dt);
    enemies = enemies.filter(function (e) { return e.alive; });
    bullets = bullets.filter(function (b) { return b.alive; });

    if (game.spawned >= game.total && enemies.length === 0 && game.mode === 'playing') {
      completeLevel();
    }
  }

  function updateEnemies(dt) {
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      if (!e.alive) continue;

      if (e.shield > 0) e.shield = Math.max(0, e.shield - dt);
      e.thinkTimer -= dt;
      e.cooldown -= dt;

      if (e.thinkTimer <= 0) {
        e.dir = chooseEnemyDir(e);
        e.thinkTimer = 0.35 + Math.random() * 0.85;
      }
      if (!moveTank(e, e.dir, e.speed * dt)) {
        e.dir = chooseEnemyDir(e);
        e.thinkTimer = 0.25 + Math.random() * 0.4;
      }
      if (e.cooldown <= 0) {
        fire(e);
        e.cooldown = 0.9 + Math.random() * 1.3 - Math.min(0.3, game.level * 0.08);
      }
    }
  }

  function updateBullets(dt) {
    for (let i = 0; i < bullets.length; i++) {
      const b = bullets[i];
      if (!b.alive) continue;

      b.x += b.vx * dt;
      b.y += b.vy * dt;

      if (b.x < OFFSET || b.x > OFFSET + FIELD || b.y < OFFSET || b.y > OFFSET + FIELD) {
        b.alive = false;
        spawnParticles(b.x, b.y, b.color, 4, 45);
        continue;
      }

      const tx = Math.floor((b.x - OFFSET) / TILE);
      const ty = Math.floor((b.y - OFFSET) / TILE);
      const tile = map.tiles[ty][tx];

      if (tile === TILE_TYPE.BRICK) {
        damageBrick(tx, ty, b.dir, b.x, b.y);
        b.alive = false;
        continue;
      }
      if (tile === TILE_TYPE.STEEL) {
        spawnParticles(b.x, b.y, '#d9e6f5', 5, 55);
        Sound.play('hit');
        b.alive = false;
        continue;
      }
      if (tile === TILE_TYPE.BASE) {
        if (b.owner === 'enemy') hitBase();
        else spawnParticles(b.x, b.y, '#ffd27a', 5, 50);
        b.alive = false;
        continue;
      }

      if (b.owner === 'player') {
        for (let j = 0; j < enemies.length; j++) {
          const e = enemies[j];
          if (!e.alive || !hitTest(b, e)) continue;
          b.alive = false;
          if (e.shield > 0) {
            spawnParticles(b.x, b.y, '#bde7ff', 5, 50);
          } else {
            e.hp--;
            spawnParticles(b.x, b.y, '#ffd09b', 8, 85);
            if (e.hp <= 0) {
              e.alive = false;
              game.score += e.score;
              explodeAt(e.x, e.y, e.color, 28);
              Sound.play('explode');
              updateHUD();
            } else {
              Sound.play('hit');
            }
          }
          break;
        }
      } else if (player && player.alive && hitTest(b, player)) {
        b.alive = false;
        if (player.shield > 0) {
          spawnParticles(b.x, b.y, '#bde7ff', 5, 50);
        } else {
          hitPlayer();
        }
      }
    }
  }

  function hitTest(bullet, tank) {
    const r = HALF_TANK + 3;
    return Math.abs(bullet.x - tank.x) < r && Math.abs(bullet.y - tank.y) < r;
  }

  function damageBrick(tx, ty, dir, bx, by) {
    const key = tx + ',' + ty;
    const p = map.parts[key];
    if (!p) return;

    const localX = bx - (OFFSET + tx * TILE);
    const localY = by - (OFFSET + ty * TILE);
    const row = localY < TILE / 2 ? 0 : 2;
    const col = localX < TILE / 2 ? 0 : 1;
    const targets = (dir === 'up' || dir === 'down')
      ? [row, row + 1]
      : [col, col + 2];

    for (let i = 0; i < targets.length; i++) {
      if (targets[i] >= 0 && targets[i] < 4) p[targets[i]] = 0;
    }
    spawnParticles(bx, by, '#d96945', 8, 75);
    Sound.play('hit');
  }

  function hitPlayer() {
    if (game.mode !== 'playing' || !player.alive) return;
    explodeAt(player.x, player.y, '#ffb347', 34);
    game.shake = 0.8;
    player.alive = false;
    game.lives--;
    Sound.play('explode');
    updateHUD();

    if (game.lives <= 0) {
      game.mode = 'gameover';
      setTimeout(function () {
        if (game.mode !== 'gameover') return;
        showOverlay('战斗失败', '生命已耗尽。<br>本局得分：' + game.score, '再来一局', function () {
          startGame(true);
        });
      }, 650);
    } else {
      game.respawnTimer = 1.1;
    }
  }

  function hitBase() {
    if (game.mode !== 'playing') return;
    game.mode = 'gameover';
    explodeAt(BASE_X, BASE_Y, '#ff6b4a', 46);
    game.shake = 1;
    Sound.play('lose');
    updateHUD();
    setTimeout(function () {
      if (game.mode !== 'gameover') return;
      showOverlay('基地被摧毁', '敌军攻破了基地。<br>本局得分：' + game.score, '再来一局', function () {
        startGame(true);
      });
    }, 650);
  }

  function completeLevel() {
    game.mode = 'levelclear';
    Sound.play('win');
    updateHUD();
    setTimeout(function () {
      if (game.mode !== 'levelclear') return;
      if (game.level >= MAPS.length - 1) {
        game.mode = 'win';
        showOverlay('全部通关', '你守住了基地，消灭了全部敌军。<br>最终得分：' + game.score, '再玩一次', function () {
          startGame(true);
        });
      } else {
        showOverlay(
          '第 ' + (game.level + 1) + ' 关完成',
          '继续前进，下一关敌军更多。<br>当前得分：' + game.score,
          '进入下一关',
          nextLevel
        );
      }
    }, 500);
  }

  function togglePause() {
    if (game.mode === 'playing') {
      game.mode = 'paused';
      showOverlay('已暂停', '战场已冻结，随时可以继续。', '继续游戏', togglePause);
    } else if (game.mode === 'paused') {
      game.mode = 'playing';
      hideOverlay();
    }
  }

  function showOverlay(title, desc, btnText, onClick) {
    dom.overlayTitle.textContent = title;
    dom.overlayDesc.innerHTML = desc;
    dom.overlayBtn.textContent = btnText;
    dom.overlayBtn.onclick = onClick;
    dom.overlay.classList.add('show');
  }

  function hideOverlay() {
    dom.overlay.classList.remove('show');
  }

  function updateHUD() {
    dom.hudLevel.textContent = (game.level + 1) + '/' + MAPS.length;
    dom.hudLives.textContent = String(Math.max(0, game.lives));
    dom.hudScore.textContent = String(game.score).padStart(5, '0');
    let alive = 0;
    for (let i = 0; i < enemies.length; i++) {
      if (enemies[i].alive) alive++;
    }
    dom.hudEnemy.textContent = String(Math.max(0, game.total - game.spawned + alive));
  }

  function spawnParticles(x, y, color, count, speed) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const s = speed * (0.35 + Math.random() * 0.8);
      const life = 0.3 + Math.random() * 0.45;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * s,
        vy: Math.sin(angle) * s,
        life: life,
        maxLife: life,
        color: color,
        size: 2 + Math.random() * 3.5
      });
    }
  }

  function explodeAt(x, y, color, count) {
    spawnParticles(x, y, color, count, 150);
    spawnParticles(x, y, '#fff1c9', Math.floor(count / 3), 190);
  }

  function updateParticles(dt) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.96;
      p.vy *= 0.96;
    }
    particles = particles.filter(function (p) { return p.life > 0; });
  }

  function roundRectPath(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function draw(t) {
    ctx.fillStyle = '#070c18';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    if (game.shake > 0) {
      ctx.translate(
        (Math.random() - 0.5) * 9 * game.shake,
        (Math.random() - 0.5) * 9 * game.shake
      );
    }

    drawBattlefield();
    drawGround(t);
    drawBase();
    drawTanks(t);
    drawBullets();
    drawParticles();
    drawGrass();
    ctx.restore();
  }

  function drawBattlefield() {
    ctx.save();
    ctx.strokeStyle = 'rgba(110, 175, 230, 0.34)';
    ctx.lineWidth = 2;
    roundRectPath(OFFSET - 6, OFFSET - 6, FIELD + 12, FIELD + 12, 10);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(120, 165, 210, 0.055)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 1; i < GRID; i++) {
      const p = OFFSET + i * TILE;
      ctx.moveTo(p, OFFSET);
      ctx.lineTo(p, OFFSET + FIELD);
      ctx.moveTo(OFFSET, p);
      ctx.lineTo(OFFSET + FIELD, p);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawGround(t) {
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        const tile = map.tiles[y][x];
        const px = OFFSET + x * TILE;
        const py = OFFSET + y * TILE;
        if (tile === TILE_TYPE.BRICK) drawBrick(x, y, px, py);
        else if (tile === TILE_TYPE.STEEL) drawSteel(px, py);
        else if (tile === TILE_TYPE.WATER) drawWater(t, x, px, py);
      }
    }
  }

  function drawBrick(tx, ty, px, py) {
    ctx.fillStyle = '#4b1f18';
    ctx.fillRect(px, py, TILE, TILE);
    const p = map.parts[tx + ',' + ty];
    if (!p) return;

    for (let i = 0; i < 4; i++) {
      if (!p[i]) continue;
      const bx = px + (i % 2) * 16;
      const by = py + Math.floor(i / 2) * 16;
      ctx.fillStyle = '#c85a3c';
      ctx.fillRect(bx + 1, by + 1, 14, 14);
      ctx.fillStyle = 'rgba(255, 214, 178, 0.26)';
      ctx.fillRect(bx + 1, by + 1, 14, 3);
      ctx.fillStyle = 'rgba(70, 20, 12, 0.35)';
      ctx.fillRect(bx + 1, by + 13, 14, 2);
    }
  }

  function drawSteel(px, py) {
    ctx.fillStyle = '#899aae';
    ctx.fillRect(px + 1, py + 1, TILE - 2, TILE - 2);
    ctx.fillStyle = '#b8c8d8';
    ctx.fillRect(px + 3, py + 3, TILE - 6, TILE - 6);
    ctx.fillStyle = '#63758a';
    ctx.fillRect(px + 5, py + 5, TILE - 10, TILE - 10);
    ctx.fillStyle = '#d9e6f5';
    const rivets = [[5, 5], [24, 5], [5, 24], [24, 24]];
    for (let i = 0; i < rivets.length; i++) {
      ctx.fillRect(px + rivets[i][0], py + rivets[i][1], 3, 3);
    }
  }

  function drawWater(t, x, px, py) {
    ctx.fillStyle = '#123a64';
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = 'rgba(80, 185, 255, 0.5)';
    for (let k = 0; k < 2; k++) {
      const wy = py + 9 + k * 13 + Math.sin(t * 2.2 + x * 0.7 + k) * 2;
      ctx.fillRect(px + 3, wy, 11, 2);
      ctx.fillRect(px + 18, wy + 3, 10, 2);
    }
  }

  function drawGrass() {
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (map.tiles[y][x] !== TILE_TYPE.GRASS) continue;
        const px = OFFSET + x * TILE;
        const py = OFFSET + y * TILE;
        ctx.fillStyle = 'rgba(40, 176, 96, 0.92)';
        for (let i = 0; i < 8; i++) {
          const gx = px + 4 + ((i * 11) % 25);
          const gy = py + 5 + ((i * 7) % 23);
          ctx.beginPath();
          ctx.ellipse(gx, gy, 5, 3, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  function drawBase() {
    const px = BASE_X - TILE / 2;
    const py = BASE_Y - TILE / 2;
    ctx.fillStyle = '#2a1b10';
    ctx.fillRect(px + 2, py + 2, 28, 28);

    ctx.beginPath();
    ctx.moveTo(px + 16, py + 4);
    ctx.lineTo(px + 28, py + 10);
    ctx.lineTo(px + 25, py + 25);
    ctx.lineTo(px + 16, py + 30);
    ctx.lineTo(px + 7, py + 25);
    ctx.lineTo(px + 4, py + 10);
    ctx.closePath();
    ctx.fillStyle = game.mode === 'gameover' ? '#4b352a' : '#d8a24a';
    ctx.fill();

    if (game.mode !== 'gameover') {
      ctx.fillStyle = '#fff0b8';
      ctx.fillRect(px + 14, py + 10, 4, 14);
      ctx.fillRect(px + 9, py + 15, 14, 4);
      ctx.fillStyle = '#f5d98a';
      ctx.fillRect(px + 11, py + 8, 10, 3);
    }
  }

  function drawTanks(t) {
    if (player && player.alive) drawTank(player, t);
    for (let i = 0; i < enemies.length; i++) {
      if (enemies[i].alive) drawTank(enemies[i], t);
    }
  }

  function drawTank(tank, t) {
    const isPlayer = tank.owner === 'player';

    ctx.save();
    ctx.translate(tank.x, tank.y);
    ctx.rotate(DIRS[tank.dir].angle);

    ctx.fillStyle = '#101a2b';
    roundRectPath(-15, -14, 30, 28, 6);
    ctx.fill();

    ctx.fillStyle = isPlayer ? '#1c91bd' : tank.color;
    roundRectPath(-11, -11, 22, 22, 5);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    roundRectPath(-7, -7, 14, 14, 3);
    ctx.fill();

    ctx.fillStyle = '#0a1220';
    ctx.fillRect(-15, -13, 6, 26);
    ctx.fillRect(9, -13, 6, 26);

    ctx.fillStyle = isPlayer ? '#bff6ff' : '#ffe3b0';
    ctx.fillRect(-3, -23, 6, 14);
    ctx.fillStyle = '#203049';
    ctx.fillRect(-3, -24, 6, 3);

    if (tank.maxHp && tank.maxHp > 1) {
      ctx.fillStyle = '#f5e6ff';
      for (let i = 0; i < tank.hp; i++) ctx.fillRect(-8 + i * 6, 7, 4, 3);
    }

    ctx.restore();

    if (tank.shield > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(160, 240, 255, ' + (0.45 + 0.3 * Math.sin(t * 12)) + ')';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(tank.x, tank.y, 19 + Math.sin(t * 8) * 1.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawBullets() {
    for (let i = 0; i < bullets.length; i++) {
      const b = bullets[i];
      ctx.save();
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 10;
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x - 3, b.y - 3, 6, 6);
      ctx.restore();
    }
  }

  function drawParticles() {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    ctx.globalAlpha = 1;
  }

  function bindInput() {
    const keyMap = {
      ArrowUp: 'up', KeyW: 'up',
      ArrowRight: 'right', KeyD: 'right',
      ArrowDown: 'down', KeyS: 'down',
      ArrowLeft: 'left', KeyA: 'left'
    };

    function syncKeyDir() {
      const codes = Array.from(input.keys);
      for (let i = codes.length - 1; i >= 0; i--) {
        if (keyMap[codes[i]]) {
          input.keyDir = keyMap[codes[i]];
          return;
        }
      }
      input.keyDir = null;
    }

    window.addEventListener('keydown', function (e) {
      if (keyMap[e.code]) {
        e.preventDefault();
        input.keys.add(e.code);
        syncKeyDir();
        Sound.init();
      } else if (e.code === 'Space' || e.code === 'KeyJ') {
        e.preventDefault();
        input.keys.add(e.code);
        Sound.init();
      } else if (e.code === 'KeyP' || e.code === 'Escape') {
        e.preventDefault();
        togglePause();
      } else if (e.code === 'Enter' && game.mode !== 'playing') {
        if (dom.overlayBtn) dom.overlayBtn.click();
      }
    });

    window.addEventListener('keyup', function (e) {
      input.keys.delete(e.code);
      syncKeyDir();
    });

    window.addEventListener('blur', function () {
      input.keys.clear();
      input.keyDir = null;
      input.touchDir = null;
      input.touchFiring = false;
      dom.fireBtn.classList.remove('active');
      resetKnob();
      if (game.mode === 'playing') togglePause();
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden && game.mode === 'playing') togglePause();
    });

    let joyId = null;
    function updateJoystick(e) {
      const rect = dom.joystick.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const max = rect.width * 0.34;
      const len = Math.hypot(dx, dy);

      const kx = Math.max(-max, Math.min(max, dx));
      const ky = Math.max(-max, Math.min(max, dy));
      dom.joystickKnob.style.transform = 'translate(' + kx + 'px,' + ky + 'px)';

      if (len < 12) {
        input.touchDir = null;
      } else if (Math.abs(dx) > Math.abs(dy)) {
        input.touchDir = dx > 0 ? 'right' : 'left';
      } else {
        input.touchDir = dy > 0 ? 'down' : 'up';
      }
    }

    function resetKnob() {
      dom.joystickKnob.style.transform = 'translate(0,0)';
    }

    function endJoystick(e) {
      if (joyId !== null && e.pointerId !== joyId) return;
      joyId = null;
      input.touchDir = null;
      resetKnob();
    }

    dom.joystick.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      joyId = e.pointerId;
      dom.joystick.setPointerCapture(e.pointerId);
      Sound.init();
      updateJoystick(e);
    });
    dom.joystick.addEventListener('pointermove', function (e) {
      if (joyId !== e.pointerId) return;
      e.preventDefault();
      updateJoystick(e);
    });
    dom.joystick.addEventListener('pointerup', endJoystick);
    dom.joystick.addEventListener('pointercancel', endJoystick);

    let fireId = null;
    function endFire(e) {
      if (fireId !== null && e.pointerId !== fireId) return;
      fireId = null;
      input.touchFiring = false;
      dom.fireBtn.classList.remove('active');
    }

    dom.fireBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      fireId = e.pointerId;
      dom.fireBtn.setPointerCapture(e.pointerId);
      input.touchFiring = true;
      dom.fireBtn.classList.add('active');
      Sound.init();
    });
    dom.fireBtn.addEventListener('pointerup', endFire);
    dom.fireBtn.addEventListener('pointercancel', endFire);
    window.addEventListener('pointerup', endFire);

    dom.pauseBtn.addEventListener('click', togglePause);
    dom.restartBtn.addEventListener('click', function () { startGame(true); });
    dom.soundBtn.addEventListener('click', function () {
      Sound.muted = !Sound.muted;
      dom.soundBtn.textContent = Sound.muted ? '音效 关' : '音效 开';
      if (!Sound.muted) {
        Sound.init();
        Sound.play('start');
      }
    });
  }

  function init() {
    bindInput();
    setupLevel();
    game.mode = 'menu';
    updateHUD();
    showOverlay(
      '坦克大战',
      '守住基地，消灭全部敌军。<br>共 35 关，准备好了吗？',
      '开始游戏',
      function () { startGame(true); }
    );

    let last = performance.now();
    function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.034);
      last = now;
      update(dt);
      draw(now / 1000);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  init();
})();
