import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

(() => {
  "use strict";

  /**
   * =========================================================================
   * 1. CUSTOM VECTOR GAME ICONS & CARTOON BOY COMMANDER CHARACTER ART
   * =========================================================================
   */
  const SVG_ICONS = {
    helmet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-full h-full"><path d="M4 15a8 8 0 0 1 16 0v2H4v-2Z" fill="currentColor" fill-opacity="0.2"/><path d="M2 17h20M12 4v3M7 17v2a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-2" stroke-linecap="round"/></svg>`,
    bulldozer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-full h-full"><rect x="3" y="7" width="11" height="7" rx="2" fill="currentColor" fill-opacity="0.22"/><path d="M6 7V4h5v3M14 11h4l2 4v3h-3"/><rect x="2" y="14" width="13" height="4" rx="2"/><circle cx="5.5" cy="16" r="1" fill="currentColor"/><circle cx="11.5" cy="16" r="1" fill="currentColor"/></svg>`,
    evac: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-full h-full"><path d="M3 7h12l4 4v5H3V7Z" fill="currentColor" fill-opacity="0.2"/><path d="M9 4h3v3H9zM3 16h18"/><circle cx="7" cy="17.5" r="2"/><circle cx="16" cy="17.5" r="2"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-full h-full"><path d="M12 2c1.8 3.2 5 5.4 5 9.5a5 5 0 0 1-10 0c0-1.9.9-3.6 2.2-4.8-.2 1.6.8 2.8 2.1 2.8 1.2 0 2-1.1 1.6-2.5-.3-1.2-.9-2.8-.9-5Z" fill="currentColor" fill-opacity="0.28"/></svg>`,
    plane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-full h-full"><path d="M12 2v16M4 11l8-3 8 3M8 18l4-2 4 2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 21c1.2-1.5 2.5-1.5 3.5 0M13.5 21c1.2-1.5 2.5-1.5 3.5 0" stroke-linecap="round"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-full h-full"><path d="M7 4h10v6a5 5 0 0 1-10 0V4Z" fill="currentColor" fill-opacity="0.22"/><path d="M7 6H4a1 1 0 0 0-1 1v1a4 4 0 0 0 4 4M17 6h3a1 1 0 0 1 1 1v1a4 4 0 0 1-4 4M12 15v4M8 20h8" stroke-linecap="round"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-full h-full"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-full h-full"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" fill="currentColor" fill-opacity="0.18"/></svg>`,
    map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-full h-full"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" fill="currentColor" fill-opacity="0.18"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
    medal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-full h-full"><circle cx="12" cy="14" r="6" fill="currentColor" fill-opacity="0.22"/><path d="M8.5 3h7L14 8h-4L8.5 3Z"/></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-full h-full"><path d="M19 12H5M12 19l-7-7 7-7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    exit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-full h-full"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    restart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-full h-full"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-full h-full"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/></svg>`
  };

  // Inject custom vector icons into all matching span classes
  function populateVectorIcons() {
    Object.entries(SVG_ICONS).forEach(([key, svg]) => {
      document.querySelectorAll(`.icon-${key}`).forEach(el => {
        el.innerHTML = svg;
      });
    });
  }

  // Expressive Custom Cartoon Boy Firebreak Commander SVG Generator
  function getCartoonBoyCommanderSVG(mood = "happy", compact = false) {
    const mouthPath =
      mood === "alert"
        ? `<ellipse cx="60" cy="67" rx="4.5" ry="3.5" fill="#7c2d12" />`
        : `<path d="M53 65 Q60 72 67 65" stroke="#7c2d12" stroke-width="2.6" stroke-linecap="round" fill="none" />`;

    const browLeft = mood === "alert" ? "M47 47 L55 50" : "M47 48 Q51 45 55 48";
    const browRight = mood === "alert" ? "M73 47 L65 50" : "M65 48 Q69 45 73 48";
    const sweatDrop = mood === "alert"
      ? `<path d="M81 47 C81 47 84 52 84 54.5 A3 3 0 1 1 78 54.5 C78 52 81 47 81 47 Z" fill="#38bdf8" />`
      : "";

    if (compact) {
      // Close-up portrait for In-Game HUD Radio Dispatch
      return `
        <svg viewBox="20 10 80 80" class="w-full h-full">
          <defs>
            <linearGradient id="hudBgGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1e293b"/>
              <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
          </defs>
          <rect x="20" y="10" width="80" height="80" fill="url(#hudBgGrad)"/>
          <!-- Radio Antenna -->
          <line x1="86" y1="24" x2="86" y2="56" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
          <circle cx="86" cy="22" r="3" fill="#f97316" class="radio-wave"/>
          <!-- Jacket Collar -->
          <path d="M34 88 C36 74 84 74 86 88 Z" fill="#ea580c"/>
          <path d="M46 76 L60 88 L74 76" fill="#fef08a"/>
          <!-- Neck & Face -->
          <rect x="53" y="67" width="14" height="12" rx="5" fill="#fed7aa"/>
          <path d="M40 48 C40 34 80 34 80 48 C80 65 71 73 60 73 C49 73 40 65 40 48 Z" fill="#ffedd5"/>
          <!-- Ears & Headset -->
          <circle cx="39" cy="54" r="5" fill="#fed7aa"/>
          <circle cx="81" cy="54" r="5" fill="#fed7aa"/>
          <rect x="35" y="48" width="6" height="12" rx="3" fill="#334155"/>
          <path d="M38 58 Q45 66 53 66" stroke="#475569" stroke-width="2" fill="none"/>
          <!-- Hair Tufts -->
          <path d="M41 44 C42 35 52 33 60 35 C68 33 78 35 79 44 C73 39 65 41 60 39 C54 41 46 39 41 44 Z" fill="#451a03"/>
          <!-- Eyes & Brows -->
          <g class="commander-eyes">
            <circle cx="51" cy="54" r="3.4" fill="#1e293b"/>
            <circle cx="52" cy="53" r="1.2" fill="#ffffff"/>
            <circle cx="69" cy="54" r="3.4" fill="#1e293b"/>
            <circle cx="70" cy="53" r="1.2" fill="#ffffff"/>
          </g>
          <path d="${browLeft}" stroke="#451a03" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <path d="${browRight}" stroke="#451a03" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <!-- Cheeks & Mouth -->
          <circle cx="46" cy="60" r="3" fill="#fda4af" opacity="0.55"/>
          <circle cx="74" cy="60" r="3" fill="#fda4af" opacity="0.55"/>
          ${mouthPath}
          ${sweatDrop}
          <!-- USFS Yellow Fire Helmet -->
          <path d="M36 39 C37 22 83 22 84 39 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
          <path d="M31 39 Q60 44 89 39" stroke="#eab308" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <!-- Helmet Crest & Shield -->
          <path d="M56 22 L64 22 L62 35 L58 35 Z" fill="#fef08a"/>
          <rect x="54" y="28" width="12" height="9" rx="2" fill="#ea580c" stroke="#ffffff" stroke-width="1"/>
        </svg>
      `;
    }

    // Full Upper-Body Cartoon Boy Firebreak Commander Art
    return `
      <svg viewBox="0 0 120 135" class="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]">
        <!-- Ground Glow -->
        <ellipse cx="60" cy="126" rx="36" ry="6" fill="rgba(249,115,22,0.28)"/>

        <!-- Walkie-Talkie & Signal Waves (Right Hand) -->
        <rect x="86" y="74" width="12" height="20" rx="3" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
        <line x1="92" y1="62" x2="92" y2="74" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="92" cy="60" r="3.5" fill="#fb923c" class="radio-wave"/>
        <path d="M98 56 Q103 60 98 64" stroke="#fb923c" stroke-width="1.8" fill="none" stroke-linecap="round" class="radio-wave"/>

        <!-- Rolled Tactical Map (Left Arm) -->
        <g transform="rotate(-18 26 92)">
          <rect x="14" y="84" width="24" height="9" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <line x1="21" y1="84" x2="21" y2="93" stroke="#ef4444" stroke-width="2"/>
        </g>

        <!-- Flame-Retardant USFS Jacket & Reflective Stripes -->
        <path d="M32 122 C33 88 87 88 88 122 Z" fill="#ea580c" stroke="#9a3412" stroke-width="1.5"/>
        <!-- High-Vis Yellow Reflective Chest Stripes -->
        <rect x="37" y="102" width="46" height="5" rx="1.5" fill="#fde047"/>
        <rect x="35" y="111" width="50" height="4" rx="1.5" fill="#fde047"/>
        <!-- Jacket Zipper & Collar -->
        <line x1="60" y1="84" x2="60" y2="122" stroke="#7c2d12" stroke-width="2"/>
        <path d="M46 82 L60 94 L74 82" fill="#facc15"/>
        <!-- USFS Commander Chest Badge -->
        <polygon points="46,92 51,90 56,92 55,98 51,100 47,98" fill="#fbbf24" stroke="#78350f" stroke-width="1"/>

        <!-- Hands -->
        <circle cx="28" cy="95" r="6" fill="#fed7aa"/>
        <circle cx="91" cy="91" r="6" fill="#fed7aa"/>

        <!-- Neck & Expressive Head -->
        <rect x="53" y="72" width="14" height="13" rx="5" fill="#fed7aa"/>
        <path d="M39 50 C39 34 81 34 81 50 C81 68 72 77 60 77 C48 77 39 68 39 50 Z" fill="#ffedd5"/>

        <!-- Ears & Tactical Radio Headset -->
        <circle cx="38" cy="56" r="5.5" fill="#fed7aa"/>
        <circle cx="82" cy="56" r="5.5" fill="#fed7aa"/>
        <rect x="33" y="49" width="7" height="14" rx="3.5" fill="#1e293b" stroke="#64748b" stroke-width="1.2"/>
        <path d="M36 62 Q45 70 54 70" stroke="#334155" stroke-width="2.2" fill="none" stroke-linecap="round"/>

        <!-- Stylized Brown Hair -->
        <path d="M40 45 C42 35 52 33 60 35 C68 33 78 35 80 45 C74 39 66 41 60 39 C54 41 46 39 40 45 Z" fill="#451a03"/>

        <!-- Blinking Cartoon Eyes -->
        <g class="commander-eyes">
          <circle cx="51" cy="55" r="3.6" fill="#0f172a"/>
          <circle cx="52.2" cy="53.8" r="1.3" fill="#ffffff"/>
          <circle cx="69" cy="55" r="3.6" fill="#0f172a"/>
          <circle cx="70.2" cy="53.8" r="1.3" fill="#ffffff"/>
        </g>

        <!-- Eyebrows, Rosy Cheeks & Smile -->
        <path d="${browLeft}" stroke="#451a03" stroke-width="2.3" stroke-linecap="round" fill="none"/>
        <path d="${browRight}" stroke="#451a03" stroke-width="2.3" stroke-linecap="round" fill="none"/>
        <circle cx="45" cy="62" r="3.2" fill="#fda4af" opacity="0.55"/>
        <circle cx="75" cy="62" r="3.2" fill="#fda4af" opacity="0.55"/>
        ${mouthPath}
        ${sweatDrop}

        <!-- Yellow USFS Wildfire Helmet & Visor -->
        <path d="M35 39 C36 19 84 19 85 39 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.6"/>
        <path d="M29 39 Q60 45 91 39" stroke="#eab308" stroke-width="5" stroke-linecap="round" fill="none"/>
        <!-- Goggles Resting on Helmet -->
        <rect x="42" y="29" width="15" height="8" rx="3" fill="#38bdf8" fill-opacity="0.75" stroke="#1e293b" stroke-width="1.6"/>
        <rect x="63" y="29" width="15" height="8" rx="3" fill="#38bdf8" fill-opacity="0.75" stroke="#1e293b" stroke-width="1.6"/>
        <line x1="57" y1="33" x2="63" y2="33" stroke="#1e293b" stroke-width="2"/>
      </svg>
    `;
  }

  function renderCommanderAvatars(mood = "happy") {
    const loginEl = document.getElementById("loginHeroAvatar");
    const menuEl = document.getElementById("menuHeroAvatar");
    const hudEl = document.getElementById("hudCommanderAvatar");
    if (loginEl) loginEl.innerHTML = getCartoonBoyCommanderSVG("happy", false);
    if (menuEl) menuEl.innerHTML = getCartoonBoyCommanderSVG("happy", false);
    if (hudEl) hudEl.innerHTML = getCartoonBoyCommanderSVG(mood, true);
  }

  /**
   * =========================================================================
   * 2. FIREBASE FIRESTORE CLOUD SYNC & SCOREBOARD REGISTRY
   * =========================================================================
   */
  const appId = typeof __app_id !== "undefined" ? __app_id : "firebreak-commander-g0085";
  let db = null;
  let auth = null;
  let firebaseUser = null;
  let cloudReady = false;

  // In-memory commander cache + AI rival commanders for Scoreboard
  const sessionCommanders = new Map();
  const RIVAL_COMMANDERS = [
    { callsign: "Chief-Sierra", division: "Alpine Ridge", totalSaved: 148, bestTotalScore: 7840, starsTotal: 9, isAI: true },
    { callsign: "BlazeValkyrie", division: "Redwood Basin", totalSaved: 124, bestTotalScore: 6620, starsTotal: 8, isAI: true },
    { callsign: "Capt-Ashford", division: "Canyon Watch", totalSaved: 96, bestTotalScore: 5190, starsTotal: 7, isAI: true },
    { callsign: "Ranger-Koda", division: "Alpine Ridge", totalSaved: 68, bestTotalScore: 3740, starsTotal: 5, isAI: true },
    { callsign: "Hotshot-Mira", division: "Redwood Basin", totalSaved: 42, bestTotalScore: 2290, starsTotal: 3, isAI: true }
  ];

  let currentCommander = {
    callsign: "Leo-Vance",
    badgeId: "USFS-01",
    division: "Alpine Ridge",
    passcode: "",
    isGuest: true
  };

  async function initFirebaseServices() {
    const statusEl = document.getElementById("cloudSyncStatus");
    try {
      if (typeof __firebase_config !== "undefined" && __firebase_config) {
        const firebaseConfig = JSON.parse(__firebase_config);
        const app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        db = getFirestore(app);

        if (typeof __initial_auth_token !== "undefined" && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
        firebaseUser = auth.currentUser;
        cloudReady = !!firebaseUser;
        if (statusEl) {
          statusEl.textContent = cloudReady ? "CLOUD UPLINK: ONLINE" : "TERMINAL MODE: ACTIVE";
          statusEl.className = cloudReady ? "text-emerald-400 font-bold" : "text-amber-400 font-bold";
        }
      } else {
        if (statusEl) {
          statusEl.textContent = "TERMINAL MODE: ACTIVE";
          statusEl.className = "text-sky-400 font-bold";
        }
      }
    } catch (err) {
      console.warn("Firebase fallback:", err);
      if (statusEl) {
        statusEl.textContent = "TERMINAL MODE: ACTIVE";
        statusEl.className = "text-sky-400 font-bold";
      }
    }
  }

  function sanitizeCallsignKey(callsign) {
    return callsign.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_");
  }

  function computeCommanderRank(totalScore, totalSaved) {
    if (totalScore >= 6500 || totalSaved >= 120) return "FIRE MARSHAL";
    if (totalScore >= 3500 || totalSaved >= 60) return "BATTALION CHIEF";
    if (totalScore >= 1500 || totalSaved >= 24) return "SECTOR CAPTAIN";
    return "INCIDENT TRAINEE";
  }

  function updateCommanderProfileUI() {
    const totalScore = saveData.bestScores.reduce((a, b) => a + b, 0);
    const totalStars = saveData.stars.reduce((a, b) => a + b, 0);
    const rank = computeCommanderRank(totalScore, saveData.totalSaved);

    document.getElementById("profileCallsign").textContent = currentCommander.callsign;
    document.getElementById("profileRankBadge").textContent = rank;
    document.getElementById("profileDivisionBadge").textContent = currentCommander.division;
    document.getElementById("profileBadgeSub").textContent = `ID: ${currentCommander.badgeId} • ${currentCommander.isGuest ? "FIELD PASS" : "COMMISSIONED"}`;

    document.getElementById("statBestTotal").textContent = totalScore.toLocaleString();
    document.getElementById("statTotalSaved").textContent = saveData.totalSaved;
    document.getElementById("statTotalStars").textContent = `${totalStars}/9 ⭐`;
  }

  async function loadCommanderFromCloud(callsignKey) {
    if (!cloudReady || !db || !firebaseUser) return null;
    try {
      const ref = doc(db, "artifacts", appId, "public", "data", "commanders", callsignKey);
      const snap = await getDoc(ref);
      if (snap.exists()) return snap.data();
    } catch (e) {
      console.warn("Cloud profile fetch error:", e);
    }
    return null;
  }

  async function saveCommanderToCloud() {
    const key = sanitizeCallsignKey(currentCommander.callsign);
    const totalScore = saveData.bestScores.reduce((a, b) => a + b, 0);
    const totalStars = saveData.stars.reduce((a, b) => a + b, 0);

    const payload = {
      callsign: currentCommander.callsign,
      badgeId: currentCommander.badgeId,
      division: currentCommander.division,
      passcode: currentCommander.passcode,
      totalSaved: saveData.totalSaved,
      bestTotalScore: totalScore,
      starsTotal: totalStars,
      progress: {
        unlockedLevel: saveData.unlockedLevel,
        stars: [...saveData.stars],
        bestScores: [...saveData.bestScores],
        totalSaved: saveData.totalSaved,
        achievements: { ...saveData.achievements },
        settings: { ...saveData.settings }
      },
      updatedAt: Date.now()
    };
    sessionCommanders.set(key, payload);

    if (!cloudReady || !db || !firebaseUser || currentCommander.isGuest) return;
    try {
      const ref = doc(db, "artifacts", appId, "public", "data", "commanders", key);
      await setDoc(ref, payload);
    } catch (e) {
      console.warn("Cloud profile save error:", e);
    }
  }

  async function openScoreboardModal() {
    sound.init();
    sound.playUI();
    const listEl = document.getElementById("scoreboardList");
    listEl.innerHTML = `<div class="text-center py-6 text-xs font-mono-tech text-slate-400">Syncing USFS Command Registry...</div>`;
    document.getElementById("scoreboardModal").classList.remove("hidden");

    // Merge Rival Commanders + Session Commanders + Cloud Firestore Commanders
    const entriesMap = new Map();
    RIVAL_COMMANDERS.forEach(r => entriesMap.set(sanitizeCallsignKey(r.callsign), r));

    if (cloudReady && db && firebaseUser) {
      try {
        const colRef = collection(db, "artifacts", appId, "public", "data", "commanders");
        const snap = await getDocs(colRef);
        snap.forEach(d => {
          const data = d.data();
          if (data && data.callsign) {
            entriesMap.set(sanitizeCallsignKey(data.callsign), {
              callsign: data.callsign,
              division: data.division || "Alpine Ridge",
              totalSaved: data.totalSaved || 0,
              bestTotalScore: data.bestTotalScore || 0,
              starsTotal: data.starsTotal || 0,
              isAI: false
            });
          }
        });
      } catch (e) {
        console.warn("Leaderboard cloud sync warning:", e);
      }
    }

    sessionCommanders.forEach((val, key) => {
      entriesMap.set(key, {
        callsign: val.callsign,
        division: val.division,
        totalSaved: val.totalSaved || 0,
        bestTotalScore: val.bestTotalScore || 0,
        starsTotal: val.starsTotal || 0,
        isAI: false
      });
    });

    // Always include active current commander
    const activeKey = sanitizeCallsignKey(currentCommander.callsign);
    const activeTotalScore = saveData.bestScores.reduce((a, b) => a + b, 0);
    const activeStars = saveData.stars.reduce((a, b) => a + b, 0);
    entriesMap.set(activeKey, {
      callsign: currentCommander.callsign,
      division: currentCommander.division,
      totalSaved: saveData.totalSaved,
      bestTotalScore: activeTotalScore,
      starsTotal: activeStars,
      isSelf: true
    });

    const sorted = Array.from(entriesMap.values()).sort((a, b) => b.bestTotalScore - a.bestTotalScore);
    listEl.innerHTML = "";

    sorted.forEach((entry, idx) => {
      const rankNum = idx + 1;
      const isSelf = sanitizeCallsignKey(entry.callsign) === activeKey;
      const medal = rankNum === 1 ? "🥇" : rankNum === 2 ? "🥈" : rankNum === 3 ? "🥉" : `#${rankNum}`;
      const row = document.createElement("div");
      row.className = `grid grid-cols-12 gap-2 items-center px-3.5 py-2.5 rounded-2xl border ${
        isSelf
          ? "bg-orange-500/15 border-orange-500/50 shadow-md"
          : "bg-slate-900/85 border-slate-800"
      }`;

      row.innerHTML = `
        <div class="col-span-2 font-mono-tech font-extrabold text-sm ${rankNum <= 3 ? "text-amber-400" : "text-slate-400"}">
          ${medal}
        </div>
        <div class="col-span-5 min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="font-extrabold text-xs sm:text-sm text-white truncate">${entry.callsign}</span>
            ${isSelf ? `<span class="text-[9px] font-mono-tech font-bold px-1.5 py-0.2 rounded bg-orange-500 text-slate-950">YOU</span>` : ""}
          </div>
          <div class="text-[10px] font-mono-tech text-slate-400 truncate">${entry.division} • ${entry.starsTotal}/9 ⭐</div>
        </div>
        <div class="col-span-2 text-center font-mono-tech text-xs font-bold text-sky-400">
          👥 ${entry.totalSaved}
        </div>
        <div class="col-span-3 text-right font-mono-tech text-xs sm:text-sm font-extrabold text-amber-300">
          ${entry.bestTotalScore.toLocaleString()}
        </div>
      `;
      listEl.appendChild(row);
    });
  }

  /**
   * =========================================================================
   * 3. PROCEDURAL WEB AUDIO ENGINE WITH MASTER MUTE & SLIDER CONTROLS
   * =========================================================================
   */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.masterEnabled = true;
      this.sfxVol = 0.80;
      this.musicVol = 0.55;
      this.fireGain = null;
      this.musicInterval = null;
      this.initialized = false;
    }

    init() {
      if (this.initialized) {
        if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
        return;
      }
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
        this.initialized = true;
        this.setupFireAmbience();
        this.startAmbientPulse();
      } catch (e) {
        console.warn("Web Audio unavailable:", e);
      }
    }

    setupFireAmbience() {
      if (!this.ctx) return;
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        const pop = Math.random() > 0.996 ? (Math.random() * 2 - 1) * 0.9 : 0;
        data[i] = (lastOut + 0.04 * white) / 1.04 + pop;
        lastOut = data[i];
        data[i] *= 0.6;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 420;
      filter.Q.value = 0.8;

      this.fireGain = this.ctx.createGain();
      this.fireGain.gain.value = 0.0;

      noise.connect(filter);
      filter.connect(this.fireGain);
      this.fireGain.connect(this.ctx.destination);
      noise.start();
    }

    updateFireIntensity(activeFireRatio, isPlaying) {
      if (!this.ctx || !this.fireGain) return;
      if (!this.masterEnabled) {
        this.fireGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
        return;
      }
      const target = isPlaying ? Math.min(0.28, activeFireRatio * 0.75) * this.musicVol : 0.015 * this.musicVol;
      this.fireGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.25);
    }

    startAmbientPulse() {
      if (this.musicInterval) clearInterval(this.musicInterval);
      const notes = [110, 130.81, 146.83, 164.81, 146.83, 130.81];
      let step = 0;
      this.musicInterval = setInterval(() => {
        if (!this.ctx || this.ctx.state !== "running" || !this.masterEnabled || this.musicVol <= 0.01) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(notes[step % notes.length], now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.045 * this.musicVol, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.3);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.35);
        step++;
      }, 1450);
    }

    playTone(freq, type, duration, vol = 0.2, slideFreq = null) {
      if (!this.ctx || !this.masterEnabled || this.sfxVol <= 0.01) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideFreq) {
        osc.frequency.exponentialRampToValueAtTime(slideFreq, now + duration);
      }
      gain.gain.setValueAtTime(vol * this.sfxVol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    playBulldoze() {
      this.playTone(95, "sawtooth", 0.22, 0.22, 55);
      setTimeout(() => this.playTone(130, "square", 0.12, 0.12, 80), 60);
    }
    playRoad() {
      this.playTone(320, "triangle", 0.12, 0.18, 480);
    }
    playBackfire() {
      this.playTone(180, "sawtooth", 0.28, 0.22, 70);
    }
    playWaterDrop() {
      this.playTone(540, "sine", 0.35, 0.24, 140);
      setTimeout(() => this.playTone(220, "triangle", 0.3, 0.2, 90), 140);
    }
    playEvacSaved() {
      this.playTone(523.25, "sine", 0.14, 0.18);
      setTimeout(() => this.playTone(659.25, "sine", 0.22, 0.2), 90);
    }
    playAlert() {
      this.playTone(680, "square", 0.12, 0.15);
      setTimeout(() => this.playTone(520, "square", 0.18, 0.15), 130);
    }
    playUI() {
      this.playTone(620, "sine", 0.06, 0.13, 780);
    }
    playVictory() {
      [440, 554.37, 659.25, 880].forEach((n, idx) => {
        setTimeout(() => this.playTone(n, "triangle", 0.35, 0.22), idx * 110);
      });
    }
    playDefeat() {
      [330, 293.66, 246.94, 196].forEach((n, idx) => {
        setTimeout(() => this.playTone(n, "sawtooth", 0.38, 0.2), idx * 140);
      });
    }
  }

  const sound = new SoundEngine();

  /**
   * =========================================================================
   * 4. TERRAIN, OPERATIONS & PROGRESSION STATE
   * =========================================================================
   */
  const TERRAIN = {
    WATER: 0,
    ROCK: 1,
    GRASS: 2,
    FOREST: 3,
    FIREBREAK: 4,
    ROAD: 5,
    TOWN: 6,
    EXIT: 7,
    SCORCHED: 8
  };

  const TOOLS = [
    { id: 0, name: "Firebreak", cost: 25, key: "1" },
    { id: 1, name: "Evac Route", cost: 30, key: "2" },
    { id: 2, name: "Backfire", cost: 45, key: "3" },
    { id: 3, name: "Air Drop", cost: 90, key: "4", cooldown: 8.0 }
  ];

  const LEVELS = [
    {
      id: 0,
      code: "OP 01",
      name: "Timber Ridge Containment",
      subtitle: "Guided Tactical Tutorial • Moderate Easterly Wind",
      difficulty: "TUTORIAL / EASY",
      cols: 26,
      rows: 16,
      startBudget: 420,
      incomePerSec: 14,
      windAngleDeg: 15,
      windSpeed: 12,
      windShift: false,
      lightningInterval: 0,
      parTime: 110,
      tutorialSteps: [
        {
          tag: "COMMANDER LEO • STEP 1",
          text: "Wildfire spotted in the western pines! Wind is blowing EAST (12 kt) toward Pinecrest Village. Select [1] Firebreak and drag a dirt trench west of town."
        },
        {
          tag: "COMMANDER LEO • STEP 2",
          text: "Solid trench! Now select [2] Evac Route and connect Pinecrest Village to the green Highway EXIT on the east edge so vans can evacuate all 24 civilians."
        },
        {
          tag: "COMMANDER LEO • STEP 3",
          text: "Use [4] Air Drop on active flames or let the fire starve against your firebreak. Evacuate every resident and extinguish 100% of fires to win!"
        }
      ],
      buildMap(grid, towns, exits, fires) {
        const C = this.cols, R = this.rows;
        for (let r = 0; r < R; r++) {
          for (let c = 0; c < C; c++) {
            const n = Math.sin(c * 0.45) * Math.cos(r * 0.5) + Math.sin((c + r) * 0.25);
            grid[r][c].terrain = n > 0.15 ? TERRAIN.FOREST : TERRAIN.GRASS;
          }
        }
        for (let c = 6; c <= 13; c++) {
          grid[1][c].terrain = TERRAIN.WATER;
          if (c >= 8 && c <= 11) grid[2][c].terrain = TERRAIN.WATER;
        }
        for (let c = 9; c <= 14; c++) {
          grid[13][c].terrain = TERRAIN.ROCK;
          grid[14][c].terrain = TERRAIN.ROCK;
        }
        for (let c = 21; c < C - 1; c++) {
          grid[8][c].terrain = TERRAIN.ROAD;
        }
        grid[8][C - 1].terrain = TERRAIN.EXIT;
        exits.push({ c: C - 1, r: 8 });

        grid[8][17].terrain = TERRAIN.TOWN;
        towns.push({
          c: 17, r: 8, name: "Pinecrest Village",
          civilians: 24, initialCivilians: 24, hp: 100, maxHp: 100, connected: false, evacTimer: 0
        });

        [[5, 2], [6, 2], [7, 2], [6, 3], [7, 3], [8, 2]].forEach(([r, c]) => {
          grid[r][c].terrain = TERRAIN.FOREST;
          grid[r][c].fire = 0.85;
          grid[r][c].fuel = 1.0;
          fires.push({ c, r });
        });
      }
    },
    {
      id: 1,
      code: "OP 02",
      name: "Santa Ana Crosswinds",
      subtitle: "Shifting Gale Winds • Dry Lightning • Dual Outposts",
      difficulty: "TACTICAL / MEDIUM",
      cols: 28,
      rows: 17,
      startBudget: 480,
      incomePerSec: 16,
      windAngleDeg: 35,
      windSpeed: 19,
      windShift: true,
      lightningInterval: 24,
      parTime: 145,
      tutorialSteps: [
        {
          tag: "COMMANDER LEO • GALE WARNING",
          text: "Santa Ana winds (19 kt) can hurl glowing embers over 1-tile trenches! Build DOUBLE-WIDE firebreaks or [3] Backfires to protect Eagle Lookout & Canyon Resort."
        }
      ],
      buildMap(grid, towns, exits, fires) {
        const C = this.cols, R = this.rows;
        for (let r = 0; r < R; r++) {
          for (let c = 0; c < C; c++) {
            const n = Math.cos(c * 0.35 - r * 0.3) + Math.sin(r * 0.55);
            grid[r][c].terrain = n > 0.05 ? TERRAIN.FOREST : TERRAIN.GRASS;
          }
        }
        for (let r = 0; r < R; r++) {
          if (r === 7 || r === 8) continue;
          const riverC = 13 + Math.round(Math.sin(r * 0.45));
          grid[r][riverC].terrain = TERRAIN.WATER;
        }
        for (let r = 2; r <= 5; r++) grid[r][20].terrain = TERRAIN.ROCK;

        grid[4][C - 1].terrain = TERRAIN.EXIT;
        exits.push({ c: C - 1, r: 4 });
        grid[13][C - 1].terrain = TERRAIN.EXIT;
        exits.push({ c: C - 1, r: 13 });
        grid[4][C - 2].terrain = TERRAIN.ROAD;
        grid[13][C - 2].terrain = TERRAIN.ROAD;

        grid[4][17].terrain = TERRAIN.TOWN;
        towns.push({
          c: 17, r: 4, name: "Eagle Lookout",
          civilians: 16, initialCivilians: 16, hp: 100, maxHp: 100, connected: false, evacTimer: 0
        });
        grid[13][19].terrain = TERRAIN.TOWN;
        towns.push({
          c: 19, r: 13, name: "Canyon Resort",
          civilians: 24, initialCivilians: 24, hp: 100, maxHp: 100, connected: false, evacTimer: 0
        });

        [[3, 3], [4, 3], [4, 4], [5, 3], [11, 4], [12, 4], [12, 5], [13, 4]].forEach(([r, c]) => {
          grid[r][c].terrain = TERRAIN.FOREST;
          grid[r][c].fire = 0.9;
          grid[r][c].fuel = 1.0;
          fires.push({ c, r });
        });
      }
    },
    {
      id: 2,
      code: "OP 03",
      name: "Redwood Firestorm",
      subtitle: "Extreme Gale Winds • Three Settlements • Multi-Front Siege",
      difficulty: "COMMANDER / HARD",
      cols: 30,
      rows: 18,
      startBudget: 540,
      incomePerSec: 18,
      windAngleDeg: -20,
      windSpeed: 22,
      windShift: true,
      lightningInterval: 19,
      parTime: 175,
      tutorialSteps: [
        {
          tag: "COMMANDER LEO • RED FLAG SIEGE",
          text: "Three Redwood Basin towns are surrounded by converging fire fronts! Link Evacuation Routes immediately and deploy Air Drops to hold the ridge."
        }
      ],
      buildMap(grid, towns, exits, fires) {
        const C = this.cols, R = this.rows;
        for (let r = 0; r < R; r++) {
          for (let c = 0; c < C; c++) {
            const n = Math.sin(c * 0.3) + Math.cos(r * 0.4);
            grid[r][c].terrain = n > -0.2 ? TERRAIN.FOREST : TERRAIN.GRASS;
          }
        }
        [[3, 11], [3, 12], [4, 11], [4, 12], [13, 14], [14, 14], [14, 15]].forEach(([r, c]) => {
          grid[r][c].terrain = TERRAIN.WATER;
        });
        [[8, 9], [9, 9], [9, 10], [6, 22], [7, 22]].forEach(([r, c]) => {
          grid[r][c].terrain = TERRAIN.ROCK;
        });

        grid[3][C - 1].terrain = TERRAIN.EXIT;
        exits.push({ c: C - 1, r: 3 });
        grid[14][C - 1].terrain = TERRAIN.EXIT;
        exits.push({ c: C - 1, r: 14 });

        grid[3][21].terrain = TERRAIN.TOWN;
        towns.push({
          c: 21, r: 3, name: "North Pines", civilians: 16, initialCivilians: 16,
          hp: 100, maxHp: 100, connected: false, evacTimer: 0
        });
        grid[9][18].terrain = TERRAIN.TOWN;
        towns.push({
          c: 18, r: 9, name: "Mill Creek", civilians: 20, initialCivilians: 20,
          hp: 100, maxHp: 100, connected: false, evacTimer: 0
        });
        grid[15][22].terrain = TERRAIN.TOWN;
        towns.push({
          c: 22, r: 15, name: "Sequoia Haven", civilians: 20, initialCivilians: 20,
          hp: 100, maxHp: 100, connected: false, evacTimer: 0
        });

        [[14, 3], [15, 3], [15, 4], [16, 4], [6, 3], [7, 3], [7, 4], [1, 16], [2, 16]].forEach(([r, c]) => {
          grid[r][c].terrain = TERRAIN.FOREST;
          grid[r][c].fire = 0.92;
          grid[r][c].fuel = 1.0;
          fires.push({ c, r });
        });
      }
    }
  ];

  const ACHIEVEMENTS_DEF = [
    { id: "first_contain", title: "Incident Commander", desc: "Successfully contain your first wildfire operation.", icon: "🔥" },
    { id: "zero_loss", title: "Zero Casualties", desc: "Complete an operation without losing a single civilian.", icon: "🛡️" },
    { id: "forest_keeper", title: "Old-Growth Guardian", desc: "Finish a mission with at least 75% of the forest unburned.", icon: "🌲" },
    { id: "speed_demon", title: "Rapid Response", desc: "Contain a wildfire faster than the operation par time.", icon: "⚡" },
    { id: "all_stars", title: "Master Strategist", desc: "Earn 3 Stars on any wildfire operation.", icon: "⭐" }
  ];

  let saveData = {
    unlockedLevel: 0,
    stars: [0, 0, 0],
    bestScores: [0, 0, 0],
    totalSaved: 0,
    achievements: {},
    settings: {
      masterAudio: true,
      sfxVol: 80,
      musicVol: 55,
      showGrid: true,
      screenShake: true
    }
  };

  function resetProgressState() {
    saveData = {
      unlockedLevel: 0,
      stars: [0, 0, 0],
      bestScores: [0, 0, 0],
      totalSaved: 0,
      achievements: {},
      settings: {
        masterAudio: true,
        sfxVol: 80,
        musicVol: 55,
        showGrid: true,
        screenShake: true
      }
    };
    syncSettingsToAudioAndUI();
  }

  function applyLoadedProgress(progress) {
    if (!progress) return;
    saveData.unlockedLevel = progress.unlockedLevel ?? 0;
    saveData.stars = Array.isArray(progress.stars) ? [...progress.stars] : [0, 0, 0];
    saveData.bestScores = Array.isArray(progress.bestScores) ? [...progress.bestScores] : [0, 0, 0];
    saveData.totalSaved = progress.totalSaved ?? 0;
    saveData.achievements = { ...(progress.achievements || {}) };
    saveData.settings = { ...saveData.settings, ...(progress.settings || {}) };
    syncSettingsToAudioAndUI();
  }

  function persistSave() {
    saveCommanderToCloud();
    updateCommanderProfileUI();
  }

  /**
   * =========================================================================
   * 5. GAME SIMULATION STATE & GRID ENGINE
   * =========================================================================
   */
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const state = {
    mode: "MENU",
    levelIndex: 0,
    cols: 26,
    rows: 16,
    tileSize: 40,
    offsetX: 0,
    offsetY: 0,
    grid: [],
    towns: [],
    exits: [],
    vehicles: [],
    aircraft: [],
    particles: [],
    floatingTexts: [],
    selectedTool: 0,
    budget: 420,
    incomePerSec: 14,
    simSpeed: 1,
    elapsed: 0,
    score: 0,
    windAngleDeg: 0,
    windSpeed: 12,
    windShiftTimer: 0,
    lightningTimer: 0,
    lightningFlash: 0,
    waterCooldown: 0,
    activeFireCount: 0,
    totalBurnableTiles: 1,
    unburnedTiles: 1,
    civiliansSaved: 0,
    civiliansLost: 0,
    civiliansTotal: 0,
    hoverTile: null,
    isDragging: false,
    lastDragKey: "",
    shakeTime: 0,
    shakeIntensity: 0,
    tutorialStepIndex: 0,
    commanderMood: "happy"
  };

  function createTile(c, r) {
    return {
      c, r,
      terrain: TERRAIN.FOREST,
      fire: 0,
      fuel: 1.0,
      wetness: 0,
      backfire: false,
      treeSeed: (c * 37 + r * 91) % 100,
      flickerPhase: Math.random() * Math.PI * 2,
      connectedToExit: false
    };
  }

  function initScenario(levelIdx, isMenuBackdrop = false) {
    const lvl = LEVELS[levelIdx];
    state.levelIndex = levelIdx;
    state.cols = lvl.cols;
    state.rows = lvl.rows;
    state.grid = Array.from({ length: lvl.rows }, (_, r) =>
      Array.from({ length: lvl.cols }, (_, c) => createTile(c, r))
    );
    state.towns = [];
    state.exits = [];
    state.vehicles = [];
    state.aircraft = [];
    state.particles = [];
    state.floatingTexts = [];

    const initialFires = [];
    lvl.buildMap(state.grid, state.towns, state.exits, initialFires);

    state.budget = lvl.startBudget;
    state.incomePerSec = lvl.incomePerSec;
    state.windAngleDeg = lvl.windAngleDeg;
    state.windSpeed = lvl.windSpeed;
    state.windShiftTimer = 18;
    state.lightningTimer = lvl.lightningInterval;
    state.lightningFlash = 0;
    state.waterCooldown = 0;
    state.elapsed = 0;
    state.score = 0;
    state.simSpeed = 1;
    state.civiliansSaved = 0;
    state.civiliansLost = 0;
    state.civiliansTotal = state.towns.reduce((acc, t) => acc + t.initialCivilians, 0);
    state.tutorialStepIndex = 0;
    state.commanderMood = "happy";
    renderCommanderAvatars("happy");

    let burnable = 0;
    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        const t = state.grid[r][c].terrain;
        if (t === TERRAIN.FOREST || t === TERRAIN.GRASS || t === TERRAIN.TOWN) burnable++;
      }
    }
    state.totalBurnableTiles = Math.max(1, burnable);

    recomputeEvacNetwork();
    resizeCanvas();

    if (!isMenuBackdrop) {
      state.mode = "PLAYING";
      showHUD(true);
      updateSpeedButtons();
      selectTool(0, false);
      showTutorialStep(0);
      updateHUD();
    }
  }

  function recomputeEvacNetwork() {
    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        state.grid[r][c].connectedToExit = false;
      }
    }

    const queue = [];
    const parentMap = new Map();
    const keyOf = (c, r) => `${c},${r}`;

    state.exits.forEach(ex => {
      state.grid[ex.r][ex.c].connectedToExit = true;
      queue.push({ c: ex.c, r: ex.r });
      parentMap.set(keyOf(ex.c, ex.r), null);
    });

    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (queue.length > 0) {
      const curr = queue.shift();
      for (const [dc, dr] of dirs) {
        const nc = curr.c + dc;
        const nr = curr.r + dr;
        if (nc < 0 || nc >= state.cols || nr < 0 || nr >= state.rows) continue;
        const tile = state.grid[nr][nc];
        if (tile.connectedToExit) continue;
        if (tile.terrain === TERRAIN.ROAD || tile.terrain === TERRAIN.EXIT || tile.terrain === TERRAIN.TOWN) {
          if (tile.fire < 0.45) {
            tile.connectedToExit = true;
            parentMap.set(keyOf(nc, nr), curr);
            queue.push({ c: nc, r: nr });
          }
        }
      }
    }

    state.towns.forEach(town => {
      const tile = state.grid[town.r][town.c];
      const wasConnected = town.connected;
      town.connected = tile.connectedToExit && town.hp > 0;
      if (town.connected) {
        const path = [];
        let cur = { c: town.c, r: town.r };
        while (cur) {
          path.push(cur);
          cur = parentMap.get(keyOf(cur.c, cur.r));
        }
        town.evacPath = path;
        if (!wasConnected && state.mode === "PLAYING") {
          addFloatingText(town.c, town.r, "EVAC LINKED!", "#38bdf8");
          sound.playEvacSaved();
          setCommanderMood("happy");
          if (state.levelIndex === 0 && state.tutorialStepIndex === 1) {
            showTutorialStep(2);
          }
        }
      } else {
        town.evacPath = null;
      }
    });
  }

  function setCommanderMood(mood) {
    if (state.commanderMood === mood) return;
    state.commanderMood = mood;
    const hudEl = document.getElementById("hudCommanderAvatar");
    if (hudEl) hudEl.innerHTML = getCartoonBoyCommanderSVG(mood, true);
  }

  function applyToolAt(c, r, isDrag = false) {
    if (state.mode !== "PLAYING" && state.mode !== "PAUSED") return;
    if (c < 0 || c >= state.cols || r < 0 || r >= state.rows) return;

    const tile = state.grid[r][c];
    const tool = TOOLS[state.selectedTool];

    if (tool.id === 0) {
      if (tile.terrain !== TERRAIN.FOREST && tile.terrain !== TERRAIN.GRASS) {
        if (!isDrag) addFloatingText(c, r, "Cannot clear here", "#94a3b8");
        return;
      }
      if (tile.fire > 0.35) {
        if (!isDrag) addFloatingText(c, r, "Too hot for crew!", "#f87171");
        return;
      }
      if (state.budget < tool.cost) {
        if (!isDrag) {
          addFloatingText(c, r, "Insufficient Budget", "#fbbf24");
          sound.playAlert();
        }
        return;
      }
      state.budget -= tool.cost;
      tile.terrain = TERRAIN.FIREBREAK;
      tile.fire = 0;
      tile.fuel = 0;
      sound.playBulldoze();
      spawnDirtBurst(c, r);
      addFloatingText(c, r, `-$${tool.cost}`, "#fbbf24");

      if (state.levelIndex === 0 && state.tutorialStepIndex === 0) {
        if (countTerrain(TERRAIN.FIREBREAK) >= 4) showTutorialStep(1);
      }
    } else if (tool.id === 1) {
      if (
        tile.terrain !== TERRAIN.FOREST &&
        tile.terrain !== TERRAIN.GRASS &&
        tile.terrain !== TERRAIN.FIREBREAK
      ) {
        if (!isDrag) addFloatingText(c, r, "Invalid road terrain", "#94a3b8");
        return;
      }
      if (tile.fire > 0.25) {
        if (!isDrag) addFloatingText(c, r, "Route blocked by fire!", "#f87171");
        return;
      }
      if (state.budget < tool.cost) {
        if (!isDrag) {
          addFloatingText(c, r, "Insufficient Budget", "#fbbf24");
          sound.playAlert();
        }
        return;
      }
      state.budget -= tool.cost;
      tile.terrain = TERRAIN.ROAD;
      tile.fire = 0;
      tile.fuel = 0;
      sound.playRoad();
      spawnDirtBurst(c, r, "#cbd5e1");
      addFloatingText(c, r, `-$${tool.cost}`, "#38bdf8");
      recomputeEvacNetwork();
    } else if (tool.id === 2) {
      if (isDrag) return;
      if (tile.terrain !== TERRAIN.FOREST && tile.terrain !== TERRAIN.GRASS) {
        addFloatingText(c, r, "No vegetation to burn", "#94a3b8");
        return;
      }
      if (tile.fire > 0 || tile.wetness > 0.5) {
        addFloatingText(c, r, "Cannot ignite here", "#94a3b8");
        return;
      }
      if (state.budget < tool.cost) {
        addFloatingText(c, r, "Insufficient Budget", "#fbbf24");
        sound.playAlert();
        return;
      }
      state.budget -= tool.cost;
      tile.fire = 0.45;
      tile.backfire = true;
      sound.playBackfire();
      addFloatingText(c, r, "BACKFIRE SET", "#fb923c");
    } else if (tool.id === 3) {
      if (isDrag) return;
      if (state.waterCooldown > 0) {
        addFloatingText(c, r, `Tanker refilling (${state.waterCooldown.toFixed(1)}s)`, "#38bdf8");
        return;
      }
      if (state.budget < tool.cost) {
        addFloatingText(c, r, "Insufficient Budget", "#fbbf24");
        sound.playAlert();
        return;
      }
      state.budget -= tool.cost;
      state.waterCooldown = tool.cooldown;
      sound.playWaterDrop();
      triggerShake(0.25, 4);

      state.aircraft.push({
        targetC: c,
        targetR: r,
        progress: -0.6,
        dropped: false
      });
      addFloatingText(c, r, "AIR DROP INBOUND!", "#22d3ee");
    }

    updateHUD();
  }

  function executeWaterDropImpact(centerC, centerR) {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nc = centerC + dc;
        const nr = centerR + dr;
        if (nc < 0 || nc >= state.cols || nr < 0 || nr >= state.rows) continue;
        const t = state.grid[nr][nc];
        if (t.fire > 0) state.score += 15;
        t.fire = 0;
        t.backfire = false;
        t.wetness = 14.0;

        const px = state.offsetX + (nc + 0.5) * state.tileSize;
        const py = state.offsetY + (nr + 0.5) * state.tileSize;
        for (let i = 0; i < 6; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 25 + Math.random() * 55;
          state.particles.push({
            type: "water",
            x: px, y: py,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            life: 0.55 + Math.random() * 0.25,
            maxLife: 0.8,
            size: 3 + Math.random() * 3
          });
        }
      }
    }
    recomputeEvacNetwork();
  }

  function countTerrain(terrainType) {
    let count = 0;
    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        if (state.grid[r][c].terrain === terrainType) count++;
      }
    }
    return count;
  }

  function updateSimulation(dt) {
    const effectiveDt = dt * state.simSpeed;
    state.elapsed += effectiveDt;
    state.budget += state.incomePerSec * effectiveDt;

    if (state.waterCooldown > 0) state.waterCooldown = Math.max(0, state.waterCooldown - effectiveDt);
    if (state.lightningFlash > 0) state.lightningFlash = Math.max(0, state.lightningFlash - dt * 2.5);

    const lvl = LEVELS[state.levelIndex];
    if (lvl.windShift) {
      state.windShiftTimer -= effectiveDt;
      if (state.windShiftTimer <= 0) {
        state.windShiftTimer = 22 + Math.random() * 10;
        const shift = (Math.random() - 0.5) * 44;
        state.windAngleDeg = Math.max(-65, Math.min(65, state.windAngleDeg + shift));
        state.windSpeed = Math.round(16 + Math.random() * 9);
        if (state.mode === "PLAYING") {
          sound.playAlert();
          setCommanderMood("alert");
          showTransientDispatch("COMMANDER LEO • WIND SHIFT", `Wind shifted to ${formatWindDir(state.windAngleDeg)} at ${state.windSpeed} kt! Reinforce flanks!`);
        }
      }
    }

    if (lvl.lightningInterval > 0 && state.mode === "PLAYING") {
      state.lightningTimer -= effectiveDt;
      if (state.lightningTimer <= 0) {
        state.lightningTimer = lvl.lightningInterval;
        triggerDryLightning();
      }
    }

    const windRad = (state.windAngleDeg * Math.PI) / 180;
    const windX = Math.cos(windRad);
    const windY = Math.sin(windRad);

    let activeFires = 0;
    let unburned = 0;
    let fireNearTown = false;
    const newIgnitions = [];
    const dirs8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        const tile = state.grid[r][c];
        tile.flickerPhase += dt * 9;

        if (tile.wetness > 0) tile.wetness = Math.max(0, tile.wetness - effectiveDt);
        if (tile.terrain === TERRAIN.FOREST || tile.terrain === TERRAIN.GRASS || tile.terrain === TERRAIN.TOWN) unburned++;

        if (tile.fire > 0) {
          activeFires++;
          if (state.towns.some(tw => tw.civilians > 0 && Math.hypot(tw.c - c, tw.r - r) <= 3.5)) {
            fireNearTown = true;
          }

          const growthRate = tile.backfire ? 0.25 : 0.45;
          tile.fire = Math.min(1.0, tile.fire + growthRate * effectiveDt);

          const burnRate =
            tile.terrain === TERRAIN.GRASS ? 0.14 :
            tile.terrain === TERRAIN.TOWN ? 0.08 :
            tile.backfire ? 0.16 : 0.095;

          tile.fuel -= burnRate * effectiveDt;

          if (tile.terrain === TERRAIN.TOWN) {
            const town = state.towns.find(tw => tw.c === c && tw.r === r);
            if (town && town.hp > 0) {
              town.hp -= 12 * effectiveDt;
              if (town.hp <= 0) {
                town.hp = 0;
                state.civiliansLost += town.civilians;
                town.civilians = 0;
                tile.terrain = TERRAIN.SCORCHED;
                tile.fire = 0;
                triggerShake(0.45, 7);
                sound.playAlert();
                setCommanderMood("alert");
                addFloatingText(c, r, `${town.name.toUpperCase()} LOST!`, "#f43f5e");
                recomputeEvacNetwork();
              }
            }
          }

          if (Math.random() < 0.35 * effectiveDt * 18) {
            spawnFireParticle(c, r, windX, windY);
          }

          if (tile.fire > 0.35) {
            for (const [dc, dr] of dirs8) {
              const nc = c + dc;
              const nr = r + dr;
              if (nc < 0 || nc >= state.cols || nr < 0 || nr >= state.rows) continue;
              const target = state.grid[nr][nc];

              if (
                target.fire > 0 ||
                target.wetness > 0.2 ||
                target.terrain === TERRAIN.WATER ||
                target.terrain === TERRAIN.ROCK ||
                target.terrain === TERRAIN.FIREBREAK ||
                target.terrain === TERRAIN.ROAD ||
                target.terrain === TERRAIN.SCORCHED
              ) continue;

              const dist = Math.hypot(dc, dr);
              const dot = (dc / dist) * windX + (dr / dist) * windY;
              const windFactor = 1 + dot * (state.windSpeed / 14);
              const baseProb = target.terrain === TERRAIN.GRASS ? 0.24 : 0.17;
              const backfireMod = tile.backfire ? 0.45 : 1.0;

              const spreadProb = Math.max(0.01, baseProb * windFactor * backfireMod) * effectiveDt;
              if (Math.random() < spreadProb) {
                newIgnitions.push({ c: nc, r: nr, backfire: tile.backfire });
              }
            }

            if (!tile.backfire && state.windSpeed >= 16 && Math.random() < 0.055 * effectiveDt) {
              const jumpC = c + Math.round(windX * 2);
              const jumpR = r + Math.round(windY * 2);
              if (jumpC >= 0 && jumpC < state.cols && jumpR >= 0 && jumpR < state.rows) {
                const jumpTile = state.grid[jumpR][jumpC];
                if (
                  jumpTile.fire === 0 &&
                  jumpTile.wetness <= 0 &&
                  (jumpTile.terrain === TERRAIN.FOREST || jumpTile.terrain === TERRAIN.GRASS)
                ) {
                  newIgnitions.push({ c: jumpC, r: jumpR, backfire: false });
                  spawnEmberArc(c, r, jumpC, jumpR);
                }
              }
            }
          }

          if (tile.fuel <= 0) {
            tile.fuel = 0;
            tile.fire = 0;
            tile.backfire = false;
            if (tile.terrain !== TERRAIN.TOWN) tile.terrain = TERRAIN.SCORCHED;
          }
        }
      }
    }

    newIgnitions.forEach(ig => {
      const t = state.grid[ig.r][ig.c];
      if (t.fire === 0) {
        t.fire = 0.25;
        t.backfire = ig.backfire;
        if (t.terrain === TERRAIN.TOWN) recomputeEvacNetwork();
      }
    });

    state.activeFireCount = activeFires;
    state.unburnedTiles = unburned;

    if (state.mode === "PLAYING") {
      setCommanderMood(fireNearTown ? "alert" : "happy");
    }

    state.towns.forEach(town => {
      if (town.connected && town.civilians > 0 && town.evacPath && town.evacPath.length > 1) {
        town.evacTimer += effectiveDt;
        if (town.evacTimer >= 2.2) {
          town.evacTimer = 0;
          const batch = Math.min(4, town.civilians);
          town.civilians -= batch;
          state.vehicles.push({
            path: [...town.evacPath],
            segmentIndex: 0,
            segmentT: 0,
            passengers: batch,
            speed: 3.4
          });
        }
      }
    });

    for (let i = state.vehicles.length - 1; i >= 0; i--) {
      const v = state.vehicles[i];
      v.segmentT += v.speed * effectiveDt;
      if (v.segmentT >= 1.0) {
        v.segmentT -= 1.0;
        v.segmentIndex++;
        if (v.segmentIndex >= v.path.length - 1) {
          state.civiliansSaved += v.passengers;
          state.score += v.passengers * 50;
          state.budget += 10;
          sound.playEvacSaved();
          const exitNode = v.path[v.path.length - 1];
          addFloatingText(exitNode.c, exitNode.r, `+${v.passengers} SAVED!`, "#34d399");
          state.vehicles.splice(i, 1);
        }
      }
    }

    for (let i = state.aircraft.length - 1; i >= 0; i--) {
      const plane = state.aircraft[i];
      plane.progress += effectiveDt * 1.45;
      if (!plane.dropped && plane.progress >= 0.5) {
        plane.dropped = true;
        executeWaterDropImpact(plane.targetC, plane.targetR);
      }
      if (plane.progress >= 1.6) state.aircraft.splice(i, 1);
    }

    if (state.mode === "PLAYING") {
      const allTownsDone = state.towns.every(t => t.civilians === 0);
      if (state.civiliansLost > state.civiliansTotal * 0.5) {
        endMission(false, "Catastrophic civilian losses exceeded command threshold.");
        return;
      }
      if (state.activeFireCount === 0 && allTownsDone) {
        endMission(true, "Wildfire 100% contained and all surviving civilians evacuated!");
        return;
      }
    }
  }

  function triggerDryLightning() {
    const candidates = [];
    for (let r = 1; r < state.rows - 1; r++) {
      for (let c = 1; c < state.cols - 1; c++) {
        const t = state.grid[r][c];
        if ((t.terrain === TERRAIN.FOREST || t.terrain === TERRAIN.GRASS) && t.fire === 0 && t.wetness <= 0) {
          const nearTown = state.towns.some(tw => Math.hypot(tw.c - c, tw.r - r) < 4);
          if (!nearTown) candidates.push(t);
        }
      }
    }
    if (candidates.length > 0) {
      const strike = candidates[Math.floor(Math.random() * candidates.length)];
      strike.fire = 0.75;
      state.lightningFlash = 1.0;
      triggerShake(0.3, 5);
      sound.playAlert();
      setCommanderMood("alert");
      addFloatingText(strike.c, strike.r, "⚡ LIGHTNING STRIKE!", "#fde047");
      showTransientDispatch("COMMANDER LEO • LIGHTNING", "Dry lightning sparked a new spot fire! Contain it before it spreads!");
    }
  }

  /**
   * =========================================================================
   * 6. PARTICLE & 2D CANVAS RENDERING ENGINE
   * =========================================================================
   */
  function spawnFireParticle(c, r, windX, windY) {
    const px = state.offsetX + (c + 0.2 + Math.random() * 0.6) * state.tileSize;
    const py = state.offsetY + (r + 0.2 + Math.random() * 0.6) * state.tileSize;
    const isEmber = Math.random() < 0.32;
    state.particles.push({
      type: isEmber ? "ember" : "smoke",
      x: px, y: py,
      vx: windX * (18 + Math.random() * 24) + (Math.random() - 0.5) * 10,
      vy: windY * (18 + Math.random() * 24) - (14 + Math.random() * 18),
      life: isEmber ? 0.7 + Math.random() * 0.5 : 1.1 + Math.random() * 0.7,
      maxLife: isEmber ? 1.2 : 1.8,
      size: isEmber ? 2.2 + Math.random() * 2 : 5 + Math.random() * 6
    });
  }

  function spawnDirtBurst(c, r, color = "#b45309") {
    const px = state.offsetX + (c + 0.5) * state.tileSize;
    const py = state.offsetY + (r + 0.5) * state.tileSize;
    for (let i = 0; i < 8; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 20 + Math.random() * 40;
      state.particles.push({
        type: "dirt", color, x: px, y: py,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        life: 0.45, maxLife: 0.45, size: 2.5 + Math.random() * 2
      });
    }
  }

  function spawnEmberArc(c1, r1, c2, r2) {
    const x1 = state.offsetX + (c1 + 0.5) * state.tileSize;
    const y1 = state.offsetY + (r1 + 0.5) * state.tileSize;
    const x2 = state.offsetX + (c2 + 0.5) * state.tileSize;
    const y2 = state.offsetY + (r2 + 0.5) * state.tileSize;
    for (let i = 0; i < 5; i++) {
      state.particles.push({
        type: "ember", x: x1, y: y1,
        vx: (x2 - x1) * 1.6 + (Math.random() - 0.5) * 20,
        vy: (y2 - y1) * 1.6 - 20,
        life: 0.65, maxLife: 0.65, size: 3
      });
    }
  }

  function addFloatingText(c, r, text, color) {
    const px = state.offsetX + (c + 0.5) * state.tileSize;
    const py = state.offsetY + (r + 0.3) * state.tileSize;
    state.floatingTexts.push({ x: px, y: py, text, color, life: 1.35, maxLife: 1.35 });
  }

  function triggerShake(duration, intensity) {
    if (!saveData.settings.screenShake) return;
    state.shakeTime = duration;
    state.shakeIntensity = intensity;
  }

  function updateParticles(dt) {
    if (Math.random() < 0.45) {
      const windRad = (state.windAngleDeg * Math.PI) / 180;
      const speed = 130 + state.windSpeed * 8;
      state.particles.push({
        type: "wind",
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: Math.cos(windRad) * speed,
        vy: Math.sin(windRad) * speed,
        life: 0.75, maxLife: 0.75, size: 18 + state.windSpeed * 0.8
      });
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }

    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.y -= 24 * dt;
      ft.life -= dt;
      if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }

    if (state.shakeTime > 0) state.shakeTime = Math.max(0, state.shakeTime - dt);
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    state.tileSize = Math.max(canvas.width / state.cols, canvas.height / state.rows);
    state.offsetX = (canvas.width - state.cols * state.tileSize) / 2;
    state.offsetY = (canvas.height - state.rows * state.tileSize) / 2;
  }

  function render() {
    const W = canvas.width;
    const H = canvas.height;
    const ts = state.tileSize;

    ctx.fillStyle = "#090d12";
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    if (state.shakeTime > 0) {
      ctx.translate((Math.random() - 0.5) * state.shakeIntensity * 2, (Math.random() - 0.5) * state.shakeIntensity * 2);
    }

    const mapW = state.cols * ts;
    const mapH = state.rows * ts;

    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        drawTileBase(state.grid[r][c], state.offsetX + c * ts, state.offsetY + r * ts, ts + 0.6);
      }
    }

    if (saveData.settings.showGrid) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= state.cols; c++) {
        const gx = state.offsetX + c * ts;
        ctx.moveTo(gx, state.offsetY);
        ctx.lineTo(gx, state.offsetY + mapH);
      }
      for (let r = 0; r <= state.rows; r++) {
        const gy = state.offsetY + r * ts;
        ctx.moveTo(state.offsetX, gy);
        ctx.lineTo(state.offsetX + mapW, gy);
      }
      ctx.stroke();
    }

    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        const tile = state.grid[r][c];
        if (tile.fire > 0) drawTileFire(tile, state.offsetX + c * ts, state.offsetY + r * ts, ts);
      }
    }

    state.exits.forEach(ex => drawExtractionZone(state.offsetX + ex.c * ts, state.offsetY + ex.r * ts, ts));
    state.towns.forEach(town => drawSettlement(town, state.offsetX + town.c * ts, state.offsetY + town.r * ts, ts));

    state.vehicles.forEach(v => {
      const p1 = v.path[v.segmentIndex];
      const p2 = v.path[Math.min(v.path.length - 1, v.segmentIndex + 1)];
      const vc = p1.c + (p2.c - p1.c) * v.segmentT;
      const vr = p1.r + (p2.r - p1.r) * v.segmentT;
      drawEvacVehicle(state.offsetX + (vc + 0.5) * ts, state.offsetY + (vr + 0.5) * ts, ts, p2.c - p1.c, p2.r - p1.r);
    });

    if (state.hoverTile && (state.mode === "PLAYING" || state.mode === "PAUSED")) {
      drawHoverPreview(state.hoverTile.c, state.hoverTile.r, ts);
    }

    drawParticles();
    state.aircraft.forEach(plane => drawAirTanker(plane, ts));

    state.floatingTexts.forEach(ft => {
      const alpha = Math.min(1, ft.life / (ft.maxLife * 0.4));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = "800 11px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "#020617";
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });

    if (state.lightningFlash > 0) {
      ctx.fillStyle = `rgba(254, 249, 195, ${state.lightningFlash * 0.35})`;
      ctx.fillRect(0, 0, W, H);
    }

    if (state.mode === "PAUSED") {
      ctx.strokeStyle = "rgba(251, 146, 60, 0.7)";
      ctx.lineWidth = 4;
      ctx.strokeRect(state.offsetX, state.offsetY, mapW, mapH);
    }

    ctx.restore();
  }

  function drawTileBase(tile, x, y, ts) {
    switch (tile.terrain) {
      case TERRAIN.WATER: {
        ctx.fillStyle = "#0369a1";
        ctx.fillRect(x, y, ts, ts);
        const wave = Math.sin(state.elapsed * 2.5 + tile.c + tile.r) * 0.12;
        ctx.fillStyle = `rgba(56, 189, 248, ${0.22 + wave})`;
        ctx.fillRect(x + ts * 0.15, y + ts * 0.35, ts * 0.7, ts * 0.12);
        break;
      }
      case TERRAIN.ROCK: {
        ctx.fillStyle = "#475569";
        ctx.fillRect(x, y, ts, ts);
        ctx.fillStyle = "#64748b";
        ctx.beginPath();
        ctx.moveTo(x + ts * 0.2, y + ts * 0.8);
        ctx.lineTo(x + ts * 0.5, y + ts * 0.2);
        ctx.lineTo(x + ts * 0.82, y + ts * 0.8);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case TERRAIN.GRASS: {
        ctx.fillStyle = "#365314";
        ctx.fillRect(x, y, ts, ts);
        ctx.fillStyle = "#4d7c0f";
        const ox = ((tile.treeSeed % 5) * 0.12 + 0.15) * ts;
        const oy = (((tile.treeSeed * 3) % 5) * 0.12 + 0.2) * ts;
        ctx.fillRect(x + ox, y + oy, ts * 0.18, ts * 0.14);
        break;
      }
      case TERRAIN.FOREST: {
        ctx.fillStyle = "#143821";
        ctx.fillRect(x, y, ts, ts);
        const cx = x + ts * 0.5;
        const cy = y + ts * 0.52;
        const r = ts * 0.34;
        ctx.fillStyle = "#0f2918";
        ctx.beginPath();
        ctx.arc(cx + 2, cy + 2, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = tile.treeSeed % 2 === 0 ? "#166534" : "#15803d";
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#22c55e";
        ctx.beginPath();
        ctx.arc(cx - r * 0.22, cy - r * 0.22, r * 0.35, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case TERRAIN.FIREBREAK: {
        ctx.fillStyle = "#78350f";
        ctx.fillRect(x, y, ts, ts);
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = Math.max(1.5, ts * 0.06);
        ctx.strokeRect(x + ts * 0.14, y + ts * 0.14, ts * 0.72, ts * 0.72);
        break;
      }
      case TERRAIN.ROAD: {
        ctx.fillStyle = "#334155";
        ctx.fillRect(x, y, ts, ts);
        ctx.fillStyle = tile.connectedToExit ? "#0284c7" : "#64748b";
        ctx.fillRect(x + ts * 0.18, y + ts * 0.18, ts * 0.64, ts * 0.64);
        ctx.fillStyle = tile.connectedToExit ? "#bae6fd" : "#cbd5e1";
        ctx.fillRect(x + ts * 0.44, y + ts * 0.35, ts * 0.12, ts * 0.3);
        break;
      }
      case TERRAIN.SCORCHED: {
        ctx.fillStyle = "#18181b";
        ctx.fillRect(x, y, ts, ts);
        ctx.fillStyle = "#27272a";
        ctx.fillRect(x + ts * 0.25, y + ts * 0.3, ts * 0.2, ts * 0.2);
        break;
      }
      default: {
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(x, y, ts, ts);
      }
    }

    if (tile.wetness > 0) {
      const alpha = Math.min(0.48, (tile.wetness / 14) * 0.48);
      ctx.fillStyle = `rgba(34, 211, 238, ${alpha})`;
      ctx.fillRect(x, y, ts, ts);
    }
  }

  function drawTileFire(tile, x, y, ts) {
    const pulse = 0.85 + Math.sin(tile.flickerPhase) * 0.15;
    const radius = ts * (0.35 + tile.fire * 0.25) * pulse;
    const cx = x + ts * 0.5;
    const cy = y + ts * 0.5;

    const grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.45);
    if (tile.backfire) {
      grad.addColorStop(0, "rgba(251, 146, 60, 0.95)");
      grad.addColorStop(0.6, "rgba(234, 88, 12, 0.55)");
      grad.addColorStop(1, "rgba(234, 88, 12, 0)");
    } else {
      grad.addColorStop(0, "rgba(254, 240, 138, 0.98)");
      grad.addColorStop(0.45, "rgba(249, 115, 22, 0.85)");
      grad.addColorStop(0.8, "rgba(220, 38, 38, 0.45)");
      grad.addColorStop(1, "rgba(220, 38, 38, 0)");
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = tile.backfire ? "#fdba74" : "#fef08a";
    ctx.beginPath();
    ctx.arc(cx, cy - ts * 0.05 * pulse, radius * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawExtractionZone(x, y, ts) {
    ctx.fillStyle = "#065f46";
    ctx.fillRect(x, y, ts, ts);
    ctx.strokeStyle = "#34d399";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x + 2, y + 2, ts - 4, ts - 4);

    ctx.fillStyle = "#ecfdf5";
    ctx.font = `800 ${Math.max(9, Math.floor(ts * 0.26))}px 'JetBrains Mono', monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("EXIT", x + ts * 0.5, y + ts * 0.5);
  }

  function drawSettlement(town, x, y, ts) {
    ctx.fillStyle = town.connected ? "#0369a1" : "#1e293b";
    ctx.fillRect(x, y, ts, ts);

    if (!town.connected && town.civilians > 0) {
      const pulse = 0.5 + 0.5 * Math.sin(state.elapsed * 6);
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.4 + pulse * 0.6})`;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x + 1, y + 1, ts - 2, ts - 2);
    } else if (town.connected) {
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x + 1, y + 1, ts - 2, ts - 2);
    }

    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.moveTo(x + ts * 0.5, y + ts * 0.18);
    ctx.lineTo(x + ts * 0.82, y + ts * 0.48);
    ctx.lineTo(x + ts * 0.18, y + ts * 0.48);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(x + ts * 0.26, y + ts * 0.48, ts * 0.48, ts * 0.34);

    if (town.civilians > 0) {
      const pillW = Math.max(28, ts * 0.85);
      const pillH = 14;
      const px = x + ts * 0.5 - pillW / 2;
      const py = y - pillH - 3;
      ctx.fillStyle = town.connected ? "rgba(2, 132, 199, 0.92)" : "rgba(180, 83, 9, 0.92)";
      ctx.beginPath();
      ctx.roundRect(px, py, pillW, pillH, 4);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 10px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`👥${town.civilians}`, x + ts * 0.5, py + pillH / 2 + 0.5);
    }
  }

  function drawEvacVehicle(vx, vy, ts, dx, dy) {
    ctx.save();
    ctx.translate(vx, vy);
    ctx.rotate(Math.atan2(dy, dx));
    const w = ts * 0.46;
    const h = ts * 0.28;
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 3);
    ctx.fill();

    ctx.fillStyle = Math.sin(state.elapsed * 18) > 0 ? "#fef08a" : "#ffffff";
    ctx.fillRect(-2, -h / 2 + 2, 4, h - 4);
    ctx.restore();
  }

  function drawHoverPreview(c, r, ts) {
    const tool = TOOLS[state.selectedTool];
    const x = state.offsetX + c * ts;
    const y = state.offsetY + r * ts;

    if (tool.id === 3) {
      const startX = state.offsetX + Math.max(0, c - 1) * ts;
      const startY = state.offsetY + Math.max(0, r - 1) * ts;
      const endC = Math.min(state.cols - 1, c + 1);
      const endR = Math.min(state.rows - 1, r + 1);
      const w = (endC - Math.max(0, c - 1) + 1) * ts;
      const h = (endR - Math.max(0, r - 1) + 1) * ts;

      ctx.fillStyle = "rgba(34, 211, 238, 0.22)";
      ctx.fillRect(startX, startY, w, h);
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2;
      ctx.strokeRect(startX, startY, w, h);
    } else {
      const color = tool.id === 0 ? "#fbbf24" : tool.id === 1 ? "#38bdf8" : "#fb923c";
      ctx.fillStyle = color + "33";
      ctx.fillRect(x, y, ts, ts);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, y + 1, ts - 2, ts - 2);
    }
  }

  function drawAirTanker(plane, ts) {
    const targetX = state.offsetX + (plane.targetC + 0.5) * ts;
    const targetY = state.offsetY + (plane.targetR + 0.5) * ts;
    const span = canvas.width * 0.65;
    const px = targetX + (plane.progress - 0.5) * span;
    const py = targetY - (plane.progress - 0.5) * (span * 0.25);

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.24);

    ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
    ctx.beginPath();
    ctx.ellipse(18, 28, 24, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(-24, -4, 48, 8);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-6, -26, 12, 52);
    ctx.fillRect(-22, -11, 6, 22);
    ctx.restore();
  }

  function drawParticles() {
    state.particles.forEach(p => {
      const alpha = Math.max(0, p.life / p.maxLife);
      if (p.type === "smoke") {
        ctx.fillStyle = `rgba(30, 41, 59, ${alpha * 0.45})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1.4 - alpha * 0.4), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "ember") {
        ctx.fillStyle = `rgba(251, 146, 60, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "water") {
        ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "dirt") {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        ctx.globalAlpha = 1;
      } else if (p.type === "wind") {
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.11})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.12, p.y - p.vy * 0.12);
        ctx.stroke();
      }
    });
  }

  /**
   * =========================================================================
   * 7. HUD, MODALS, SETTINGS & NAVIGATION WIRING
   * =========================================================================
   */
  function showHUD(visible) {
    const hud = document.getElementById("hudLayer");
    if (visible) hud.classList.remove("hidden");
    else hud.classList.add("hidden");
  }

  function selectTool(idx, playSound = true) {
    state.selectedTool = idx;
    if (playSound) sound.playUI();
    for (let i = 0; i < 4; i++) {
      const btn = document.getElementById(`toolBtn${i}`);
      if (i === idx) btn.classList.add("tool-active");
      else btn.classList.remove("tool-active");
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  function formatWindDir(deg) {
    if (deg < -35) return "NE";
    if (deg < -10) return "ENE";
    if (deg <= 10) return "E";
    if (deg <= 35) return "ESE";
    return "SE";
  }

  function updateHUD() {
    const lvl = LEVELS[state.levelIndex];
    document.getElementById("hudLevelBadge").textContent = lvl.code;
    document.getElementById("hudLevelName").textContent = lvl.name;

    const containPct = state.activeFireCount === 0
      ? 100
      : Math.max(0, Math.min(99, Math.round(100 - state.activeFireCount * 2.8)));
    document.getElementById("hudContainBar").style.width = `${containPct}%`;
    document.getElementById("hudContainText").textContent = `${containPct}%`;

    document.getElementById("hudBudget").textContent = `$${Math.floor(state.budget)}`;
    document.getElementById("hudIncome").textContent = `+$${state.incomePerSec}/s`;

    document.getElementById("hudEvacSaved").textContent = state.civiliansSaved;
    document.getElementById("hudEvacTotal").textContent = state.civiliansTotal;

    const lostBadge = document.getElementById("hudLostBadge");
    if (state.civiliansLost > 0) {
      lostBadge.classList.remove("hidden");
      lostBadge.textContent = `${state.civiliansLost} Lost`;
    } else {
      lostBadge.classList.add("hidden");
    }

    document.getElementById("hudWindArrow").style.transform = `rotate(${state.windAngleDeg + 90}deg)`;
    document.getElementById("hudWindText").textContent = `${formatWindDir(state.windAngleDeg)} ${state.windSpeed} kt`;

    document.getElementById("hudTimer").textContent = formatTime(state.elapsed);
    document.getElementById("hudScore").textContent = state.score.toLocaleString();

    const cdOverlay = document.getElementById("waterCooldownOverlay");
    if (state.waterCooldown > 0) {
      cdOverlay.classList.remove("hidden");
      cdOverlay.textContent = `${state.waterCooldown.toFixed(1)}s`;
    } else {
      cdOverlay.classList.add("hidden");
    }
  }

  function showTutorialStep(stepIdx) {
    const lvl = LEVELS[state.levelIndex];
    if (!lvl.tutorialSteps || !lvl.tutorialSteps[stepIdx]) return;
    state.tutorialStepIndex = stepIdx;
    const step = lvl.tutorialSteps[stepIdx];
    document.getElementById("dispatchTag").textContent = step.tag;
    document.getElementById("dispatchStep").textContent = lvl.tutorialSteps.length > 1 ? `(${stepIdx + 1}/${lvl.tutorialSteps.length})` : "";
    document.getElementById("dispatchText").textContent = step.text;
    document.getElementById("dispatchBanner").classList.remove("hidden");
  }

  function showTransientDispatch(tag, text) {
    document.getElementById("dispatchTag").textContent = tag;
    document.getElementById("dispatchStep").textContent = "";
    document.getElementById("dispatchText").textContent = text;
    document.getElementById("dispatchBanner").classList.remove("hidden");
  }

  function endMission(victory, summaryText) {
    state.mode = "DEBRIEF";
    sound.updateFireIntensity(0, false);

    const forestPct = Math.round((state.unburnedTiles / state.totalBurnableTiles) * 100);
    const forestBonus = forestPct * 10;
    const budgetBonus = Math.floor(state.budget);
    const finalScore = victory ? state.score + forestBonus + budgetBonus : state.score;

    let starsEarned = 0;
    if (victory) {
      sound.playVictory();
      starsEarned = 1;
      if (state.civiliansLost === 0) starsEarned++;
      if (forestPct >= 65 && state.elapsed <= LEVELS[state.levelIndex].parTime) starsEarned++;

      if (state.levelIndex + 1 < LEVELS.length) {
        saveData.unlockedLevel = Math.max(saveData.unlockedLevel, state.levelIndex + 1);
      }
      saveData.stars[state.levelIndex] = Math.max(saveData.stars[state.levelIndex] || 0, starsEarned);
      saveData.bestScores[state.levelIndex] = Math.max(saveData.bestScores[state.levelIndex] || 0, finalScore);
      saveData.totalSaved += state.civiliansSaved;

      saveData.achievements["first_contain"] = true;
      if (state.civiliansLost === 0) saveData.achievements["zero_loss"] = true;
      if (forestPct >= 75) saveData.achievements["forest_keeper"] = true;
      if (state.elapsed <= LEVELS[state.levelIndex].parTime) saveData.achievements["speed_demon"] = true;
      if (starsEarned >= 3) saveData.achievements["all_stars"] = true;

      persistSave();
    } else {
      sound.playDefeat();
    }

    const badge = document.getElementById("debriefStatusBadge");
    badge.textContent = victory ? "OPERATION SUCCESSFUL" : "CONTAINMENT BREACHED";
    badge.className = victory
      ? "inline-block px-3 py-1 rounded-full text-xs font-mono-tech font-bold uppercase tracking-wider mb-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
      : "inline-block px-3 py-1 rounded-full text-xs font-mono-tech font-bold uppercase tracking-wider mb-2 bg-rose-500/20 text-rose-300 border border-rose-500/40";

    document.getElementById("debriefTitle").textContent = victory ? "Wildfire Contained!" : "Command Overwhelmed";
    document.getElementById("debriefSubtitle").textContent = summaryText;

    const starsEl = document.getElementById("debriefStars");
    starsEl.innerHTML = [1, 2, 3]
      .map(s => `<span class="${s <= starsEarned ? "opacity-100 scale-110" : "opacity-20 grayscale"}">⭐</span>`)
      .join("");

    document.getElementById("debriefCivilians").textContent = `${state.civiliansSaved} / ${state.civiliansTotal} (+${state.civiliansSaved * 50})`;
    document.getElementById("debriefForest").textContent = `${forestPct}% (+${victory ? forestBonus : 0})`;
    document.getElementById("debriefBudget").textContent = `$${budgetBonus} (+${victory ? budgetBonus : 0})`;
    document.getElementById("debriefTime").textContent = formatTime(state.elapsed);
    document.getElementById("debriefTotalScore").textContent = finalScore.toLocaleString();

    const nextBtn = document.getElementById("btnDebriefNext");
    if (victory && state.levelIndex + 1 < LEVELS.length) {
      nextBtn.textContent = "Next Op →";
      nextBtn.onclick = () => {
        document.getElementById("debriefModal").classList.add("hidden");
        initScenario(state.levelIndex + 1, false);
      };
    } else {
      nextBtn.textContent = "Operations";
      nextBtn.onclick = () => {
        document.getElementById("debriefModal").classList.add("hidden");
        openLevelSelect();
      };
    }

    document.getElementById("debriefModal").classList.remove("hidden");
  }

  function openLevelSelect() {
    const container = document.getElementById("levelCardsContainer");
    container.innerHTML = "";
    LEVELS.forEach((lvl, idx) => {
      const unlocked = idx <= saveData.unlockedLevel;
      const stars = saveData.stars[idx] || 0;
      const best = saveData.bestScores[idx] || 0;

      const card = document.createElement("div");
      card.className = `p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        unlocked
          ? "bg-slate-900/90 border-slate-700 hover:border-orange-500/60"
          : "bg-slate-900/40 border-slate-800 opacity-60"
      }`;

      card.innerHTML = `
        <div>
          <div class="flex items-center gap-2">
            <span class="font-mono-tech text-xs font-bold px-2 py-0.5 rounded bg-orange-500/20 text-orange-400">${lvl.code}</span>
            <span class="font-mono-tech text-[10px] text-slate-400">${lvl.difficulty}</span>
          </div>
          <h3 class="text-base font-extrabold text-white mt-1">${lvl.name}</h3>
          <p class="text-xs text-slate-400">${lvl.subtitle}</p>
        </div>
        <div class="flex items-center justify-between sm:justify-end gap-4">
          <div class="text-right font-mono-tech">
            <div class="text-sm">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</div>
            <div class="text-[11px] text-slate-400">Best: ${best.toLocaleString()}</div>
          </div>
          <button ${unlocked ? "" : "disabled"} data-start-lvl="${idx}" class="tactical-btn px-4 py-2.5 rounded-xl font-bold text-xs ${
            unlocked
              ? "bg-orange-500 hover:bg-orange-400 text-slate-950"
              : "bg-slate-800 text-slate-500 cursor-not-allowed"
          }">
            ${unlocked ? "DEPLOY" : "LOCKED"}
          </button>
        </div>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll("[data-start-lvl]").forEach(btn => {
      btn.addEventListener("click", () => {
        sound.init();
        sound.playUI();
        const idx = parseInt(btn.getAttribute("data-start-lvl"), 10);
        document.getElementById("levelSelectModal").classList.add("hidden");
        document.getElementById("mainMenuOverlay").classList.add("hidden");
        initScenario(idx, false);
      });
    });

    document.getElementById("levelSelectModal").classList.remove("hidden");
  }

  function openAchievements() {
    const list = document.getElementById("achievementsList");
    list.innerHTML = "";
    ACHIEVEMENTS_DEF.forEach(ach => {
      const unlocked = !!saveData.achievements[ach.id];
      const row = document.createElement("div");
      row.className = `p-3.5 rounded-2xl border flex items-center gap-3 ${
        unlocked
          ? "bg-amber-500/10 border-amber-500/40"
          : "bg-slate-900/70 border-slate-800 opacity-55"
      }`;
      row.innerHTML = `
        <div class="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-xl shrink-0">
          ${unlocked ? ach.icon : "🔒"}
        </div>
        <div class="flex-1">
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-bold text-white">${ach.title}</h4>
            <span class="font-mono-tech text-[10px] font-bold ${unlocked ? "text-amber-400" : "text-slate-500"}">
              ${unlocked ? "EARNED" : "LOCKED"}
            </span>
          </div>
          <p class="text-xs text-slate-300 mt-0.5">${ach.desc}</p>
        </div>
      `;
      list.appendChild(row);
    });
    document.getElementById("achievementsModal").classList.remove("hidden");
  }

  function togglePause() {
    if (state.mode === "PLAYING") {
      state.mode = "PAUSED";
      document.getElementById("pauseIcon").textContent = "▶";
      document.getElementById("pauseLabel").textContent = "RESUME";
      document.getElementById("btnPauseSim").classList.add("bg-orange-500/20", "text-orange-300", "border-orange-500/50");
    } else if (state.mode === "PAUSED") {
      state.mode = "PLAYING";
      document.getElementById("pauseIcon").textContent = "⏸";
      document.getElementById("pauseLabel").textContent = "PLAN";
      document.getElementById("btnPauseSim").classList.remove("bg-orange-500/20", "text-orange-300", "border-orange-500/50");
    }
    sound.playUI();
  }

  function updateSpeedButtons() {
    const b1 = document.getElementById("btnSpeed1x");
    const b2 = document.getElementById("btnSpeed2x");
    if (state.simSpeed === 1) {
      b1.className = "tactical-btn px-2.5 py-2 rounded-xl bg-orange-500/20 text-orange-300 border border-orange-500/50 font-mono-tech text-xs font-extrabold";
      b2.className = "tactical-btn px-2.5 py-2 rounded-xl bg-slate-800/95 hover:bg-slate-700 text-slate-300 border border-slate-700 font-mono-tech text-xs font-extrabold";
    } else {
      b2.className = "tactical-btn px-2.5 py-2 rounded-xl bg-orange-500/20 text-orange-300 border border-orange-500/50 font-mono-tech text-xs font-extrabold";
      b1.className = "tactical-btn px-2.5 py-2 rounded-xl bg-slate-800/95 hover:bg-slate-700 text-slate-300 border border-slate-700 font-mono-tech text-xs font-extrabold";
    }
  }

  function returnToMainMenu() {
    sound.playUI();
    document.getElementById("pauseMenuModal").classList.add("hidden");
    document.getElementById("debriefModal").classList.add("hidden");
    showHUD(false);
    state.mode = "MENU";
    updateCommanderProfileUI();
    initScenario(1, true);
    document.getElementById("mainMenuOverlay").classList.remove("hidden");
  }

  /**
   * =========================================================================
   * 8. INPUT HANDLERS & NAVIGATION BINDINGS
   * =========================================================================
   */
  function screenToTile(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const c = Math.floor((x - state.offsetX) / state.tileSize);
    const r = Math.floor((y - state.offsetY) / state.tileSize);
    if (c < 0 || c >= state.cols || r < 0 || r >= state.rows) return null;
    return { c, r };
  }

  function updateInspector(tileCoord) {
    const inspector = document.getElementById("tileInspector");
    if (!tileCoord) {
      inspector.textContent = "Click or drag on map terrain to deploy Firebreaks, Evac Routes, Backfires & Air Drops";
      return;
    }
    const t = state.grid[tileCoord.r][tileCoord.c];
    const names = {
      [TERRAIN.WATER]: "Alpine Water (Fireproof)",
      [TERRAIN.ROCK]: "Granite Ridge (Fireproof)",
      [TERRAIN.GRASS]: "Dry Brush (Fast Spread)",
      [TERRAIN.FOREST]: "Pine Canopy (High Fuel)",
      [TERRAIN.FIREBREAK]: "Cleared Firebreak Trench",
      [TERRAIN.ROAD]: t.connectedToExit ? "Active Evacuation Corridor" : "Unlinked Dirt Road",
      [TERRAIN.TOWN]: "Civilian Settlement",
      [TERRAIN.EXIT]: "Highway Safe Extraction Zone",
      [TERRAIN.SCORCHED]: "Scorched Earth (Burned Out)"
    };
    const status = t.fire > 0
      ? ` • 🔥 BURNING (${Math.round(t.fire * 100)}%)`
      : t.wetness > 0
        ? ` • 💧 RETARDANT (${t.wetness.toFixed(1)}s)`
        : "";
    inspector.textContent = `[${tileCoord.c},${tileCoord.r}] ${names[t.terrain]}${status}`;
  }

  canvas.addEventListener("pointerdown", e => {
    if (state.mode !== "PLAYING" && state.mode !== "PAUSED") return;
    sound.init();
    const tile = screenToTile(e.clientX, e.clientY);
    state.hoverTile = tile;
    updateInspector(tile);
    if (tile) {
      state.isDragging = true;
      state.lastDragKey = `${tile.c},${tile.r}`;
      applyToolAt(tile.c, tile.r, false);
    }
  });

  canvas.addEventListener("pointermove", e => {
    const tile = screenToTile(e.clientX, e.clientY);
    state.hoverTile = tile;
    updateInspector(tile);
    if (state.isDragging && tile) {
      const key = `${tile.c},${tile.r}`;
      if (key !== state.lastDragKey) {
        state.lastDragKey = key;
        applyToolAt(tile.c, tile.r, true);
      }
    }
  });

  window.addEventListener("pointerup", () => {
    state.isDragging = false;
    state.lastDragKey = "";
  });

  window.addEventListener("keydown", e => {
    if (e.code === "Space") {
      if (state.mode === "PLAYING" || state.mode === "PAUSED") {
        e.preventDefault();
        togglePause();
      }
    } else if (e.key === "1") selectTool(0);
    else if (e.key === "2") selectTool(1);
    else if (e.key === "3") selectTool(2);
    else if (e.key === "4") selectTool(3);
    else if (e.code === "Escape") {
      if (state.mode === "PLAYING" || state.mode === "PAUSED") {
        state.mode = "PAUSED";
        document.getElementById("pauseMenuModal").classList.remove("hidden");
      }
    }
  });

  // Main Menu & Navigation Buttons
  document.getElementById("btnMenuPlay").addEventListener("click", () => {
    sound.init();
    sound.playUI();
    document.getElementById("mainMenuOverlay").classList.add("hidden");
    initScenario(saveData.unlockedLevel, false);
  });

  document.getElementById("btnMenuLevels").addEventListener("click", () => {
    sound.init();
    sound.playUI();
    openLevelSelect();
  });

  document.getElementById("btnMenuScoreboard").addEventListener("click", openScoreboardModal);
  document.getElementById("navMenuScores").addEventListener("click", openScoreboardModal);
  document.getElementById("btnLoginScoreboard").addEventListener("click", openScoreboardModal);
  document.getElementById("btnTopScoreboard").addEventListener("click", openScoreboardModal);
  document.getElementById("btnHudScoreboard").addEventListener("click", openScoreboardModal);
  document.getElementById("btnPauseScoreboard").addEventListener("click", openScoreboardModal);
  document.getElementById("btnDebriefScoreboard").addEventListener("click", openScoreboardModal);

  document.getElementById("btnMenuAchievements").addEventListener("click", () => {
    sound.init();
    sound.playUI();
    openAchievements();
  });

  const openGuide = () => {
    sound.init();
    sound.playUI();
    document.getElementById("guideModal").classList.remove("hidden");
  };
  document.getElementById("navMenuManual").addEventListener("click", openGuide);
  document.getElementById("btnTopGuide").addEventListener("click", openGuide);

  const openSettings = () => {
    sound.init();
    sound.playUI();
    document.getElementById("settingsModal").classList.remove("hidden");
  };
  document.getElementById("btnMenuSettings").addEventListener("click", openSettings);
  document.getElementById("navMenuSettings").addEventListener("click", openSettings);
  document.getElementById("btnTopSoundSettings").addEventListener("click", openSettings);
  document.getElementById("btnLoginSoundSettings").addEventListener("click", openSettings);
  document.getElementById("btnPauseSettings").addEventListener("click", openSettings);

  document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      sound.playUI();
      const target = btn.getAttribute("data-close-modal");
      document.getElementById(target).classList.add("hidden");
    });
  });

  for (let i = 0; i < 4; i++) {
    document.getElementById(`toolBtn${i}`).addEventListener("click", () => selectTool(i));
  }

  document.getElementById("btnHudBackMenu").addEventListener("click", returnToMainMenu);
  document.getElementById("btnPauseQuit").addEventListener("click", returnToMainMenu);

  document.getElementById("btnPauseSim").addEventListener("click", togglePause);
  document.getElementById("btnSpeed1x").addEventListener("click", () => {
    state.simSpeed = 1;
    updateSpeedButtons();
    sound.playUI();
  });
  document.getElementById("btnSpeed2x").addEventListener("click", () => {
    state.simSpeed = 2;
    updateSpeedButtons();
    sound.playUI();
  });

  document.getElementById("btnRestartLevel").addEventListener("click", () => {
    sound.playUI();
    initScenario(state.levelIndex, false);
  });

  document.getElementById("btnOpenPauseMenu").addEventListener("click", () => {
    sound.playUI();
    state.mode = "PAUSED";
    document.getElementById("pauseMenuModal").classList.remove("hidden");
  });

  document.getElementById("btnResumeGame").addEventListener("click", () => {
    sound.playUI();
    document.getElementById("pauseMenuModal").classList.add("hidden");
    state.mode = "PLAYING";
  });

  document.getElementById("btnPauseRestart").addEventListener("click", () => {
    sound.playUI();
    document.getElementById("pauseMenuModal").classList.add("hidden");
    initScenario(state.levelIndex, false);
  });

  document.getElementById("btnDismissDispatch").addEventListener("click", () => {
    sound.playUI();
    document.getElementById("dispatchBanner").classList.add("hidden");
  });

  document.getElementById("btnDebriefRetry").addEventListener("click", () => {
    sound.playUI();
    document.getElementById("debriefModal").classList.add("hidden");
    initScenario(state.levelIndex, false);
  });

  // Sound & Settings Controls
  const masterAudioBtn = document.getElementById("toggleMasterAudioBtn");
  const sfxSlider = document.getElementById("sfxVolSlider");
  const musicSlider = document.getElementById("musicVolSlider");
  const gridBtn = document.getElementById("toggleGridBtn");
  const shakeBtn = document.getElementById("toggleShakeBtn");

  function syncSettingsToAudioAndUI() {
    sound.masterEnabled = saveData.settings.masterAudio !== false;
    sound.sfxVol = (saveData.settings.sfxVol ?? 80) / 100;
    sound.musicVol = (saveData.settings.musicVol ?? 55) / 100;

    sfxSlider.value = saveData.settings.sfxVol ?? 80;
    musicSlider.value = saveData.settings.musicVol ?? 55;
    document.getElementById("sfxVolLabel").textContent = `${sfxSlider.value}%`;
    document.getElementById("musicVolLabel").textContent = `${musicSlider.value}%`;

    masterAudioBtn.textContent = sound.masterEnabled ? "SOUND ON" : "MUTED";
    masterAudioBtn.className = sound.masterEnabled
      ? "px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono-tech text-xs font-extrabold"
      : "px-3.5 py-1.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono-tech text-xs font-extrabold";

    gridBtn.textContent = saveData.settings.showGrid ? "ENABLED" : "DISABLED";
    gridBtn.className = saveData.settings.showGrid
      ? "px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono-tech text-xs font-extrabold"
      : "px-3 py-1.5 rounded-xl bg-slate-800 text-slate-400 border border-slate-700 font-mono-tech text-xs font-extrabold";

    shakeBtn.textContent = saveData.settings.screenShake ? "ENABLED" : "DISABLED";
    shakeBtn.className = saveData.settings.screenShake
      ? "px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono-tech text-xs font-extrabold"
      : "px-3 py-1.5 rounded-xl bg-slate-800 text-slate-400 border border-slate-700 font-mono-tech text-xs font-extrabold";
  }
  syncSettingsToAudioAndUI();

  masterAudioBtn.addEventListener("click", () => {
    sound.init();
    saveData.settings.masterAudio = !saveData.settings.masterAudio;
    syncSettingsToAudioAndUI();
    persistSave();
    if (sound.masterEnabled) sound.playUI();
  });

  sfxSlider.addEventListener("input", e => {
    sound.init();
    saveData.settings.sfxVol = parseInt(e.target.value, 10);
    syncSettingsToAudioAndUI();
    persistSave();
  });

  musicSlider.addEventListener("input", e => {
    sound.init();
    saveData.settings.musicVol = parseInt(e.target.value, 10);
    syncSettingsToAudioAndUI();
    persistSave();
  });

  document.getElementById("btnTestSound").addEventListener("click", () => {
    sound.init();
    sound.playEvacSaved();
  });

  gridBtn.addEventListener("click", () => {
    saveData.settings.showGrid = !saveData.settings.showGrid;
    syncSettingsToAudioAndUI();
    persistSave();
    sound.playUI();
  });

  shakeBtn.addEventListener("click", () => {
    saveData.settings.screenShake = !saveData.settings.screenShake;
    syncSettingsToAudioAndUI();
    persistSave();
    sound.playUI();
  });

  document.getElementById("btnResetSave").addEventListener("click", () => {
    resetProgressState();
    persistSave();
    sound.playAlert();
  });

  // Login Gate Handlers
  let authMode = "SIGNIN";

  function setAuthFeedback(message, isError = true) {
    const box = document.getElementById("authFeedbackBox");
    if (!message) {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden");
    box.textContent = message;
    box.className = isError
      ? "mb-3 px-3.5 py-2.5 rounded-xl text-xs font-medium border bg-rose-500/15 border-rose-500/40 text-rose-300"
      : "mb-3 px-3.5 py-2.5 rounded-xl text-xs font-medium border bg-emerald-500/15 border-emerald-500/40 text-emerald-300";
  }

  function switchAuthTab(mode) {
    authMode = mode;
    setAuthFeedback(null);
    sound.playUI();
    const tSign = document.getElementById("tabSignIn");
    const tReg = document.getElementById("tabRegister");
    const extra = document.getElementById("registerExtraFields");
    const label = document.getElementById("btnAuthSubmitLabel");

    if (mode === "SIGNIN") {
      tSign.className = "py-2 rounded-lg bg-orange-500 text-slate-950 font-extrabold transition";
      tReg.className = "py-2 rounded-lg text-slate-300 hover:text-white transition";
      extra.classList.add("hidden");
      label.textContent = "AUTHORIZE & ENTER COMMAND";
    } else {
      tReg.className = "py-2 rounded-lg bg-orange-500 text-slate-950 font-extrabold transition";
      tSign.className = "py-2 rounded-lg text-slate-300 hover:text-white transition";
      extra.classList.remove("hidden");
      label.textContent = "COMMISSION COMMANDER PROFILE";
    }
  }

  document.getElementById("tabSignIn").addEventListener("click", () => switchAuthTab("SIGNIN"));
  document.getElementById("tabRegister").addEventListener("click", () => switchAuthTab("REGISTER"));

  function enterMainMenuAfterAuth() {
    updateCommanderProfileUI();
    document.getElementById("loginGateOverlay").classList.add("hidden");
    document.getElementById("mainMenuOverlay").classList.remove("hidden");
    sound.playEvacSaved();
  }

  document.getElementById("btnQuickDemo").addEventListener("click", () => {
    sound.init();
    resetProgressState();
    currentCommander = {
      callsign: "Leo-Vance",
      badgeId: "USFS-DEMO-01",
      division: document.getElementById("inputDivision").value,
      passcode: "",
      isGuest: true
    };
    updateCommanderProfileUI();
    document.getElementById("loginGateOverlay").classList.add("hidden");
    initScenario(0, false);
    sound.playEvacSaved();
  });

  document.getElementById("btnQuickGuest").addEventListener("click", () => {
    sound.init();
    resetProgressState();
    currentCommander = {
      callsign: `Commander-${Math.floor(100 + Math.random() * 899)}`,
      badgeId: "GUEST-PASS",
      division: document.getElementById("inputDivision").value,
      passcode: "",
      isGuest: true
    };
    enterMainMenuAfterAuth();
  });

  document.getElementById("authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    sound.init();

    const callsign = document.getElementById("inputCallsign").value.trim();
    const division = document.getElementById("inputDivision").value;
    const passcode = document.getElementById("inputPasscode").value.trim();

    if (callsign.length < 3) {
      setAuthFeedback("Commander Callsign must be at least 3 characters.");
      sound.playAlert();
      return;
    }
    if (passcode.length < 4) {
      setAuthFeedback("Security Passcode must be at least 4 characters.");
      sound.playAlert();
      return;
    }

    const key = sanitizeCallsignKey(callsign);
    const submitBtn = document.getElementById("btnAuthSubmit");
    submitBtn.disabled = true;

    try {
      if (authMode === "REGISTER") {
        const badgeId = document.getElementById("inputBadgeId").value.trim() || `USFS-${Math.floor(100 + Math.random() * 899)}`;
        const existingCloud = await loadCommanderFromCloud(key);
        if (existingCloud || sessionCommanders.has(key)) {
          setAuthFeedback("Callsign already commissioned. Switch to Commander Sign In.");
          sound.playAlert();
          submitBtn.disabled = false;
          return;
        }

        resetProgressState();
        currentCommander = { callsign, badgeId, division, passcode, isGuest: false };
        await saveCommanderToCloud();
        enterMainMenuAfterAuth();
      } else {
        let record = sessionCommanders.get(key) || (await loadCommanderFromCloud(key));
        if (!record) {
          setAuthFeedback("Callsign not found in Registry. Click 'New Commission' to register.");
          sound.playAlert();
          submitBtn.disabled = false;
          return;
        }
        if (record.passcode !== passcode) {
          setAuthFeedback("Invalid Security Passcode for this Commander Callsign.");
          sound.playAlert();
          submitBtn.disabled = false;
          return;
        }

        resetProgressState();
        currentCommander = {
          callsign: record.callsign,
          badgeId: record.badgeId || "USFS-CMD",
          division: record.division || division,
          passcode: record.passcode,
          isGuest: false
        };
        applyLoadedProgress(record.progress);
        enterMainMenuAfterAuth();
      }
    } finally {
      submitBtn.disabled = false;
    }
  });

  document.getElementById("btnLogoutCommander").addEventListener("click", () => {
    sound.playUI();
    document.getElementById("mainMenuOverlay").classList.add("hidden");
    document.getElementById("inputPasscode").value = "";
    setAuthFeedback("Signed out. Enter credentials or launch Quick Demo.", false);
    document.getElementById("loginGateOverlay").classList.remove("hidden");
  });

  window.addEventListener("resize", resizeCanvas);

  /**
   * =========================================================================
   * 9. MAIN 60 FPS ANIMATION & SIMULATION LOOP
   * =========================================================================
   */
  let lastFrameTime = performance.now();
  let hudSyncAccum = 0;

  function gameLoop(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (state.mode === "PLAYING" || state.mode === "MENU") {
      updateSimulation(dt);
      if (state.mode === "MENU" && state.activeFireCount === 0) {
        initScenario(1, true);
      }
    }

    updateParticles(dt);
    render();

    hudSyncAccum += dt;
    if (hudSyncAccum >= 0.12) {
      hudSyncAccum = 0;
      if (state.mode === "PLAYING" || state.mode === "PAUSED") {
        updateHUD();
      }
      sound.updateFireIntensity(
        state.activeFireCount / state.totalBurnableTiles,
        state.mode === "PLAYING"
      );
    }

    requestAnimationFrame(gameLoop);
  }

  window.onload = () => {
    populateVectorIcons();
    renderCommanderAvatars("happy");
    initFirebaseServices();
    updateCommanderProfileUI();
    initScenario(1, true);
    requestAnimationFrame(gameLoop);
  };
})();