// Tokens ficticios del juego (no existen en ningún blockchain)
export const GAME_TOKENS = [
  { name: '$RUGCAT', emoji: '🐱', volatility: 'extreme' },
  { name: '$WOOF', emoji: '🐶', volatility: 'high' },
  { name: '$TROMPAS', emoji: '🇺🇸', volatility: 'chaotic' },
  { name: '$CLAUDI', emoji: '🇲🇽', volatility: 'medium' },
  { name: '$MUSKRAT', emoji: '🐀', volatility: 'high' },
  { name: '$PAPERHANDS', emoji: '🤲', volatility: 'low' },
  { name: '$NGMI', emoji: '💀', volatility: 'extreme' },
  { name: '$WAGMI', emoji: '🚀', volatility: 'medium' },
] as const

// Perfiles de volatilidad por tipo
export const VOLATILITY_PROFILES = {
  low: { rug: 0.01, dumpBig: 0.05, pumpBig: 0.08, pumpMid: 0.25, base: 0.06 },
  medium: { rug: 0.03, dumpBig: 0.07, pumpBig: 0.10, pumpMid: 0.30, base: 0.08 },
  high: { rug: 0.04, dumpBig: 0.10, pumpBig: 0.15, pumpMid: 0.35, base: 0.10 },
  chaotic: { rug: 0.06, dumpBig: 0.12, pumpBig: 0.18, pumpMid: 0.38, base: 0.12 },
  extreme: { rug: 0.08, dumpBig: 0.15, pumpBig: 0.22, pumpMid: 0.40, base: 0.14 },
} as const

// Cuentas de Twitter fake
export const TWITTER_ACCOUNTS = [
  { handle: '@DonaldTrompas', verified: true, avatar: '🇺🇸', bias: 'bullish' },
    { handle: '@ClaudeSheinbaum', verified: true, avatar: '🇲🇽', bias: 'neutral' },
    { handle: '@ElonMuskrat', verified: true, avatar: '🐀', bias: 'bullish' },
    { handle: '@CZ_Binancio', verified: false, avatar: '👁️', bias: 'neutral' },
    { handle: '@SBF_Libre', verified: false, avatar: '⛓️', bias: 'bearish' },
    { handle: '@VitalikButtering', verified: true, avatar: '👾', bias: 'bearish' },
    { handle: '@Ansems_mxl', verified: false, avatar: '🌮', bias: 'bullish' },
    { handle: '@anonymous_rug', verified: false, avatar: '🚩', bias: 'bearish' },
] as const

// Mensajes según estado del precio
export const TWEET_MESSAGES = {
  bullish: [
    'ESTE TOKEN ES GRANDE, BIGLY. YO LO DIJE 🇺🇸',
    'mi perro tiene $TOKEN y sabe más que los analistas 🐀',
    'no es consejo financiero pero... 👀 #SAFU',
    'LFG hermano esto va a 1000x, fué, ya fué, está fué 🌮🚀',
    'técnicamente ineficiente pero... compré un poco 🤫',
    'los que vendieron en el -20% lloren 😭 #diamondhands',
    'pump confirmado. fuentes: confía en mí 🔥',
  ],
  bearish: [
    'dev wallet moviéndose... 🚩🚩🚩',
    'desde mi celda veo el chart caer 😂 ⛓️',
    'confirmo es rug. fuente: soy el dev 🚩',
    'los KOLs callados... señal roja 👁️',
    'esto era predecible. gm a los que vendieron 🌮',
    'SEC investigando... nada que ver 👀',
    'liquidez removida. que descansen 🪦',
  ],
  neutral: [
    'consolidando antes del moon 🇺🇸💪',
    'acumulación institucional silenciosa 👁️',
    'alguien tiene el tg del dev? pregunta para un amigo 🌮',
    'sideways market = oportunidad de acumular 🤫',
    'gm a todos excepto a los que vendieron ayer 🚀',
  ],
} as const
// Mensajes del Panic Room
export const PANIC_MESSAGES = {
  pump: [
    'LFG HERMANO ESTO VA A 1000X 🚀🚀🚀',
    "I'm not selling. EVER. 💎",
    'llamando a mi mamá para que compre',
    'PUMP IT PUMP IT 🔥🔥',
    'los que vendieron lloren 😭',
    'comprando más en cada vela verde',
    'esto es el inicio del bull run hermanos',
  ],
  dump: [
    'es solo un retroceso, hodl 💎',
    'buy the dip gente, oportunidad',
    'esto pasa antes de cada pump grande',
    'acumulación institucional 👀',
    'los whales comprando aquí, confía',
    'manos de diamante = lambo eventual',
  ],
  rug: [
    'HELP. HELP. HELP.',
    'confirmo es rug bro sálvense',
    'vendo todo adiós familia los quiero 😭',
    'mi esposa me va a matar',
    'bro voy a trabajar de uber otra vez',
    'fue un honor degen con ustedes 🫡',
    'por qué confiamos en anon devs otra vez',
    'SELL SELL SELL SELL',
    'no puedo respirar',
  ],
  neutral: [
    '¿qué está pasando? alguien sabe algo?',
    'los KOLs callados... señal roja 🚩',
    'cuándo lambo ser??? es seria pregunta',
    'alguien tiene el tg del dev?',
    'gm a todos excepto a los que vendieron',
    'esto no es financiero advice pero... hodl?',
  ],
} as const
// Usuarios del Panic Room
export const PANIC_USERS = [
  { name: 'hodlordmexas', color: '#7c4dff' },
  { name: 'wen_lambo_ser', color: '#00e5ff' },
  { name: 'cryptomami69', color: '#ff6eb4' },
  { name: 'degenbot9000', color: '#00e676' },
  { name: 'anonymous_rug', color: '#ff1744' },
  { name: 'diamondhandz', color: '#ffd600' },
  { name: 'paperhands_pete', color: '#ff6d00' },
  { name: 'not_a_bot_bro', color: '#80cbc4' },
  { name: 'rugsurvivor2021', color: '#ce93d8' },
  { name: 'justholding_bro', color: '#a5d6a7' },
] as const
// Wallets fake para el on-chain feed
export const FAKE_WALLETS = [
  'whale69420', 'paperhands', 'iamdegen', 'rugmaster9000',
  'smartmoney', 'earlybuyer', 'lateape', 'sniper420',
  'jeetcatcher', 'hodlgang', 'exitscammer', 'diamondhands',
] as const
// Noticias fake para el powerup Fake Alpha
export const FAKE_NEWS = [
  // Bullish fake (mostrar cuando el precio va a bajar — para engañar)
  {
    title: 'BINANCE CONFIRMA LISTING DE $TOKEN',
    body: 'Fuentes internas confirmaron el listing para esta semana. Analistas de Cobie predicen +500% en las próximas 24 horas. El equipo no ha comentado.',
    sentiment: 'bullish' as const,
  },
  {
    title: 'ELON MUSKRAT COMPRÓ $10M EN $TOKEN',
    body: 'Wallet identificada como de ElonMuskrat acumuló posición masiva hace 3 minutos. Su perro también tiene exposición al token según fuentes cercanas.',
    sentiment: 'bullish' as const,
  },
  {
    title: 'PARTNERSHIP CON SOLANA FOUNDATION ANUNCIADO',
    body: 'El equipo de $TOKEN anunció integración oficial con Solana Foundation. Moon inminente según analistas técnicos anónimos de Twitter.',
    sentiment: 'bullish' as const,
  },
  // Bearish fake (mostrar cuando el precio va a subir — para engañar)
  {
    title: 'DEV WALLET VACIADA — RUG CONFIRMADO',
    body: 'La wallet del equipo desarrollador movió el 100% de sus tokens a Binance hace 2 minutos. Señales claras de exit scam según blockchain detectives.',
    sentiment: 'bearish' as const,
  },
  {
    title: 'SEC INVESTIGA $TOKEN — POSIBLE SUSPENSIÓN',
    body: 'La Comisión de Valores anunció investigación formal. Se espera suspensión de operaciones en exchanges centralizados en las próximas horas.',
    sentiment: 'bearish' as const,
  },
  {
    title: 'LIQUIDEZ REMOVIDA — POOL VACIADO',
    body: 'El pool de liquidez principal fue vaciado al 12% de su capacidad original. Múltiples wallets grandes ejecutaron exit coordinado en los últimos 5 minutos.',
    sentiment: 'bearish' as const,
  },
] as const
// Powerups config
export const POWERUPS_CONFIG = {
  fakenews: { emoji: '📰', name: 'Fake Alpha', desc: 'Muestra noticia falsa al rival', cost: 500, cooldown: 45000, duration: 0 },
  blackout: { emoji: '🌑', name: 'Lights Out', desc: 'Oscurece pantalla rival 9s', cost: 300, cooldown: 60000, duration: 9000 },
  chartflip: { emoji: '📊', name: 'Chart Flip', desc: 'Invierte gráfica rival 15s', cost: 400, cooldown: 50000, duration: 15000 },
  fakewhale: { emoji: '🐋', name: 'Fake Whale', desc: 'TX masiva falsa en feed rival', cost: 250, cooldown: 35000, duration: 20000 },
  timewarp: { emoji: '⏱️', name: 'Time Warp', desc: 'Velas del rival al doble velocidad 20s', cost: 600, cooldown: 90000, duration: 20000 },
  rugsignal: { emoji: '🔮', name: 'Rug Signal', desc: 'Alerta rug pull falsa al rival', cost: 350, cooldown: 55000, duration: 8000 },
} as const
