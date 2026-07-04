const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreP1El = document.getElementById("scoreP1");
const scoreP2El = document.getElementById("scoreP2");
const livesP1El = document.getElementById("livesP1");
const livesP2El = document.getElementById("livesP2");
const powerEl = document.getElementById("powerStatus");
const restartButton = document.getElementById("restartButton");
const pauseButton = document.getElementById("pauseButton");
const quickRestartButton = document.getElementById("quickRestartButton");
const languageButton = document.getElementById("languageButton");
const expandButton = document.getElementById("expandButton");
const messageEl = document.getElementById("message");
const gameShell = document.querySelector(".game-shell");
const playArea = document.querySelector(".play-area");
const modeButtons = document.querySelectorAll(".mode-button");

const keys = new Set();
const trashTypes = ["bottle", "bag", "can", "cloth", "straw", "netTrash"];
const trashScores = {
  bottle: 1,
  bag: 1,
  can: 2,
  cloth: 2,
  straw: 1,
  netTrash: 3,
};
const trashLabels = {
  en: {
    bottle: "Plastic Bottle",
    bag: "Plastic Bag",
    can: "Can",
    cloth: "Cloth",
    straw: "Straw",
    netTrash: "Fishing Net"
  },
  th: {
    bottle: "ขวดพลาสติก",
    bag: "ถุงพลาสติก",
    can: "กระป๋อง",
    cloth: "ผ้า",
    straw: "หลอดพลาสติก",
    netTrash: "แหอวน"
  }
};
const fishColors = ["#ff9f43", "#f76f8e", "#ffd166", "#5dd39e", "#7bdff2", "#b388ff"];
const oceanFacts = {
  en: [
    "Plastic bottles can take hundreds of years to break down in the ocean.",
    "Sea animals can mistake plastic bags for food.",
    "Cleaning carefully helps protect marine habitats.",
    "Small trash can become microplastic and enter the food chain."
  ],
  th: [
    "ขวดพลาสติกอาจใช้เวลาย่อยสลายหลายร้อยปีในทะเล",
    "ถุงพลาสติกในทะเลอาจทำให้สัตว์น้ำเข้าใจผิดว่าเป็นอาหาร",
    "การเก็บขยะโดยไม่รบกวนสัตว์น้ำช่วยรักษาระบบนิเวศได้ดีกว่า",
    "ขยะชิ้นเล็ก ๆ สามารถแตกตัวเป็นไมโครพลาสติกและปนเปื้อนห่วงโซ่อาหาร"
  ]
};
const uiText = {
  en: {
    scoreLabel: "Score",
    healthLabel: "Health",
    powerLabel: "Power-up",
    startTitle: "Ready to rescue the ocean?",
    startText: "Choose a mode, then help the otters clean the ocean.",
    startButton: "Start Game",
    modeSolo: "1 Player",
    modeDuo: "2 Players",
    modeBot: "Play vs Bot",
    restartButton: "Restart Game",
    quickRestart: "Restart",
    expand: "Expand",
    showRules: "Rules",
    pause: "Pause",
    resume: "Resume",
    paused: "Paused",
    pauseHelp: "Tap Resume to keep cleaning the ocean.",
    noTrash: "No trash collected yet",
    pieces: "pcs",
    missionSummary: "Mission Summary",
    thanks: "Thank you for helping the ocean.",
    totalScore: "Total Score",
    trashCollected: "Trash Collected",
    maxCombo: "Best Combo",
    totalTrash: "Total Trash",
    fact: "Ocean fact",
    victoryTitle: "Ocean Restored!",
    victoryLine: "You saved the Blue Planet.",
    victoryThanks: "The ocean is clean again because of you.",
    victoryFact: "Ocean fact",
    completeFloat: "Ocean Restored!",
    cleanFloat: "Blue Planet saved!",
    cleanStage: ["Cloudy", "Clearer", "Coral Waking", "Life Returns", "Clean"],
    oceanLabel: "Ocean",
    trashHud: "Trash",
    gameOverReason: "A shark drained all your health.",
    combo: "Combo",
    shieldReady: "Shield",
    netReady: "Net",
    seconds: "s",
    emptyPower: "-",
    guideTrashTitle: "Collect Trash",
    guideTrashText: "Gain score and build combos.",
    guideOxygenTitle: "Oxygen",
    guideOxygenText: "Restore health up to 5 hearts.",
    guideShieldTitle: "Shield",
    guideShieldText: "Blocks one fish or shark hit.",
    guideNetTitle: "Net",
    guideNetText: "Pulls trash toward the otter.",
    guideOceanTitle: "Clean Ocean",
    guideOceanText: "The sea improves every 30 pieces.",
    guideMissionTitle: "Mission",
    guideMissionText: "Collect 120 pieces to win.",
    guideWhaleTitle: "Whale Gifts",
    guideWhaleText: "A big smiling whale drops power-ups.",
    guideFishTitle: "Fish Hit",
    guideFishText: "Lose 1 heart.",
    guideJumpTitle: "Double Jump",
    guideJumpText: "P1: W, P2: up arrow.",
    guideSharkTitle: "Shark Hit",
    guideSharkText: "Lose 2 hearts."
  },
  th: {
    scoreLabel: "คะแนน",
    healthLabel: "พลังชีวิต",
    powerLabel: "ไอเท็ม",
    startTitle: "พร้อมช่วยทะเลหรือยัง?",
    startText: "เลือกโหมด แล้วช่วยนากเก็บขยะในทะเล",
    startButton: "เริ่มเกม",
    modeSolo: "1 คน",
    modeDuo: "2 คน",
    modeBot: "เล่นกับบอท",
    restartButton: "เริ่มใหม่",
    quickRestart: "เริ่มใหม่",
    expand: "ขยาย",
    showRules: "ดูกฎ",
    pause: "พัก",
    resume: "เล่นต่อ",
    paused: "พักเกม",
    pauseHelp: "กด เล่นต่อ เพื่อกลับไปเก็บขยะ",
    noTrash: "ยังไม่ได้เก็บขยะ",
    pieces: "ชิ้น",
    missionSummary: "สรุปภารกิจ",
    thanks: "ขอบคุณที่ช่วยทะเลนะ",
    totalScore: "คะแนนรวม",
    trashCollected: "เก็บขยะได้",
    maxCombo: "คอมโบสูงสุด",
    totalTrash: "ขยะรวม",
    fact: "ความรู้",
    victoryTitle: "ทะเลกลับมาสดใสแล้ว!",
    victoryLine: "คุณช่วย Blue Planet สำเร็จ",
    victoryThanks: "ทะเลสะอาดขึ้นเพราะคุณ",
    victoryFact: "ความรู้",
    completeFloat: "ภารกิจสำเร็จ!",
    cleanFloat: "ทะเลสะอาดแล้ว!",
    cleanStage: ["ขุ่น", "ใสขึ้น", "ปลาเพิ่ม", "ปะการังสดใส", "สะอาด"],
    oceanLabel: "ทะเล",
    trashHud: "ขยะ",
    gameOverReason: "โดนฉลามจนหัวใจหมด",
    combo: "คอมโบ",
    shieldReady: "โล่พร้อม",
    netReady: "ตาข่าย",
    seconds: "วิ",
    emptyPower: "-",
    guideTrashTitle: "เก็บขยะ",
    guideTrashText: "ได้คะแนนและต่อคอมโบ",
    guideOxygenTitle: "ถังออกซิเจน",
    guideOxygenText: "เพิ่มหัวใจได้สูงสุด 5 ดวง",
    guideShieldTitle: "โล่ป้องกัน",
    guideShieldText: "กันปลา/ฉลามได้ 1 ครั้ง",
    guideNetTitle: "ตาข่าย",
    guideNetText: "ดูดขยะเข้าหานาก",
    guideOceanTitle: "ทะเลสะอาด",
    guideOceanText: "สะอาดขึ้นทุก 30 ชิ้น",
    guideMissionTitle: "ภารกิจ",
    guideMissionText: "เก็บครบ 120 ชิ้นเพื่อชนะ",
    guideWhaleTitle: "ปลาวาฬแจกไอเท็ม",
    guideWhaleText: "ปลาวาฬยิ้มจะมาแจกไอเท็ม",
    guideFishTitle: "ชนปลา",
    guideFishText: "หัวใจลด 1 ดวง",
    guideJumpTitle: "กระโดด 2 ครั้ง",
    guideJumpText: "P1: W, P2: ลูกศรขึ้น",
    guideSharkTitle: "ชนฉลาม",
    guideSharkText: "หัวใจลด 2 ดวง"
  }
};
const floorY = canvas.height - 92;

const diver = {
  x: canvas.width / 2 - 34,
  y: floorY,
  width: 68,
  height: 64,
  speed: 420,
  velocityY: 0,
  jumpPower: 660,
  gravity: 1500,
  jumpCount: 0,
  maxJumps: 2,
  facing: 1,
  playerId: 1,
  score: 0,
  lives: 5,
  combo: 0,
  maxCombo: 0,
  hasShield: false,
  netTime: 0,
  tint: {
    fur: "#7b5035",
    dark: "#5f3b24",
    ear: "#8e5f3d",
    face: "#a16a45",
    muzzle: "#f2d2ae",
    belly: "rgba(242, 210, 174, 0.82)"
  },
  accessory: "",
  trashCounts: null
};

const playerTwo = {
  x: canvas.width / 2 + 44,
  y: floorY,
  width: 68,
  height: 64,
  speed: 420,
  velocityY: 0,
  jumpPower: 660,
  gravity: 1500,
  jumpCount: 0,
  maxJumps: 2,
  facing: -1,
  playerId: 2,
  score: 0,
  lives: 5,
  combo: 0,
  maxCombo: 0,
  hasShield: false,
  netTime: 0,
  tint: {
    fur: "#b9855d",
    dark: "#7b5238",
    ear: "#c49570",
    face: "#c99367",
    muzzle: "#ffe2c4",
    belly: "rgba(255, 226, 196, 0.86)"
  },
  accessory: "bow",
  trashCounts: null
};

const players = [diver, playerTwo];

let score = 0;
let trashCollected = 0;
let combo = 0;
let lives = 5;
let running = false;
let paused = false;
let lastTime = 0;
let spawnTimer = 0;
let fishTimer = 0;
let sharkTimer = 0;
let squidTimer = 0;
let difficultyTimer = 0;
let spawnInterval = 820;
let fishInterval = 2400;
let sharkInterval = 7200;
let fallingItems = [];
let fish = [];
let sharks = [];
let squids = [];
let bubbles = [];
let bloodParticles = [];
let shakeTime = 0;
let shakeStrength = 0;
let hasShield = false;
let netTime = 0;
let oceanCleaned = false;
let cleanLevel = 0;
let cleanFlashTime = 0;
let cleanSparkles = [];
let floatingTexts = [];
let backgroundFish = [];
let jellyfish = [];
let seahorses = [];
let whale = null;
let whaleTimer = 18000;
let whaleDropDone = false;
let whaleGiftTimer = 0;
let whaleGiftCount = 0;
let inkTime = 0;
let inkDrops = [];
let missionCompletePending = false;
let missionCompleteTimer = 0;
let missionWon = false;
let lastPointerJumpTime = 0;
let trashCounts = createTrashCounts();
let currentLanguage = "en";
let audioContext = null;
let gameMode = "solo";
let rescuePromptShown = false;
let expandedView = false;

function t(key) {
  return uiText[currentLanguage][key];
}

function currentTrashLabel(type) {
  return trashLabels[currentLanguage][type] || trashLabels.en[type] || type;
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (uiText[language][key]) element.textContent = uiText[language][key];
  });
  updatePlayerStatLabels();
  updateModeButtons();
  languageButton.textContent = language === "en" ? "TH" : "EN";
  quickRestartButton.textContent = t("quickRestart");
  updateExpandButton();
  updateHud();
  if (!running && !missionWon && !missionCompletePending) showStartMessage();
}

function updatePlayerStatLabels() {
  document.querySelector(".player-stat.p1 span").textContent = "P1 " + t("scoreLabel");
  document.querySelectorAll(".player-stat.p1 span")[1].textContent = "P1 " + t("healthLabel");
  document.querySelector(".player-stat.p2 span").textContent = "P2 " + t("scoreLabel");
  document.querySelectorAll(".player-stat.p2 span")[1].textContent = "P2 " + t("healthLabel");
}

function updateModeButtons() {
  const labels = { solo: t("modeSolo"), duo: t("modeDuo"), bot: t("modeBot") };
  modeButtons.forEach((button) => {
    button.textContent = labels[button.dataset.mode];
    button.classList.toggle("active", button.dataset.mode === gameMode);
  });
}

function updateModeClass() {
  document.body.classList.toggle("solo-mode", gameMode === "solo");
}

function updateExpandButton() {
  document.body.classList.toggle("expanded-game", expandedView);
  document.body.classList.toggle("true-fullscreen", Boolean(document.fullscreenElement));
  expandButton.textContent = expandedView ? t("showRules") : t("expand");
  expandButton.setAttribute("aria-pressed", expandedView ? "true" : "false");
}

async function enterExpandedView(useFullscreen = false) {
  expandedView = true;
  updateExpandButton();
  if (useFullscreen && !document.fullscreenElement && gameShell.requestFullscreen) {
    try {
      await gameShell.requestFullscreen();
    } catch (error) {
      // Browser may block fullscreen outside a trusted click; expanded page mode still works.
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function exitExpandedView() {
  expandedView = false;
  if (document.fullscreenElement && document.exitFullscreen) {
    try {
      await document.exitFullscreen();
    } catch (error) {
      // Keep the normal page-mode collapse even if fullscreen exit is interrupted.
    }
  }
  updateExpandButton();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleExpandedView() {
  if (expandedView) {
    exitExpandedView();
  } else {
    enterExpandedView(true);
  }
}

function setGameMode(mode) {
  if (running) return;
  gameMode = mode;
  updateModeClass();
  updateModeButtons();
  updateHud();
  showStartMessage();
}

function isPlayerActive(player) {
  return player.playerId === 1 || gameMode !== "solo";
}

function activePlayers() {
  return players.filter(isPlayerActive);
}

function showStartMessage() {
  messageEl.classList.remove("result-message");
  messageEl.querySelector("h2").textContent = t("startTitle");
  messageEl.querySelector("p").textContent = getStartDescription();
  restartButton.textContent = t("startButton");
  updateModeButtons();
  messageEl.classList.remove("hidden");
}

function getStartDescription() {
  if (currentLanguage === "th") {
    if (gameMode === "solo") return "เล่นคนเดียว: ใช้ A/W/D ช่วยนากเก็บขยะให้ครบ 120 ชิ้น";
    if (gameMode === "bot") return "เล่นกับบอท: คุณใช้ A/W/D แข่งกับนากติดโบว์ที่บอทควบคุม";
    return "เล่น 2 คน: P1 ใช้ A/W/D ส่วน P2 ใช้ปุ่มลูกศร ใครคะแนนมากกว่าชนะ";
  }
  if (gameMode === "solo") return "1 Player: use A/W/D to help the otter collect 120 pieces of trash.";
  if (gameMode === "bot") return "Play vs Bot: you use A/W/D and race against the bow otter.";
  return "2 Players: P1 uses A/W/D. P2 uses arrow keys. Highest score wins.";
}

function togglePause() {
  if (!running) return;
  paused = !paused;
  pauseButton.textContent = paused ? t("resume") : t("pause");
}

function drawPauseOverlay() {
  ctx.save();
  ctx.fillStyle = "rgba(3, 35, 49, 0.28)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
  ctx.strokeStyle = "rgba(5, 38, 52, 0.8)";
  ctx.lineWidth = 5;
  ctx.font = "800 44px Segoe UI, Tahoma, sans-serif";
  ctx.textAlign = "center";
  ctx.strokeText(t("paused"), canvas.width / 2, canvas.height / 2);
  ctx.fillText(t("paused"), canvas.width / 2, canvas.height / 2);
  ctx.font = "600 20px Segoe UI, Tahoma, sans-serif";
  ctx.fillText(t("pauseHelp"), canvas.width / 2, canvas.height / 2 + 38);
  ctx.restore();
}

function resetGame() {
  ensureAudio();
  enterExpandedView(true);
  score = 0;
  trashCollected = 0;
  combo = 0;
  lives = 5;
  running = true;
  paused = false;
  lastTime = performance.now();
  spawnTimer = 0;
  fishTimer = 900;
  sharkTimer = 4200;
  squidTimer = 6200;
  difficultyTimer = 0;
  spawnInterval = 820;
  fishInterval = 2400;
  sharkInterval = 7200;
  fallingItems = [];
  fish = [];
  sharks = [];
  squids = [];
  bloodParticles = [];
  bubbles = createBubbles();
  shakeTime = 0;
  shakeStrength = 0;
  hasShield = false;
  netTime = 0;
  oceanCleaned = false;
  cleanLevel = 0;
  cleanFlashTime = 0;
  cleanSparkles = [];
  floatingTexts = [];
  backgroundFish = createBackgroundFish();
  jellyfish = createJellyfish();
  seahorses = createSeahorses();
  whale = null;
  whaleTimer = 14000 + Math.random() * 9000;
  whaleDropDone = false;
  whaleGiftTimer = 0;
  whaleGiftCount = 0;
  inkTime = 0;
  inkDrops = [];
  missionCompletePending = false;
  missionCompleteTimer = 0;
  missionWon = false;
  trashCounts = createTrashCounts();
  players.forEach((player, index) => {
    player.x = canvas.width / 2 - player.width / 2 + (gameMode === "solo" ? 0 : (index === 0 ? -62 : 62));
    player.y = floorY;
    player.velocityY = 0;
    player.jumpCount = 0;
    player.facing = index === 0 ? 1 : -1;
    player.score = 0;
    player.lives = 5;
    player.combo = 0;
    player.maxCombo = 0;
    player.hasShield = false;
    player.netTime = 0;
    player.healOrbitTime = 0;
    player.invulnerableTime = 0;
    player.reviveWingsTime = 0;
    player.trashCounts = createTrashCounts();
  });
  rescuePromptShown = false;
  updateHud();
  restartButton.textContent = t("restartButton");
  quickRestartButton.textContent = t("quickRestart");
  pauseButton.textContent = t("pause");
  pauseButton.disabled = false;
  hideMessage();
  requestAnimationFrame(gameLoop);
}

function returnToModeSelect() {
  running = false;
  paused = false;
  keys.clear();
  pauseButton.disabled = true;
  pauseButton.textContent = t("pause");
  missionCompletePending = false;
  missionWon = false;
  inkTime = 0;
  inkDrops = [];
  quickRestartButton.textContent = t("quickRestart");
  showStartMessage();
}

function createTrashCounts() {
  return Object.fromEntries(trashTypes.map((type) => [type, 0]));
}

function formatTrashSummary() {
  const parts = trashTypes
    .filter((type) => trashCounts[type] > 0)
    .map((type) => currentTrashLabel(type) + " " + trashCounts[type] + " " + t("pieces"));
  return parts.length ? parts.join(", ") : t("noTrash");
}

function formatTrashSummaryList() {
  const parts = trashTypes
    .filter((type) => trashCounts[type] > 0)
    .map((type) => '<span class="trash-pill">' + currentTrashLabel(type) + '<strong>' + trashCounts[type] + '</strong></span>');
  if (!parts.length) return '<span class="trash-summary compact">' + t("noTrash") + '</span>';
  return '<span class="trash-summary"><span class="trash-badges">' + parts.join("") + '</span></span>';
}

function formatResultCards() {
  const cards = activePlayers().map((player) => (
    '<span class="player-result p' + player.playerId + '">' +
      '<strong>P' + player.playerId + '</strong>' +
      '<span>' + t("scoreLabel") + ': ' + player.score + '</span>' +
      '<span>' + t("trashCollected") + ': ' + Object.values(player.trashCounts || {}).reduce((sum, value) => sum + value, 0) + ' ' + t("pieces") + '</span>' +
      '<span>' + t("maxCombo") + ': x' + Math.max(1, player.maxCombo) + '</span>' +
    '</span>'
  ));
  return '<span class="result-grid">' + cards.join("") + '</span>';
}

function getOutcomeTitle(restored = false) {
  if (restored) return t("victoryTitle");
  const contenders = activePlayers();
  if (contenders.length === 1) return currentLanguage === "en" ? "Game Over" : "จบเกม";
  if (contenders[0].score === contenders[1].score) return currentLanguage === "en" ? "Tie Game!" : "เสมอกัน!";
  const winner = contenders[0].score > contenders[1].score ? contenders[0] : contenders[1];
  return currentLanguage === "en" ? "P" + winner.playerId + " Wins!" : "P" + winner.playerId + " ชนะ!";
}

function getWinnerText() {
  const contenders = activePlayers();
  if (contenders.length === 1) return currentLanguage === "en" ? "Solo rescue complete!" : "ช่วยทะเลสำเร็จ!";
  if (contenders[0].score === contenders[1].score) return currentLanguage === "en" ? "It is a tie!" : "เสมอกัน!";
  const winner = contenders[0].score > contenders[1].score ? contenders[0] : contenders[1];
  return currentLanguage === "en" ? "Winner: P" + winner.playerId : "ผู้ชนะ: P" + winner.playerId;
}

function getCleanStage() {
  return Math.min(4, Math.floor(trashCollected / 30));
}

function getCleanPercent() {
  return Math.min(100, Math.floor((trashCollected / 120) * 100));
}
function updateHud() {
  updateModeClass();
  score = activePlayers().reduce((total, player) => total + player.score, 0);
  scoreP1El.textContent = players[0].score;
  scoreP2El.textContent = players[1].score;
  livesP1El.textContent = players[0].lives > 0 ? "♥ ".repeat(players[0].lives).trim() : "0";
  livesP2El.textContent = players[1].lives > 0 ? "♥ ".repeat(players[1].lives).trim() : "0";
  scoreP2El.closest(".player-stat").style.display = gameMode === "solo" ? "none" : "";
  livesP2El.closest(".player-stat").style.display = gameMode === "solo" ? "none" : "";
  livesP1El.setAttribute("aria-label", "P1 " + t("healthLabel") + " " + players[0].lives);
  livesP2El.setAttribute("aria-label", "P2 " + t("healthLabel") + " " + players[1].lives);
  const powerLines = activePlayers().map((player) => {
    const powers = [];
    if (player.combo >= 2) powers.push(t("combo") + " x" + player.combo);
    if (player.hasShield) powers.push(t("shieldReady"));
    if (player.netTime > 0) powers.push(t("netReady") + " " + Math.ceil(player.netTime) + t("seconds"));
    const label = gameMode === "solo" ? "" : "P" + player.playerId + " ";
    return label + (powers.length ? powers.join(" | ") : t("emptyPower"));
  });
  powerEl.innerHTML = powerLines.join("<br>");
}

function showMessage(title, text) {
  messageEl.classList.remove("result-message");
  messageEl.querySelector("h2").textContent = title;
  messageEl.querySelector("p").textContent = text;
  messageEl.classList.remove("hidden");
}

function showEndMessage(reason, fact) {
  messageEl.classList.add("result-message");
  messageEl.querySelector("h2").textContent = getOutcomeTitle(false);
  messageEl.querySelector("p").innerHTML =
    '<span class="result-panel">' +
      '<span class="result-line">' + reason + '</span>' +
      '<span class="result-line winner-line">' + getWinnerText() + '</span>' +
      formatResultCards() +
      '<span class="result-thanks">' + t("thanks") + '</span>' +
      '<span class="result-total">' + t("totalTrash") + ' <strong>' + trashCollected + '</strong> ' + t("pieces") + '</span>' +
      formatTrashSummaryList() +
      '<span class="result-fact">' + t("fact") + ': ' + fact + '</span>' +
    '</span>';
  messageEl.classList.remove("hidden");
}

function ensureAudio() {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === "suspended") audioContext.resume();
}

function playTone(frequency, duration, type = "sine", volume = 0.08, slideTo = frequency) {
  if (!audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(slideTo, audioContext.currentTime + duration);
  gain.gain.setValueAtTime(0.001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(volume, audioContext.currentTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function playSound(kind) {
  ensureAudio();
  if (kind === "collect") {
    playTone(520, 0.09, "sine", 0.06, 780);
    setTimeout(() => playTone(780, 0.08, "triangle", 0.045, 980), 55);
  } else if (kind === "hit") {
    playTone(180, 0.16, "sawtooth", 0.08, 90);
  } else if (kind === "fishHit") {
    playTone(260, 0.11, "square", 0.055, 170);
    setTimeout(() => playTone(190, 0.08, "triangle", 0.04, 150), 70);
  } else if (kind === "whale") {
    playTone(330, 0.18, "sine", 0.05, 440);
    setTimeout(() => playTone(494, 0.18, "sine", 0.05, 660), 110);
    setTimeout(() => playTone(740, 0.22, "triangle", 0.045, 880), 230);
  } else if (kind === "whaleCall") {
    playTone(180, 0.7, "sine", 0.13, 310);
    setTimeout(() => playTone(360, 0.55, "triangle", 0.08, 220), 130);
    setTimeout(() => playTone(260, 0.72, "sine", 0.11, 150), 360);
    setTimeout(() => playTone(130, 0.55, "sine", 0.09, 210), 780);
  } else if (kind === "ink") {
    playTone(130, 0.12, "square", 0.06, 80);
    setTimeout(() => playTone(90, 0.18, "sawtooth", 0.04, 60), 80);
  } else if (kind === "power") {
    playTone(420, 0.1, "triangle", 0.055, 620);
    setTimeout(() => playTone(620, 0.11, "triangle", 0.05, 920), 70);
  } else if (kind === "win") {
    [523, 659, 784, 1046].forEach((note, index) => {
      setTimeout(() => playTone(note, 0.16, "triangle", 0.06, note * 1.04), index * 110);
    });
  }
}

function hideMessage() {
  messageEl.classList.add("hidden");
}

function gameLoop(now) {
  if (!running) return;

  const delta = Math.min((now - lastTime) / 1000, 0.035);
  lastTime = now;

  if (!paused) update(delta);
  draw();
  if (paused) drawPauseOverlay();
  requestAnimationFrame(gameLoop);
}

function performJump(player = diver) {
  if (!running || paused) return;
  if (player.lives <= 0) return;
  if (player.jumpCount >= player.maxJumps) return;
  player.velocityY = -player.jumpPower;
  player.jumpCount += 1;
  burstJumpBubble(player.x + player.width / 2, player.y + player.height);
}

function burstJumpBubble(x, y) {
  for (let index = 0; index < 4; index += 1) {
    bubbles.push({
      x: x + (Math.random() - 0.5) * 34,
      y: y + Math.random() * 8,
      radius: 2 + Math.random() * 4,
      speed: 42 + Math.random() * 42,
      alpha: 0.32 + Math.random() * 0.35,
    });
  }
}

function handlePointerJump() {
  const now = performance.now();
  if (now - lastPointerJumpTime < 320) performJump(diver);
  lastPointerJumpTime = now;
}

function update(delta) {
  updatePlayerStatus(delta);
  const p1Direction = gameMode === "solo"
    ? ((keys.has("d") || keys.has("ArrowRight") ? 1 : 0) - (keys.has("a") || keys.has("ArrowLeft") ? 1 : 0))
    : ((keys.has("d") ? 1 : 0) - (keys.has("a") ? 1 : 0));
  updatePlayerMovement(diver, p1Direction, delta);
  if (gameMode === "duo") {
    updatePlayerMovement(playerTwo, (keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0), delta);
  } else if (gameMode === "bot") {
    updateBotPlayer(delta);
  }

  spawnTimer += delta * 1000;
  fishTimer += delta * 1000;
  sharkTimer += delta * 1000;
  squidTimer += delta * 1000;
  difficultyTimer += delta;

  if (spawnTimer >= spawnInterval) {
    spawnTimer = 0;
    spawnItem();
  }

  if (fishTimer >= fishInterval) {
    fishTimer = 0;
    spawnFish();
  }

  if (sharkTimer >= sharkInterval) {
    sharkTimer = 0;
    spawnShark();
  }

  if (squidTimer >= 7800) {
    squidTimer = 0;
    spawnSquid();
  }

  if (difficultyTimer > 8) {
    difficultyTimer = 0;
    spawnInterval = Math.max(430, spawnInterval - 45);
    fishInterval = Math.max(1700, fishInterval - 35);
    sharkInterval = Math.max(5200, sharkInterval - 140);
  }

  limitBubbles();
  updateBubbles(delta);
  updateCleanStageLife();
  updateBackgroundLife(delta);
  updateWhale(delta);
  updateFallingItems(delta);
  updateFish(delta);
  updateSquids(delta);
  updateSharks(delta);
  updatePowerups(delta);
  updateMissionComplete(delta);
  updateCleanEffect(delta);
  updateFloatingTexts(delta);
  updateBlood(delta);
  updateInk(delta);
  updateShake(delta);
}

function updatePlayerStatus(delta) {
  activePlayers().forEach((player) => {
    player.healOrbitTime = Math.max(0, (player.healOrbitTime || 0) - delta);
    player.invulnerableTime = Math.max(0, (player.invulnerableTime || 0) - delta);
    player.reviveWingsTime = Math.max(0, (player.reviveWingsTime || 0) - delta);
  });
}

function updatePlayerMovement(player, direction, delta) {
  if (player.lives <= 0) direction = 0;
  if (direction !== 0) player.facing = direction;
  player.x += direction * player.speed * delta;
  player.x = clamp(player.x, 14, canvas.width - player.width - 14);

  player.velocityY += player.gravity * delta;
  player.y += player.velocityY * delta;
  if (player.y > floorY) {
    player.y = floorY;
    player.velocityY = 0;
    player.jumpCount = 0;
  }
}

function updateBotPlayer(delta) {
  const dangerMove = getBotDangerMove();
  if (dangerMove) {
    if (dangerMove.jump) performJump(playerTwo);
    updatePlayerMovement(playerTwo, dangerMove.direction, delta);
    return;
  }
  const target = findBotTarget();
  let direction = 0;
  if (target) {
    const targetX = target.x + target.width / 2;
    const playerX = playerTwo.x + playerTwo.width / 2;
    if (Math.abs(targetX - playerX) > 14) direction = targetX > playerX ? 1 : -1;
    const targetY = target.y + target.height / 2;
    if (targetY < playerTwo.y + 8 && Math.abs(targetX - playerX) < 95 && playerTwo.jumpCount < playerTwo.maxJumps) {
      performJump(playerTwo);
    }
  }
  updatePlayerMovement(playerTwo, direction, delta);
}

function getBotDangerMove() {
  if (playerTwo.lives <= 0) return null;
  const px = playerTwo.x + playerTwo.width / 2;
  const py = playerTwo.y + playerTwo.height / 2;
  const threats = [...sharks, ...fish, ...squids]
    .map((threat) => {
      const tx = threat.x + threat.width / 2;
      const ty = threat.y + threat.height / 2;
      const dx = tx - px;
      const dy = ty - py;
      const comingFromLeft = threat.direction > 0 && dx < 120 && dx > -95;
      const comingFromRight = threat.direction < 0 && dx > -120 && dx < 95;
      const nearY = Math.abs(dy) < (threat.type === "shark" ? 82 : 62);
      const danger = (comingFromLeft || comingFromRight) && nearY;
      return { threat, dx, dy, danger, weight: (threat.type === "shark" ? 3 : threat.type === "squid" ? 2 : 1) / Math.max(35, Math.abs(dx)) };
    })
    .filter((entry) => entry.danger)
    .sort((a, b) => b.weight - a.weight);
  if (!threats.length) return null;
  const nearest = threats[0];
  let direction = nearest.dx > 0 ? -1 : 1;
  if (px < 90) direction = 1;
  if (px > canvas.width - 90) direction = -1;
  const jump = playerTwo.jumpCount < playerTwo.maxJumps && nearest.dy > -50 && Math.abs(nearest.dx) < 95;
  return { direction, jump };
}

function findBotTarget() {
  const goodItems = fallingItems.filter((item) => trashTypes.includes(item.type) || item.type === "oxygen" || item.type === "shield" || item.type === "net" || item.type === "wings");
  goodItems.sort((a, b) => {
    return getBotItemScore(b) - getBotItemScore(a);
  });
  return goodItems[0] || null;
}

function getBotItemScore(item) {
  const px = playerTwo.x + playerTwo.width / 2;
  const ix = item.x + item.width / 2;
  const distance = Math.abs(ix - px) + Math.abs(item.y - playerTwo.y) * 0.25;
  let priority = trashTypes.includes(item.type) ? (trashScores[item.type] || 1) : 2.5;
  if (item.type === "oxygen") priority = playerTwo.lives <= 2 ? 7 : 3;
  if (item.type === "shield") priority = playerTwo.hasShield ? 1.5 : 5;
  if (item.type === "net") priority = playerTwo.netTime > 0 ? 2 : 4;
  if (item.type === "wings") priority = 12;
  if (item.y > canvas.height - 90) priority -= 1.5;
  return priority * 120 - distance;
}

function limitBubbles() {
  if (bubbles.length > 30) bubbles.splice(0, bubbles.length - 30);
}
function updateBubbles(delta) {
  bubbles.forEach((bubble) => {
    bubble.y -= bubble.speed * delta;
    if (bubble.y < -20) {
      bubble.y = canvas.height + Math.random() * 120;
      bubble.x = Math.random() * canvas.width;
    }
  });
}

function updateCleanStageLife() {
  const stage = getCleanStage();
  const targetFish = stage >= 3 ? 34 : stage >= 2 ? 24 : 18;
  while (backgroundFish.length < targetFish) {
    const direction = Math.random() > 0.5 ? 1 : -1;
    const fishShadow = { direction };
    resetBackgroundFish(fishShadow, direction > 0 ? -80 : canvas.width + 80, direction);
    fishShadow.alpha = stage >= 3 ? 0.24 + Math.random() * 0.18 : fishShadow.alpha;
    backgroundFish.push(fishShadow);
  }
}
function updateBackgroundLife(delta) {
  backgroundFish.forEach((fishShadow) => {
    fishShadow.x += fishShadow.direction * fishShadow.speed * delta;
    fishShadow.wobble += delta * fishShadow.waveSpeed;
    fishShadow.y = fishShadow.baseY + Math.sin(fishShadow.wobble) * fishShadow.waveHeight;
    if (fishShadow.direction > 0 && fishShadow.x > canvas.width + 90) resetBackgroundFish(fishShadow, -90, 1);
    if (fishShadow.direction < 0 && fishShadow.x < -90) resetBackgroundFish(fishShadow, canvas.width + 90, -1);
  });

  jellyfish.forEach((jelly) => {
    jelly.y += Math.sin(jelly.wobble) * 6 * delta - jelly.floatSpeed * delta;
    jelly.x += Math.sin(jelly.wobble * 0.7) * 10 * delta;
    jelly.wobble += delta * jelly.waveSpeed;
    if (jelly.y < 80) {
      jelly.y = canvas.height - 55 - Math.random() * 70;
      jelly.x = 70 + Math.random() * (canvas.width - 140);
    }
  });

  seahorses.forEach((horse) => {
    horse.wobble += delta * horse.waveSpeed;
    horse.y = horse.baseY + Math.sin(horse.wobble) * 8;
  });
}

function updateWhale(delta) {
  if (!whale) {
    whaleTimer -= delta * 1000;
    if (whaleTimer <= 0) spawnWhale();
    return;
  }

  whale.x += whale.direction * whale.speed * delta;
  whale.wobble += delta * 1.5;
  whale.y = whale.baseY + Math.sin(whale.wobble) * 8;

  const whaleIsEntering = whale.direction > 0 ? whale.x + whale.width > 60 : whale.x < canvas.width - 60;
  if (!whale.entranceCallPlayed && whaleIsEntering) {
    whale.entranceCallPlayed = true;
    playSound("whaleCall");
  }

  const reachedDropPoint = whale.direction > 0 ? whale.x > canvas.width * 0.22 : whale.x < canvas.width * 0.78;
  if (reachedDropPoint && whaleGiftCount < 6) {
    whaleGiftTimer -= delta * 1000;
    if (whaleGiftTimer <= 0) {
      whaleGiftTimer = 620;
      whaleGiftCount += 1;
      whaleDropDone = true;
      spawnWhaleGift(whale.x + whale.width / 2 + (Math.random() - 0.5) * 130, whale.y + whale.height * 0.72);
      burstShield(whale.x + whale.width / 2, whale.y + whale.height * 0.35, 10);
      playSound("whale");
      if (whaleGiftCount === 1) addFloatingText("ของขวัญจากวาฬ!", whale.x + whale.width / 2, whale.y + 18, "#d7fbff");
    }
  }

  if ((whale.direction > 0 && whale.x > canvas.width + 240) || (whale.direction < 0 && whale.x < -300)) {
    whale = null;
    whaleTimer = 26000 + Math.random() * 18000;
    whaleDropDone = false;
    whaleGiftTimer = 0;
    whaleGiftCount = 0;
  }
}

function spawnWhale() {
  const fromLeft = Math.random() > 0.5;
  whale = {
    x: fromLeft ? -260 : canvas.width + 260,
    y: 34,
    baseY: 34 + Math.random() * 20,
    width: 360,
    height: 132,
    direction: fromLeft ? 1 : -1,
    speed: 52 + Math.random() * 16,
    wobble: Math.random() * Math.PI,
    entranceCallPlayed: false,
  };
  whaleDropDone = false;
  whaleGiftTimer = 0;
  whaleGiftCount = 0;
  playSound("whaleCall");
  addFloatingText(currentLanguage === "en" ? "Whale incoming!" : "ปลาวาฬมาแล้ว!", canvas.width / 2, 92, "#d7fbff");
}


function spawnWhaleGift(x, y) {
  const gifts = ["oxygen", "shield", "net"];
  const type = gifts[Math.floor(Math.random() * gifts.length)];
  const size = type === "oxygen" ? 48 : type === "shield" ? 50 : 52;
  fallingItems.push({
    type,
    x: clamp(x - size / 2, 20, canvas.width - size - 20),
    y,
    width: size,
    height: size,
    speed: 95,
    drift: 16,
    phase: Math.random() * 100,
    rotation: 0,
    spin: 0.6,
  });
}

function updateFallingItems(delta) {
  fallingItems.forEach((item) => {
    if (item.ttl !== undefined) item.ttl -= delta;
    item.y += item.speed * delta;
    item.x += Math.sin((item.y + item.phase) * 0.025) * item.drift * delta;
    item.rotation += item.spin * delta;
  });

  for (let index = fallingItems.length - 1; index >= 0; index -= 1) {
    const item = fallingItems[index];
    if (item.ttl !== undefined && item.ttl <= 0) {
      fallingItems.splice(index, 1);
      continue;
    }
    const catcher = activePlayers().find((player) => player.lives > 0 && collides(item, player));
    if (catcher) {
      fallingItems.splice(index, 1);
      handleCatch(item, catcher);
      continue;
    }
    if (item.y > canvas.height + 80) fallingItems.splice(index, 1);
  }
}

function updateFish(delta) {
  fish.forEach((smallFish) => {
    smallFish.x += smallFish.direction * smallFish.speed * delta;
    smallFish.wobble += delta * smallFish.waveSpeed;
    smallFish.y = smallFish.baseY + Math.sin(smallFish.wobble) * smallFish.waveHeight;
    smallFish.rotation = Math.cos(smallFish.wobble) * 0.08;
  });

  for (let index = fish.length - 1; index >= 0; index -= 1) {
    const smallFish = fish[index];
    const hitPlayer = activePlayers().find((player) => player.lives > 0 && collides(smallFish, player));
    if (hitPlayer) {
      fish.splice(index, 1);
      handleFishHit(hitPlayer);
      continue;
    }
    if (smallFish.direction > 0 && smallFish.x > canvas.width + 90) fish.splice(index, 1);
    if (smallFish.direction < 0 && smallFish.x < -110) fish.splice(index, 1);
  }
}

function updateSquids(delta) {
  squids.forEach((squid) => {
    squid.x += squid.direction * squid.speed * delta;
    squid.wobble += delta * squid.waveSpeed;
    squid.y = squid.baseY + Math.sin(squid.wobble) * squid.waveHeight;
    squid.rotation = Math.cos(squid.wobble) * 0.12;
  });

  for (let index = squids.length - 1; index >= 0; index -= 1) {
    const squid = squids[index];
    const hitPlayer = activePlayers().find((player) => player.lives > 0 && collides(squid, player));
    if (hitPlayer) {
      squids.splice(index, 1);
      handleSquidHit(hitPlayer);
      continue;
    }
    if (squid.direction > 0 && squid.x > canvas.width + 90) squids.splice(index, 1);
    if (squid.direction < 0 && squid.x < -110) squids.splice(index, 1);
  }
}

function updateSharks(delta) {
  sharks.forEach((shark) => {
    shark.warnTime = Math.max(0, shark.warnTime - delta);
    shark.x += shark.direction * shark.speed * delta;
    shark.wobble += delta * shark.waveSpeed;
    shark.y = shark.baseY + Math.sin(shark.wobble) * shark.waveHeight;
    shark.rotation = Math.cos(shark.wobble) * 0.045;
  });

  for (let index = sharks.length - 1; index >= 0; index -= 1) {
    const shark = sharks[index];
    const hitPlayer = activePlayers().find((player) => player.lives > 0 && collides(shark, player));
    if (hitPlayer) {
      sharks.splice(index, 1);
      handleSharkHit(shark, hitPlayer);
      continue;
    }
    if (shark.direction > 0 && shark.x > canvas.width + 150) sharks.splice(index, 1);
    if (shark.direction < 0 && shark.x < -180) sharks.splice(index, 1);
  }
}

function updatePowerups(delta) {
  activePlayers().forEach((player) => {
    if (player.netTime <= 0 || player.lives <= 0) return;
    player.netTime = Math.max(0, player.netTime - delta);
    const magnetX = player.x + player.width / 2;
    const magnetY = player.y + player.height / 2;
    fallingItems.forEach((item) => {
      if (!trashTypes.includes(item.type)) return;
      const itemX = item.x + item.width / 2;
      const itemY = item.y + item.height / 2;
      const dx = magnetX - itemX;
      const dy = magnetY - itemY;
      const distance = Math.hypot(dx, dy);
      if (distance < 240 && distance > 1) {
        const pull = (1 - distance / 240) * 520;
        item.x += (dx / distance) * pull * delta;
        item.y += (dy / distance) * pull * delta;
      }
    });
  });
  updateHud();
}

function updateCleanEffect(delta) {
  if (cleanFlashTime > 0) cleanFlashTime = Math.max(0, cleanFlashTime - delta);
  cleanSparkles.forEach((sparkle) => {
    sparkle.y -= sparkle.speed * delta;
    sparkle.life -= delta;
    sparkle.rotation += sparkle.spin * delta;
  });
  cleanSparkles = cleanSparkles.filter((sparkle) => sparkle.life > 0);
}

function triggerCleanOcean(level) {
  cleanLevel = Math.min(level, 4);
  oceanCleaned = cleanLevel > 0;
  const isMissionClean = cleanLevel >= 4;
  cleanFlashTime = isMissionClean ? 3.2 : 0;
  addFloatingText(isMissionClean ? getCleanStageLabel() + "!" : "Ocean Cleaner!", canvas.width / 2, 112, "#c9fff4");
  if (!isMissionClean) addFloatingText(getCleanStageLabel(), canvas.width / 2, 142, "#e9fbff");
  const sparkleCount = isMissionClean ? 120 : 0;
  for (let index = 0; index < sparkleCount; index += 1) {
    cleanSparkles.push({
      x: Math.random() * canvas.width,
      y: 70 + Math.random() * (canvas.height - 150),
      radius: isMissionClean ? 2 + Math.random() * 5 : 1.4 + Math.random() * 2.2,
      speed: isMissionClean ? 18 + Math.random() * 48 : 10 + Math.random() * 24,
      life: isMissionClean ? 1.6 + Math.random() * 1.6 : 0.75 + Math.random() * 0.55,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * (isMissionClean ? 4 : 2),
    });
  }
}

function updateFloatingTexts(delta) {
  floatingTexts.forEach((text) => {
    text.y -= text.speed * delta;
    text.life -= delta;
    text.scale += delta * 0.28;
  });
  floatingTexts = floatingTexts.filter((text) => text.life > 0);
}

function addFloatingText(text, x, y, color) {
  floatingTexts.push({
    text,
    x,
    y,
    color,
    life: 0.95,
    speed: 58,
    scale: 1,
  });
}

function updateBlood(delta) {
  bloodParticles.forEach((particle) => {
    particle.x += particle.vx * delta;
    particle.y += particle.vy * delta;
    particle.vy += 220 * delta;
    particle.life -= delta;
    particle.rotation += particle.spin * delta;
  });
  bloodParticles = bloodParticles.filter((particle) => particle.life > 0);
}

function triggerInk(x, y) {
  inkTime = 2.7;
  inkDrops = Array.from({ length: 18 }, (_, index) => ({
    x: index < 7 ? x + (Math.random() - 0.5) * 220 : Math.random() * canvas.width,
    y: index < 7 ? y + (Math.random() - 0.5) * 140 : Math.random() * canvas.height,
    radius: 24 + Math.random() * 74,
    wobble: Math.random() * Math.PI,
    alpha: 0.42 + Math.random() * 0.28,
  }));
  addFloatingText(currentLanguage === "en" ? "INK!" : "หมึก!", x, y - 16, "#1b1530");
}

function updateInk(delta) {
  if (inkTime <= 0) return;
  inkTime = Math.max(0, inkTime - delta);
  inkDrops.forEach((drop) => {
    drop.wobble += delta * 1.8;
    drop.y += Math.sin(drop.wobble) * 6 * delta;
  });
  if (inkTime <= 0) inkDrops = [];
}

function updateShake(delta) {
  if (shakeTime <= 0) {
    playArea.style.transform = "";
    return;
  }
  shakeTime -= delta;
  const strength = shakeStrength * (shakeTime / Math.max(shakeTime + delta, 0.001));
  const x = (Math.random() - 0.5) * strength;
  const y = (Math.random() - 0.5) * strength;
  playArea.style.transform = "translate(" + x + "px, " + y + "px)";
  if (shakeTime <= 0) playArea.style.transform = "";
}

function spawnItem() {
  const roll = Math.random();
  let type = trashTypes[Math.floor(Math.random() * trashTypes.length)];
  if (shouldDropRescueWings()) type = "wings";
  else if (roll > 0.95) type = "shield";
  else if (roll > 0.9) type = "net";
  else if (roll > 0.82) type = "oxygen";
  const size = type === "oxygen" ? 48 : type === "shield" ? 50 : type === "net" ? 52 : type === "wings" ? 58 : 44;
  fallingItems.push({
    type,
    x: 20 + Math.random() * (canvas.width - size - 40),
    y: -size - 10,
    width: size,
    height: size,
    speed: type === "wings" ? 92 : 145 + Math.random() * 115 + score * 1.5,
    drift: 38 + Math.random() * 34,
    phase: Math.random() * 100,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 2.4,
    ttl: type === "wings" ? 8 : undefined,
  });
}

function shouldDropRescueWings() {
  if (gameMode === "solo") return false;
  if (!activePlayers().some((player) => player.lives <= 0)) return false;
  if (!activePlayers().some((player) => player.lives > 0)) return false;
  if (fallingItems.some((item) => item.type === "wings")) return false;
  return Math.random() < 0.1;
}

function spawnFish() {
  const fromLeft = Math.random() > 0.5;
  const width = 56;
  const height = 34;
  const baseY = clamp(120 + Math.random() * (canvas.height - 220), 95, canvas.height - 100);
  fish.push({
    type: "fish",
    x: fromLeft ? -width - 20 : canvas.width + 20,
    y: baseY,
    baseY,
    width,
    height,
    direction: fromLeft ? 1 : -1,
    speed: 105 + Math.random() * 50,
    waveHeight: 10 + Math.random() * 14,
    waveSpeed: 2.5 + Math.random() * 2,
    color: fishColors[Math.floor(Math.random() * fishColors.length)],
    rotation: 0,
    wobble: Math.random() * Math.PI,
  });
}

function spawnShark() {
  const fromLeft = Math.random() > 0.5;
  const width = 118;
  const height = 58;
  const targetPlayer = activePlayers().filter((player) => player.lives > 0).sort(() => Math.random() - 0.5)[0] || diver;
  const aimedY = targetPlayer.y + targetPlayer.height / 2 - height / 2 + (Math.random() - 0.5) * 150;
  const baseY = clamp(aimedY, 125, canvas.height - 105);
  sharks.push({
    type: "shark",
    x: fromLeft ? -width - 30 : canvas.width + 30,
    y: baseY,
    baseY,
    width,
    height,
    direction: fromLeft ? 1 : -1,
    speed: 130 + Math.min(score * 2, 35) + Math.random() * 26,
    waveHeight: 14 + Math.random() * 18,
    waveSpeed: 2.2 + Math.random() * 1.4,
    rotation: 0,
    wobble: Math.random() * Math.PI,
    warnTime: 1.15,
  });
}

function spawnSquid() {
  const fromLeft = Math.random() > 0.5;
  const width = 62;
  const height = 54;
  const baseY = clamp(115 + Math.random() * (canvas.height - 230), 95, canvas.height - 108);
  squids.push({
    type: "squid",
    x: fromLeft ? -width - 30 : canvas.width + 30,
    y: baseY,
    baseY,
    width,
    height,
    direction: fromLeft ? 1 : -1,
    speed: 82 + Math.random() * 34,
    waveHeight: 16 + Math.random() * 14,
    waveSpeed: 2 + Math.random() * 1.2,
    wobble: Math.random() * Math.PI,
    rotation: 0,
    color: Math.random() > 0.5 ? "#8f65d8" : "#ff7ab6",
  });
}

function handleCatch(item, player) {
  if (trashTypes.includes(item.type)) {
    player.combo += 1;
    player.maxCombo = Math.max(player.maxCombo, player.combo);
    const multiplier = player.combo >= 2 ? 2 : 1;
    const itemScore = trashScores[item.type] || 1;
    player.score += itemScore * multiplier;
    trashCollected += 1;
    trashCounts[item.type] += 1;
    player.trashCounts[item.type] += 1;
    playSound("collect");
    burstCombo(item.x + item.width / 2, item.y + item.height / 2, multiplier);
    addFloatingText("+" + (itemScore * multiplier), item.x + item.width / 2, item.y - 18, "#fff176");
    addFloatingText(currentTrashLabel(item.type), item.x + item.width / 2, item.y + 8, "#e9fbff");
    if (player.combo >= 2) addFloatingText("P" + player.playerId + " COMBO x2", item.x + item.width / 2, item.y - 22, "#fff176");
    const nextCleanLevel = Math.floor(trashCollected / 30);
    if (nextCleanLevel > cleanLevel) triggerCleanOcean(nextCleanLevel);
    if (trashCollected >= 120 && !missionCompletePending) {
      startMissionCompleteSequence();
      return;
    }
  } else if (item.type === "wings") {
    reviveTeammate(player, item);
  } else {
    player.combo = 0;
    if (item.type === "oxygen") {
      const healed = player.lives < 5;
      if (healed) player.lives += 1;
      player.healOrbitTime = 1.35;
      playSound("power");
      burstHeal(player.x + player.width / 2, player.y + player.height / 2, 18);
      addFloatingText(healed ? "+1 ❤️" : "Full Health", player.x + player.width / 2, player.y - 18, "#ff78a8");
    } else if (item.type === "shield") {
      player.hasShield = true;
      playSound("power");
      burstHeal(item.x + item.width / 2, item.y + item.height / 2, 16);
    } else if (item.type === "net") {
      player.netTime = 8;
      playSound("power");
      burstHeal(item.x + item.width / 2, item.y + item.height / 2, 16);
    }
  }
  updateHud();
}

function reviveTeammate(rescuer, item) {
  const teammate = activePlayers().find((player) => player !== rescuer && player.lives <= 0);
  if (!teammate) {
    addFloatingText(currentLanguage === "en" ? "No teammate to revive" : "ยังไม่มีเพื่อนให้ช่วย", item.x + item.width / 2, item.y, "#e9fbff");
    return;
  }
  teammate.lives = 2;
  teammate.invulnerableTime = 2;
  teammate.reviveWingsTime = 1.8;
  teammate.healOrbitTime = 1.4;
  teammate.combo = 0;
  teammate.x = clamp(rescuer.x + (rescuer.x < canvas.width / 2 ? 74 : -74), 14, canvas.width - teammate.width - 14);
  teammate.y = floorY;
  teammate.velocityY = 0;
  teammate.jumpCount = 0;
  rescuePromptShown = false;
  playSound("win");
  burstRevive(teammate.x + teammate.width / 2, teammate.y + teammate.height / 2, 34);
  addFloatingText("Teammate Revived! ✨", canvas.width / 2, 118, "#fff176");
  updateHud();
}

function showRescuePromptIfNeeded() {
  if (gameMode === "solo" || rescuePromptShown) return;
  const hasDead = activePlayers().some((player) => player.lives <= 0);
  const hasAlive = activePlayers().some((player) => player.lives > 0);
  if (!hasDead || !hasAlive) return;
  rescuePromptShown = true;
  addFloatingText("Save your teammate! Find the Rescue Wings! 👼", canvas.width / 2, 112, "#fff6a6");
}

function handleFishHit(player) {
  if (missionCompletePending || missionWon) return;
  if (player.invulnerableTime > 0) {
    burstShield(player.x + player.width / 2, player.y + player.height / 2, 10);
    playSound("power");
    return;
  }
  player.combo = 0;
  if (player.hasShield) {
    player.hasShield = false;
    updateHud();
    burstShield(player.x + player.width / 2, player.y + player.height / 2, 18);
    startShake(0.14, 8);
    playSound("power");
    return;
  }
  player.lives -= 1;
  updateHud();
  burstBlood(player.x + player.width / 2, player.y + player.height / 2, 12);
  startShake(0.22, 12);
  playSound("fishHit");
  if (activePlayers().every((currentPlayer) => currentPlayer.lives <= 0)) {
    endGame(t("gameOverReason"));
  } else {
    showRescuePromptIfNeeded();
  }
}

function handleSquidHit(player) {
  if (missionCompletePending || missionWon) return;
  player.combo = 0;
  triggerInk(player.x + player.width / 2, player.y + player.height / 2);
  startShake(0.24, 12);
  playSound("ink");
  updateHud();
}

function handleSharkHit(shark, player) {
  if (missionCompletePending || missionWon) return;
  if (player.invulnerableTime > 0) {
    burstShield(player.x + player.width / 2, player.y + player.height / 2, 14);
    playSound("power");
    return;
  }
  player.combo = 0;
  if (player.hasShield) {
    player.hasShield = false;
    updateHud();
    burstShield(player.x + player.width / 2, player.y + player.height / 2, 22);
    startShake(0.18, 10);
    playSound("power");
    return;
  }
  player.lives = Math.max(0, player.lives - 2);
  updateHud();
  burstBlood(player.x + player.width / 2, player.y + player.height / 2, 22);
  startShake(0.42, 22);
  playSound("hit");
  if (activePlayers().every((currentPlayer) => currentPlayer.lives <= 0)) {
    endGame(t("gameOverReason"));
  } else {
    showRescuePromptIfNeeded();
  }
}

function updateMissionComplete(delta) {
  if (!missionCompletePending) return;
  missionCompleteTimer -= delta;
  if (Math.random() < 0.45) {
    cleanSparkles.push({
      x: 60 + Math.random() * (canvas.width - 120),
      y: 60 + Math.random() * (canvas.height - 150),
      radius: 3 + Math.random() * 6,
      speed: 18 + Math.random() * 42,
      life: 1.0 + Math.random() * 1.1,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 5,
    });
  }
  if (Math.random() < 0.08) addFloatingText(t("cleanFloat"), canvas.width / 2 + (Math.random() - 0.5) * 220, 120 + Math.random() * 80, "#fff176");
  if (missionCompleteTimer <= 0) completeMission();
}

function startMissionCompleteSequence() {
  missionCompletePending = true;
  missionCompleteTimer = 4.0;
  missionWon = true;
  cleanLevel = 4;
  oceanCleaned = true;
  triggerCleanOcean(4);
  playSound("win");
  addFloatingText(t("completeFloat"), canvas.width / 2, 94, "#fff176");
  addFloatingText(t("cleanFloat"), canvas.width / 2, 132, "#c9fff4");
}

function completeMission() {
  if (!running) return;
  running = false;
  paused = false;
  pauseButton.disabled = true;
  restartButton.textContent = t("restartButton");
  cleanLevel = 4;
  oceanCleaned = true;
  triggerCleanOcean(4);
  draw();
  const fact = currentLanguage === "en"
    ? "When the ocean is clean, marine animals have a safer place to live."
    : "เมื่อทะเลสะอาดขึ้น สิ่งมีชีวิตใต้ทะเลก็มีพื้นที่ปลอดภัยมากขึ้น";
  showVictoryMessage(fact);
}

function showVictoryMessage(fact) {
  messageEl.classList.add("result-message");
  messageEl.querySelector("h2").textContent = getOutcomeTitle(true);
  messageEl.querySelector("p").innerHTML =
    '<span class="result-panel victory-panel">' +
      '<span class="result-line victory-line">' + t("victoryLine") + '</span>' +
      '<span class="result-line winner-line">' + getWinnerText() + '</span>' +
      formatResultCards() +
      '<span class="result-thanks">' + t("victoryThanks") + '</span>' +
      '<span class="result-total">' + t("totalTrash") + ' <strong>' + trashCollected + '</strong> ' + t("pieces") + '</span>' +
      formatTrashSummaryList() +
      '<span class="result-fact">' + t("victoryFact") + ': ' + fact + '</span>' +
    '</span>';
  messageEl.classList.remove("hidden");
}

function endGame(reason) {
  running = false;
  draw();
  const facts = oceanFacts[currentLanguage];
  const fact = facts[Math.min(trashCollected, facts.length - 1)];
  pauseButton.disabled = true;
  restartButton.textContent = t("restartButton");
  showEndMessage(reason, fact);
}

function startShake(duration, strength) {
  shakeTime = Math.max(shakeTime, duration);
  shakeStrength = Math.max(shakeStrength, strength);
}

function burstBlood(x, y, count) {
  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 80 + Math.random() * 210;
    bloodParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 40,
      radius: 3 + Math.random() * 6,
      life: 0.45 + Math.random() * 0.35,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 8,
    });
  }
}

function burstCombo(x, y, multiplier) {
  const count = multiplier > 1 ? 10 : 4;
  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 45 + Math.random() * 110;
    bloodParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 20,
      radius: multiplier > 1 ? 4 + Math.random() * 4 : 2 + Math.random() * 3,
      life: 0.35 + Math.random() * 0.3,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 6,
      combo: multiplier > 1,
    });
  }
}

function burstHeal(x, y, count) {
  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 55 + Math.random() * 110;
    bloodParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 25,
      radius: 3 + Math.random() * 5,
      life: 0.42 + Math.random() * 0.25,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 6,
      heal: true,
    });
  }
}

function burstRevive(x, y, count) {
  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 65 + Math.random() * 150;
    bloodParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 30,
      radius: 3 + Math.random() * 5,
      life: 0.7 + Math.random() * 0.35,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 8,
      revive: true,
    });
  }
}

function burstShield(x, y, count) {
  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 75 + Math.random() * 145;
    bloodParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 3 + Math.random() * 6,
      life: 0.5 + Math.random() * 0.25,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 7,
      shield: true,
    });
  }
}

function draw() {
  drawOcean();
  backgroundFish.forEach(drawBackgroundFish);
  drawFishSchools();
  jellyfish.forEach(drawJellyfish);
  seahorses.forEach(drawSeahorse);
  if (whale) drawWhale(whale);
  bubbles.forEach(drawBubble);
  cleanSparkles.forEach(drawCleanSparkle);
  fallingItems.forEach(drawItem);
  fish.forEach(drawSmallFishItem);
  squids.forEach(drawSquidItem);
  sharks.forEach(drawSharkItem);
  activePlayers().forEach(drawPlayerMarker);
  activePlayers().forEach((player) => {
    if (player.healOrbitTime > 0) drawHealOrbit(player);
    if (player.invulnerableTime > 0) drawInvulnerableGlow(player);
    if (player.reviveWingsTime > 0) drawRescueWingEffect(player);
    if (player.netTime > 0) drawPlayerNetEffect(player);
    if (player.hasShield) drawPlayerShield(player);
  });
  activePlayers().forEach(drawDiver);
  drawForegroundWaterGlow();
  drawInkOverlay();
  drawGroundLives();
  drawTrashProgress();
  drawCleanlinessBar();
  bloodParticles.forEach(drawBlood);
  floatingTexts.forEach(drawFloatingText);
}

function drawOcean() {
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  const topColors = ["#5caaa9", "#62bec9", "#6dd4df", "#7ee7f0", "#91f2f5"];
  const midColors = ["#397f8c", "#2f98ad", "#31b8d2", "#37cce2", "#51dce9"];
  const bottomColors = ["#285b63", "#156f8f", "#0f7fa0", "#0d93ae", "#0aa4bd"];
  const level = getCleanStage();
  gradient.addColorStop(0, topColors[level]);
  gradient.addColorStop(0.46, midColors[level]);
  gradient.addColorStop(1, bottomColors[level]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (getCleanStage() < 4) {
    const dirtyStage = getCleanStage();
    ctx.fillStyle = "rgba(90, 74, 42, " + Math.max(0.02, 0.22 - dirtyStage * 0.055) + ")";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawDirtySpecks();
  }
  if (missionWon) drawSunRays();
  drawSoftSurfaceLight();
  drawDeepBackground();
  drawWaterCaustics();
  drawFloatingParticles();
  if (cleanFlashTime > 0) {
    ctx.fillStyle = "rgba(210, 255, 245, " + Math.min(0.22, cleanFlashTime * 0.08) + ")";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  for (let y = 72; y < canvas.height; y += 92) {
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 16) {
      const waveY = y + Math.sin(x * 0.025 + performance.now() * 0.001) * 7;
      x === 0 ? ctx.moveTo(x, waveY) : ctx.lineTo(x, waveY);
    }
    ctx.lineTo(canvas.width, y + 18);
    ctx.lineTo(0, y + 18);
    ctx.closePath();
    ctx.fill();
  }

  drawSeabed();
}

function drawDirtySpecks() {
  if (getCleanStage() >= 4) return;
  const dirtyStage = getCleanStage();
  const speckCount = Math.max(0, 82 - dirtyStage * 24);
  ctx.fillStyle = "rgba(86, 70, 38, " + Math.max(0.04, 0.3 - dirtyStage * 0.07) + ")";
  const time = performance.now() * 0.00025;
  for (let index = 0; index < speckCount; index += 1) {
    const x = (index * 83 + Math.sin(time + index) * 18) % canvas.width;
    const y = 55 + ((index * 47 + time * 900) % (canvas.height - 120));
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + (index % 3), 1.2 + (index % 2), 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFloatingParticles() {
  const stage = getCleanStage();
  const count = 34 + stage * 8;
  const time = performance.now() * 0.00022;
  ctx.save();
  for (let index = 0; index < count; index += 1) {
    const drift = Math.sin(time * 12 + index * 1.7) * 12;
    const x = (index * 67 + time * 520 + drift) % canvas.width;
    const y = 44 + ((index * 43 + time * 360) % (canvas.height - 140));
    const alpha = 0.055 + stage * 0.012;
    ctx.fillStyle = "rgba(230, 255, 250, " + alpha + ")";
    ctx.beginPath();
    ctx.arc(x, y, 1.1 + (index % 4) * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawWaterCaustics() {
  const time = performance.now() * 0.001;
  ctx.save();
  ctx.globalAlpha = 0.07 + getCleanStage() * 0.032;
  ctx.strokeStyle = "#efffff";
  ctx.lineWidth = 2;
  for (let y = 86; y < canvas.height - 84; y += 58) {
    ctx.beginPath();
    for (let x = -20; x <= canvas.width + 20; x += 26) {
      const waveY = y + Math.sin(x * 0.018 + time + y * 0.015) * 8 + Math.sin(x * 0.042 + time * 0.8) * 3;
      x === -20 ? ctx.moveTo(x, waveY) : ctx.quadraticCurveTo(x - 13, waveY - 6, x, waveY);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawForegroundWaterGlow() {
  ctx.save();
  const topGlow = ctx.createLinearGradient(0, 0, 0, canvas.height);
  topGlow.addColorStop(0, "rgba(255,255,255,0.10)");
  topGlow.addColorStop(0.38, "rgba(255,255,255,0)");
  topGlow.addColorStop(1, "rgba(1,33,48,0.18)");
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const sideGlow = ctx.createRadialGradient(canvas.width * 0.5, canvas.height * 0.52, 150, canvas.width * 0.5, canvas.height * 0.52, canvas.width * 0.74);
  sideGlow.addColorStop(0, "rgba(255,255,255,0)");
  sideGlow.addColorStop(1, "rgba(0,33,48,0.18)");
  ctx.fillStyle = sideGlow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
}

function drawInkOverlay() {
  if (inkTime <= 0 || !inkDrops.length) return;
  ctx.save();
  const fade = clamp(inkTime / 2.7, 0, 1);
  ctx.fillStyle = "rgba(8, 5, 20, " + (0.18 * fade) + ")";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  inkDrops.forEach((drop) => {
    const radius = drop.radius * (0.85 + Math.sin(drop.wobble) * 0.05);
    const gradient = ctx.createRadialGradient(drop.x, drop.y, radius * 0.18, drop.x, drop.y, radius);
    gradient.addColorStop(0, "rgba(7, 5, 18, " + (drop.alpha * fade) + ")");
    gradient.addColorStop(0.62, "rgba(20, 15, 42, " + (drop.alpha * 0.85 * fade) + ")");
    gradient.addColorStop(1, "rgba(20, 15, 42, 0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(drop.x, drop.y, radius * 1.15, radius * 0.82, Math.sin(drop.wobble) * 0.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawDeepBackground() {
  drawLargeBackgroundCave();
  drawKelpShadow(80, canvas.height - 36, 1.45);
  drawKelpShadow(160, canvas.height - 42, 1.1);
  drawKelpShadow(735, canvas.height - 40, 1.35);
  drawKelpShadow(890, canvas.height - 38, 1.62);
  drawKelpShadow(950, canvas.height - 36, 1.05);
}

function drawLargeBackgroundCave() {
  const x = canvas.width / 2;
  const y = canvas.height - 64;
  ctx.save();
  ctx.translate(x, y);

  const glow = ctx.createRadialGradient(0, -118, 20, 0, -118, 270);
  glow.addColorStop(0, "rgba(173, 240, 255, 0.16)");
  glow.addColorStop(1, "rgba(173, 240, 255, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -118, 270, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(74, 139, 151, 0.24)";
  ctx.beginPath();
  ctx.moveTo(-310, 0);
  ctx.lineTo(-286, -78);
  ctx.bezierCurveTo(-238, -175, -112, -226, 0, -232);
  ctx.bezierCurveTo(112, -226, 238, -175, 286, -78);
  ctx.lineTo(310, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(136, 191, 185, 0.20)";
  const softRocks = [
    [-246, -34, 62, 30], [-220, -92, 64, 30], [-166, -150, 70, 28],
    [-82, -202, 82, 26], [0, -218, 92, 24], [82, -202, 82, 26],
    [166, -150, 70, 28], [220, -92, 64, 30], [246, -34, 62, 30]
  ];
  softRocks.forEach(([rx, ry, rw, rh]) => {
    ctx.beginPath();
    ctx.ellipse(rx, ry, rw, rh, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "rgba(41, 93, 108, 0.24)";
  ctx.beginPath();
  ctx.moveTo(-154, 0);
  ctx.lineTo(-154, -50);
  ctx.bezierCurveTo(-138, -130, -66, -178, 0, -184);
  ctx.bezierCurveTo(66, -178, 138, -130, 154, -50);
  ctx.lineTo(154, 0);
  ctx.closePath();
  ctx.fill();

  const innerGlow = ctx.createLinearGradient(0, -184, 0, 0);
  innerGlow.addColorStop(0, "rgba(145, 233, 244, 0.18)");
  innerGlow.addColorStop(1, "rgba(21, 90, 108, 0.05)");
  ctx.fillStyle = innerGlow;
  ctx.beginPath();
  ctx.moveTo(-116, 0);
  ctx.lineTo(-116, -44);
  ctx.bezierCurveTo(-96, -106, -48, -142, 0, -148);
  ctx.bezierCurveTo(48, -142, 96, -106, 116, -44);
  ctx.lineTo(116, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(217, 255, 248, 0.18)";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-154, -2);
  ctx.lineTo(-154, -50);
  ctx.bezierCurveTo(-138, -130, -66, -178, 0, -184);
  ctx.bezierCurveTo(66, -178, 138, -130, 154, -50);
  ctx.lineTo(154, -2);
  ctx.stroke();

  ctx.fillStyle = "rgba(171, 224, 211, 0.18)";
  const pebbles = [[-206, -6, 26, 10], [-126, -12, 20, 9], [-42, -8, 28, 10], [62, -10, 24, 9], [156, -8, 26, 10], [230, -6, 22, 8]];
  pebbles.forEach(([px, py, pw, ph]) => {
    ctx.beginPath();
    ctx.ellipse(px, py, pw, ph, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

function drawKelpShadow(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "rgba(4, 45, 38, 0.25)";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  const sway = Math.sin(performance.now() * 0.0015 + x * 0.03) * 12;
  for (let strand = 0; strand < 5; strand += 1) {
    const offset = strand * 18 - 36;
    ctx.beginPath();
    ctx.moveTo(offset, 0);
    ctx.quadraticCurveTo(offset + sway, -76, offset - sway * 0.35, -150 - strand * 9);
    ctx.stroke();
  }
  ctx.restore();
}

function drawDirtyFloorTrash() {
  const dirtyStage = getCleanStage();
  if (dirtyStage >= 4) return;
  const alpha = 0.66 - dirtyStage * 0.12;
  ctx.save();
  ctx.globalAlpha = Math.max(0.18, alpha);
  const y = canvas.height - 31;
  drawFloorBottle(320, y, -0.4);
  drawFloorCan(430, y + 2, 0.25);
  if (dirtyStage <= 2) drawFloorBag(520, y - 1, -0.15);
  if (dirtyStage <= 1) drawFloorCloth(702, y + 1, 0.35);
  if (dirtyStage === 0) {
    drawFloorCan(78, y + 1, -0.2);
    drawFloorBottle(845, y, 0.45);
  }
  ctx.restore();
}

function drawFloorBottle(x, y, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = "#5bc7c2";
  roundRect(-18, -7, 36, 14, 6);
  ctx.fillStyle = "#419aa6";
  ctx.fillRect(14, -4, 10, 8);
  ctx.restore();
}

function drawFloorCan(x, y, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = "#d85f5f";
  roundRect(-13, -9, 26, 18, 5);
  ctx.fillStyle = "#f2cf64";
  ctx.fillRect(-10, -4, 20, 8);
  ctx.restore();
}

function drawFloorBag(x, y, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = "rgba(238, 238, 226, 0.9)";
  roundRect(-18, -10, 36, 20, 6);
  ctx.strokeStyle = "#8ab5bd";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -7, 8, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawFloorCloth(x, y, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = "#8f76cf";
  ctx.beginPath();
  ctx.moveTo(-18, -7);
  ctx.quadraticCurveTo(-2, -17, 15, -7);
  ctx.quadraticCurveTo(21, 7, 3, 13);
  ctx.quadraticCurveTo(-16, 11, -18, -7);
  ctx.fill();
  ctx.restore();
}

function drawSeabed() {
  drawDirtyFloorTrash();
  const sandGradient = ctx.createLinearGradient(0, canvas.height - 96, 0, canvas.height);
  sandGradient.addColorStop(0, "#f2d77e");
  sandGradient.addColorStop(0.55, "#d9b569");
  sandGradient.addColorStop(1, "#bd9552");
  ctx.fillStyle = sandGradient;
  ctx.fillRect(0, canvas.height - 22, canvas.width, 22);
  ctx.fillStyle = "rgba(120, 84, 43, 0.16)";
  for (let x = 0; x < canvas.width; x += 34) {
    ctx.beginPath();
    ctx.ellipse(x + 12, canvas.height - 8, 18, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  for (let x = 18; x < canvas.width; x += 52) {
    ctx.beginPath();
    ctx.arc(x, canvas.height - 17 - (x % 3), 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const reefClusters = [
    [54, 1.05, "left"], [226, 0.62, "small"], [680, 0.7, "small"],
    [806, 1.08, "right"], [920, 0.78, "right"]
  ];
  reefClusters.forEach(([x, scale, variant]) => drawReefCluster(x, canvas.height - 18, scale, variant));

  const seaweedSpots = [
    [18, 0.75], [70, 0.6], [185, 0.84], [310, 1], [350, 0.78],
    [505, 0.7], [560, 0.9], [700, 0.66], [780, 0.74], [918, 0.85]
  ];
  seaweedSpots.forEach(([x, scale]) => drawSeaweed(x, canvas.height - 20, scale));

  const grassSpots = [
    [30, 1], [120, 0.7], [205, 0.9], [285, 0.72], [405, 0.82],
    [465, 0.62], [535, 0.75], [600, 0.6], [675, 0.8], [760, 0.64],
    [845, 0.78], [930, 1.1]
  ];
  grassSpots.forEach(([x, scale]) => drawSeaGrass(x, canvas.height - 20, scale));

  const shellSpots = [
    [105, "#fff0c9"], [220, "#f7e0b5"], [385, "#f8d2a8"],
    [470, "#f5b7c8"], [735, "#fff0c9"], [875, "#f7d7b4"]
  ];
  shellSpots.forEach(([x, color]) => drawShell(x, canvas.height - 12, color));
  drawStarfish(875, canvas.height - 38, 0.8);
  drawPebbles();
  if (getCleanStage() >= 2) drawBrightCoralBloom();
  if (getCleanStage() >= 3) drawRestoredSeaPlants();
}

function drawBrightCoralBloom() {
  drawFlowerCoral(120, canvas.height - 24, "#a5ec45", 0.72);
  drawFanCoral(585, canvas.height - 22, "#36b6ff", 0.68);
  drawTubeCoral(842, canvas.height - 22, "#ff9c18", 0.72);
  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
  for (let i = 0; i < 10; i += 1) {
    ctx.beginPath();
    ctx.arc(70 + i * 92, canvas.height - 38 - (i % 3) * 8, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawRestoredSeaPlants() {
  const y = canvas.height - 20;
  drawSeaweed(148, y, 0.92);
  drawSeaweed(640, y, 0.98);
  drawSeaGrass(250, y, 1.05);
  drawSeaGrass(720, y, 1.15);
  drawFlowerCoral(500, canvas.height - 24, "#ffcf4a", 0.54);
  drawFanCoral(388, canvas.height - 22, "#b45cff", 0.48);
}

function drawReefCluster(x, y, scale, variant) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.shadowColor = "rgba(3, 35, 49, 0.24)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;
  drawSandMound(18, -1, 92, 22, "rgba(244, 222, 133, 0.72)");
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  if (variant === "left") {
    drawFanCoral(-18, 0, "#10aabd", 0.92);
    drawFlowerCoral(42, -3, "#a5ec45", 0.8);
    drawAnemone(-5, -1, "#ef4d18", 0.56);
    drawTubeCoral(82, 0, "#ff9c18", 0.44);
  } else if (variant === "right") {
    drawFanCoral(28, 1, "#a94bc9", 0.98);
    drawLeafCoral(-8, 0, "#2f9f58", 0.82);
    drawTubeCoral(76, 0, "#ff9c18", 0.7);
    drawFlowerCoral(108, 1, "#ffbc26", 0.5);
  } else {
    drawFanCoral(8, 0, "#24aee8", 0.48);
    drawTubeCoral(48, 0, "#ff9c18", 0.48);
    drawAnemone(-20, 0, "#f25c28", 0.44);
  }
  ctx.restore();
}

function drawSandMound(x, y, width, height, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, width, height, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFanCoral(x, y, color, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  for (let i = 0; i < 11; i += 1) {
    const angle = -Math.PI * 0.9 + i * Math.PI * 0.18;
    const length = 42 + (i % 3) * 9;
    ctx.beginPath();
    ctx.ellipse(Math.cos(angle) * 18, -28 + Math.sin(angle) * 8, 13, length, angle + Math.PI / 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  for (let i = 0; i < 8; i += 1) {
    ctx.beginPath();
    ctx.arc(-30 + i * 9, -32 - (i % 4) * 7, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawFlowerCoral(x, y, color, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const spots = [[0, -28, 18], [24, -22, 15], [-22, -19, 14], [8, -6, 16], [38, -4, 13], [-35, -4, 13]];
  spots.forEach(([cx, cy, radius]) => {
    ctx.fillStyle = color;
    for (let i = 0; i < 16; i += 1) {
      const angle = (Math.PI * 2 * i) / 16;
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(angle) * radius * 0.55, cy + Math.sin(angle) * radius * 0.55, 5.4, 12, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = darkenColor(color, 0.32);
    ctx.beginPath();
    ctx.ellipse(cx, cy, radius * 0.45, radius * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawTubeCoral(x, y, color, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const tubes = [[0, -22, 26], [24, -31, 36], [47, -24, 28], [70, -12, 22]];
  tubes.forEach(([tx, ty, h], index) => {
    ctx.fillStyle = color;
    roundRect(tx - 10, ty, 20, h, 10);
    ctx.fillStyle = lightenColor(color, 0.14);
    ctx.beginPath();
    ctx.ellipse(tx, ty, 16, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = darkenColor(color, 0.25);
    ctx.beginPath();
    ctx.ellipse(tx, ty, 8, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.beginPath();
    ctx.arc(tx - 4 + index, ty + h * 0.4, 2.4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawLeafCoral(x, y, color, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  const leaves = [[0, -58, 0], [23, -48, 0.35], [-20, -43, -0.35], [43, -24, 0.55], [-38, -20, -0.55]];
  leaves.forEach(([lx, ly, rotation]) => {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.ellipse(4, -8, 4, 13, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.restore();
  });
  ctx.restore();
}

function drawAnemone(x, y, color, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  for (let i = 0; i < 18; i += 1) {
    const angle = (Math.PI * 2 * i) / 18;
    ctx.beginPath();
    ctx.ellipse(Math.cos(angle) * 18, -20 + Math.sin(angle) * 8, 6, 24, angle, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = darkenColor(color, 0.28);
  ctx.beginPath();
  ctx.ellipse(0, -12, 16, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStarfish(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#ff8a1d";
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? 42 : 18;
    const angle = -Math.PI / 2 + (Math.PI * 2 * i) / 10;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(147, 61, 21, 0.45)";
  for (let i = 0; i < 8; i += 1) {
    ctx.beginPath();
    ctx.arc(-15 + (i % 4) * 10, -8 + Math.floor(i / 4) * 16, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPebbles() {
  const pebbles = [
    [72, "#9b6c8e"], [338, "#64b0a8"], [512, "#8f78b6"], [606, "#e7f2d5"], [790, "#7f7f8b"], [940, "#f06db2"]
  ];
  pebbles.forEach(([x, color], index) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, canvas.height - 14 - (index % 2) * 4, 10 + (index % 3) * 3, 6, 0.1 * index, 0, Math.PI * 2);
    ctx.fill();
  });
}
function drawCoral(x, y, color, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -34);
  ctx.moveTo(0, -19);
  ctx.lineTo(-15, -31);
  ctx.moveTo(1, -24);
  ctx.lineTo(16, -39);
  ctx.moveTo(-8, -8);
  ctx.lineTo(-22, -17);
  ctx.stroke();
  ctx.restore();
}

function drawSeaweed(x, y, scale) {
  const sway = Math.sin(performance.now() * 0.002 + x * 0.05) * 7;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "#238a57";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (let i = -1; i <= 1; i += 1) {
    ctx.beginPath();
    ctx.moveTo(i * 7, 0);
    ctx.quadraticCurveTo(i * 10 - 13 + sway, -22, i * 6 + sway * 0.45, -45 - Math.abs(i) * 8);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSeaGrass(x, y, scale) {
  const sway = Math.sin(performance.now() * 0.0024 + x * 0.04) * 5;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "#48b574";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (let i = 0; i < 7; i += 1) {
    const offset = i * 6 - 18;
    ctx.beginPath();
    ctx.moveTo(offset, 0);
    ctx.quadraticCurveTo(offset + (i % 2 ? 9 : -9) + sway, -17, offset + 3 + sway * 0.5, -34 - (i % 3) * 6);
    ctx.stroke();
  }
  ctx.restore();
}

function drawShell(x, y, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = "rgba(130, 88, 55, 0.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 15, Math.PI, Math.PI * 2);
  ctx.lineTo(15, 3);
  ctx.lineTo(-15, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(i * 6, 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPlayerNetEffect(player) {
  const pulse = Math.sin(performance.now() * 0.007) * 0.09 + 1;
  const cx = player.x + player.width / 2;
  const cy = player.y + player.height / 2;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(pulse, pulse);
  ctx.strokeStyle = "rgba(246, 240, 213, 0.78)";
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.ellipse(0, 2, 74, 60, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = "rgba(255, 235, 134, 0.75)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
    const angle = performance.now() * 0.002 + i * Math.PI / 2;
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * 56, Math.sin(angle) * 43, 7, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(246, 240, 213, 0.12)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 68, 54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
function drawPlayerShield(player) {
  const pulse = Math.sin(performance.now() * 0.006) * 0.08 + 1;
  ctx.save();
  ctx.translate(player.x + player.width / 2, player.y + player.height / 2);
  ctx.scale(pulse, pulse);
  ctx.strokeStyle = "rgba(118, 183, 255, 0.85)";
  ctx.fillStyle = "rgba(118, 183, 255, 0.14)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, 2, 46, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-12, -14, 13, Math.PI * 1.1, Math.PI * 1.75);
  ctx.stroke();
  ctx.restore();
}

function drawHealOrbit(player) {
  const progress = clamp(player.healOrbitTime / 1.35, 0, 1);
  const cx = player.x + player.width / 2;
  const cy = player.y + player.height / 2;
  const time = performance.now() * 0.01;
  ctx.save();
  ctx.globalAlpha = progress;
  for (let i = 0; i < 8; i += 1) {
    const angle = time + i * Math.PI * 0.25;
    const x = cx + Math.cos(angle) * 42;
    const y = cy + Math.sin(angle) * 28;
    drawTinyStar(x, y, 4 + (i % 2), "#fff176");
  }
  ctx.restore();
}

function drawInvulnerableGlow(player) {
  const cx = player.x + player.width / 2;
  const cy = player.y + player.height / 2;
  const pulse = 1 + Math.sin(performance.now() * 0.018) * 0.08;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(pulse, pulse);
  ctx.strokeStyle = "rgba(255, 241, 118, 0.82)";
  ctx.fillStyle = "rgba(255, 241, 118, 0.12)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 2, 50, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawRescueWingEffect(player) {
  const progress = clamp(player.reviveWingsTime / 1.8, 0, 1);
  const cx = player.x + player.width / 2;
  const cy = player.y + player.height / 2 - 4;
  const flap = Math.sin(performance.now() * 0.012) * 5;
  ctx.save();
  ctx.globalAlpha = progress * 0.88;
  ctx.fillStyle = "#fff8dc";
  ctx.strokeStyle = "#ffc857";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(cx - 38, cy, 18, 31 + flap, -0.55, 0, Math.PI * 2);
  ctx.ellipse(cx + 38, cy, 18, 31 - flap, 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawOtterGhost(player) {
  const cx = player.x + player.width / 2;
  const cy = player.y - 42 + Math.sin(performance.now() * 0.004 + player.playerId) * 8;
  ctx.save();
  ctx.globalAlpha = 0.58;
  ctx.translate(cx, cy);
  ctx.fillStyle = player.playerId === 1 ? "rgba(220, 245, 255, 0.72)" : "rgba(255, 222, 245, 0.72)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 10, 24, 28, 0, Math.PI, 0);
  ctx.lineTo(22, 34);
  ctx.quadraticCurveTo(12, 27, 4, 35);
  ctx.quadraticCurveTo(-5, 27, -14, 35);
  ctx.quadraticCurveTo(-22, 27, -22, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgba(35, 55, 70, 0.86)";
  ctx.beginPath();
  ctx.arc(-8, 4, 3, 0, Math.PI * 2);
  ctx.arc(8, 4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(35, 55, 70, 0.72)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 15, 6, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.font = "700 13px Segoe UI, Tahoma, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.fillText("P" + player.playerId, 0, -20);
  ctx.restore();
}

function drawTinyStar(x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - radius * 1.7);
  ctx.lineTo(x + radius * 0.45, y - radius * 0.45);
  ctx.lineTo(x + radius * 1.7, y);
  ctx.lineTo(x + radius * 0.45, y + radius * 0.45);
  ctx.lineTo(x, y + radius * 1.7);
  ctx.lineTo(x - radius * 0.45, y + radius * 0.45);
  ctx.lineTo(x - radius * 1.7, y);
  ctx.lineTo(x - radius * 0.45, y - radius * 0.45);
  ctx.closePath();
  ctx.fill();
}

function drawPlayerMarker(player) {
  const cx = player.x + player.width / 2;
  const footY = player.y + player.height - 2;
  const color = player.playerId === 1 ? "#8f5c35" : "#ff78b7";
  ctx.save();
  ctx.globalAlpha = player.lives <= 0 ? 0.45 : 1;
  ctx.strokeStyle = color;
  ctx.fillStyle = player.playerId === 1 ? "rgba(143, 92, 53, 0.16)" : "rgba(255, 120, 183, 0.16)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(cx, footY, 34, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = player.playerId === 1 ? "rgba(255, 232, 184, 0.92)" : "rgba(255, 214, 235, 0.94)";
  roundRect(cx - 21, player.y - 31, 42, 24, 12);
  ctx.strokeStyle = player.playerId === 1 ? "rgba(121, 75, 42, 0.55)" : "rgba(218, 79, 145, 0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = player.playerId === 1 ? "#6d4328" : "#9b2f67";
  ctx.font = "800 14px Segoe UI, Tahoma, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("P" + player.playerId, cx, player.y - 19);
  ctx.restore();
}

function drawDiver(player = diver) {
  if (player.lives <= 0) {
    drawOtterGhost(player);
    return;
  }
  ctx.save();
  if (player.facing < 0) {
    ctx.translate(player.x + player.width, player.y);
    ctx.scale(-1, 1);
  } else {
    ctx.translate(player.x, player.y);
  }

  const bob = Math.sin(performance.now() * 0.004) * 1.2;
  const swimWave = Math.sin(performance.now() * 0.008);
  ctx.translate(0, bob);
  ctx.shadowColor = "rgba(3, 35, 49, 0.28)";
  ctx.shadowBlur = 9;
  ctx.shadowOffsetY = 5;

  // Cute otter. On victory, it smiles and removes the mask/snorkel.
  ctx.fillStyle = player.tint.fur;
  ctx.beginPath();
  ctx.ellipse(34, 42, 24, 25, -0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = player.tint.dark;
  ctx.beginPath();
  ctx.ellipse(54, 51, 20, 8, 0.58, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = player.tint.ear;
  ctx.beginPath();
  ctx.arc(16, 18, 8, 0, Math.PI * 2);
  ctx.arc(48, 18, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = player.tint.face;
  ctx.beginPath();
  ctx.ellipse(32, 23, 25, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = player.tint.muzzle;
  ctx.beginPath();
  ctx.ellipse(32, 36, 17, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = player.playerId === 1 ? "rgba(255, 171, 151, 0.34)" : "rgba(255, 137, 184, 0.38)";
  ctx.beginPath();
  ctx.ellipse(18, 32, 5.8, 3.8, -0.15, 0, Math.PI * 2);
  ctx.ellipse(46, 32, 5.8, 3.8, 0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = player.tint.belly;
  ctx.beginPath();
  ctx.ellipse(33, 50, 13, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  if (missionWon) {
    ctx.strokeStyle = "#271811";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(25, 23, 3.8, Math.PI * 0.08, Math.PI * 0.92);
    ctx.arc(39, 23, 3.8, Math.PI * 0.08, Math.PI * 0.92);
    ctx.stroke();
  } else {
    ctx.strokeStyle = "#44d7ff";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(25, 24, 8, 0, Math.PI * 2);
    ctx.arc(39, 24, 8, 0, Math.PI * 2);
    ctx.moveTo(33, 24);
    ctx.lineTo(31, 24);
    ctx.stroke();

    ctx.fillStyle = "rgba(206, 248, 255, 0.72)";
    ctx.beginPath();
    ctx.arc(25, 24, 6, 0, Math.PI * 2);
    ctx.arc(39, 24, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#271811";
    ctx.beginPath();
    ctx.arc(25, 24, 2.4, 0, Math.PI * 2);
    ctx.arc(39, 24, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.beginPath();
    ctx.arc(26, 23, 1, 0, Math.PI * 2);
    ctx.arc(40, 23, 1, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#44d7ff";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(48, 18);
    ctx.lineTo(61, 7);
    ctx.lineTo(61, -10);
    ctx.stroke();
    ctx.fillStyle = "#ffcc4d";
    ctx.fillRect(57, -14, 8, 7);
  }

  ctx.fillStyle = "#1d120d";
  ctx.beginPath();
  ctx.arc(32, 33, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#2b1b12";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(21, 37);
  ctx.lineTo(8, 34);
  ctx.moveTo(21, 40);
  ctx.lineTo(7, 42);
  ctx.moveTo(43, 37);
  ctx.lineTo(56, 34);
  ctx.moveTo(43, 40);
  ctx.lineTo(57, 42);
  ctx.stroke();

  ctx.strokeStyle = "#2b1b12";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  const smileLevel = missionWon ? 1 : clamp(cleanLevel / 4, 0, 1);
  if (smileLevel <= 0.05) {
    ctx.moveTo(26, 39);
    ctx.lineTo(38, 39);
  } else {
    const smileRadius = 4 + smileLevel * 5;
    const smileY = 35 + smileLevel * 3;
    ctx.arc(32, smileY, smileRadius, (0.08 + (1 - smileLevel) * 0.12) * Math.PI, (0.92 - (1 - smileLevel) * 0.12) * Math.PI);
  }
  ctx.stroke();

  ctx.fillStyle = player.tint.ear;
  ctx.beginPath();
  ctx.ellipse(17 + swimWave * 1.1, 43, 5.8, 9, -0.55 + swimWave * 0.08, 0, Math.PI * 2);
  ctx.ellipse(48 - swimWave * 1.1, 45, 5.8, 9, 0.55 - swimWave * 0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#6f4428";
  ctx.beginPath();
  ctx.ellipse(13 + swimWave * 2.2, 51, 9, 5, -0.65 + swimWave * 0.24, 0, Math.PI * 2);
  ctx.ellipse(48 - swimWave * 2.2, 59, 10, 5, 0.35 - swimWave * 0.22, 0, Math.PI * 2);
  ctx.fill();

  if (player.accessory === "bow") drawOtterBow();

  ctx.restore();
}

function drawOtterBow() {
  ctx.save();
  ctx.translate(48, 10);
  ctx.fillStyle = "#ff78b7";
  ctx.strokeStyle = "rgba(90, 24, 56, 0.35)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-7, 0, 8, 6, -0.35, 0, Math.PI * 2);
  ctx.ellipse(7, 0, 8, 6, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffbad8";
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawItem(item) {
  ctx.save();
  ctx.translate(item.x + item.width / 2, item.y + item.height / 2);
  ctx.rotate(item.rotation);
  ctx.shadowColor = "rgba(3, 35, 49, 0.22)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 4;
  if (item.type === "bottle") drawBottle();
  if (item.type === "bag") drawBag();
  if (item.type === "can") drawCan();
  if (item.type === "cloth") drawCloth();
  if (item.type === "straw") drawStraw();
  if (item.type === "netTrash") drawNetTrash();
  if (item.type === "oxygen") drawOxygen();
  if (item.type === "shield") drawShield();
  if (item.type === "net") drawNet();
  if (item.type === "wings") drawRescueWings();
  if (item.type === "fish") drawFish();
  ctx.restore();
}

function drawBottle() {
  const bottleGradient = ctx.createLinearGradient(-12, -20, 12, 18);
  bottleGradient.addColorStop(0, "#b8fff4");
  bottleGradient.addColorStop(0.55, "#78e0d4");
  bottleGradient.addColorStop(1, "#28a8b8");
  ctx.fillStyle = bottleGradient;
  roundRect(-12, -20, 24, 38, 7);
  ctx.fillStyle = "#4bb8c5";
  ctx.fillRect(-7, -28, 14, 10);
  ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
  ctx.fillRect(-7, -8, 14, 8);
}

function drawBag() {
  const bagGradient = ctx.createLinearGradient(-18, -16, 18, 18);
  bagGradient.addColorStop(0, "rgba(255,255,255,0.96)");
  bagGradient.addColorStop(1, "rgba(205,235,244,0.88)");
  ctx.fillStyle = bagGradient;
  roundRect(-20, -16, 40, 34, 8);
  ctx.strokeStyle = "#7ab8cc";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -12, 10, Math.PI, Math.PI * 2);
  ctx.stroke();
}

function drawCan() {
  const canGradient = ctx.createLinearGradient(-17, -22, 17, 22);
  canGradient.addColorStop(0, "#ff9d8d");
  canGradient.addColorStop(0.55, "#f16d6d");
  canGradient.addColorStop(1, "#b83d51");
  ctx.fillStyle = canGradient;
  roundRect(-17, -22, 34, 44, 7);
  ctx.fillStyle = "#f7d36f";
  ctx.fillRect(-17, -7, 34, 14);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
  ctx.strokeRect(-10, -16, 20, 32);
}

function drawOxygen() {
  ctx.fillStyle = "#42d6ff";
  roundRect(-13, -24, 26, 48, 10);
  ctx.fillStyle = "#e9fbff";
  roundRect(-8, -14, 16, 24, 6);
  ctx.fillStyle = "#1b8bb2";
  ctx.fillRect(-7, -31, 14, 9);
  ctx.strokeStyle = "#e9fbff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -36, 9, 0, Math.PI * 2);
  ctx.stroke();
}

function drawShield() {
  ctx.fillStyle = "#61a8ff";
  ctx.beginPath();
  ctx.moveTo(0, -27);
  ctx.lineTo(24, -14);
  ctx.lineTo(18, 16);
  ctx.lineTo(0, 29);
  ctx.lineTo(-18, 16);
  ctx.lineTo(-24, -14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
  ctx.beginPath();
  ctx.moveTo(0, -17);
  ctx.lineTo(12, -9);
  ctx.lineTo(8, 10);
  ctx.lineTo(0, 18);
  ctx.lineTo(-8, 10);
  ctx.lineTo(-12, -9);
  ctx.closePath();
  ctx.fill();
}

function drawNet() {
  ctx.strokeStyle = "#f6f0d5";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -4, 23, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2;
  for (let offset = -14; offset <= 14; offset += 7) {
    ctx.beginPath();
    ctx.moveTo(offset, -25);
    ctx.lineTo(offset * 0.45, 17);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-20, offset - 4);
    ctx.lineTo(20, offset - 4);
    ctx.stroke();
  }
  ctx.strokeStyle = "#8b5f36";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(15, 15);
  ctx.lineTo(30, 31);
  ctx.stroke();
}

function drawRescueWings() {
  const flutter = Math.sin(performance.now() * 0.012) * 3;
  ctx.save();
  ctx.shadowColor = "rgba(255, 241, 118, 0.72)";
  ctx.shadowBlur = 16;
  ctx.fillStyle = "#fff8dc";
  ctx.strokeStyle = "#ffc857";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(-15, 0, 18, 27 + flutter, -0.55, 0, Math.PI * 2);
  ctx.ellipse(15, 0, 18, 27 - flutter, 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ffdf6e";
  ctx.beginPath();
  ctx.arc(0, -3, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(i * 5, -18);
    ctx.lineTo(i * 3, 18);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCloth() {
  const clothGradient = ctx.createLinearGradient(-18, -18, 18, 22);
  clothGradient.addColorStop(0, "#cdb8ff");
  clothGradient.addColorStop(0.58, "#9d7be8");
  clothGradient.addColorStop(1, "#6c55b8");
  ctx.fillStyle = clothGradient;
  ctx.beginPath();
  ctx.moveTo(-22, -16);
  ctx.quadraticCurveTo(-6, -28, 8, -14);
  ctx.quadraticCurveTo(22, -2, 12, 17);
  ctx.quadraticCurveTo(-2, 25, -17, 14);
  ctx.quadraticCurveTo(-27, 3, -22, -16);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-12, -8);
  ctx.quadraticCurveTo(1, -2, 13, -8);
  ctx.stroke();
}

function drawStraw() {
  ctx.save();
  ctx.rotate(-0.35);
  ctx.strokeStyle = "#ff7ab3";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-20, 12);
  ctx.lineTo(6, -12);
  ctx.lineTo(21, -20);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
  ctx.lineWidth = 2.5;
  for (let offset = -13; offset <= 12; offset += 9) {
    ctx.beginPath();
    ctx.moveTo(offset, 10 - offset * 0.35);
    ctx.lineTo(offset + 5, 5 - offset * 0.35);
    ctx.stroke();
  }
  ctx.restore();
}

function drawNetTrash() {
  ctx.save();
  ctx.strokeStyle = "#b9d9d6";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, 25, 19, -0.2, 0, Math.PI * 2);
  ctx.stroke();
  for (let offset = -18; offset <= 18; offset += 9) {
    ctx.beginPath();
    ctx.moveTo(offset, -17);
    ctx.lineTo(offset * 0.45, 18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-22, offset * 0.55);
    ctx.lineTo(22, offset * 0.55);
    ctx.stroke();
  }
  ctx.strokeStyle = "#5f7f7c";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(-11, -4, 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawFish(color = "#ff9f43") {
  const time = performance.now() * 0.009;
  const tailWave = Math.sin(time) * 8;
  const finWave = Math.sin(time + 1.5) * 6;

  ctx.shadowColor = "rgba(3, 35, 49, 0.22)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 3;
  const bodyGradient = ctx.createLinearGradient(-24, -15, 22, 16);
  bodyGradient.addColorStop(0, lightenColor(color, 0.2));
  bodyGradient.addColorStop(0.58, color);
  bodyGradient.addColorStop(1, darkenColor(color, 0.22));
  ctx.fillStyle = bodyGradient;
  ctx.beginPath();
  ctx.ellipse(-3, 0, 25, 17, Math.sin(time) * 0.05, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-27, 0);
  ctx.lineTo(-48, -16 + tailWave);
  ctx.lineTo(-42, 0);
  ctx.lineTo(-48, 16 + tailWave);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  ctx.fillStyle = lightenColor(color, 0.25);
  ctx.beginPath();
  ctx.moveTo(-6, -13);
  ctx.quadraticCurveTo(5, -28 - finWave, 16, -11);
  ctx.quadraticCurveTo(5, -14, -6, -13);
  ctx.fill();

  ctx.fillStyle = darkenColor(color, 0.18);
  ctx.beginPath();
  ctx.moveTo(-4, 10);
  ctx.quadraticCurveTo(7, 18 + finWave, 17, 6);
  ctx.quadraticCurveTo(5, 9, -4, 10);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
  ctx.beginPath();
  ctx.ellipse(4, 2, 12, 9, -0.18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f7fbff";
  ctx.beginPath();
  ctx.arc(15, -5, 8, 0, Math.PI * 2);
  ctx.arc(26, -2, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#16323f";
  ctx.beginPath();
  ctx.arc(17, -5, 3.7, 0, Math.PI * 2);
  ctx.arc(27, -2, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.beginPath();
  ctx.arc(18, -7, 1.4, 0, Math.PI * 2);
  ctx.arc(28, -4, 1, 0, Math.PI * 2);
  ctx.fill();
}

function lightenColor(hex, amount) {
  const value = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.floor(((value >> 16) & 255) + 255 * amount));
  const g = Math.min(255, Math.floor(((value >> 8) & 255) + 255 * amount));
  const b = Math.min(255, Math.floor((value & 255) + 255 * amount));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function darkenColor(hex, amount) {
  const value = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.floor(((value >> 16) & 255) * (1 - amount)));
  const g = Math.max(0, Math.floor(((value >> 8) & 255) * (1 - amount)));
  const b = Math.max(0, Math.floor((value & 255) * (1 - amount)));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function drawSmallFishItem(smallFish) {
  ctx.save();
  ctx.translate(smallFish.x + smallFish.width / 2, smallFish.y + smallFish.height / 2);
  if (smallFish.direction < 0) ctx.scale(-1, 1);
  ctx.rotate(smallFish.rotation);
  drawFish(smallFish.color);
  ctx.restore();
}

function drawSquidItem(squid) {
  ctx.save();
  ctx.translate(squid.x + squid.width / 2, squid.y + squid.height / 2);
  if (squid.direction < 0) ctx.scale(-1, 1);
  ctx.rotate(squid.rotation);
  drawSquid(squid.color);
  ctx.restore();
}

function drawSquid(color = "#8f65d8") {
  const time = performance.now() * 0.008;
  const wiggle = Math.sin(time) * 4;
  const bodyGradient = ctx.createLinearGradient(-16, -26, 18, 28);
  bodyGradient.addColorStop(0, lightenColor(color, 0.22));
  bodyGradient.addColorStop(0.65, color);
  bodyGradient.addColorStop(1, darkenColor(color, 0.26));
  ctx.fillStyle = bodyGradient;
  ctx.beginPath();
  ctx.ellipse(0, -5, 24, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-20, 14);
  ctx.lineTo(-34, 30);
  ctx.lineTo(-12, 23);
  ctx.lineTo(0, 34);
  ctx.lineTo(12, 23);
  ctx.lineTo(34, 30);
  ctx.lineTo(20, 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = darkenColor(color, 0.18);
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(i * 7, 18);
    ctx.quadraticCurveTo(i * 9 + wiggle, 36, i * 5 - wiggle, 47);
    ctx.stroke();
  }
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(-8, -8, 7, 0, Math.PI * 2);
  ctx.arc(8, -8, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#16323f";
  ctx.beginPath();
  ctx.arc(-6, -8, 3, 0, Math.PI * 2);
  ctx.arc(10, -8, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawSharkItem(shark) {
  if (shark.warnTime > 0) drawSharkWarning(shark);
  ctx.save();
  ctx.translate(shark.x + shark.width / 2, shark.y + shark.height / 2);
  if (shark.direction < 0) ctx.scale(-1, 1);
  ctx.rotate(shark.rotation);
  drawShark();
  ctx.restore();
}

function drawSharkWarning(shark) {
  const x = shark.direction > 0 ? 34 : canvas.width - 34;
  const y = shark.y + shark.height / 2;
  const pulse = 1 + Math.sin(performance.now() * 0.018) * 0.12;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = "rgba(255, 75, 78, 0.92)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 28px Segoe UI, Tahoma, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("!", 0, 1);
  ctx.restore();
}

function drawShark() {
  const time = performance.now() * 0.008;
  const tailWave = Math.sin(time) * 7;
  ctx.shadowColor = "rgba(3, 35, 49, 0.28)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;
  const sharkGradient = ctx.createLinearGradient(-44, -22, 48, 24);
  sharkGradient.addColorStop(0, "#8095a3");
  sharkGradient.addColorStop(0.52, "#647887");
  sharkGradient.addColorStop(1, "#3f5360");
  ctx.fillStyle = sharkGradient;
  ctx.beginPath();
  ctx.ellipse(0, 0, 52, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-42, 0);
  ctx.lineTo(-72, -25 + tailWave);
  ctx.lineTo(-64, 0);
  ctx.lineTo(-72, 25 + tailWave);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.fillStyle = "#4a5e6b";
  ctx.beginPath();
  ctx.moveTo(-5, -19);
  ctx.lineTo(16, -45);
  ctx.lineTo(23, -15);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#f7fbff";
  ctx.beginPath();
  ctx.arc(29, -7, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#102633";
  ctx.beginPath();
  ctx.arc(31, -7, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#152936";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(22, -15);
  ctx.lineTo(35, -10);
  ctx.stroke();
  ctx.strokeStyle = "#16323f";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(37, 6);
  ctx.quadraticCurveTo(45, 13, 53, 6);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(41 + i * 4, 7);
    ctx.lineTo(43 + i * 4, 12);
    ctx.lineTo(45 + i * 4, 7);
    ctx.fill();
  }
}

function drawBackgroundFish(fishShadow) {
  ctx.save();
  ctx.globalAlpha = fishShadow.alpha;
  ctx.translate(fishShadow.x, fishShadow.y);
  if (fishShadow.direction < 0) ctx.scale(-1, 1);
  ctx.fillStyle = "#0b526a";
  ctx.beginPath();
  ctx.ellipse(0, 0, fishShadow.size, fishShadow.size * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-fishShadow.size * 0.85, 0);
  ctx.lineTo(-fishShadow.size * 1.45, -fishShadow.size * 0.42);
  ctx.lineTo(-fishShadow.size * 1.45, fishShadow.size * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFishSchools() {
  const stage = getCleanStage();
  if (stage < 2) return;
  const time = performance.now() * 0.00018;
  const schoolCount = stage >= 3 ? 3 : 1;
  ctx.save();
  for (let school = 0; school < schoolCount; school += 1) {
    const baseX = ((time * (120 + school * 38) + school * 290) % (canvas.width + 220)) - 110;
    const baseY = 105 + school * 72 + Math.sin(time * 16 + school) * 18;
    ctx.globalAlpha = 0.12 + stage * 0.025;
    ctx.fillStyle = "#063f56";
    for (let i = 0; i < 9 + stage * 2; i += 1) {
      const x = baseX - i * 18;
      const y = baseY + Math.sin(time * 30 + i * 0.7 + school) * 13 + (i % 3) * 6;
      ctx.beginPath();
      ctx.ellipse(x, y, 10, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - 9, y);
      ctx.lineTo(x - 16, y - 5);
      ctx.lineTo(x - 16, y + 5);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawJellyfish(jelly) {
  ctx.save();
  ctx.globalAlpha = 0.42;
  ctx.translate(jelly.x, jelly.y);
  ctx.fillStyle = jelly.color;
  ctx.beginPath();
  ctx.arc(0, 0, jelly.size, Math.PI, Math.PI * 2);
  ctx.lineTo(jelly.size, 3);
  ctx.lineTo(-jelly.size, 3);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = jelly.color;
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(i * jelly.size * 0.28, 2);
    ctx.quadraticCurveTo(i * 6, 18, i * 3, 34 + Math.sin(jelly.wobble + i) * 8);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSeahorse(horse) {
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.translate(horse.x, horse.y);
  ctx.scale(horse.scale, horse.scale);
  ctx.fillStyle = "#f0b35d";
  ctx.beginPath();
  ctx.ellipse(0, 0, 10, 18, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(5, -21, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#f0b35d";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 15);
  ctx.quadraticCurveTo(-14, 28, 0, 36);
  ctx.quadraticCurveTo(10, 42, 7, 30);
  ctx.stroke();
  ctx.fillStyle = "#10303b";
  ctx.beginPath();
  ctx.arc(8, -23, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawWhale(currentWhale) {
  ctx.save();
  ctx.globalAlpha = 0.72;
  ctx.translate(currentWhale.x + currentWhale.width / 2, currentWhale.y + currentWhale.height / 2);
  if (currentWhale.direction < 0) ctx.scale(-1, 1);
  const time = performance.now() * 0.004;
  const tailWave = Math.sin(time) * 8;
  ctx.shadowColor = "rgba(3, 35, 49, 0.20)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 7;
  const whaleGradient = ctx.createLinearGradient(-116, -52, 124, 58);
  whaleGradient.addColorStop(0, "#4a8caf");
  whaleGradient.addColorStop(0.52, "#346f8f");
  whaleGradient.addColorStop(1, "#1f5574");
  ctx.fillStyle = whaleGradient;
  ctx.beginPath();
  ctx.ellipse(0, 0, 155, 54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-132, 0);
  ctx.lineTo(-190, -42 + tailWave);
  ctx.lineTo(-168, 0);
  ctx.lineTo(-190, 42 + tailWave);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.fillStyle = "#74bfd6";
  ctx.beginPath();
  ctx.ellipse(38, 18, 74, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 210, 220, 0.55)";
  ctx.beginPath();
  ctx.ellipse(98, -2, 13, 7, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0e3342";
  ctx.beginPath();
  ctx.arc(84, -18, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.beginPath();
  ctx.arc(86, -20, 1.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#0e3342";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(95, -2, 14, Math.PI * 0.18, Math.PI * 0.78);
  ctx.stroke();
  ctx.restore();
}

function drawCleanSparkle(sparkle) {
  ctx.save();
  ctx.globalAlpha = clamp(sparkle.life / 2.6, 0, 1);
  ctx.translate(sparkle.x, sparkle.y);
  ctx.rotate(sparkle.rotation);
  ctx.fillStyle = "rgba(235, 255, 250, 0.95)";
  ctx.beginPath();
  ctx.moveTo(0, -sparkle.radius * 2);
  ctx.lineTo(sparkle.radius * 0.65, -sparkle.radius * 0.65);
  ctx.lineTo(sparkle.radius * 2, 0);
  ctx.lineTo(sparkle.radius * 0.65, sparkle.radius * 0.65);
  ctx.lineTo(0, sparkle.radius * 2);
  ctx.lineTo(-sparkle.radius * 0.65, sparkle.radius * 0.65);
  ctx.lineTo(-sparkle.radius * 2, 0);
  ctx.lineTo(-sparkle.radius * 0.65, -sparkle.radius * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFloatingText(text) {
  ctx.save();
  const alpha = clamp(text.life / 0.95, 0, 1);
  ctx.globalAlpha = alpha;
  ctx.translate(text.x, text.y);
  ctx.scale(text.scale, text.scale);
  ctx.font = "700 24px Segoe UI, Tahoma, sans-serif";
  ctx.textAlign = "center";
  ctx.lineWidth = 5;
  ctx.strokeStyle = "rgba(20, 52, 65, 0.75)";
  ctx.fillStyle = text.color;
  ctx.strokeText(text.text, 0, 0);
  ctx.fillText(text.text, 0, 0);
  ctx.restore();
}

function drawTrashProgress() {
  const trashLabel = t("trashHud") + " " + trashCollected + "/120";
  const scoreLabel = t("scoreLabel") + " " + score;
  ctx.save();
  const x = canvas.width - 198;
  const y = 20;
  const width = 174;
  const height = 72;
  ctx.fillStyle = "rgba(5, 45, 62, 0.46)";
  roundRect(x + 4, y + 5, width, height, 10);
  ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
  roundRect(x, y, width, height, 10);
  ctx.fillStyle = "rgba(28, 176, 202, 0.18)";
  roundRect(x + 8, y + 8, width - 16, 22, 7);
  ctx.font = "800 20px Segoe UI, Tahoma, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#e9fbff";
  ctx.fillStyle = "#0a5468";
  ctx.fillText(trashLabel, x + 16, y + 20);
  ctx.font = "800 18px Segoe UI, Tahoma, sans-serif";
  ctx.fillStyle = "#b77900";
  ctx.fillText(scoreLabel, x + 16, y + 52);
  ctx.restore();
}

function drawCleanlinessBar() {
  const percent = getCleanPercent();
  const x = 24;
  const y = 88;
  const width = 26;
  const height = 220;
  const filled = height * (percent / 100);
  ctx.save();
  ctx.fillStyle = "rgba(5, 35, 48, 0.42)";
  roundRect(x - 7, y - 34, 96, height + 72, 8);
  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  roundRect(x, y, width, height, 8);
  const gradient = ctx.createLinearGradient(0, y + height, 0, y);
  gradient.addColorStop(0, "#5caaa9");
  gradient.addColorStop(0.5, "#37cce2");
  gradient.addColorStop(1, "#fff176");
  ctx.fillStyle = gradient;
  roundRect(x, y + height - filled, width, filled, 8);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, width, height);
  ctx.font = "700 15px Segoe UI, Tahoma, sans-serif";
  ctx.textAlign = "left";
  ctx.fillStyle = "#e9fbff";
  ctx.fillText(t("oceanLabel"), x + 36, y + 18);
  ctx.font = "800 19px Segoe UI, Tahoma, sans-serif";
  ctx.fillText(percent + "%", x + 36, y + 43);
  ctx.font = "600 13px Segoe UI, Tahoma, sans-serif";
  ctx.fillStyle = "rgba(233, 251, 255, 0.9)";
  ctx.fillText(getCleanStageLabel(), x + 36, y + 66);
  ctx.restore();
}

function getCleanStageLabel() {
  const stage = getCleanStage();
  return t("cleanStage")[stage];
}

function drawSunRays() {
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = "#fff8c7";
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(90 + i * 170, 0);
    ctx.lineTo(155 + i * 170, 0);
    ctx.lineTo(265 + i * 170, canvas.height);
    ctx.lineTo(160 + i * 170, canvas.height);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawSoftSurfaceLight() {
  const stage = getCleanStage();
  const time = performance.now() * 0.00045;
  ctx.save();
  ctx.globalAlpha = 0.035 + stage * 0.012;
  ctx.fillStyle = "#f4fff2";
  for (let i = 0; i < 4; i += 1) {
    const drift = Math.sin(time + i) * 24;
    ctx.beginPath();
    ctx.moveTo(40 + i * 230 + drift, 0);
    ctx.lineTo(90 + i * 230 + drift, 0);
    ctx.lineTo(180 + i * 210 + drift * 0.4, canvas.height - 80);
    ctx.lineTo(105 + i * 210 + drift * 0.4, canvas.height - 80);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawGroundLives() {
  const x = 24;
  const y = canvas.height - 44;
  ctx.save();
  ctx.font = "700 18px Segoe UI, Tahoma, sans-serif";
  ctx.textAlign = "left";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(5, 35, 48, 0.7)";
  ctx.fillStyle = "#ff5d7d";
  activePlayers().forEach((player, index) => {
    const hearts = player.lives > 0 ? "♥ ".repeat(player.lives).trim() : "0";
    const label = gameMode === "solo" ? hearts : "P" + player.playerId + " " + hearts;
    ctx.strokeText(label, x, y - index * 24);
    ctx.fillText(label, x, y - index * 24);
  });
  ctx.restore();
}

function drawBlood(particle) {
  ctx.save();
  ctx.globalAlpha = clamp(particle.life / 0.8, 0, 1);
  ctx.translate(particle.x, particle.y);
  ctx.rotate(particle.rotation);
  if (particle.revive) {
    drawTinyStar(0, 0, particle.radius, "#fff176");
  } else {
    ctx.fillStyle = particle.combo ? "#fff176" : particle.shield ? "#76b7ff" : particle.heal ? "#6fffd2" : "#b3132f";
    ctx.beginPath();
    ctx.ellipse(0, 0, particle.radius, particle.radius * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBubble(bubble) {
  ctx.strokeStyle = "rgba(255, 255, 255, " + bubble.alpha + ")";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
  ctx.stroke();
}

function createBackgroundFish() {
  return Array.from({ length: 18 }, () => {
    const direction = Math.random() > 0.5 ? 1 : -1;
    const fishShadow = { direction };
    resetBackgroundFish(fishShadow, Math.random() * canvas.width, direction);
    return fishShadow;
  });
}

function resetBackgroundFish(fishShadow, x, direction) {
  fishShadow.x = x;
  fishShadow.direction = direction;
  fishShadow.baseY = 90 + Math.random() * 300;
  fishShadow.y = fishShadow.baseY;
  fishShadow.size = 10 + Math.random() * 18;
  fishShadow.speed = 24 + Math.random() * 48;
  fishShadow.waveHeight = 4 + Math.random() * 10;
  fishShadow.waveSpeed = 1.2 + Math.random() * 2;
  fishShadow.wobble = Math.random() * Math.PI * 2;
  fishShadow.alpha = 0.12 + Math.random() * 0.18;
}

function createJellyfish() {
  return Array.from({ length: 5 }, () => ({
    x: 80 + Math.random() * (canvas.width - 160),
    y: 130 + Math.random() * 300,
    size: 12 + Math.random() * 12,
    floatSpeed: 3 + Math.random() * 9,
    waveSpeed: 1.2 + Math.random() * 1.8,
    wobble: Math.random() * Math.PI * 2,
    color: Math.random() > 0.5 ? "#f5b9ff" : "#bcecff",
  }));
}

function createSeahorses() {
  return [
    { x: 118, baseY: canvas.height - 98, y: canvas.height - 98, scale: 0.78, wobble: 0, waveSpeed: 1.2 },
    { x: 850, baseY: canvas.height - 104, y: canvas.height - 104, scale: 0.66, wobble: 2, waveSpeed: 1.4 },
  ];
}

function createBubbles() {
  return Array.from({ length: 18 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: 3 + Math.random() * 9,
    speed: 18 + Math.random() * 42,
    alpha: 0.22 + Math.random() * 0.38,
  }));
}

function collides(a, b) {
  const inset = 12;
  return a.x + inset < b.x + b.width - inset &&
    a.x + a.width - inset > b.x + inset &&
    a.y + inset < b.y + b.height - inset &&
    a.y + a.height - inset > b.y + inset;
}

function roundRect(x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function normalizeControl(event) {
  const key = event.key.toLowerCase();
  if (event.code === "KeyA" || key === "a") return "a";
  if (event.code === "KeyD" || key === "d") return "d";
  if (event.code === "KeyW" || key === "w") return "w";
  if (event.code === "ArrowLeft" || key === "arrowleft") return "ArrowLeft";
  if (event.code === "ArrowRight" || key === "arrowright") return "ArrowRight";
  if (event.code === "ArrowUp" || key === "arrowup") return "ArrowUp";
  return "";
}

window.addEventListener("keydown", (event) => {
  const control = normalizeControl(event);
  if (control) {
    event.preventDefault();
    keys.add(control);
    if (control === "w" && !event.repeat) performJump(diver);
    if (control === "ArrowUp" && !event.repeat) performJump(gameMode === "solo" ? diver : playerTwo);
  }
});

window.addEventListener("keyup", (event) => {
  const control = normalizeControl(event);
  if (control) keys.delete(control);
});

restartButton.addEventListener("click", resetGame);
quickRestartButton.addEventListener("click", returnToModeSelect);
expandButton.addEventListener("click", toggleExpandedView);
canvas.addEventListener("pointerdown", handlePointerJump);
pauseButton.addEventListener("click", togglePause);
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && expandedView) expandedView = false;
  updateExpandButton();
});
languageButton.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "th" : "en");
});
modeButtons.forEach((button) => {
  button.addEventListener("click", () => setGameMode(button.dataset.mode));
});
pauseButton.disabled = true;

document.querySelectorAll(".touch-button").forEach((button) => {
  const control = button.dataset.control;
  const press = (event) => {
    event.preventDefault();
    ensureAudio();
    const mappedControl = getTouchControl(control);
    keys.add(mappedControl);
    if (mappedControl === "w") performJump(diver);
    if (mappedControl === "ArrowUp") performJump(playerTwo);
  };
  const release = (event) => {
    event.preventDefault();
    keys.delete(getTouchControl(control));
  };
  button.addEventListener("pointerdown", press);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("pointerleave", release);
});

function getTouchControl(control) {
  if (gameMode === "duo") return control;
  if (control === "ArrowLeft") return "a";
  if (control === "ArrowRight") return "d";
  if (control === "ArrowUp") return "w";
  return control;
}

bubbles = createBubbles();
backgroundFish = createBackgroundFish();
jellyfish = createJellyfish();
seahorses = createSeahorses();
setLanguage("en");
draw();




