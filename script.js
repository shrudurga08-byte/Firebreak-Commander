/**
 * G0085: Firebreak Commander
 * Complete Multi-Screen Tactical Wildfire Containment & Civilian Extraction Engine
 */

(() => {
  'use strict';

  // =========================================================================
  // 1. CONSTANTS, TILE DEFINITIONS & SEASONAL SECTOR THEMES
  // =========================================================================
  const GRID_COLS = 28;
  const GRID_ROWS = 16;

  const TILE = {
    FOREST: 0,
    FIREBREAK: 1,
    BURNING: 2,
    BURNED: 3,
    CABIN: 4,
    SAFE_ZONE: 5,
    WATER: 6,
    CARTOON_PROP: 7
  };

  const COST = {
    FIREBREAK: 10,
    EVAC_ROAD: 8
  };

  const SECTOR_THEMES = {
    'Alpine Ridge': {
      seasonName: 'WINTER FROST SEASON',
      badge: '❄️ ALPINE RIDGE',
      canvasBg: '#0c1e33',
      tileHigh: '#eff6ff',
      tileLow: '#dbeafe',
      gridStroke: 'rgba(30, 58, 138, 0.14)',
      waterFill: '#38bdf8',
      waterRim: '#ffffff',
      windSpeedTag: '16KT',
      spreadMultiplier: 0.95,
      weatherType: 'SNOW',
      winTitle: '❄️ ALPINE RIDGE SECURED!',
      winMessage: (cmd, pct) =>
        `Commander ${cmd} froze the wildfire advance! Winter snowpack & ${pct}% of Alpine Ridge pine forest remain untouched.`,
      props: [
        { c: 8, r: 2 }, { c: 9, r: 2 },
        { c: 15, r: 8 }, { c: 16, r: 8 },
        { c: 21, r: 12 }
      ]
    },
    'Redwood Basin': {
      seasonName: 'SPRING MEADOW SEASON',
      badge: '🌲 REDWOOD BASIN',
      canvasBg: '#062014',
      tileHigh: '#22c55e',
      tileLow: '#16a34a',
      gridStroke: 'rgba(6, 78, 59, 0.18)',
      waterFill: '#0ea5e9',
      waterRim: '#bae6fd',
      windSpeedTag: '10KT',
      spreadMultiplier: 0.9,
      weatherType: 'BLOSSOMS',
      winTitle: '🌲 REDWOOD BASIN PROTECTED!',
      winMessage: (cmd, pct) =>
        `Commander ${cmd} saved the spring wildlife sanctuary! ${pct}% of Redwood Basin's giant trees are safe.`,
      props: [
        { c: 10, r: 7 },
        { c: 19, r: 5 },
        { c: 14, r: 12 }
      ]
    },
    'Canyon Watch': {
      seasonName: 'SUMMER DESERT SEASON',
      badge: '🏜️ CANYON WATCH',
      canvasBg: '#271207',
      tileHigh: '#ffedd5',
      tileLow: '#fed7aa',
      gridStroke: 'rgba(154, 52, 18, 0.16)',
      waterFill: '#06b6d4',
      waterRim: '#ecfeff',
      windSpeedTag: '22KT',
      spreadMultiplier: 1.12,
      weatherType: 'SUN_DUST',
      winTitle: '🏜️ CANYON WATCH CONTAINED!',
      winMessage: (cmd, pct) =>
        `Commander ${cmd} conquered the summer heatwave! All canyon outposts evacuated with ${pct}% terrain preserved.`,
      props: [
        { c: 7, r: 4 }, { c: 8, r: 4 },
        { c: 14, r: 6 }, { c: 15, r: 6 },
        { c: 19, r: 11 }, { c: 20, r: 11 }
      ]
    }
  };

  const DIRECTIONS = [
    { dc: 0, dr: -1, name: 'N', angle: 0 },
    { dc: 1, dr: -1, name: 'NE', angle: 45 },
    { dc: 1, dr: 0, name: 'E', angle: 90 },
    { dc: 1, dr: 1, name: 'SE', angle: 135 },
    { dc: 0, dr: 1, name: 'S', angle: 180 },
    { dc: -1, dr: 1, name: 'SW', angle: 225 },
    { dc: -1, dr: 0, name: 'W', angle: 270 },
    { dc: -1, dr: -1, name: 'NW', angle: 315 }
  ];

  // =========================================================================
  // 2. LEVEL CONFIGURATIONS (LEVEL 1 = 5 MINS, LEVEL 2 = 4 MINS)
  // =========================================================================
  const LEVELS = {
    1: {
      id: 1,
      name: 'LVL 01 // CONTAINMENT BASICS',
      duration: 300,
      startingBudget: 280,
      minForestPercent: 45,
      spreadInterval: 1.9,
      burnOutTime: 11.0,
      initialWind: { dc: 1, dr: 0, dirName: 'E', angle: 90 },
      windShifts: false,
      hazardType: null,
      cabins: [
        { c: 12, r: 4, civilians: 1 },
        { c: 13, r: 11, civilians: 1 }
      ],
      safeZone: { c: 25, r: 8 },
      ignitions: [
        { c: 2, r: 6 },
        { c: 2, r: 7 },
        { c: 3, r: 8 }
      ],
      waterTiles: [
        { c: 17, r: 2 }, { c: 18, r: 2 }, { c: 18, r: 3 },
        { c: 16, r: 13 }, { c: 17, r: 13 }
      ],
      hints: [
        'STEP 1: Select Bulldozer [1] and wall off the fire on the left with a vertical firebreak line.',
        'STEP 2: Select Evacuation Corridor [2] and link both Cabins to the green Helipad (H).',
        'VICTORY TIP: Once all civilians reach H and the fire is walled off, containment completes automatically!'
      ]
    },
    2: {
      id: 2,
      name: 'LVL 02 // DRY LIGHTNING & EMBER JUMPS',
      duration: 200,
      startingBudget: 360,
      minForestPercent: 45,
      spreadInterval: 1.5,
      burnOutTime: 10.0,
      initialWind: { dc: 1, dr: 1, dirName: 'SE', angle: 135 },
      windShifts: true,
      hazardType: 'DRY_LIGHTNING',
      hazardInterval: 18.0,
      cabins: [
        { c: 10, r: 3, civilians: 1 },
        { c: 11, r: 12, civilians: 1 },
        { c: 17, r: 7, civilians: 1 }
      ],
      safeZone: { c: 25, r: 13 },
      ignitions: [
        { c: 2, r: 3 },
        { c: 3, r: 4 },
        { c: 4, r: 11 }
      ],
      waterTiles: [
        { c: 14, r: 6 }, { c: 14, r: 7 }, { c: 15, r: 7 },
        { c: 21, r: 3 }, { c: 22, r: 3 }
      ],
      hints: []
    }
  };

  // =========================================================================
  // 3. APPLICATION STATE
  // =========================================================================
  const state = {
    commander: 'VANGUARD-01',
    sector: 'Alpine Ridge',
    selectedHubLevel: 1,
    deployed: false,
    currentLevel: 1,
    paused: true,
    wasPausedBeforeModal: false,
    gameOver: false,
    won: false,
    activeTool: 'firebreak',
    isPointerDown: false,
    hoverTile: null,

    timeRemaining: 300,
    budget: 280,
    totalForestStart: 0,
    forestIntactPercent: 100,
    civiliansTotal: 2,
    civiliansSaved: 0,
    civiliansLost: 0,

    wind: { dc: 1, dr: 0, label: 'E 16KT', angle: 90 },
    spreadTimer: 0,
    windShiftTimer: 0,
    hazardTimer: 0,
    hazardBannerTimer: 0,
    passiveIncomeTimer: 0,
    hintIndex: 0,

    grid: [],
    cabins: [],
    safeZone: null,
    civilians: [],
    particles: [],
    ambientParticles: [],
    lightningFlashes: []
  };

  // =========================================================================
  // 4. DOM REFERENCES
  // =========================================================================
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const welcomeCanvas = document.getElementById('welcome-bg-canvas');
  const wCtx = welcomeCanvas.getContext('2d');

  const dom = {
    // Screens
    welcomeScreen: document.getElementById('welcome-screen'),
    btnEnterCommand: document.getElementById('btn-enter-command'),
    missionHubScreen: document.getElementById('mission-hub-screen'),
    btnHubBriefing: document.getElementById('btn-hub-briefing'),
    btnHubExit: document.getElementById('btn-hub-exit'),
    selectedLevelBadge: document.getElementById('selected-level-badge'),
    nodeLvl1: document.getElementById('node-lvl-1'),
    nodeLvl2: document.getElementById('node-lvl-2'),
    seasonCards: document.querySelectorAll('.season-card'),

    // HUD
    callsign: document.getElementById('hud-callsign'),
    sector: document.getElementById('hud-sector'),
    level: document.getElementById('hud-level'),
    timer: document.getElementById('hud-timer'),
    budget: document.getElementById('hud-budget'),
    civilians: document.getElementById('hud-civilians'),
    containment: document.getElementById('hud-containment'),
    windArrow: document.getElementById('wind-arrow'),
    windText: document.getElementById('hud-wind-text'),
    btnPause: document.getElementById('btn-pause'),
    btnRestart: document.getElementById('btn-restart'),
    btnHelp: document.getElementById('btn-help'),
    btnBackLogin: document.getElementById('btn-back-login'),
    btnExitGame: document.getElementById('btn-exit-game'),

    // Tools & Overlays
    toolFirebreak: document.getElementById('tool-firebreak'),
    toolEvac: document.getElementById('tool-evac'),
    hintBar: document.getElementById('tactical-hint-bar'),
    hintText: document.getElementById('tactical-hint-text'),
    hazardAlert: document.getElementById('hazard-alert'),
    hazardAlertText: document.getElementById('hazard-alert-text'),

    // Login & Modals
    loginForm: document.getElementById('login-form'),
    commanderInput: document.getElementById('commander-name'),
    briefingModal: document.getElementById('briefing-modal'),
    btnCloseBriefing: document.getElementById('btn-close-briefing'),
    btnAckBriefing: document.getElementById('btn-acknowledge-briefing'),
    endgameModal: document.getElementById('endgame-modal'),
    endgameTag: document.getElementById('endgame-tag'),
    endgameTitle: document.getElementById('endgame-title'),
    endgameReason: document.getElementById('endgame-reason'),
    statForest: document.getElementById('stat-forest'),
    statCivilians: document.getElementById('stat-civilians'),
    statScore: document.getElementById('stat-score'),
    btnEndgameBack: document.getElementById('btn-endgame-back'),
    btnEndgameRestart: document.getElementById('btn-endgame-restart'),
    btnNextLevel: document.getElementById('btn-next-level'),
    exitConfirmModal: document.getElementById('exit-confirm-modal'),
    btnExitNo: document.getElementById('btn-exit-no'),
    btnExitYes: document.getElementById('btn-exit-yes')
  };

  let renderMetrics = {
    dpr: 1,
    width: 0,
    height: 0,
    tileSize: 32,
    offsetX: 0,
    offsetY: 0
  };

  function getActiveTheme() {
    return SECTOR_THEMES[state.sector] || SECTOR_THEMES['Alpine Ridge'];
  }

  // =========================================================================
  // 5. WELCOME SCREEN ANIMATED RADAR & EMBER BACKGROUND
  // =========================================================================
  const welcomeEmbers = Array.from({ length: 45 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.5 + Math.random() * 2.8,
    vx: 0.02 + Math.random() * 0.04,
    vy: -(0.02 + Math.random() * 0.05)
  }));

  function renderWelcomeCanvas(nowMs) {
    if (dom.welcomeScreen.classList.contains('hidden')) return;
    const t = nowMs * 0.001;
    const rect = welcomeCanvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    if (welcomeCanvas.width !== Math.floor(rect.width * dpr)) {
      welcomeCanvas.width = Math.floor(rect.width * dpr);
      welcomeCanvas.height = Math.floor(rect.height * dpr);
    }

    wCtx.save();
    wCtx.scale(dpr, dpr);
    const w = rect.width;
    const h = rect.height;

    wCtx.fillStyle = '#060c18';
    wCtx.fillRect(0, 0, w, h);

    // Tactical Radar Grid & Sweeping Scan Line
    const cx = w * 0.5;
    const cy = h * 0.5;
    wCtx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    wCtx.lineWidth = 1.2;
    for (let i = 1; i <= 5; i++) {
      wCtx.beginPath();
      wCtx.arc(cx, cy, i * 95, 0, Math.PI * 2);
      wCtx.stroke();
    }

    // Radar sweep beam
    const angle = t * 0.8;
    wCtx.strokeStyle = 'rgba(249, 115, 22, 0.35)';
    wCtx.lineWidth = 2;
    wCtx.beginPath();
    wCtx.moveTo(cx, cy);
    wCtx.lineTo(cx + Math.cos(angle) * 520, cy + Math.sin(angle) * 520);
    wCtx.stroke();

    // Floating Embers
    welcomeEmbers.forEach((e) => {
      e.x = (e.x + e.vx * 0.016) % 1;
      e.y = (e.y + e.vy * 0.016 + 1) % 1;
      wCtx.fillStyle = 'rgba(251, 146, 60, 0.65)';
      wCtx.beginPath();
      wCtx.arc(e.x * w, e.y * h, e.r, 0, Math.PI * 2);
      wCtx.fill();
    });

    wCtx.restore();
    requestAnimationFrame(renderWelcomeCanvas);
  }

  // =========================================================================
  // 6. SEASONAL CARTOON WEATHER PARTICLES
  // =========================================================================
  function initAmbientWeather() {
    state.ambientParticles = [];
    for (let i = 0; i < 60; i++) {
      state.ambientParticles.push({
        x: Math.random(),
        y: Math.random(),
        r: 2 + Math.random() * 3,
        speedX: 0.025 + Math.random() * 0.05,
        speedY: 0.02 + Math.random() * 0.04,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function updateAmbientWeather(dt) {
    const theme = getActiveTheme();
    state.ambientParticles.forEach((p) => {
      if (theme.weatherType === 'SNOW') {
        p.x += Math.sin(p.phase) * 0.015 * dt;
        p.y += p.speedY * 1.15 * dt;
        p.phase += dt * 2.2;
      } else if (theme.weatherType === 'SUN_DUST') {
        p.x += p.speedX * 2.8 * dt;
        p.y += Math.sin(p.phase) * 0.02 * dt;
        p.phase += dt * 3.5;
      } else {
        p.x += Math.cos(p.phase) * 0.025 * dt;
        p.y += Math.sin(p.phase * 0.7) * 0.02 * dt;
        p.phase += dt * 2.5;
      }

      if (p.x > 1) p.x -= 1;
      if (p.x < 0) p.x += 1;
      if (p.y > 1) p.y -= 1;
      if (p.y < 0) p.y += 1;
    });
  }

  // =========================================================================
  // 7. GRID & LEVEL INITIALIZATION
  // =========================================================================
  function initLevel(levelNum) {
    const cfg = LEVELS[levelNum] || LEVELS[1];
    const theme = getActiveTheme();

    state.currentLevel = cfg.id;
    state.timeRemaining = cfg.duration;
    state.budget = cfg.startingBudget;
    state.wind = {
      dc: cfg.initialWind.dc,
      dr: cfg.initialWind.dr,
      angle: cfg.initialWind.angle,
      label: `${cfg.initialWind.dirName} ${theme.windSpeedTag}`
    };
    state.spreadTimer = 0;
    state.windShiftTimer = 0;
    state.hazardTimer = 0;
    state.hazardBannerTimer = 0;
    state.passiveIncomeTimer = 0;
    state.hintIndex = 0;
    state.gameOver = false;
    state.won = false;
    state.paused = !state.deployed;

    state.grid = [];
    state.cabins = [];
    state.civilians = [];
    state.particles = [];
    state.lightningFlashes = [];

    let forestCount = 0;

    for (let r = 0; r < GRID_ROWS; r++) {
      const row = [];
      for (let c = 0; c < GRID_COLS; c++) {
        const treeSeed = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
        const frac = treeSeed - Math.floor(treeSeed);
        row.push({
          c,
          r,
          type: TILE.FOREST,
          hasEvacRoad: false,
          burnProgress: 0,
          fuel: 0.8 + frac * 0.4,
          treeVariant: Math.floor(frac * 3),
          elevation: (c + r) % 2
        });
        forestCount++;
      }
      state.grid.push(row);
    }

    cfg.waterTiles.forEach(({ c, r }) => {
      if (inBounds(c, r)) {
        state.grid[r][c].type = TILE.WATER;
        forestCount--;
      }
    });

    theme.props.forEach(({ c, r }) => {
      if (inBounds(c, r) && state.grid[r][c].type === TILE.FOREST) {
        state.grid[r][c].type = TILE.CARTOON_PROP;
        forestCount--;
      }
    });

    state.safeZone = { ...cfg.safeZone };
    state.grid[cfg.safeZone.r][cfg.safeZone.c].type = TILE.SAFE_ZONE;
    state.grid[cfg.safeZone.r][cfg.safeZone.c].hasEvacRoad = true;
    forestCount--;

    state.civiliansTotal = 0;
    state.civiliansSaved = 0;
    state.civiliansLost = 0;

    cfg.cabins.forEach((cab, idx) => {
      state.grid[cab.r][cab.c].type = TILE.CABIN;
      state.grid[cab.r][cab.c].hasEvacRoad = true;
      forestCount--;
      state.cabins.push({
        id: idx,
        c: cab.c,
        r: cab.r,
        remainingCivilians: cab.civilians,
        dispatched: false
      });
      state.civiliansTotal += cab.civilians;
    });

    cfg.ignitions.forEach(({ c, r }) => {
      if (inBounds(c, r) && state.grid[r][c].type === TILE.FOREST) {
        state.grid[r][c].type = TILE.BURNING;
        state.grid[r][c].burnProgress = 0.1;
      }
    });

    state.totalForestStart = Math.max(1, forestCount);
    recalculateForestIntegrity();

    dom.endgameModal.classList.add('hidden');
    dom.hazardAlert.classList.add('hidden');
    dom.btnPause.textContent = state.paused ? '▶' : '❚❚';
    updateHintUI();
    updateHUD();
  }

  function inBounds(c, r) {
    return c >= 0 && c < GRID_COLS && r >= 0 && r < GRID_ROWS;
  }

  // =========================================================================
  // 8. PLAYER TOOLS & PATHFINDING
  // =========================================================================
  function setActiveTool(tool) {
    state.activeTool = tool;
    dom.toolFirebreak.classList.toggle('active', tool === 'firebreak');
    dom.toolEvac.classList.toggle('active', tool === 'evac');
  }

  function applyToolAt(c, r) {
    if (!inBounds(c, r) || state.paused || state.gameOver) return;
    const tile = state.grid[r][c];

    if (state.activeTool === 'firebreak') {
      if (tile.type === TILE.FOREST && state.budget >= COST.FIREBREAK) {
        tile.type = TILE.FIREBREAK;
        tile.hasEvacRoad = false;
        state.budget -= COST.FIREBREAK;
        spawnDirtParticles(c, r);
        recalculateForestIntegrity();
        if (state.currentLevel === 1 && state.hintIndex === 0) {
          state.hintIndex = 1;
          updateHintUI();
        }
        updateHUD();
      }
    } else if (state.activeTool === 'evac') {
      const buildable =
        tile.type === TILE.FOREST ||
        tile.type === TILE.FIREBREAK ||
        tile.type === TILE.CARTOON_PROP;
      if (buildable && !tile.hasEvacRoad && state.budget >= COST.EVAC_ROAD) {
        tile.hasEvacRoad = true;
        state.budget -= COST.EVAC_ROAD;
        checkEvacuationConnections();
        updateHUD();
      }
    }
  }

  function findEvacPath(startC, startR) {
    const targetC = state.safeZone.c;
    const targetR = state.safeZone.r;
    const visited = Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(false));
    const queue = [[{ c: startC, r: startR }]];
    visited[startR][startC] = true;

    const ortho = [
      { dc: 1, dr: 0 },
      { dc: -1, dr: 0 },
      { dc: 0, dr: 1 },
      { dc: 0, dr: -1 }
    ];

    while (queue.length > 0) {
      const path = queue.shift();
      const curr = path[path.length - 1];

      if (curr.c === targetC && curr.r === targetR) {
        return path;
      }

      for (const dir of ortho) {
        const nc = curr.c + dir.dc;
        const nr = curr.r + dir.dr;
        if (!inBounds(nc, nr) || visited[nr][nc]) continue;
        const nextTile = state.grid[nr][nc];
        if (nextTile.hasEvacRoad && nextTile.type !== TILE.BURNING) {
          visited[nr][nc] = true;
          queue.push([...path, { c: nc, r: nr }]);
        }
      }
    }
    return null;
  }

  function checkEvacuationConnections() {
    let anyDispatched = false;
    state.cabins.forEach((cabin) => {
      if (cabin.dispatched || cabin.remainingCivilians <= 0) return;
      const path = findEvacPath(cabin.c, cabin.r);
      if (path) {
        cabin.dispatched = true;
        cabin.remainingCivilians = 0;
        anyDispatched = true;
        state.civilians.push({
          c: cabin.c + 0.5,
          r: cabin.r + 0.5,
          path,
          waypointIdx: 1,
          speed: 2.5,
          active: true
        });
      }
    });

    if (anyDispatched && state.currentLevel === 1 && state.hintIndex === 1) {
      state.hintIndex = 2;
      updateHintUI();
    }
  }

  // =========================================================================
  // 9. SIMULATION STEP & INSTANT WIN CHECK
  // =========================================================================
  function updateSimulation(dt) {
    updateAmbientWeather(dt);
    if (state.paused || state.gameOver) return;

    const cfg = LEVELS[state.currentLevel];
    const theme = getActiveTheme();

    state.timeRemaining = Math.max(0, state.timeRemaining - dt);

    state.passiveIncomeTimer += dt;
    if (state.passiveIncomeTimer >= 3.5) {
      state.passiveIncomeTimer = 0;
      state.budget += 5;
    }

    if (cfg.windShifts) {
      state.windShiftTimer += dt;
      if (state.windShiftTimer >= 22) {
        state.windShiftTimer = 0;
        const gustOptions = [
          { dc: 1, dr: 0, label: `E ${theme.windSpeedTag}`, angle: 90 },
          { dc: 1, dr: 1, label: `SE ${theme.windSpeedTag}`, angle: 135 },
          { dc: 0, dr: 1, label: `S ${theme.windSpeedTag}`, angle: 180 },
          { dc: 1, dr: -1, label: `NE ${theme.windSpeedTag}`, angle: 45 }
        ];
        state.wind = gustOptions[Math.floor(Math.random() * gustOptions.length)];
      }
    }

    if (cfg.hazardType === 'DRY_LIGHTNING') {
      state.hazardTimer += dt;
      if (state.hazardTimer >= cfg.hazardInterval) {
        state.hazardTimer = 0;
        triggerCompetingHazard();
      }
    }

    if (state.hazardBannerTimer > 0) {
      state.hazardBannerTimer -= dt;
      if (state.hazardBannerTimer <= 0) {
        dom.hazardAlert.classList.add('hidden');
      }
    }

    const newlyIgnited = [];
    state.spreadTimer += dt;
    const effectiveSpreadInterval = cfg.spreadInterval / theme.spreadMultiplier;
    const doSpreadPulse = state.spreadTimer >= effectiveSpreadInterval;
    if (doSpreadPulse) {
      state.spreadTimer = 0;
    }

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = state.grid[r][c];
        if (tile.type === TILE.BURNING) {
          tile.burnProgress += dt / cfg.burnOutTime;

          if (Math.random() < 0.28) {
            spawnFireParticles(c, r);
          }

          if (doSpreadPulse) {
            spreadFromTile(c, r, newlyIgnited);
          }

          if (tile.burnProgress >= 1.0) {
            tile.type = TILE.BURNED;
            tile.hasEvacRoad = false;
          }
        }
      }
    }

    newlyIgnited.forEach(({ c, r }) => {
      const target = state.grid[r][c];
      if (target.type === TILE.CABIN) {
        target.type = TILE.BURNING;
        target.burnProgress = 0.15;
        if (!state.cabins.find((cb) => cb.c === c && cb.r === r)?.dispatched) {
          triggerLose('CIVILIAN CABIN OVERRUN BY WILDFIRE');
        }
      } else if (target.type === TILE.FOREST) {
        target.type = TILE.BURNING;
        target.burnProgress = 0.05;
      }
    });

    updateCivilians(dt);
    updateEffects(dt);
    recalculateForestIntegrity();
    checkEndConditions();
    updateHUD();
  }

  function spreadFromTile(c, r, newlyIgnited) {
    for (const dir of DIRECTIONS) {
      const nc = c + dir.dc;
      const nr = r + dir.dr;
      if (!inBounds(nc, nr)) continue;

      const neighbor = state.grid[nr][nc];
      if (neighbor.type !== TILE.FOREST && neighbor.type !== TILE.CABIN) continue;

      const dot = dir.dc * state.wind.dc + dir.dr * state.wind.dr;
      let chance = 0.14;
      if (dot > 0) chance = 0.44;
      else if (dot < 0) chance = 0.05;

      if (dir.dc !== 0 && dir.dr !== 0) chance *= 0.72;

      if (Math.random() < chance) {
        newlyIgnited.push({ c: nc, r: nr });
      }
    }
  }

  function isFireCompletelyContained() {
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (state.grid[r][c].type === TILE.BURNING) {
          for (const dir of DIRECTIONS) {
            const nc = c + dir.dc;
            const nr = r + dir.dr;
            if (!inBounds(nc, nr)) continue;
            const nType = state.grid[nr][nc].type;
            if (nType === TILE.FOREST || nType === TILE.CABIN) {
              return false;
            }
          }
        }
      }
    }
    return true;
  }

  function triggerCompetingHazard() {
    const candidates = [];
    for (let r = 2; r < GRID_ROWS - 2; r++) {
      for (let c = 9; c < GRID_COLS - 4; c++) {
        const t = state.grid[r][c];
        if (t.type === TILE.FOREST) {
          candidates.push(t);
        }
      }
    }

    if (candidates.length === 0) return;
    const strike = candidates[Math.floor(Math.random() * candidates.length)];
    strike.type = TILE.BURNING;
    strike.burnProgress = 0.1;

    state.lightningFlashes.push({
      c: strike.c,
      r: strike.r,
      alpha: 1.0
    });

    for (let i = 0; i < 18; i++) {
      spawnFireParticles(strike.c, strike.r);
    }

    dom.hazardAlertText.textContent = `DRY LIGHTNING STRIKE AT GRID [${strike.c + 1}, ${strike.r + 1}] — SPOT FIRE IGNITED!`;
    dom.hazardAlert.classList.remove('hidden');
    state.hazardBannerTimer = 5.5;
  }

  function updateCivilians(dt) {
    state.civilians.forEach((civ) => {
      if (!civ.active) return;

      const gridC = Math.floor(civ.c);
      const gridR = Math.floor(civ.r);

      if (inBounds(gridC, gridR) && state.grid[gridR][gridC].type === TILE.BURNING) {
        civ.active = false;
        state.civiliansLost++;
        triggerLose('EVACUATING CIVILIANS CAUGHT IN WILDFIRE');
        return;
      }

      const targetNode = civ.path[civ.waypointIdx];
      if (!targetNode) return;

      const tx = targetNode.c + 0.5;
      const ty = targetNode.r + 0.5;
      const dx = tx - civ.c;
      const dy = ty - civ.r;
      const dist = Math.hypot(dx, dy);

      if (dist < 0.08) {
        civ.c = tx;
        civ.r = ty;
        civ.waypointIdx++;

        if (civ.waypointIdx >= civ.path.length) {
          civ.active = false;
          state.civiliansSaved++;
        }
      } else {
        civ.c += (dx / dist) * civ.speed * dt;
        civ.r += (dy / dist) * civ.speed * dt;
      }
    });
  }

  function recalculateForestIntegrity() {
    let intact = 0;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = state.grid[r][c].type;
        if (t === TILE.FOREST || t === TILE.FIREBREAK) {
          intact++;
        }
      }
    }
    state.forestIntactPercent = Math.min(
      100,
      Math.max(0, Math.round((intact / state.totalForestStart) * 100))
    );
  }

  function checkEndConditions() {
    if (state.gameOver) return;

    const cfg = LEVELS[state.currentLevel];

    if (state.forestIntactPercent < cfg.minForestPercent) {
      triggerLose(`WILDFIRE OUT OF CONTROL — FOREST INTEGRITY DROPPED BELOW ${cfg.minForestPercent}%`);
      return;
    }

    if (
      state.civiliansSaved >= state.civiliansTotal &&
      isFireCompletelyContained()
    ) {
      triggerWin();
      return;
    }

    if (state.timeRemaining <= 0) {
      if (state.civiliansSaved >= state.civiliansTotal) {
        triggerWin();
      } else {
        triggerLose('TIME EXPIRED BEFORE ALL CIVILIANS REACHED THE HELIPAD');
      }
    }
  }

  function triggerWin() {
    state.gameOver = true;
    state.won = true;
    state.paused = true;
    dom.btnPause.textContent = '▶';

    const theme = getActiveTheme();
    const timeBonus = Math.floor(state.timeRemaining) * 5;
    const score =
      state.forestIntactPercent * 12 +
      state.civiliansSaved * 300 +
      state.budget * 2 +
      timeBonus;

    dom.endgameTag.textContent = `${theme.seasonName} // MISSION ACCOMPLISHED`;
    dom.endgameTag.style.color = '#34d399';
    dom.endgameTitle.textContent = theme.winTitle;
    dom.endgameReason.textContent = theme.winMessage(state.commander, state.forestIntactPercent);
    dom.statForest.textContent = `${state.forestIntactPercent}%`;
    dom.statCivilians.textContent = `${state.civiliansSaved} / ${state.civiliansTotal}`;
    dom.statScore.textContent = score.toLocaleString();

    if (LEVELS[state.currentLevel + 1]) {
      dom.btnNextLevel.classList.remove('hidden');
    } else {
      dom.btnNextLevel.classList.add('hidden');
    }

    dom.endgameModal.classList.remove('hidden');
  }

  function triggerLose(reason) {
    if (state.gameOver) return;
    state.gameOver = true;
    state.won = false;
    state.paused = true;

    dom.endgameTag.textContent = 'CRITICAL FAILURE';
    dom.endgameTag.style.color = '#f97316';
    dom.endgameTitle.textContent = 'CONTAINMENT BREACHED';
    dom.endgameReason.textContent = reason;
    dom.statForest.textContent = `${state.forestIntactPercent}%`;
    dom.statCivilians.textContent = `${state.civiliansSaved} / ${state.civiliansTotal}`;
    dom.statScore.textContent = '0';
    dom.btnNextLevel.classList.add('hidden');

    dom.endgameModal.classList.remove('hidden');
  }

  // =========================================================================
  // 10. PARTICLE & VISUAL EFFECTS
  // =========================================================================
  function spawnFireParticles(c, r) {
    if (state.particles.length > 260) return;
    const isEmber = Math.random() < 0.45;
    state.particles.push({
      x: c + 0.2 + Math.random() * 0.6,
      y: r + 0.2 + Math.random() * 0.6,
      vx: state.wind.dc * (0.4 + Math.random() * 0.6) + (Math.random() - 0.5) * 0.3,
      vy: state.wind.dr * (0.4 + Math.random() * 0.6) - (0.5 + Math.random() * 0.6),
      life: 1.0,
      decay: isEmber ? 0.9 : 0.55,
      size: isEmber ? 2.4 : 4.8,
      color: isEmber ? '#fbbf24' : 'rgba(71, 85, 105, 0.5)'
    });
  }

  function spawnDirtParticles(c, r) {
    for (let i = 0; i < 8; i++) {
      state.particles.push({
        x: c + 0.5,
        y: r + 0.5,
        vx: (Math.random() - 0.5) * 1.8,
        vy: (Math.random() - 0.5) * 1.8,
        life: 0.8,
        decay: 1.4,
        size: 2.5,
        color: '#b45309'
      });
    }
  }

  function updateEffects(dt) {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= p.decay * dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
      }
    }

    for (let i = state.lightningFlashes.length - 1; i >= 0; i--) {
      state.lightningFlashes[i].alpha -= dt * 1.6;
      if (state.lightningFlashes[i].alpha <= 0) {
        state.lightningFlashes.splice(i, 1);
      }
    }
  }

  // =========================================================================
  // 11. CARTOON SEASONAL CANVAS RENDERER
  // =========================================================================
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const availW = rect.width - 28;
    const availH = rect.height - 84;
    const tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));

    renderMetrics = {
      dpr,
      width: rect.width,
      height: rect.height,
      tileSize,
      offsetX: Math.floor((rect.width - tileSize * GRID_COLS) / 2),
      offsetY: Math.floor((rect.height - 62 - tileSize * GRID_ROWS) / 2) + 8
    };
  }

  function render(nowMs) {
    const t = nowMs * 0.001;
    const { dpr, width, height, tileSize, offsetX, offsetY } = renderMetrics;
    const theme = getActiveTheme();

    ctx.save();
    ctx.scale(dpr, dpr);

    ctx.fillStyle = theme.canvasBg;
    ctx.fillRect(0, 0, width, height);

    drawSeasonalHorizon(width, height, theme);

    const mapW = tileSize * GRID_COLS;
    const mapH = tileSize * GRID_ROWS;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(offsetX - 2, offsetY - 2, mapW + 4, mapH + 4);

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = state.grid[r][c];
        const x = offsetX + c * tileSize;
        const y = offsetY + r * tileSize;
        drawTile(tile, x, y, tileSize, t, theme);
      }
    }

    drawEvacuationNetwork(offsetX, offsetY, tileSize, t);
    drawCivilians(offsetX, offsetY, tileSize);

    state.particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(offsetX + p.x * tileSize, offsetY + p.y * tileSize, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    drawAmbientWeather(width, height, t, theme);

    state.lightningFlashes.forEach((flash) => {
      const fx = offsetX + (flash.c + 0.5) * tileSize;
      const fy = offsetY + (flash.r + 0.5) * tileSize;
      ctx.save();
      ctx.strokeStyle = `rgba(253, 224, 71, ${flash.alpha})`;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(fx - 18, fy - 120);
      ctx.lineTo(fx + 8, fy - 65);
      ctx.lineTo(fx - 6, fy - 35);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      ctx.restore();
    });

    if (state.hoverTile && !state.paused && !state.gameOver) {
      const { c, r } = state.hoverTile;
      if (inBounds(c, r)) {
        const hx = offsetX + c * tileSize;
        const hy = offsetY + r * tileSize;
        ctx.strokeStyle = state.activeTool === 'firebreak' ? '#d97706' : '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(hx + 1, hy + 1, tileSize - 2, tileSize - 2);
      }
    }

    ctx.restore();
    requestAnimationFrame(render);
  }

  function drawSeasonalHorizon(width, height, theme) {
    ctx.save();
    if (theme.weatherType === 'SNOW') {
      ctx.fillStyle = '#1e3a5f';
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(width * 0.2, height * 0.25);
      ctx.lineTo(width * 0.45, height);
      ctx.moveTo(width * 0.55, height);
      ctx.lineTo(width * 0.82, height * 0.2);
      ctx.lineTo(width, height);
      ctx.fill();
    } else if (theme.weatherType === 'BLOSSOMS') {
      ctx.fillStyle = '#064e3b';
      ctx.beginPath();
      ctx.arc(width * 0.25, height * 0.9, width * 0.35, Math.PI, 0);
      ctx.arc(width * 0.78, height * 0.9, width * 0.4, Math.PI, 0);
      ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(249, 115, 22, 0.16)';
      ctx.beginPath();
      ctx.arc(width * 0.85, height * 0.22, 95, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawAmbientWeather(width, height, t, theme) {
    ctx.save();
    state.ambientParticles.forEach((p) => {
      const px = p.x * width;
      const py = p.y * height;
      if (theme.weatherType === 'SNOW') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (theme.weatherType === 'SUN_DUST') {
        ctx.fillStyle = 'rgba(245, 158, 11, 0.42)';
        ctx.beginPath();
        ctx.arc(px, py, p.r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = p.phase % 2 > 1 ? 'rgba(244, 114, 182, 0.75)' : 'rgba(250, 204, 21, 0.75)';
        ctx.beginPath();
        ctx.ellipse(px, py, p.r * 1.1, p.r * 0.6, Math.sin(t * 3 + p.phase), 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();
  }

  function drawTile(tile, x, y, size, t, theme) {
    if (tile.type === TILE.WATER) {
      ctx.fillStyle = theme.waterFill;
      ctx.fillRect(x, y, size, size);
      ctx.strokeStyle = theme.waterRim;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + 4, y + size * 0.48 + Math.sin(t * 2.5 + tile.c) * 2);
      ctx.lineTo(x + size - 4, y + size * 0.48 - Math.sin(t * 2.5 + tile.c) * 2);
      ctx.stroke();
    } else if (tile.type === TILE.FIREBREAK) {
      ctx.fillStyle = '#92400e';
      ctx.fillRect(x, y, size, size);
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(x + 3, y + size * 0.35);
      ctx.lineTo(x + size - 3, y + size * 0.35);
      ctx.moveTo(x + 3, y + size * 0.68);
      ctx.lineTo(x + size - 3, y + size * 0.68);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (tile.type === TILE.BURNED) {
      ctx.fillStyle = '#334155';
      ctx.fillRect(x, y, size, size);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + size * 0.35, y + size * 0.65);
      ctx.lineTo(x + size * 0.65, y + size * 0.35);
      ctx.stroke();
    } else {
      ctx.fillStyle = tile.elevation === 0 ? theme.tileHigh : theme.tileLow;
      ctx.fillRect(x, y, size, size);
    }

    ctx.strokeStyle = theme.gridStroke;
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, size, size);

    if (tile.type === TILE.FOREST) {
      drawCartoonVegetation(x, y, size, tile.treeVariant);
    }

    if (tile.type === TILE.CARTOON_PROP) {
      drawCartoonSeasonalProp(x, y, size);
    }

    if (tile.type === TILE.BURNING) {
      const flicker = Math.sin(t * 14 + tile.c * 3 + tile.r * 5) * 0.12;
      ctx.fillStyle = 'rgba(249, 115, 22, 0.35)';
      ctx.fillRect(x, y, size, size);

      ctx.fillStyle = '#f97316';
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + size * 0.5, y + size * (0.14 - flicker * 0.3));
      ctx.quadraticCurveTo(x + size * 0.85, y + size * 0.55, x + size * 0.5, y + size * 0.85);
      ctx.quadraticCurveTo(x + size * 0.15, y + size * 0.55, x + size * 0.5, y + size * (0.14 - flicker * 0.3));
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(x + size * 0.5, y + size * 0.34);
      ctx.quadraticCurveTo(x + size * 0.68, y + size * 0.6, x + size * 0.5, y + size * 0.78);
      ctx.quadraticCurveTo(x + size * 0.32, y + size * 0.6, x + size * 0.5, y + size * 0.34);
      ctx.fill();
    }

    if (tile.type === TILE.CABIN) {
      const cabinObj = state.cabins.find((cb) => cb.c === tile.c && cb.r === tile.r);
      const isEmpty = cabinObj && cabinObj.dispatched;
      const pad = size * 0.2;

      ctx.fillStyle = isEmpty ? '#94a3b8' : '#facc15';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.5;
      ctx.fillRect(x + pad, y + size * 0.44, size - pad * 2, size * 0.38);
      ctx.strokeRect(x + pad, y + size * 0.44, size - pad * 2, size * 0.38);

      ctx.fillStyle = isEmpty ? '#475569' : '#dc2626';
      ctx.beginPath();
      ctx.moveTo(x + pad - 3, y + size * 0.45);
      ctx.lineTo(x + size * 0.5, y + size * 0.18);
      ctx.lineTo(x + size - pad + 3, y + size * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    if (tile.type === TILE.SAFE_ZONE) {
      const pulse = 0.75 + Math.sin(t * 4) * 0.25;
      ctx.fillStyle = '#059669';
      ctx.fillRect(x + 2, y + 2, size - 4, size - 4);

      ctx.strokeStyle = `rgba(255, 255, 255, ${pulse})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + size * 0.5, y + size * 0.5, size * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.max(11, Math.floor(size * 0.45))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('H', x + size * 0.5, y + size * 0.52);
    }
  }

  function drawCartoonVegetation(x, y, size, variant) {
    const cx = x + size * 0.5;
    const cy = y + size * 0.5;

    if (state.sector === 'Alpine Ridge') {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx - size * 0.06, y + size * 0.68, size * 0.12, size * 0.16);

      ctx.fillStyle = variant === 0 ? '#0d9488' : '#0f766e';
      ctx.strokeStyle = '#134e4a';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx, y + size * 0.16);
      ctx.lineTo(x + size * 0.78, y + size * 0.7);
      ctx.lineTo(x + size * 0.22, y + size * 0.7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(cx, y + size * 0.16);
      ctx.lineTo(x + size * 0.63, y + size * 0.4);
      ctx.lineTo(cx, y + size * 0.34);
      ctx.lineTo(x + size * 0.37, y + size * 0.4);
      ctx.closePath();
      ctx.fill();

    } else if (state.sector === 'Redwood Basin') {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx - size * 0.08, y + size * 0.6, size * 0.16, size * 0.24);

      const rad = size * 0.28;
      ctx.fillStyle = variant === 0 ? '#15803d' : '#166534';
      ctx.strokeStyle = '#052e16';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(cx, cy - size * 0.05, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = variant === 0 ? '#f472b6' : '#facc15';
      ctx.beginPath();
      ctx.arc(cx - rad * 0.35, cy - size * 0.12, size * 0.06, 0, Math.PI * 2);
      ctx.arc(cx + rad * 0.35, cy, size * 0.06, 0, Math.PI * 2);
      ctx.fill();

    } else {
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = Math.max(3, size * 0.15);
      ctx.lineCap = 'round';

      ctx.beginPath();
      ctx.moveTo(cx, y + size * 0.8);
      ctx.lineTo(cx, y + size * 0.25);
      ctx.moveTo(cx, y + size * 0.56);
      ctx.lineTo(x + size * 0.3, y + size * 0.56);
      ctx.lineTo(x + size * 0.3, y + size * 0.38);
      ctx.moveTo(cx, y + size * 0.46);
      ctx.lineTo(x + size * 0.7, y + size * 0.46);
      ctx.lineTo(x + size * 0.7, y + size * 0.3);
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx, y + size * 0.2, size * 0.07, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCartoonSeasonalProp(x, y, size) {
    const cx = x + size * 0.5;
    if (state.sector === 'Alpine Ridge') {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, y + size * 0.68, size * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, y + size * 0.38, size * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(cx, y + size * 0.38);
      ctx.lineTo(cx + size * 0.14, y + size * 0.4);
      ctx.lineTo(cx, y + size * 0.42);
      ctx.fill();

    } else if (state.sector === 'Redwood Basin') {
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(cx - size * 0.18, y + size * 0.32, size * 0.09, 0, Math.PI * 2);
      ctx.arc(cx + size * 0.18, y + size * 0.32, size * 0.09, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, y + size * 0.52, size * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(cx, y + size * 0.57, size * 0.1, 0, Math.PI * 2);
      ctx.fill();

    } else {
      ctx.fillStyle = '#ea580c';
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x + size * 0.15, y + size * 0.8);
      ctx.lineTo(x + size * 0.3, y + size * 0.3);
      ctx.lineTo(x + size * 0.7, y + size * 0.3);
      ctx.lineTo(x + size * 0.85, y + size * 0.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  function drawEvacuationNetwork(offsetX, offsetY, tileSize, t) {
    ctx.save();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = Math.max(3, tileSize * 0.16);
    ctx.lineCap = 'round';
    ctx.setLineDash([5, 4]);
    ctx.lineDashOffset = -t * 18;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = state.grid[r][c];
        if (!tile.hasEvacRoad) continue;
        const cx = offsetX + (c + 0.5) * tileSize;
        const cy = offsetY + (r + 0.5) * tileSize;

        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(cx, cy, tileSize * 0.12, 0, Math.PI * 2);
        ctx.fill();

        if (inBounds(c + 1, r) && state.grid[r][c + 1].hasEvacRoad) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + tileSize, cy);
          ctx.stroke();
        }
        if (inBounds(c, r + 1) && state.grid[r + 1][c].hasEvacRoad) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx, cy + tileSize);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function drawCivilians(offsetX, offsetY, tileSize) {
    state.civilians.forEach((civ) => {
      if (!civ.active) return;
      const px = offsetX + civ.c * tileSize;
      const py = offsetY + civ.r * tileSize;

      ctx.fillStyle = 'rgba(2, 132, 199, 0.35)';
      ctx.beginPath();
      ctx.arc(px, py, tileSize * 0.36, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.fillRect(px - tileSize * 0.18, py - tileSize * 0.12, tileSize * 0.36, tileSize * 0.24);
      ctx.strokeRect(px - tileSize * 0.18, py - tileSize * 0.12, tileSize * 0.36, tileSize * 0.24);
    });
  }

  // =========================================================================
  // 12. HUD & MODAL UI UPDATES
  // =========================================================================
  function updateHUD() {
    const cfg = LEVELS[state.currentLevel];
    const theme = getActiveTheme();
    dom.callsign.textContent = state.commander;
    dom.sector.textContent = theme.badge;
    dom.level.textContent = `LVL 0${state.currentLevel}`;

    const mins = Math.floor(state.timeRemaining / 60);
    const secs = Math.floor(state.timeRemaining % 60);
    dom.timer.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    dom.budget.textContent = `${state.budget} AP`;
    dom.civilians.textContent = `${state.civiliansSaved}/${state.civiliansTotal}`;
    dom.containment.textContent = `${state.forestIntactPercent}%`;

    dom.windArrow.style.transform = `rotate(${state.wind.angle}deg)`;
    dom.windText.textContent = state.wind.label;

    if (state.forestIntactPercent < cfg.minForestPercent + 10) {
      dom.containment.style.color = '#ef4444';
    } else {
      dom.containment.style.color = '#fb923c';
    }
  }

  function updateHintUI() {
    const cfg = LEVELS[state.currentLevel];
    if (cfg.hints && cfg.hints.length > 0) {
      dom.hintBar.classList.remove('hidden');
      dom.hintText.textContent = cfg.hints[Math.min(state.hintIndex, cfg.hints.length - 1)];
    } else {
      dom.hintBar.classList.add('hidden');
    }
  }

  // =========================================================================
  // 13. NAVIGATION, INPUT & EVENT LISTENERS
  // =========================================================================
  function getGridCoordsFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const c = Math.floor((mx - renderMetrics.offsetX) / renderMetrics.tileSize);
    const r = Math.floor((my - renderMetrics.offsetY) / renderMetrics.tileSize);
    return { c, r };
  }

  canvas.addEventListener('pointerdown', (e) => {
    state.isPointerDown = true;
    const { c, r } = getGridCoordsFromEvent(e);
    applyToolAt(c, r);
  });

  canvas.addEventListener('pointermove', (e) => {
    const { c, r } = getGridCoordsFromEvent(e);
    state.hoverTile = { c, r };
    if (state.isPointerDown) {
      applyToolAt(c, r);
    }
  });

  window.addEventListener('pointerup', () => {
    state.isPointerDown = false;
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === '1') setActiveTool('firebreak');
    if (e.key === '2') setActiveTool('evac');
    if (e.key === ' ' && state.deployed && !state.gameOver) {
      e.preventDefault();
      togglePause();
    }
  });

  dom.toolFirebreak.addEventListener('click', () => setActiveTool('firebreak'));
  dom.toolEvac.addEventListener('click', () => setActiveTool('evac'));

  function togglePause() {
    if (state.gameOver) return;
    state.paused = !state.paused;
    dom.btnPause.textContent = state.paused ? '▶' : '❚❚';
  }

  dom.btnPause.addEventListener('click', togglePause);
  dom.btnRestart.addEventListener('click', () => {
    initLevel(state.currentLevel);
    state.paused = false;
    dom.btnPause.textContent = '❚❚';
  });

  // Screen 1 -> Screen 2 (Welcome Dashboard -> Interactive Mission Map & Login)
  dom.btnEnterCommand.addEventListener('click', () => {
    dom.welcomeScreen.classList.add('hidden');
    dom.missionHubScreen.classList.remove('hidden');
  });

  // Map Level Pin Selection on Hub
  function selectHubLevel(lvl) {
    state.selectedHubLevel = lvl;
    dom.nodeLvl1.classList.toggle('active', lvl === 1);
    dom.nodeLvl2.classList.toggle('active', lvl === 2);
    dom.selectedLevelBadge.textContent = `SELECTED: LVL 0${lvl}`;
  }

  dom.nodeLvl1.addEventListener('click', () => selectHubLevel(1));
  dom.nodeLvl2.addEventListener('click', () => selectHubLevel(2));

  // Season Card Selection on Hub
  dom.seasonCards.forEach((card) => {
    card.addEventListener('click', () => {
      dom.seasonCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
      state.sector = card.dataset.sector;
    });
  });

  // Launch Game from Hub
  dom.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const rawName = dom.commanderInput.value.trim();
    state.commander = rawName ? rawName.toUpperCase() : 'VANGUARD-01';
    const checkedSeason = document.querySelector('input[name="sector"]:checked');
    if (checkedSeason) state.sector = checkedSeason.value;
    state.deployed = true;

    dom.missionHubScreen.classList.add('hidden');
    resizeCanvas();
    initLevel(state.selectedHubLevel);
    state.paused = false;
    dom.btnPause.textContent = '❚❚';
  });

  // BACK Button -> Return to Mission Map & Login Screen
  function returnToMissionHub() {
    state.paused = true;
    state.deployed = false;
    dom.endgameModal.classList.add('hidden');
    dom.missionHubScreen.classList.remove('hidden');
  }

  dom.btnBackLogin.addEventListener('click', returnToMissionHub);
  dom.btnEndgameBack.addEventListener('click', returnToMissionHub);

  // EXIT Button -> Open Confirmation Modal (YES / NO)
  function requestExitConfirmation() {
    state.wasPausedBeforeModal = state.paused;
    state.paused = true;
    dom.btnPause.textContent = '▶';
    dom.exitConfirmModal.classList.remove('hidden');
  }

  dom.btnExitGame.addEventListener('click', requestExitConfirmation);
  dom.btnHubExit.addEventListener('click', requestExitConfirmation);

  dom.btnExitNo.addEventListener('click', () => {
    dom.exitConfirmModal.classList.add('hidden');
    if (state.deployed && !state.gameOver && !state.wasPausedBeforeModal) {
      state.paused = false;
      dom.btnPause.textContent = '❚❚';
    }
  });

  dom.btnExitYes.addEventListener('click', () => {
    dom.exitConfirmModal.classList.add('hidden');
    dom.missionHubScreen.classList.add('hidden');
    dom.endgameModal.classList.add('hidden');
    state.deployed = false;
    state.paused = true;
    dom.welcomeScreen.classList.remove('hidden');
    requestAnimationFrame(renderWelcomeCanvas);
  });

  // Briefing Modal Controls
  function openBriefing() {
    state.wasPausedBeforeModal = state.paused;
    if (state.deployed && !state.gameOver) {
      state.paused = true;
      dom.btnPause.textContent = '▶';
    }
    dom.briefingModal.classList.remove('hidden');
  }

  function closeBriefing() {
    dom.briefingModal.classList.add('hidden');
    if (state.deployed && !state.gameOver && !state.wasPausedBeforeModal) {
      state.paused = false;
      dom.btnPause.textContent = '❚❚';
    }
  }

  dom.btnHelp.addEventListener('click', openBriefing);
  dom.btnHubBriefing.addEventListener('click', openBriefing);
  dom.btnCloseBriefing.addEventListener('click', closeBriefing);
  dom.btnAckBriefing.addEventListener('click', closeBriefing);

  // Endgame Restart & Next Level
  dom.btnEndgameRestart.addEventListener('click', () => {
    initLevel(state.currentLevel);
    state.paused = false;
    dom.btnPause.textContent = '❚❚';
  });

  dom.btnNextLevel.addEventListener('click', () => {
    const next = state.currentLevel + 1;
    if (LEVELS[next]) {
      initLevel(next);
      state.paused = false;
      dom.btnPause.textContent = '❚❚';
    }
  });

  // =========================================================================
  // 14. MAIN FIXED-TIMESTEP LOOP & BOOTSTRAP
  // =========================================================================
  let lastFrameTime = performance.now();

  function gameLoop(now) {
    const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    updateSimulation(dt);
    requestAnimationFrame(gameLoop);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  initAmbientWeather();
  initLevel(1);
  requestAnimationFrame(renderWelcomeCanvas);
  requestAnimationFrame(render);
  requestAnimationFrame(gameLoop);
})();
