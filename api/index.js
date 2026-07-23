// ============================================================
// MASTER API PROXY - ALL IN ONE
// ============================================================
// 🔑 Key: FIZZA (Permanent)
// 📢 Channel: https://t.me/Fizzahacking
// 👤 Owner: @FizzaGirl
// ============================================================

const REQUIRED_KEY = 'FIZZA'; // 🔥 सिर्फ यही एक Key

const CHANNEL = 'https://t.me/Fizzahacking';
const OWNER = '@FizzaGirl';

// ---------- सभी APIs की Mapping ----------
const API_ROUTES = {
  ip: (q) => `https://ip-dwy8.onrender.com/api/rackipapi?ip=${encodeURIComponent(q)}`,
  number: (q) => `https://number-to-info-s0ry.onrender.com/lookup/${encodeURIComponent(q)}`,
  ifsc: (q) => `https://vercei-kappa.vercel.app/ifsc?code=${encodeURIComponent(q)}`,
  vehicle: (q) => `https://vehicleinfo-byrack.vercel.app/api?search=${encodeURIComponent(q)}`,
  pincode: (q) => `https://rack-pincodeapi.vercel.app/api?search=${encodeURIComponent(q)}`,
  aqi: (q) => `https://rack-aqiinfos.vercel.app/api/aqi/${encodeURIComponent(q)}`,
  weather: (q) => `https://rack-weather.vercel.app/api/weather/${encodeURIComponent(q)}`,
  truecaller: (q) => `https://rack-72au.onrender.com/truecaller?q=${encodeURIComponent(q)}`,
  dns: (q) => `https://rack-72au.onrender.com/dns-lookup?q=${encodeURIComponent(q)}`,
  num: (q) => `https://exploitsindia.site/osint-api/number.php?exploits=${encodeURIComponent(q)}`,
};

// ---------- Clean JSON (हटाओ सारी ब्रांडिंग) ----------
function cleanObject(obj) {
  if (Array.isArray(obj)) {
    return obj.map(item => cleanObject(item));
  }
  if (obj && typeof obj === 'object') {
    const newObj = {};
    const blocked = [
      'username','user','name','fullname','displayname','handle',
      'channel','channelname','social','socialmedia','author',
      'creator','owner','admin','moderator','branding','promo',
      'promotional','sponsor','instagram','twitter','facebook',
      'youtube','tiktok','profile','avatar','picture','photo',
      'contact','email','phone','mobile','credits','credit',
      'attribution','source','copyright','license','terms','policy',
      'api_name','api_info','rack','yeuiin','kihoerack'
    ];
    for (const [key, value] of Object.entries(obj)) {
      const lower = key.toLowerCase();
      if (blocked.some(b => lower.includes(b))) continue;
      newObj[key] = cleanObject(value);
    }
    return newObj;
  }
  return obj;
}

// ---------- Clean Text (हटाओ सारी ब्रांडिंग) ----------
function cleanText(text) {
  const lines = text.split('\n');
  const blocked = [
    /@cyb3rs0ldier/i, /@yeuiin/i, /@kihoerack/i,
    /buy api/i, /support/i, /made by/i, /rack/i, /━+/
  ];
  const cleaned = lines.filter(line => {
    if (line.trim() === '') return false;
    for (const pattern of blocked) {
      if (pattern.test(line)) return false;
    }
    return true;
  });
  return cleaned.join('\n').trim();
}

// ---------- Main Handler (Vercel Style) ----------
export default async function handler(req, res) {
  // CORS enable
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { type, search, api_key, q, ip, code, city } = req.query;

  // 🔐 Key Check - सिर्फ FIZZA ही चलेगी
  if (api_key !== REQUIRED_KEY) {
    return res.status(401).json({
      error: 'Invalid API Key. Only "FIZZA" is allowed.',
      channel: CHANNEL,
      owner: OWNER
    });
  }

  // Validate Type
  if (!type || !API_ROUTES[type]) {
    return res.status(400).json({
      error: 'Invalid type. Supported: ' + Object.keys(API_ROUTES).join(', '),
      channel: CHANNEL,
      owner: OWNER
    });
  }

  // Search query
  const searchQuery = search || q || ip || code || city;
  if (!searchQuery) {
    return res.status(400).json({
      error: 'Missing search parameter (search, q, ip, code, city)',
      channel: CHANNEL,
      owner: OWNER
    });
  }

  const originalUrl = API_ROUTES[type](searchQuery);

  try {
    const response = await fetch(originalUrl);
    if (!response.ok) {
      return res.status(response.status).json({
        error: `Upstream error: ${response.status}`,
        channel: CHANNEL,
        owner: OWNER
      });
    }

    // ---------- Number API (Plain Text) ----------
    if (type === 'num') {
      let text = await response.text();
      text = cleanText(text);
      if (!text) text = 'No data found.';
      
      return res.status(200).send(
        text + '\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━\n' +
        'Channel: ' + CHANNEL + '\n' +
        'Owner: ' + OWNER + '\n' +
        '━━━━━━━━━━━━━━━━━━━━━━━━━━━'
      );
    }

    // ---------- JSON APIs ----------
    let data = await response.json();
    data = cleanObject(data);
    
    // अपनी ब्रांडिंग डालो
    data.channel = CHANNEL;
    data.owner = OWNER;

    res.status(200).json(data);

  } catch (err) {
    res.status(500).json({
      error: 'Internal server error: ' + err.message,
      channel: CHANNEL,
      owner: OWNER
    });
  }
                                                                                       }
