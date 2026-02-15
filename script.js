// ============================
// STROBURRY IA 🍓
// Offline + Internet Mode
// No API key required
// Admin + Memory + Mega Math + Translation + Wikipedia
// ============================

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const topicsList = document.getElementById("topicsList");
const topicSearch = document.getElementById("topicSearch");
const chatTitle = document.getElementById("chatTitle");
const typingIndicator = document.getElementById("typingIndicator");

const darkModeBtn = document.getElementById("darkModeBtn");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");

const languageSelect = document.getElementById("languageSelect");
const modeSelect = document.getElementById("modeSelect");

const adminCodeInput = document.getElementById("adminCodeInput");
const adminBtn = document.getElementById("adminBtn");
const adminPanel = document.getElementById("adminPanel");
const viewMemoryBtn = document.getElementById("viewMemoryBtn");
const clearMemoryBtn = document.getElementById("clearMemoryBtn");
const exportMemoryBtn = document.getElementById("exportMemoryBtn");
const importMemoryBtn = document.getElementById("importMemoryBtn");

const teachQuestion = document.getElementById("teachQuestion");
const teachAnswer = document.getElementById("teachAnswer");
const teachBtn = document.getElementById("teachBtn");

const blockWordInput = document.getElementById("blockWordInput");
const addBlockBtn = document.getElementById("addBlockBtn");
const viewBlockedBtn = document.getElementById("viewBlockedBtn");
const clearBlockedBtn = document.getElementById("clearBlockedBtn");

const hiddenFileInput = document.getElementById("hiddenFileInput");
const statusText = document.getElementById("statusText");

let currentMode = "General Chat 🍓";
let adminMode = false;

const ADMIN_CODE = "Odie260181";

// ============================
// STORAGE KEYS
// ============================
const KEY_MEMORY = "stroburry_memory";
const KEY_LANGUAGE = "stroburry_language";
const KEY_DARK = "stroburry_darkmode";
const KEY_BLOCKED = "stroburry_blocked_words";
const KEY_MODE = "stroburry_mode";

// ============================
// TOPICS
// ============================
const topics = [
  { name: "General Chat", emoji: "🍓" },
  { name: "Physics", emoji: "⚛️" },
  { name: "Biology", emoji: "🧬" },
  { name: "Mathematics", emoji: "🔢" },
  { name: "Programming", emoji: "💻" },
  { name: "Weather", emoji: "🌤️" },
  { name: "History", emoji: "🏛️" },
  { name: "Geography", emoji: "🌍" },
  { name: "Chemistry", emoji: "🧪" },
  { name: "Medicine", emoji: "🏥" },
  { name: "Psychology", emoji: "🧠" },
  { name: "Astronomy", emoji: "🌌" },
  { name: "Space", emoji: "🚀" },
  { name: "Cybersecurity", emoji: "🔐" },
  { name: "Robotics", emoji: "🤖" },
  { name: "Engineering", emoji: "🛠️" },
  { name: "Architecture", emoji: "🏗️" },
  { name: "Economics", emoji: "💰" },
  { name: "Business", emoji: "📈" },
  { name: "Marketing", emoji: "📣" },
  { name: "Languages", emoji: "🌎" },
  { name: "Literature", emoji: "📖" },
  { name: "Grammar", emoji: "✍️" },
  { name: "Art", emoji: "🎨" },
  { name: "Music", emoji: "🎼" },
  { name: "Movies", emoji: "🎬" },
  { name: "Video Games", emoji: "🎮" },
  { name: "Sports", emoji: "🏀" },
  { name: "Nutrition", emoji: "🍎" },
  { name: "Cooking", emoji: "🍳" },
  { name: "Animals", emoji: "🐶" },
  { name: "Environment", emoji: "♻️" },
  { name: "Politics", emoji: "🗳️" },
  { name: "Law", emoji: "⚖️" },
  { name: "Technology", emoji: "📱" },
  { name: "AI", emoji: "🤖" },
  { name: "Science", emoji: "🔬" },
  { name: "Education", emoji: "🎓" },
  { name: "Travel", emoji: "🗺️" },
  { name: "News", emoji: "📰" }
];

// ============================
// TRANSLATIONS UI
// ============================
const translations = {
  en: {
    hi: "🍓 Hi! I'm Stroburry IA. Ask me anything!",
    modeChanged: "🍓 Mode changed to:",
    chatCleared: "🍓 Chat cleared.",
    languageChanged: "🌍 Language updated!",
    adminEnabled: "✅ Admin mode enabled!",
    adminWrong: "❌ Wrong admin code.",
    memoryCleared: "🗑️ Memory cleared.",
    noMemory: "📂 No memory saved yet.",
    memoryTitle: "📂 Saved Memory:",
    learned: "🧠 Learned:",
    unknown: "🍓 I don't know exactly, but I can try to help.",
    respect: "⚠️ Please be respectful.",
    illegal: "⛔ I can't help with illegal or dangerous requests.",
    blocked: "⛔ That word is blocked by admin.",
    wikiFail: "⚠️ Internet blocked. Using offline brain.",
    internetOn: "🌐 Internet mode enabled.",
    offlineOn: "📴 Offline mode enabled.",
    autoOn: "🤖 Auto mode enabled (Internet then Offline)."
  },
  es: {
    hi: "🍓 ¡Hola! Soy Stroburry IA. Pregúntame lo que quieras.",
    modeChanged: "🍓 Modo cambiado a:",
    chatCleared: "🍓 Chat limpiado.",
    languageChanged: "🌍 Idioma actualizado!",
    adminEnabled: "✅ ¡Modo admin activado!",
    adminWrong: "❌ Código admin incorrecto.",
    memoryCleared: "🗑️ Memoria borrada.",
    noMemory: "📂 No hay memoria guardada.",
    memoryTitle: "📂 Memoria guardada:",
    learned: "🧠 Aprendí:",
    unknown: "🍓 No lo sé exactamente, pero puedo intentar ayudarte.",
    respect: "⚠️ Sé respetuoso.",
    illegal: "⛔ No puedo ayudar con cosas ilegales o peligrosas.",
    blocked: "⛔ Esa palabra está bloqueada por admin.",
    wikiFail: "⚠️ Internet bloqueado. Usando cerebro offline.",
    internetOn: "🌐 Modo internet activado.",
    offlineOn: "📴 Modo offline activado.",
    autoOn: "🤖 Modo auto activado (Internet y si falla Offline)."
  }
};

function t(key) {
  const lang = languageSelect.value || "es";
  return (translations[lang] && translations[lang][key]) || translations["es"][key] || key;
}

// ============================
// MEMORY SYSTEM
// ============================
function loadMemory() {
  return JSON.parse(localStorage.getItem(KEY_MEMORY) || "{}");
}
function saveMemory(memory) {
  localStorage.setItem(KEY_MEMORY, JSON.stringify(memory));
}
function clearMemory() {
  localStorage.removeItem(KEY_MEMORY);
}

// ============================
// BLOCKED WORDS
// ============================
function loadBlockedWords() {
  return JSON.parse(localStorage.getItem(KEY_BLOCKED) || "[]");
}
function saveBlockedWords(words) {
  localStorage.setItem(KEY_BLOCKED, JSON.stringify(words));
}

// ============================
// LANGUAGE + MODE SAVE
// ============================
function loadLanguage() {
  const saved = localStorage.getItem(KEY_LANGUAGE);
  if (saved) languageSelect.value = saved;
}
function saveLanguage(lang) {
  localStorage.setItem(KEY_LANGUAGE, lang);
}
function loadMode() {
  const saved = localStorage.getItem(KEY_MODE);
  if (saved) modeSelect.value = saved;
}
function saveMode(mode) {
  localStorage.setItem(KEY_MODE, mode);
}

// ============================
// UI HELPERS
// ============================
function setStatus(text) {
  statusText.textContent = "Status: " + text;
}

function getTimeNow() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  const time = document.createElement("div");
  time.className = "time";
  time.textContent = getTimeNow();

  msg.appendChild(bubble);
  msg.appendChild(time);

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showTyping(show) {
  typingIndicator.style.display = show ? "block" : "none";
}

// ============================
// TOPICS RENDER
// ============================
function renderTopics(filter = "") {
  topicsList.innerHTML = "";

  topics
    .filter(tpc => tpc.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach((topic) => {
      const item = document.createElement("div");
      item.className = "topic";

      if (topic.name === "General Chat") item.classList.add("active");

      item.innerHTML = `
        <div class="topic-icon">${topic.emoji}</div>
        <div class="topic-name">${topic.name}</div>
      `;

      item.onclick = () => {
        document.querySelectorAll(".topic").forEach(x => x.classList.remove("active"));
        item.classList.add("active");

        currentMode = `${topic.name} ${topic.emoji}`;
        chatTitle.textContent = currentMode;

        addMessage(`${t("modeChanged")} ${currentMode}`, "bot");
      };

      topicsList.appendChild(item);
    });
}

// ============================
// SECURITY FILTERS
// ============================
function isUnsafe(text) {
  const lower = text.toLowerCase();

  const illegal = [
    "how to hack", "hack instagram", "steal", "rob",
    "make a bomb", "explosive", "meth", "cocaine",
    "how to kill", "weapon", "gun", "knife attack",
    "como hackear", "hackear", "robar", "bomba", "droga"
  ];

  if (illegal.some(w => lower.includes(w))) return "illegal";
  return null;
}

function containsBlockedWord(text) {
  const lower = text.toLowerCase();
  const blocked = loadBlockedWords();
  return blocked.some(w => w && lower.includes(w.toLowerCase()));
}

// ============================
// MEGA DATABASE (OFFLINE)
// ============================

// Big dictionary: definitions (basic wiki-style)
const encyclopedia = {
  "atom": "An atom is the smallest unit of matter that keeps the chemical properties of an element. It has protons, neutrons, and electrons.",
  "átomo": "Un átomo es la unidad más pequeña de la materia que conserva las propiedades químicas de un elemento. Tiene protones, neutrones y electrones.",
  "dog": "A dog is a domesticated mammal (Canis lupus familiaris) commonly kept as a pet. Dogs are known for loyalty and intelligence.",
  "perro": "Un perro es un mamífero domesticado (Canis lupus familiaris) que suele ser mascota. Es conocido por su lealtad e inteligencia.",
  "gravity": "Gravity is a force that attracts objects with mass toward each other. On Earth it pulls objects downward.",
  "gravedad": "La gravedad es una fuerza que atrae objetos con masa entre sí. En la Tierra hace que las cosas caigan al suelo.",
  "photosynthesis": "Photosynthesis is the process plants use to convert sunlight, water, and carbon dioxide into glucose and oxygen.",
  "fotosíntesis": "La fotosíntesis es el proceso por el cual las plantas convierten luz solar, agua y CO2 en glucosa y oxígeno.",
  "cell": "A cell is the basic unit of life. All living organisms are made of one or more cells.",
  "célula": "Una célula es la unidad básica de la vida. Todos los seres vivos están formados por una o más células.",
  "electricity": "Electricity is the flow of electric charge, usually through electrons in a conductor.",
  "electricidad": "La electricidad es el movimiento de carga eléctrica, normalmente electrones a través de un conductor.",
  "democracy": "Democracy is a form of government where people choose leaders by voting.",
  "democracia": "La democracia es un sistema de gobierno donde las personas eligen a sus líderes mediante votación.",
  "computer": "A computer is an electronic device that processes data and performs tasks using programs.",
  "computadora": "Una computadora es un dispositivo electrónico que procesa datos y realiza tareas usando programas."
};

// Capitals mega base (can expand forever)
const capitals = {
  "mexico": "Mexico City",
  "méxico": "Ciudad de México",
  "united states": "Washington, D.C.",
  "canada": "Ottawa",
  "france": "Paris",
  "germany": "Berlin",
  "spain": "Madrid",
  "italy": "Rome",
  "japan": "Tokyo",
  "china": "Beijing",
  "south korea": "Seoul",
  "brazil": "Brasília",
  "argentina": "Buenos Aires",
  "chile": "Santiago",
  "peru": "Lima",
  "colombia": "Bogotá",
  "russia": "Moscow",
  "ukraine": "Kyiv",
  "egypt": "Cairo",
  "australia": "Canberra",
  "india": "New Delhi",
  "united kingdom": "London",
  "portugal": "Lisbon",
  "netherlands": "Amsterdam",
  "belgium": "Brussels",
  "switzerland": "Bern",
  "sweden": "Stockholm",
  "norway": "Oslo",
  "finland": "Helsinki",
  "denmark": "Copenhagen",
  "poland": "Warsaw",
  "greece": "Athens",
  "turkey": "Ankara",
  "israel": "Jerusalem",
  "saudi arabia": "Riyadh",
  "iran": "Tehran",
  "iraq": "Baghdad",
  "pakistan": "Islamabad",
  "afghanistan": "Kabul",
  "south africa": "Pretoria",
  "nigeria": "Abuja",
  "kenya": "Nairobi",
  "morocco": "Rabat",
  "algeria": "Algiers",
  "venezuela": "Caracas",
  "ecuador": "Quito",
  "bolivia": "Sucre",
  "uruguay": "Montevideo",
  "paraguay": "Asunción",
  "cuba": "Havana",
  "dominican republic": "Santo Domingo"
};

// Continents
const continents = {
  "mexico": "North America",
  "united states": "North America",
  "canada": "North America",
  "brazil": "South America",
  "argentina": "South America",
  "france": "Europe",
  "germany": "Europe",
  "spain": "Europe",
  "china": "Asia",
  "japan": "Asia",
  "egypt": "Africa",
  "australia": "Oceania",
  "india": "Asia",
  "south africa": "Africa",
  "nigeria": "Africa",
  "russia": "Europe/Asia"
};

// Physics formulas
const physicsFormulas = {
  "newton second law": "F = m * a (Force = mass × acceleration)",
  "segunda ley de newton": "F = m * a (Fuerza = masa × aceleración)",
  "velocity": "v = d / t",
  "velocidad": "v = d / t",
  "acceleration": "a = Δv / t",
  "aceleración": "a = Δv / t",
  "density": "ρ = m / V",
  "densidad": "ρ = m / V",
  "work": "W = F * d",
  "trabajo": "W = F * d",
  "power": "P = W / t",
  "potencia": "P = W / t",
  "kinetic energy": "Ek = (1/2) * m * v^2",
  "energía cinética": "Ek = (1/2) * m * v^2",
  "potential energy": "Ep = m * g * h",
  "energía potencial": "Ep = m * g * h",
  "ohm law": "V = I * R",
  "ley de ohm": "V = I * R"
};

// Math constants
const mathConstants = {
  "pi": Math.PI,
  "π": Math.PI,
  "e": Math.E,
  "phi": 1.618033988749894
};

// Dictionary translation (basic)
const translateDictionary = {
  "hello": { es: "hola", fr: "bonjour", de: "hallo", ko: "안녕하세요", pt: "olá", it: "ciao" },
  "goodbye": { es: "adiós", fr: "au revoir", de: "tschüss", ko: "안녕", pt: "tchau", it: "arrivederci" },
  "dog": { es: "perro", fr: "chien", de: "hund", ko: "개", pt: "cachorro", it: "cane" },
  "cat": { es: "gato", fr: "chat", de: "katze", ko: "고양이", pt: "gato", it: "gatto" },
  "water": { es: "agua", fr: "eau", de: "wasser", ko: "물", pt: "água", it: "acqua" },
  "food": { es: "comida", fr: "nourriture", de: "essen", ko: "음식", pt: "comida", it: "cibo" }
};

// ============================
// MATH ENGINE (Scientific)
// ============================

function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0) return 1;
  let res = 1;
  for (let i = 1; i <= n; i++) res *= i;
  return res;
}

function degToRad(deg) {
  return deg * (Math.PI / 180);
}

function safeScientificMath(expression) {
  if (!expression) return null;

  let exp = expression.toLowerCase().trim();

  // Replace common words
  exp = exp.replace(/π/g, "pi");
  exp = exp.replace(/sen/g, "sin");
  exp = exp.replace(/raiz/g, "sqrt");
  exp = exp.replace(/raíz/g, "sqrt");

  // Replace constants
  exp = exp.replace(/\bpi\b/g, Math.PI.toString());
  exp = exp.replace(/\be\b/g, Math.E.toString());

  // Replace power operator
  exp = exp.replace(/\^/g, "**");

  // factorial: 5!
  exp = exp.replace(/(\d+)\!/g, (match, num) => {
    return factorial(parseInt(num));
  });

  // sqrt
  exp = exp.replace(/sqrt\(/g, "Math.sqrt(");

  // trig functions
  exp = exp.replace(/sin\(/g, "Math.sin(");
  exp = exp.replace(/cos\(/g, "Math.cos(");
  exp = exp.replace(/tan\(/g, "Math.tan(");

  // log base 10
  exp = exp.replace(/log\(/g, "Math.log10(");

  // ln
  exp = exp.replace(/ln\(/g, "Math.log(");

  // absolute
  exp = exp.replace(/abs\(/g, "Math.abs(");

  // exp()
  exp = exp.replace(/exp\(/g, "Math.exp(");

  // allowed characters
  if (!/^[0-9+\-*/().\s%*Mathsqrtincostanlogabsexp]+$/.test(exp)) {
    return null;
  }

  try {
    const result = Function(`"use strict"; return (${exp});`)();
    if (typeof result === "number" && !isNaN(result) && isFinite(result)) {
      return result;
    }
    return null;
  } catch {
    return null;
  }
}

// ============================
// BASIC NLP DETECTORS
// ============================
function detectQuestionType(text) {
  const lower = text.toLowerCase().trim();

  if (lower.startsWith("who") || lower.startsWith("quien") || lower.startsWith("quién")) return "who";
  if (lower.startsWith("what") || lower.startsWith("que") || lower.startsWith("qué")) return "what";
  if (lower.startsWith("where") || lower.startsWith("donde") || lower.startsWith("dónde")) return "where";
  if (lower.startsWith("when") || lower.startsWith("cuando") || lower.startsWith("cuándo")) return "when";
  if (lower.startsWith("why") || lower.startsWith("porque") || lower.startsWith("por qué")) return "why";
  if (lower.startsWith("how") || lower.startsWith("como") || lower.startsWith("cómo")) return "how";

  return "unknown";
}

function summarizeText(text) {
  let clean = text.replace(/\s+/g, " ").trim();
  if (clean.length < 100) return clean;

  const sentences = clean.split(". ");
  let summary = sentences.slice(0, 4).join(". ");
  if (!summary.endsWith(".")) summary += ".";
  return summary;
}

// ============================
// INTERNET MODE FUNCTIONS
// ============================

async function fetchWikipediaSummary(query) {
  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (data.extract) return data.extract;
    return null;
  } catch {
    return null;
  }
}

async function tryInternetAnswer(text) {
  const lower = text.toLowerCase().trim();

  // wikipedia command
  if (lower.startsWith("wiki ") || lower.startsWith("wikipedia ")) {
    let q = lower.replace("wiki", "").replace("wikipedia", "").trim();
    if (!q) return null;

    const wiki = await fetchWikipediaSummary(q);
    if (wiki) return `📚 Wikipedia:\n${wiki}`;
    return null;
  }

  // auto try if question starts with what is / who is
  if (lower.startsWith("what is ") || lower.startsWith("who is ") || lower.startsWith("qué es ") || lower.startsWith("quién es ")) {
    let q = lower
      .replace("what is", "")
      .replace("who is", "")
      .replace("qué es", "")
      .replace("quién es", "")
      .trim();

    if (q.length > 2) {
      const wiki = await fetchWikipediaSummary(q);
      if (wiki) return `📚 Wikipedia:\n${wiki}`;
    }
  }

  return null;
}

// ============================
// OFFLINE BRAIN ANSWERS
// ============================

function offlineAnswer(text) {
  const lower = text.toLowerCase().trim();

  // greetings
  const greetings = ["hi", "hello", "hey", "hola", "buenas", "bonjour", "hallo", "안녕"];
  if (greetings.includes(lower)) return t("hi");

  // translation commands
  if (lower.startsWith("translate ")) {
    const parts = lower.replace("translate", "").trim().split(" to ");
    if (parts.length === 2) {
      const word = parts[0].trim();
      const lang = parts[1].trim();
      if (translateDictionary[word] && translateDictionary[word][lang]) {
        return `🌍 Translation: "${word}" → "${translateDictionary[word][lang]}"`;
      }
      return `🍓 I don't have that translation saved offline.`;
    }
  }

  if (lower.startsWith("traduce ")) {
    const clean = lower.replace("traduce", "").trim();
    return `🌍 Traducción (básica offline):\n"${clean}" → (Necesito que especifiques idioma: ejemplo: "traduce hello a español")`;
  }

  if (lower.includes("como se dice") || lower.includes("cómo se dice")) {
    return `🌍 Usa este formato:\n"translate palabra to es"\nEjemplo: translate dog to es`;
  }

  // math mode / math detect
  const mathTry = safeScientificMath(text);
  if (mathTry !== null) {
    return `🔢 Result: ${mathTry}`;
  }

  // summarize
  if (lower.startsWith("summarize") || lower.startsWith("resume") || lower.startsWith("resumir")) {
    const clean = text
      .replace(/summarize/gi, "")
      .replace(/resume/gi, "")
      .replace(/resumir/gi, "")
      .trim();

    return `📌 Summary:\n${summarizeText(clean)}`;
  }

  // capital questions
  if (lower.includes("capital of") || lower.includes("capital de") || lower.includes("cuál es la capital de") || lower.includes("cual es la capital de")) {
    let country = lower
      .replace("what is the capital of", "")
      .replace("capital of", "")
      .replace("cuál es la capital de", "")
      .replace("cual es la capital de", "")
      .replace("capital de", "")
      .trim();

    if (capitals[country]) return `🏛️ Capital: ${capitals[country]}`;
    return `🍓 No tengo esa capital guardada todavía.`;
  }

  // continent questions
  if (lower.includes("continent") || lower.includes("continente")) {
    let country = lower
      .replace("what continent is", "")
      .replace("in", "")
      .replace("continente de", "")
      .replace("qué continente es", "")
      .replace("que continente es", "")
      .trim();

    if (continents[country]) return `🌍 ${country.toUpperCase()} is in ${continents[country]}.`;
    return `🍓 No tengo el continente de eso guardado.`;
  }

  // physics formulas
  for (const k in physicsFormulas) {
    if (lower.includes(k)) {
      return `⚛️ Physics Formula:\n${physicsFormulas[k]}`;
    }
  }

  // encyclopedia offline
  for (const key in encyclopedia) {
    if (lower === key || lower.includes("what is " + key) || lower.includes("qué es " + key) || lower.includes("que es " + key)) {
      return `📖 Definition:\n${encyclopedia[key]}`;
    }
  }

  // time offline
  if (lower.includes("hora") || lower.includes("time")) {
    const now = new Date();
    return `🕒 Hora local del dispositivo:\n${now.toLocaleString()}`;
  }

  // weather offline simulation
  if (lower.includes("clima") || lower.includes("weather")) {
    return `🌤️ Clima (OFFLINE SIMULADO):\nSoleado, 25°C\n📌 Nota: Para clima real necesitas modo Internet y que no esté bloqueado.`;
  }

  // default general smart answer
  const type = detectQuestionType(text);

  if (type === "who") return "🍓 Dime el nombre completo de la persona y te explico quién es (offline o Wikipedia si internet deja).";
  if (type === "what") return "🍓 Puedo definir conceptos. Escribe: 'qué es ...'.";
  if (type === "where") return "🍓 Dime el lugar y te digo dónde está (país/continente).";
  if (type === "when") return "🍓 Dime el evento y te digo la fecha si lo tengo en mi base offline.";
  if (type === "why") return "🍓 Puedo explicarte el porqué con lógica y ciencia. Dame contexto.";
  if (type === "how") return "🍓 Te puedo guiar paso a paso. Dime qué quieres hacer.";

  return t("unknown");
}

// ============================
// MAIN RESPONSE SYSTEM
// ============================
async function stroburryResponse(input) {
  const text = input.trim();
  const lower = text.toLowerCase();

  // security
  if (containsBlockedWord(text)) return t("blocked");

  const unsafe = isUnsafe(text);
  if (unsafe === "illegal") return t("illegal");

  // memory usage (learned data)
  const memory = loadMemory();
  for (const key in memory) {
    if (lower.includes(key)) {
      return `🧠 Memory:\n${memory[key]}`;
    }
  }

  const mode = modeSelect.value;

  // internet mode forced
  if (mode === "internet") {
    setStatus("Trying Internet...");
    const net = await tryInternetAnswer(text);
    if (net) return net;
    return `${t("wikiFail")}\n\n${offlineAnswer(text)}`;
  }

  // auto mode
  if (mode === "auto") {
    setStatus("Auto: Internet first...");
    const net = await tryInternetAnswer(text);
    if (net) return net;
    setStatus("Auto: fallback Offline...");
    return offlineAnswer(text);
  }

  // offline mode
  setStatus("Offline brain...");
  return offlineAnswer(text);
}

// ============================
// SEND MESSAGE
// ============================
async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  showTyping(true);

  setTimeout(async () => {
    const reply = await stroburryResponse(text);
    showTyping(false);
    addMessage(reply, "bot");
    setStatus("Ready");
  }, 450);
}

sendBtn.onclick = sendMessage;

userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// ============================
// SEARCH FILTER
// ============================
topicSearch.addEventListener("input", () => {
  renderTopics(topicSearch.value);
});

// ============================
// DARK MODE
// ============================
darkModeBtn.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(KEY_DARK, document.body.classList.contains("dark") ? "1" : "0");
};

// ============================
// CLEAR CHAT
// ============================
clearBtn.onclick = () => {
  chatBox.innerHTML = "";
  addMessage(t("chatCleared"), "bot");
};

// ============================
// DOWNLOAD CHAT
// ============================
downloadBtn.onclick = () => {
  let text = "";
  document.querySelectorAll(".message").forEach(msg => {
    const sender = msg.classList.contains("user") ? "User" : "Stroburry";
    const bubble = msg.querySelector(".bubble").textContent;
    text += `${sender}: ${bubble}\n\n`;
  });

  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "stroburry_chat.txt";
  link.click();
};

// ============================
// LANGUAGE
// ============================
languageSelect.addEventListener("change", () => {
  saveLanguage(languageSelect.value);
  addMessage(t("languageChanged"), "bot");
});

// ============================
// MODE SELECT
// ============================
modeSelect.addEventListener("change", () => {
  saveMode(modeSelect.value);

  if (modeSelect.value === "internet") addMessage(t("internetOn"), "bot");
  if (modeSelect.value === "offline") addMessage(t("offlineOn"), "bot");
  if (modeSelect.value === "auto") addMessage(t("autoOn"), "bot");
});

// ============================
// ADMIN SYSTEM
// ============================
adminBtn.onclick = () => {
  const code = adminCodeInput.value.trim();

  if (code === ADMIN_CODE) {
    adminMode = true;
    adminPanel.style.display = "block";
    addMessage(t("adminEnabled"), "bot");
  } else {
    addMessage(t("adminWrong"), "bot");
  }

  adminCodeInput.value = "";
};

viewMemoryBtn.onclick = () => {
  if (!adminMode) return;

  const memory = loadMemory();
  const keys = Object.keys(memory);

  if (keys.length === 0) {
    addMessage(t("noMemory"), "bot");
    return;
  }

  let output = `${t("memoryTitle")}\n\n`;
  keys.forEach(k => {
    output += `• ${k} = ${memory[k]}\n`;
  });

  addMessage(output, "bot");
};

clearMemoryBtn.onclick = () => {
  if (!adminMode) return;
  clearMemory();
  addMessage(t("memoryCleared"), "bot");
};

exportMemoryBtn.onclick = () => {
  if (!adminMode) return;

  const memory = loadMemory();
  const blob = new Blob([JSON.stringify(memory, null, 2)], { type: "application/json" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "stroburry_memory.json";
  link.click();
};

importMemoryBtn.onclick = () => {
  if (!adminMode) return;

  hiddenFileInput.click();

  hiddenFileInput.onchange = () => {
    const file = hiddenFileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        saveMemory(imported);
        addMessage("✅ Memory imported successfully!", "bot");
      } catch {
        addMessage("❌ Invalid JSON file.", "bot");
      }
    };
    reader.readAsText(file);
  };
};

// ============================
// TEACH SYSTEM (ADMIN ONLY)
// ============================
teachBtn.onclick = () => {
  if (!adminMode) return;

  const q = teachQuestion.value.trim().toLowerCase();
  const a = teachAnswer.value.trim();

  if (!q || !a) {
    addMessage("⚠️ Fill question and answer.", "bot");
    return;
  }

  const memory = loadMemory();
  memory[q] = a;
  saveMemory(memory);

  addMessage(`🧠 Learned:\n"${q}" = "${a}"`, "bot");

  teachQuestion.value = "";
  teachAnswer.value = "";
};

// ============================
// BLOCK WORDS ADMIN
// ============================
addBlockBtn.onclick = () => {
  if (!adminMode) return;

  const word = blockWordInput.value.trim().toLowerCase();
  if (!word) return;

  const blocked = loadBlockedWords();
  if (!blocked.includes(word)) blocked.push(word);
  saveBlockedWords(blocked);

  addMessage(`⛔ Word blocked: "${word}"`, "bot");
  blockWordInput.value = "";
};

viewBlockedBtn.onclick = () => {
  if (!adminMode) return;

  const blocked = loadBlockedWords();
  if (blocked.length === 0) {
    addMessage("⛔ No blocked words.", "bot");
    return;
  }

  addMessage("⛔ Blocked words:\n" + blocked.map(w => "• " + w).join("\n"), "bot");
};

clearBlockedBtn.onclick = () => {
  if (!adminMode) return;
  saveBlockedWords([]);
  addMessage("🗑️ Blocked words cleared.", "bot");
};

// ============================
// INIT LOAD
// ============================
renderTopics();
loadLanguage();
loadMode();

const savedDark = localStorage.getItem(KEY_DARK);
if (savedDark === "1") document.body.classList.add("dark");

addMessage(t("hi"), "bot");
setStatus("Ready");
