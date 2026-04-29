const SK = "aura-profile", TK = "aura-theme", BK = "aura-bg", MK = "aura-media";
const HBK = "aura-home-bg", HMK = "aura-home-media";

const GAME_DB = {
  "Minecraft":{icon:"⛏️",genre:"Sandbox",desc:"Build and explore infinite blocky worlds"},
  "Valorant":{icon:"🎯",genre:"Tactical FPS",desc:"5v5 tactical shooter with unique agent abilities"},
  "Fortnite":{icon:"🔨",genre:"Battle Royale",desc:"Battle royale with building and survival"},
  "GTA V":{icon:"🚗",genre:"Action",desc:"Open-world action adventure in a sprawling city"},
  "GTA VI":{icon:"🌴",genre:"Action",desc:"Next-gen open-world crime epic"},
  "League of Legends":{icon:"⚔️",genre:"MOBA",desc:"5v5 competitive multiplayer arena battles"},
  "Apex Legends":{icon:"🏆",genre:"Battle Royale",desc:"Fast-paced BR with unique legend abilities"},
  "CS2":{icon:"💣",genre:"FPS",desc:"Competitive 5v5 tactical first-person shooter"},
  "Roblox":{icon:"🧱",genre:"Platform",desc:"Create and play millions of user-made experiences"},
  "EA FC 25":{icon:"⚽",genre:"Sports",desc:"The world's most popular football simulation"},
  "Call of Duty: Warzone":{icon:"🎖️",genre:"Battle Royale",desc:"Free-to-play massive battle royale"},
  "Call of Duty: MW3":{icon:"🔫",genre:"FPS",desc:"Fast-paced military first-person shooter"},
  "Call of Duty: Black Ops 6":{icon:"🎖️",genre:"FPS",desc:"Tactical military combat shooter"},
  "Among Us":{icon:"🤥",genre:"Social",desc:"Find the impostor among your crewmates"},
  "Genshin Impact":{icon:"✨",genre:"Action RPG",desc:"Open-world fantasy adventure with elemental combat"},
  "Honkai: Star Rail":{icon:"🚂",genre:"Turn-Based RPG",desc:"Space fantasy RPG with strategic combat"},
  "Overwatch 2":{icon:"🦸",genre:"Hero Shooter",desc:"Team-based hero shooter with unique abilities"},
  "Rocket League":{icon:"🚀",genre:"Sports",desc:"Soccer with rocket-powered cars"},
  "Stardew Valley":{icon:"🌾",genre:"Simulation",desc:"Farm, fish, and befriend villagers in a cozy town"},
  "Terraria":{icon:"🌳",genre:"Sandbox",desc:"2D adventure with crafting, building, and bosses"},
  "Elden Ring":{icon:"🗡️",genre:"Action RPG",desc:"Epic open-world dark fantasy adventure"},
  "Zelda: TotK":{icon:"🧝",genre:"Adventure",desc:"Explore a vast kingdom with creative abilities"},
  "Pokémon Scarlet/Violet":{icon:"🔴",genre:"RPG",desc:"Catch, train, and battle with creatures"},
  "Destiny 2":{icon:"🌌",genre:"Looter Shooter",desc:"Sci-fi FPS with raids, strikes, and loot"},
  "PUBG":{icon:"🪖",genre:"Battle Royale",desc:"The original battle royale experience"},
  "Dota 2":{icon:"🛡️",genre:"MOBA",desc:"Deep strategic multiplayer arena game"},
  "Rainbow Six Siege":{icon:"🔰",genre:"Tactical FPS",desc:"Tactical team-based shooter with destructible maps"},
  "Rust":{icon:"🏚️",genre:"Survival",desc:"Harsh multiplayer survival crafting game"},
  "ARK: Survival Ascended":{icon:"🦖",genre:"Survival",desc:"Survive and tame dinosaurs in a prehistoric world"},
  "Palworld":{icon:"🐾",genre:"Survival",desc:"Creature-collecting open-world survival"},
  "Lethal Company":{icon:"👻",genre:"Horror",desc:"Co-op horror scavenging on abandoned moons"},
  "Phasmophobia":{icon:"👁️",genre:"Horror",desc:"Co-op ghost hunting with paranormal equipment"},
  "Dead by Daylight":{icon:"🪓",genre:"Horror",desc:"Asymmetric survival horror multiplayer"},
  "The Finals":{icon:"💥",genre:"FPS",desc:"Destructible arena team-based shooter"},
  "Helldivers 2":{icon:"🪲",genre:"Co-op Shooter",desc:"Co-op galactic bug-extermination shooter"},
  "Sea of Thieves":{icon:"🏴‍☠️",genre:"Adventure",desc:"Open-world pirate multiplayer adventure"},
  "No Man's Sky":{icon:"🪐",genre:"Exploration",desc:"Infinite procedurally generated space exploration"},
  "Warframe":{icon:"🤖",genre:"Action",desc:"Free-to-play sci-fi co-op action"},
  "Path of Exile":{icon:"⚡",genre:"Action RPG",desc:"Deep dark fantasy action RPG"},
  "Diablo IV":{icon:"😈",genre:"Action RPG",desc:"Dark gothic hack-and-slash RPG"},
  "World of Warcraft":{icon:"🐉",genre:"MMORPG",desc:"The legendary massively multiplayer RPG"},
  "Final Fantasy XIV":{icon:"⭐",genre:"MMORPG",desc:"Story-driven massively multiplayer RPG"},
  "Baldur's Gate 3":{icon:"🎭",genre:"RPG",desc:"Epic D&D-inspired role-playing adventure"},
  "Cyberpunk 2077":{icon:"🌃",genre:"Action RPG",desc:"Open-world futuristic dystopian RPG"},
  "Red Dead Redemption 2":{icon:"🤠",genre:"Action",desc:"Epic western open-world adventure"},
  "The Witcher 3":{icon:"🐺",genre:"Action RPG",desc:"Monster-hunting open-world fantasy RPG"},
  "Hogwarts Legacy":{icon:"🧙",genre:"Action RPG",desc:"Open-world wizarding world adventure"},
  "Spider-Man 2":{icon:"🕷️",genre:"Action",desc:"Marvel's open-world superhero adventure"},
  "God of War: Ragnarök":{icon:"🪓",genre:"Action",desc:"Norse mythology action-adventure epic"},
  "Hades II":{icon:"🔥",genre:"Roguelike",desc:"Fast-paced mythological roguelike dungeon crawler"},
  "Hollow Knight":{icon:"🦋",genre:"Metroidvania",desc:"Atmospheric hand-drawn bug adventure"},
  "Celeste":{icon:"🏔️",genre:"Platformer",desc:"Precision platformer about climbing a mountain"},
  "Cuphead":{icon:"🍵",genre:"Run & Gun",desc:"1930s cartoon-style run-and-gun action"},
  "Fall Guys":{icon:"👑",genre:"Party",desc:"Chaotic multiplayer obstacle course party game"},
  "Mario Kart 8":{icon:"🏎️",genre:"Racing",desc:"Nintendo's iconic kart racing game"},
  "Super Smash Bros. Ultimate":{icon:"👊",genre:"Fighting",desc:"Nintendo crossover platform fighter"},
  "Street Fighter 6":{icon:"🥊",genre:"Fighting",desc:"Iconic one-on-one fighting game"},
  "Mortal Kombat 1":{icon:"💀",genre:"Fighting",desc:"Brutal martial arts fighting game"},
  "Tekken 8":{icon:"🥋",genre:"Fighting",desc:"3D martial arts fighting game"},
  "NBA 2K25":{icon:"🏀",genre:"Sports",desc:"Basketball simulation sports game"},
  "Madden NFL 25":{icon:"🏈",genre:"Sports",desc:"American football simulation"},
  "FIFA/EA FC":{icon:"⚽",genre:"Sports",desc:"World's biggest football game"},
  "Gran Turismo 7":{icon:"🏁",genre:"Racing",desc:"Realistic racing simulation"},
  "Forza Horizon 5":{icon:"🚙",genre:"Racing",desc:"Open-world arcade racing in Mexico"},
  "Animal Crossing":{icon:"🏝️",genre:"Simulation",desc:"Relaxing island life simulation"},
  "The Sims 4":{icon:"💎",genre:"Simulation",desc:"Life simulation and building game"},
  "Satisfactory":{icon:"🏭",genre:"Factory",desc:"First-person factory building automation"},
  "Factorio":{icon:"⚙️",genre:"Factory",desc:"Complex factory building and automation"},
  "Cities: Skylines II":{icon:"🏙️",genre:"Simulation",desc:"Modern city-building simulation"},
  "Civilization VI":{icon:"🏛️",genre:"Strategy",desc:"Turn-based empire building strategy"},
  "Age of Empires IV":{icon:"🏰",genre:"RTS",desc:"Classic real-time strategy warfare"},
  "Stellaris":{icon:"🌟",genre:"Grand Strategy",desc:"Sci-fi grand strategy space empire"},
  "Total War: Warhammer III":{icon:"⚔️",genre:"Strategy",desc:"Epic fantasy real-time battles"},
  "It Takes Two":{icon:"💕",genre:"Co-op",desc:"Award-winning co-op adventure"},
  "Escape from Tarkov":{icon:"🎒",genre:"Tactical FPS",desc:"Hardcore tactical extraction shooter"},
  "Hunt: Showdown":{icon:"🐊",genre:"FPS",desc:"Bounty hunting in a dark swamp world"},
  "Deep Rock Galactic":{icon:"⛏️",genre:"Co-op Shooter",desc:"Co-op dwarf mining and bug fighting"},
  "Left 4 Dead 2":{icon:"🧟",genre:"Co-op Shooter",desc:"Classic co-op zombie shooter"},
  "Subnautica":{icon:"🐠",genre:"Survival",desc:"Underwater alien ocean survival"},
  "Resident Evil 4":{icon:"🧟",genre:"Horror",desc:"Legendary survival horror reimagined"},
  "Silent Hill 2":{icon:"🌫️",genre:"Horror",desc:"Psychological horror masterpiece"},
  "Sekiro":{icon:"⚔️",genre:"Action",desc:"Precision swordplay action adventure"},
  "Dark Souls III":{icon:"🔥",genre:"Action RPG",desc:"Punishing dark fantasy action RPG"},
  "Bloodborne":{icon:"🩸",genre:"Action RPG",desc:"Gothic Lovecraftian action RPG"},
  "Monster Hunter World":{icon:"🐲",genre:"Action RPG",desc:"Hunt massive monsters with friends"},
  "Persona 5 Royal":{icon:"🎭",genre:"JRPG",desc:"Stylish turn-based JRPG with social sim"},
  "Wuthering Waves":{icon:"🌊",genre:"Action RPG",desc:"Open-world action RPG with combo combat"},
  "Zenless Zone Zero":{icon:"📺",genre:"Action RPG",desc:"Urban fantasy action RPG"},
  "Mobile Legends":{icon:"📱",genre:"MOBA",desc:"Mobile 5v5 MOBA battles"},
  "Free Fire":{icon:"🔥",genre:"Battle Royale",desc:"Mobile battle royale shooter"},
  "Clash Royale":{icon:"👑",genre:"Strategy",desc:"Real-time card-based tower defense"},
  "Clash of Clans":{icon:"⚔️",genre:"Strategy",desc:"Strategic village building and warfare"},
  "Brawl Stars":{icon:"⭐",genre:"Action",desc:"Fast-paced multiplayer brawler"},
  "Candy Crush":{icon:"🍬",genre:"Puzzle",desc:"Match-three puzzle game"},
  "Geometry Dash":{icon:"🔷",genre:"Rhythm",desc:"Rhythm-based precision platformer"},
  "osu!":{icon:"🎯",genre:"Rhythm",desc:"Free-to-play rhythm game"},
  "Beat Saber":{icon:"⚔️",genre:"VR Rhythm",desc:"VR lightsaber rhythm game"},
};

const SOCIAL_ICONS = {
  "Instagram": '<i class="fa-brands fa-instagram"></i>',
  "Discord": '<i class="fa-brands fa-discord"></i>',
  "GitHub": '<i class="fa-brands fa-github"></i>',
  "Twitter": '<i class="fa-brands fa-x-twitter"></i>',
  "YouTube": '<i class="fa-brands fa-youtube"></i>',
  "TikTok": '<i class="fa-brands fa-tiktok"></i>',
  "Twitch": '<i class="fa-brands fa-twitch"></i>',
  "Spotify": '<i class="fa-brands fa-spotify"></i>',
  "LinkedIn": '<i class="fa-brands fa-linkedin"></i>',
  "Reddit": '<i class="fa-brands fa-reddit"></i>',
  "Steam": '<i class="fa-brands fa-steam"></i>',
  "Custom": '<i class="fa-solid fa-link"></i>'
};

const SONG_DB = {
  "Blinding Lights":"The Weeknd","Starboy":"The Weeknd","Save Your Tears":"The Weeknd","Die For You":"The Weeknd","After Hours":"The Weeknd",
  "Shape of You":"Ed Sheeran","Perfect":"Ed Sheeran","Thinking Out Loud":"Ed Sheeran","Bad Habits":"Ed Sheeran","Photograph":"Ed Sheeran",
  "Bohemian Rhapsody":"Queen","Don't Stop Me Now":"Queen","Somebody to Love":"Queen","We Will Rock You":"Queen",
  "Levitating":"Dua Lipa","Don't Start Now":"Dua Lipa","New Rules":"Dua Lipa","One Kiss":"Dua Lipa",
  "bad guy":"Billie Eilish","Lovely":"Billie Eilish","Happier Than Ever":"Billie Eilish","Birds of a Feather":"Billie Eilish","Ocean Eyes":"Billie Eilish",
  "As It Was":"Harry Styles","Watermelon Sugar":"Harry Styles","Sign of the Times":"Harry Styles","Late Night Talking":"Harry Styles",
  "Stay":"The Kid LAROI & Justin Bieber","Peaches":"Justin Bieber","Sorry":"Justin Bieber","Love Yourself":"Justin Bieber",
  "Anti-Hero":"Taylor Swift","Cruel Summer":"Taylor Swift","Shake It Off":"Taylor Swift","Love Story":"Taylor Swift","Blank Space":"Taylor Swift","Fortnight":"Taylor Swift",
  "drivers license":"Olivia Rodrigo","good 4 u":"Olivia Rodrigo","Vampire":"Olivia Rodrigo","deja vu":"Olivia Rodrigo",
  "Flowers":"Miley Cyrus","Wrecking Ball":"Miley Cyrus",
  "Heat Waves":"Glass Animals","Dreamland":"Glass Animals",
  "Bohemian Rhapsody":"Queen","Stairway to Heaven":"Led Zeppelin","Hotel California":"Eagles","Comfortably Numb":"Pink Floyd",
  "Smells Like Teen Spirit":"Nirvana","Come as You Are":"Nirvana",
  "Creep":"Radiohead","Karma Police":"Radiohead","No Surprises":"Radiohead",
  "Lose Yourself":"Eminem","Without Me":"Eminem","The Real Slim Shady":"Eminem","Mockingbird":"Eminem",
  "HUMBLE.":"Kendrick Lamar","Not Like Us":"Kendrick Lamar","LOYALTY.":"Kendrick Lamar","DNA.":"Kendrick Lamar","Money Trees":"Kendrick Lamar",
  "Sicko Mode":"Travis Scott","HIGHEST IN THE ROOM":"Travis Scott","goosebumps":"Travis Scott","FE!N":"Travis Scott",
  "One Dance":"Drake","God's Plan":"Drake","Hotline Bling":"Drake","Rich Flex":"Drake",
  "Sunflower":"Post Malone","Circles":"Post Malone","Congratulations":"Post Malone","rockstar":"Post Malone",
  "Lucid Dreams":"Juice WRLD","Robbery":"Juice WRLD","All Girls Are the Same":"Juice WRLD",
  "See You Again":"Wiz Khalifa","Earned It":"The Weeknd","Call Me Maybe":"Carly Rae Jepsen",
  "Old Town Road":"Lil Nas X","MONTERO":"Lil Nas X",
  "Senorita":"Shawn Mendes & Camila Cabello","Stitches":"Shawn Mendes","Treat You Better":"Shawn Mendes",
  "7 rings":"Ariana Grande","thank u, next":"Ariana Grande","positions":"Ariana Grande","Into You":"Ariana Grande","we can't be friends":"Ariana Grande",
  "Uptown Funk":"Bruno Mars","Just the Way You Are":"Bruno Mars","24K Magic":"Bruno Mars","That's What I Like":"Bruno Mars",
  "Someone Like You":"Adele","Rolling in the Deep":"Adele","Hello":"Adele","Easy On Me":"Adele",
  "Havana":"Camila Cabello","Señorita":"Camila Cabello",
  "Despacito":"Luis Fonsi","Bailando":"Enrique Iglesias",
  "Dynamite":"BTS","Butter":"BTS","Boy With Luv":"BTS","Spring Day":"BTS","Fake Love":"BTS",
  "How You Like That":"BLACKPINK","Pink Venom":"BLACKPINK","DDU-DU DDU-DU":"BLACKPINK","Kill This Love":"BLACKPINK",
  "Gangnam Style":"PSY","Gentleman":"PSY",
  "Believer":"Imagine Dragons","Thunder":"Imagine Dragons","Radioactive":"Imagine Dragons","Demons":"Imagine Dragons","Enemy":"Imagine Dragons",
  "Counting Stars":"OneRepublic","Apologize":"OneRepublic","Secrets":"OneRepublic",
  "Viva la Vida":"Coldplay","Yellow":"Coldplay","The Scientist":"Coldplay","Something Just Like This":"Coldplay","Fix You":"Coldplay","A Sky Full of Stars":"Coldplay",
  "Closer":"The Chainsmokers","Roses":"The Chainsmokers","Don't Let Me Down":"The Chainsmokers",
  "Faded":"Alan Walker","Alone":"Alan Walker","On My Way":"Alan Walker",
  "Wake Me Up":"Avicii","Levels":"Avicii","Hey Brother":"Avicii","Waiting for Love":"Avicii",
  "Titanium":"David Guetta","Turn Me On":"David Guetta",
  "Lean On":"Major Lazer & DJ Snake","Let Me Love You":"DJ Snake","Taki Taki":"DJ Snake",
  "This Is What You Came For":"Calvin Harris","Summer":"Calvin Harris","Feel So Close":"Calvin Harris",
  "Midnight City":"M83","Nightcall":"Kavinsky","A Real Hero":"College",
  "Stressed Out":"Twenty One Pilots","Heathens":"Twenty One Pilots","Ride":"Twenty One Pilots",
  "Sweater Weather":"The Neighbourhood","Daddy Issues":"The Neighbourhood",
  "Mr. Brightside":"The Killers","Somebody Told Me":"The Killers",
  "Take Me to Church":"Hozier","Too Sweet":"Hozier",
  "Glimpse of Us":"Joji","Slow Dancing in the Dark":"Joji","YEAH RIGHT":"Joji",
  "After Dark":"Mr.Kitty","Resonance":"HOME",
  "Robbery":"Juice WRLD","XO TOUR Llif3":"Lil Uzi Vert","Just Wanna Rock":"Lil Uzi Vert",
  "STARS":"Marshmello","Happier":"Marshmello","Alone":"Marshmello",
  "Cradles":"Sub Urban","UGH!":"Sub Urban",
  "lovely":"Billie Eilish & Khalid","Location":"Khalid","Young Dumb & Broke":"Khalid","Talk":"Khalid",
  "Peach (Lobster)":"Waterparks","Turbulent":"Waterparks",
  "Space Song":"Beach House","Silver Soul":"Beach House",
  "Do I Wanna Know?":"Arctic Monkeys","505":"Arctic Monkeys","R U Mine?":"Arctic Monkeys","Why'd You Only Call Me When You're High?":"Arctic Monkeys",
  "Redbone":"Childish Gambino","This Is America":"Childish Gambino",
  "LOVE.":"Kendrick Lamar","Swimming Pools":"Kendrick Lamar","All The Stars":"Kendrick Lamar",
  "Numb":"Linkin Park","In the End":"Linkin Park","Crawling":"Linkin Park","New Divide":"Linkin Park",
  "Under Pressure":"Queen & David Bowie","Starman":"David Bowie","Heroes":"David Bowie",
  "Paint It Black":"Rolling Stones","Sympathy for the Devil":"Rolling Stones",
  "Come Together":"The Beatles","Let It Be":"The Beatles","Hey Jude":"The Beatles","Yesterday":"The Beatles",
  "Wish You Were Here":"Pink Floyd","Another Brick in the Wall":"Pink Floyd",
  "Back in Black":"AC/DC","Thunderstruck":"AC/DC","Highway to Hell":"AC/DC",
  "Sweet Child O' Mine":"Guns N' Roses","November Rain":"Guns N' Roses","Welcome to the Jungle":"Guns N' Roses",
  "Wonderwall":"Oasis","Don't Look Back in Anger":"Oasis",
  "Iris":"Goo Goo Dolls","Black Hole Sun":"Soundgarden",
  "Enter Sandman":"Metallica","Nothing Else Matters":"Metallica","Master of Puppets":"Metallica",
  "Zombie":"The Cranberries","Dream On":"Aerosmith","Livin' on a Prayer":"Bon Jovi",
  "I Will Always Love You":"Whitney Houston","Respect":"Aretha Franklin",
  "Superstition":"Stevie Wonder","Billie Jean":"Michael Jackson","Thriller":"Michael Jackson","Beat It":"Michael Jackson",
  "Purple Rain":"Prince","Let's Go Crazy":"Prince",
  "No Diggity":"Blackstreet","Alright":"Kendrick Lamar",
  "RAPSTAR":"Polo G","Industry Baby":"Lil Nas X","Doja":"Central Cee","Sprinter":"Dave & Central Cee",
  "Espresso":"Sabrina Carpenter","Please Please Please":"Sabrina Carpenter","Nonsense":"Sabrina Carpenter",
  "Paint the Town Red":"Doja Cat","Say So":"Doja Cat","Kiss Me More":"Doja Cat",
  "Snooze":"SZA","Kill Bill":"SZA","Good Days":"SZA",
  "Watermelon Sugar":"Harry Styles","Golden":"Harry Styles",
  "Stargazing":"Myles Smith","Solo":"Myles Smith",
};

const DEFAULT = {
  name:"Alex Doe", pronouns:"he/him",
  status:{ text:"Building cool things on the internet.", at:null },
  about:{ text:"Software engineer and designer based in NY. I love creating beautiful and functional user experiences.", at:null },
  quote:"Less, but better.",
  music:"Electronic ambient",
  games:[
    { name:"Minecraft", icon:"⛏️", genre:"Sandbox", desc:"Build and explore infinite blocky worlds" },
    { name:"Valorant", icon:"🎯", genre:"Tactical FPS", desc:"5v5 tactical shooter with unique agent abilities" },
  ],
  playlist:[
    { title:"Midnight City", artist:"M83" },
    { title:"Nightcall", artist:"Kavinsky" },
  ],
  socials:[
    { name:"GitHub", icon:"🐙", url:"#" },
    { name:"Twitter", icon:"🐦", url:"#" },
  ],
  vibes:["Engineering", "Design", "Photography"],
  avatar:""
};

let P = {}, editMode = false, isOwner = false;

// ---- Init ----
document.addEventListener("DOMContentLoaded", () => {
  isOwner = new URLSearchParams(window.location.search).has("owner");
  if (!isOwner) document.body.classList.add("visitor-mode");
  load(); loadTheme(); loadBg(); populateGameSuggestions(); render(); bind();
});

function load() {
  const s = localStorage.getItem(SK);
  P = s ? JSON.parse(s) : JSON.parse(JSON.stringify(DEFAULT));
}
function save() { localStorage.setItem(SK, JSON.stringify(P)); markDirty(); }

// ---- Theme ----
function loadTheme() {
  if (localStorage.getItem(TK)==="dark") {
    document.documentElement.setAttribute("data-theme","dark");
    document.getElementById("theme-icon").textContent="☀️";
  } else {
    document.getElementById("theme-icon").textContent="🌙";
  }
}
function toggleTheme() {
  document.body.classList.add("theme-transition");
  setTimeout(() => document.body.classList.remove("theme-transition"), 400);
  const d = document.documentElement.getAttribute("data-theme")==="dark";
  document.documentElement[d?"removeAttribute":"setAttribute"]("data-theme", d?undefined:"dark");
  document.getElementById("theme-icon").textContent = d?"🌙":"☀️";
  localStorage.setItem(TK, d?"light":"dark");
}

// ---- Background ----
const DB_NAME = "AuraDB", STORE_NAME = "media";
function initDB() {
  return new Promise((res, rej) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = e => e.target.result.createObjectStore(STORE_NAME);
    req.onsuccess = () => res(req.result);
    req.onerror = () => rej(req.error);
  });
}
async function saveMediaDB(k, v) {
  const db = await initDB();
  return new Promise(res => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(v, k);
    tx.oncomplete = res;
  });
}
async function getMediaDB(k) {
  const db = await initDB();
  return new Promise(res => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).get(k);
    req.onsuccess = () => res(req.result);
  });
}
async function clearMediaDB(k) {
  const db = await initDB();
  return new Promise(res => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(k);
    tx.oncomplete = res;
  });
}

async function loadBg() {
  await loadSingleBg(BK, MK, "profile");
  await loadSingleBg(HBK, HMK, "home");
}

async function loadSingleBg(bgKey, mediaKey, target) {
  const bg = localStorage.getItem(bgKey);
  const media = localStorage.getItem(mediaKey);
  if (media) {
    try {
      const m = JSON.parse(media);
      if (m.type === "image" && m.dbKey) {
        const data = await getMediaDB(m.dbKey);
        if (data) applyBgImage(data, true, target);
        return;
      }
      if (m.type === "video") { applyBgVideo(m.data, true, target); return; }
    } catch(e) {}
  }
  if (bg) applyBgPreset(bg, true, target);
  else if (target === "home") applyBgPreset("black", true, "home");
}

function applyBgPreset(val, skipSave=false, target=currentBgTarget) {
  clearBgMedia(true, target);
  const el = target === "profile" ? document.body : document.getElementById("home-screen");
  
  el.className = el.className.replace(/bg-[\w-]+/g,"").trim();
  el.style.background = "";
  
  if (val.startsWith("custom:")) {
    el.style.background = val.replace("custom:","");
  } else if (val === "black") {
    el.style.background = "#000";
  } else if (val !== "default") {
    el.classList.add("bg-" + val);
  }

  if (!skipSave) {
    localStorage.setItem(target === "profile" ? BK : HBK, val);
    markDirty();
  }
  updateBgUI();
}

function applyBgImage(fileOrBlob, skipSave=false, target=currentBgTarget) {
  clearBgMedia(skipSave, target);
  const layer = document.getElementById(target === "profile" ? "bg-image-layer" : "home-bg-layer");
  
  let url = fileOrBlob;
  if (fileOrBlob instanceof Blob) {
    url = URL.createObjectURL(fileOrBlob);
  }
  
  layer.src = url;
  layer.style.backgroundImage = "none";
  layer.classList.add("active");
  if (!skipSave) {
    const dbKey = target === "profile" ? "bg-image" : "home-image";
    localStorage.setItem(target === "profile" ? MK : HMK, JSON.stringify({ type:"image", dbKey }));
    saveMediaDB(dbKey, fileOrBlob);
    markDirty();
  }
}

function applyBgVideo(url, skipSave=false, target=currentBgTarget) {
  clearBgMedia(skipSave, target);
  const vid = document.getElementById(target === "profile" ? "bg-video" : "home-bg-video");
  vid.src = url; vid.classList.add("active");
  if (!skipSave) {
    localStorage.setItem(target === "profile" ? MK : HMK, JSON.stringify({ type:"video", data:url }));
    markDirty();
  }
}

function clearBgMedia(skipSave=false, target=currentBgTarget) {
  const layer = document.getElementById(target === "profile" ? "bg-image-layer" : "home-bg-layer");
  layer.classList.remove("active");
  setTimeout(() => { if(!layer.classList.contains("active")) { layer.removeAttribute("src"); layer.style.backgroundImage = "none"; } }, 500);
  const vid = document.getElementById(target === "profile" ? "bg-video" : "home-bg-video");
  vid.classList.remove("active"); vid.src = "";
  if (!skipSave) {
    localStorage.removeItem(target === "profile" ? MK : HMK);
    clearMediaDB(target === "profile" ? "bg-image" : "home-image");
    markDirty();
  }
}

function updateBgUI() {
  const key = currentBgTarget === "profile" ? BK : HBK;
  const val = localStorage.getItem(key) || (currentBgTarget === "home" ? "black" : "default");
  document.querySelectorAll(".bg-preset").forEach(p => p.classList.toggle("active", p.dataset.bg === val));
}

// ---- Relative Time ----
function relTime(iso) {
  if (!iso) return "";
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return Math.floor(diff/60) + "m ago";
  if (diff < 86400) return Math.floor(diff/3600) + "h ago";
  if (diff < 604800) return Math.floor(diff/86400) + "d ago";
  return new Date(iso).toLocaleDateString();
}

// ---- Render ----
function formatMarkdown(text) {
  if (!text) return "";
  let html = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  html = html.replace(/\*\*([\s\S]+?)\*\*/g, "<b>$1</b>");
  html = html.replace(/__([\s\S]+?)__/g, "<u>$1</u>");
  html = html.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:var(--accent);text-decoration:underline">$1</a>');
  return html;
}

function render() {
  const avatarSrc = P.avatar || genAvatar(P.name);
  document.getElementById("avatar-img").src = avatarSrc;
  document.getElementById("home-avatar").src = avatarSrc;
  
  document.getElementById("f-name").textContent = P.name;
  document.getElementById("home-name-display").textContent = P.name;
  
  document.getElementById("f-pronouns").textContent = P.pronouns;
  
  document.getElementById("f-status").innerHTML = formatMarkdown(P.status.text);
  document.getElementById("home-status-display").innerHTML = formatMarkdown(P.status.text);
  
  document.getElementById("f-about").innerHTML = formatMarkdown(P.about.text);
  document.getElementById("f-quote").innerHTML = formatMarkdown(P.quote);
  // Timestamps
  const tsS = document.getElementById("ts-status");
  const tsA = document.getElementById("ts-about");
  tsS.textContent = P.status.at ? "Updated " + relTime(P.status.at) : "";
  tsA.textContent = P.about.at ? "Updated " + relTime(P.about.at) : "";
  renderShelf(); renderPlaylist(); renderLinks(); renderVibes();
  fetchLiveSpotify();
  setTimeout(checkExpands, 50);
}

// ---- Live Spotify ----
async function fetchLiveSpotify() {
  const liveEl = document.getElementById("live-spotify");
  if (!liveEl) return;
  try {
    const res = await fetch("/api/now-playing");
    const data = await res.json();
    if (data.isPlaying) {
      document.getElementById("live-spotify-img").src = data.albumImageUrl || "";
      document.getElementById("live-spotify-title").textContent = data.title || "";
      document.getElementById("live-spotify-artist").textContent = data.artist || "";
      liveEl.style.display = "flex";
      liveEl.onclick = () => window.open(data.songUrl, "_blank");
      liveEl.style.cursor = "pointer";
    } else {
      liveEl.style.display = "none";
    }
  } catch(e) {
    liveEl.style.display = "none";
  }
}

function checkExpands() {
  const check = (contentId, wrapId, btnId, fadeId) => {
    const content = document.getElementById(contentId);
    const wrap = document.getElementById(wrapId);
    const btn = document.getElementById(btnId);
    const fade = document.getElementById(fadeId);
    if (!content || !wrap || !btn || !fade) return;
    
    wrap.classList.remove("expanded");
    btn.textContent = "Show More ▼";
    
    // 280px is the max-height defined in CSS
    if (content.scrollHeight > 280) {
      btn.style.display = "block";
      fade.style.display = "block";
    } else {
      btn.style.display = "none";
      fade.style.display = "none";
    }
  };
  check("f-about", "wrap-about", "btn-expand-about", "fade-about");
  check("shelf-list", "wrap-shelf", "btn-expand-shelf", "fade-shelf");
  check("playlist-list", "wrap-playlist", "btn-expand-playlist", "fade-playlist");
}

function toggleExpand(id) {
  const wrap = document.getElementById(`wrap-${id}`);
  const btn = document.getElementById(`btn-expand-${id}`);
  if (!wrap || !btn) return;
  
  const isExpanded = wrap.classList.contains("expanded");
  if (isExpanded) {
    wrap.classList.remove("expanded");
    btn.textContent = "Show More ▼";
  } else {
    wrap.classList.add("expanded");
    btn.textContent = "Show Less ▲";
  }
}

function genAvatar(name) {
  const c = document.createElement("canvas"); c.width=180; c.height=180;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0,0,180,180);
  g.addColorStop(0,"#7c5cfc"); g.addColorStop(1,"#f093fb");
  x.fillStyle=g; x.beginPath(); x.arc(90,90,90,0,Math.PI*2); x.fill();
  const ini = name.split(" ").map(w=>w[0]||"").join("").substring(0,2).toUpperCase();
  x.fillStyle="#fff"; x.font="bold 64px Nunito,sans-serif";
  x.textAlign="center"; x.textBaseline="middle"; x.fillText(ini,90,90);
  return c.toDataURL();
}

function renderShelf() {
  const el = document.getElementById("shelf-list"); el.innerHTML = "";
  P.games.forEach((g,i) => {
    const d = document.createElement("div"); d.className = "shelf-item";
    d.innerHTML = `<div class="item-icon">${g.icon}</div>
      <div class="item-body">
        <div class="item-name">${g.name}</div>
        <span class="item-genre">${g.genre}</span>
        <div class="item-desc">${g.desc}</div>
      </div>
      <button class="item-remove" data-type="game" data-i="${i}">✕</button>`;
    el.appendChild(d);
  });
  el.querySelectorAll(".item-remove").forEach(b => b.addEventListener("click", () => {
    P.games.splice(+b.dataset.i, 1); save(); renderShelf();
  }));
  setTimeout(checkExpands, 50);
}

function renderPlaylist() {
  const el = document.getElementById("playlist-list"); el.innerHTML = "";
  P.playlist.forEach((s,i) => {
    const d = document.createElement("div"); d.className = "playlist-item";
    d.style.cursor = "pointer";
    d.innerHTML = `<div class="item-icon"><i class="fa-brands fa-spotify" style="font-size:24px;color:#1DB954"></i></div>
      <div class="item-body">
        <div class="item-name">${s.title}</div>
        <span class="item-artist">${s.artist}</span>
      </div>
      <div class="music-visualizer">
        <div class="music-bar"></div><div class="music-bar"></div><div class="music-bar"></div><div class="music-bar"></div>
      </div>
      <button class="item-remove" data-type="song" data-i="${i}">✕</button>`;
    d.addEventListener("click", (e) => {
      if (e.target.closest(".item-remove") || editMode) return;
      const url = s.url || s.spotifyUrl || ("https://open.spotify.com/search/" + encodeURIComponent(s.title + " " + s.artist));
      window.open(url, "_blank");
    });
    el.appendChild(d);
  });
  el.querySelectorAll(".item-remove").forEach(b => b.addEventListener("click", () => {
    P.playlist.splice(+b.dataset.i, 1); save(); renderPlaylist();
  }));
  setTimeout(checkExpands, 50);
}

function renderLinks() {
  const el = document.getElementById("links-list"); el.innerHTML = "";
  P.socials.forEach((s,i) => {
    const a = document.createElement("a"); a.className = "link-item";
    a.href = s.url; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = `<span class="link-icon">${SOCIAL_ICONS[s.name] || s.icon}</span>${s.name}<button class="link-remove" data-i="${i}">✕</button>`;
    a.querySelector(".link-remove").addEventListener("click", (e) => {
      e.preventDefault(); e.stopPropagation();
      P.socials.splice(i, 1); save(); renderLinks();
    });
    el.appendChild(a);
  });
}

function renderVibes() {
  const el = document.getElementById("vibes-list"); el.innerHTML = "";
  P.vibes.forEach((v,i) => {
    const s = document.createElement("span"); s.className = "vibe-tag";
    s.innerHTML = `${v}<button class="vibe-remove" data-i="${i}">✕</button>`;
    s.querySelector(".vibe-remove").addEventListener("click", () => {
      P.vibes.splice(i, 1); save(); renderVibes();
    });
    el.appendChild(s);
  });
}

// ---- Game Suggestions ----
function populateGameSuggestions() {
  const dl = document.getElementById("game-suggestions");
  Object.keys(GAME_DB).forEach(name => {
    const opt = document.createElement("option"); opt.value = name; dl.appendChild(opt);
  });
}

// ---- Spotify API ----
let spotifyToken = null;
let spotifyTokenExpiry = 0;

async function getSpotifyToken() {
  if (spotifyToken && Date.now() < spotifyTokenExpiry) return spotifyToken;
  const cid = localStorage.getItem("spotify-cid");
  const csec = localStorage.getItem("spotify-csec");
  if (!cid || !csec) return null;
  try {
    const res = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Authorization": "Basic " + btoa(cid + ":" + csec)
      },
      body: "grant_type=client_credentials"
    });
    if (!res.ok) return null;
    const data = await res.json();
    spotifyToken = data.access_token;
    spotifyTokenExpiry = Date.now() + (data.expires_in * 1000) - 60000;
    return spotifyToken;
  } catch(e) { return null; }
}

async function spotifySearch(query) {
  const results = document.getElementById("spotify-results");
  const token = await getSpotifyToken();
  if (!token) {
    // Fallback to local DB
    const matches = Object.keys(SONG_DB).filter(t => t.toLowerCase().includes(query.toLowerCase())).slice(0, 8);
    if (matches.length === 0) {
      results.innerHTML = '<div class="spotify-searching">No results. Add Spotify API in Settings → Spotify tab</div>';
      return;
    }
    results.innerHTML = matches.map(title => `
      <div class="spotify-result" data-title="${title}" data-artist="${SONG_DB[title]}">
        <div class="item-icon" style="width:40px;height:40px;font-size:20px;border-radius:4px"><i class="fa-brands fa-spotify" style="color:#1DB954"></i></div>
        <div class="spotify-result-info">
          <div class="spotify-result-title">${title}</div>
          <div class="spotify-result-artist">${SONG_DB[title]}</div>
        </div>
      </div>
    `).join("");
    bindSpotifyResults();
    return;
  }
  try {
    const params = new URLSearchParams();
    params.set("q", query);
    params.set("type", "track");
    params.set("limit", "10");
    const res = await fetch("https://api.spotify.com/v1/search?" + params.toString(), {
      headers: { "Authorization": "Bearer " + token }
    });
    const data = await res.json();
    if (!res.ok) {
      results.innerHTML = `<div class="spotify-searching" style="color:red">API Error: ${data.error?.message || res.status}</div>`;
      return;
    }
    if (!data.tracks || data.tracks.items.length === 0) {
      results.innerHTML = '<div class="spotify-searching">No results found</div>';
      return;
    }
    const seen = new Set();
    const uniqueTracks = data.tracks.items.filter(t => {
      const key = t.name.toLowerCase() + "|" + t.artists[0].name.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 10);
    results.innerHTML = uniqueTracks.map(t => {
      const title = t.name.replace(/"/g,'');
      const artist = t.artists[0].name.replace(/"/g,'');
      const allArtists = t.artists.map(a=>a.name).join(", ");
      return `
      <div class="spotify-result" data-title="${title}" data-artist="${artist}" data-url="${t.external_urls.spotify}" data-id="${t.id}">
        <div class="item-icon" style="width:48px;height:48px;font-size:22px;border-radius:6px;flex-shrink:0"><i class="fa-brands fa-spotify" style="color:#1DB954"></i></div>
        <div class="spotify-result-info">
          <div class="spotify-result-title">${t.name}</div>
          <div class="spotify-result-artist">${allArtists}</div>
        </div>
      </div>
    `}).join("");
    bindSpotifyResults();
  } catch(e) {
    results.innerHTML = '<div class="spotify-searching">Search failed</div>';
  }
}

function bindSpotifyResults() {
  document.querySelectorAll(".spotify-result").forEach(el => {
    el.addEventListener("click", () => {
      const song = {
        title: el.dataset.title,
        artist: el.dataset.artist,
        spotifyUrl: el.dataset.url || "",
        trackId: el.dataset.id || ""
      };
      P.playlist.push(song);
      save(); renderPlaylist();
      document.getElementById("song-title-in").value = "";
      document.getElementById("spotify-results").classList.remove("open");
      document.getElementById("add-song-form").classList.remove("open");
    });
  });
}
function markDirty() {
  if (editMode) {
    document.getElementById("fab-save").style.display = "block";
    document.getElementById("fab-discard").textContent = "Discard Changes";
  }
}

function toggleEdit(action) {
  if (action === "discard" && window.originalState) {
    P = JSON.parse(window.originalState);
    if (window.originalBgState) {
      Object.keys(window.originalBgState).forEach(k => {
        if (window.originalBgState[k] === null) localStorage.removeItem(k);
        else localStorage.setItem(k, window.originalBgState[k]);
      });
      loadBg();
    }
    save();
    render();
    editMode = false;
  } else if (action === "save") {
    editMode = false;
  } else {
    editMode = true;
    window.originalState = JSON.stringify(P);
    window.originalBgState = {
      "profile-bg": localStorage.getItem("profile-bg"),
      "profile-media": localStorage.getItem("profile-media"),
      "home-bg": localStorage.getItem("home-bg"),
      "home-media": localStorage.getItem("home-media")
    };
  }

  const grid = document.getElementById("bento-grid");
  const fields = ["f-name","f-pronouns","f-status","f-about","f-quote"];
  if (editMode) {
    document.getElementById("fab-save").style.display = "none";
    document.getElementById("fab-discard").textContent = "Close";
    document.body.classList.add("editing");
    grid.classList.add("edit-mode");
    currentBgTarget = "profile";
    document.getElementById("bg-panel").classList.add("open");
    updateBgUI();
    
    document.getElementById("f-status").innerText = P.status.text;
    document.getElementById("f-about").innerText = P.about.text;
    document.getElementById("f-quote").innerText = P.quote;
    
    fields.forEach(id => document.getElementById(id).setAttribute("contenteditable","true"));
  } else {
    document.body.classList.remove("editing");
    grid.classList.remove("edit-mode");
    document.getElementById("bg-panel").classList.remove("open");
    document.getElementById("home-screen").classList.add("hidden");
    
    if (action !== "discard") {
      const oldStatus = P.status.text, oldAbout = P.about.text;
      P.name = document.getElementById("f-name").innerText.trim();
      P.pronouns = document.getElementById("f-pronouns").innerText.trim();
      P.status.text = document.getElementById("f-status").innerText.trim();
      P.about.text = document.getElementById("f-about").innerText.trim();
      P.quote = document.getElementById("f-quote").innerText.trim();
      if (P.status.text !== oldStatus) P.status.at = new Date().toISOString();
      if (P.about.text !== oldAbout) P.about.at = new Date().toISOString();
      if (!P.avatar) document.getElementById("avatar-img").src = genAvatar(P.name);
      save(); render();
    }
    
    fields.forEach(id => document.getElementById(id).removeAttribute("contenteditable"));
    document.querySelectorAll(".add-form").forEach(f => f.classList.remove("open"));
  }
  renderShelf(); renderPlaylist(); renderLinks(); renderVibes();
}

// ---- Inline Form Toggle ----
function toggleForm(id) {
  const form = document.getElementById(id);
  const isOpen = form.classList.contains("open");
  document.querySelectorAll(".add-form").forEach(f => f.classList.remove("open"));
  if (!isOpen) form.classList.add("open");
}

// ---- Bind Events ----
function bind() {
  document.getElementById("home-enter-btn").addEventListener("click", () => {
    document.getElementById("home-screen").classList.add("hidden");
  });

  document.getElementById("btn-theme").addEventListener("click", toggleTheme);
  document.getElementById("btn-edit").addEventListener("click", () => toggleEdit("start"));
  document.getElementById("fab-discard").addEventListener("click", () => toggleEdit("discard"));
  document.getElementById("fab-save").addEventListener("click", () => toggleEdit("save"));

  document.addEventListener("input", e => {
    if (editMode && e.target.hasAttribute("contenteditable")) markDirty();
  });

  // Intercept pastes to force plain text (blocks images and HTML)
  document.addEventListener("paste", e => {
    if (editMode && e.target.hasAttribute("contenteditable")) {
      e.preventDefault();
      const text = (e.originalEvent || e).clipboardData.getData("text/plain");
      if (text) {
        document.execCommand("insertText", false, text);
        markDirty();
      }
    }
  });

  // Parallax Background
  document.addEventListener("mousemove", (e) => {
    if (editMode) return; // Don't distract while editing
    const x = (e.clientX / window.innerWidth - 0.5) * 20; // max 10px shift
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    const bgImage = document.getElementById("bg-image-layer");
    const bgVideo = document.getElementById("bg-video");
    if (bgImage) bgImage.style.transform = `translate(${-x}px, ${-y}px) scale(1.05)`;
    if (bgVideo) bgVideo.style.transform = `translate(${-x}px, ${-y}px) scale(1.05)`;
  });

  // Share
  document.getElementById("btn-share").addEventListener("click", () => {
    const url = window.location.origin + window.location.pathname;
    navigator.clipboard.writeText(url).then(() => {
      const btn = document.getElementById("btn-share");
      btn.querySelector(".btn-icon").textContent = "✅";
      setTimeout(() => btn.querySelector(".btn-icon").textContent = "🔗", 2000);
    });
  });

  // Avatar upload
  document.getElementById("avatar-img").addEventListener("click", () => {
    if (editMode) document.getElementById("avatar-upload").click();
  });
  document.getElementById("avatar-upload").addEventListener("change", (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas"); const sz = 256;
        c.width=sz; c.height=sz; const ctx=c.getContext("2d");
        const crop=Math.min(img.width,img.height);
        ctx.drawImage(img,(img.width-crop)/2,(img.height-crop)/2,crop,crop,0,0,sz,sz);
        P.avatar = c.toDataURL("image/jpeg",0.8);
        document.getElementById("avatar-img").src = P.avatar; save();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  // --- Game form ---
  document.getElementById("add-game-btn").addEventListener("click", () => toggleForm("add-game-form"));
  document.getElementById("game-cancel").addEventListener("click", () => document.getElementById("add-game-form").classList.remove("open"));
  document.getElementById("game-name-in").addEventListener("input", (e) => {
    const preset = GAME_DB[e.target.value];
    if (preset) {
      document.getElementById("game-genre-in").value = preset.genre;
    }
  });
  document.getElementById("game-save").addEventListener("click", () => {
    const name = document.getElementById("game-name-in").value.trim();
    if (!name) return;
    const preset = GAME_DB[name];
    const genre = document.getElementById("game-genre-in").value.trim() || (preset?.genre || "Game");
    const randIcons = ["🎮","🕹️","🎲","👾","🎰"];
    P.games.push({ name, icon: preset?.icon || randIcons[Math.floor(Math.random()*randIcons.length)], genre, desc: preset?.desc || "" });
    save(); renderShelf();
    document.getElementById("game-name-in").value = "";
    document.getElementById("game-genre-in").value = "";
    document.getElementById("add-game-form").classList.remove("open");
  });

  // --- Song form (Spotify Search) ---
  document.getElementById("add-song-btn").addEventListener("click", () => toggleForm("add-song-form"));
  document.getElementById("song-cancel").addEventListener("click", () => {
    document.getElementById("add-song-form").classList.remove("open");
    document.getElementById("spotify-results").classList.remove("open");
    document.getElementById("song-title-in").value = "";
  });
  let searchTimeout = null;
  document.getElementById("song-title-in").addEventListener("input", (e) => {
    clearTimeout(searchTimeout);
    const q = e.target.value.trim();
    const results = document.getElementById("spotify-results");
    if (q.length < 2) { results.classList.remove("open"); return; }
    results.innerHTML = '<div class="spotify-searching">Searching...</div>';
    results.classList.add("open");
    searchTimeout = setTimeout(() => spotifySearch(q), 400);
  });
  document.getElementById("song-title-in").addEventListener("focus", () => {
    const results = document.getElementById("spotify-results");
    if (results.innerHTML && document.getElementById("song-title-in").value.length >= 2) results.classList.add("open");
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".spotify-search-wrap")) {
      document.getElementById("spotify-results").classList.remove("open");
    }
  });

  // Spotify credentials
  const savedCID = localStorage.getItem("spotify-cid") || "";
  const savedCSEC = localStorage.getItem("spotify-csec") || "";
  document.getElementById("spotify-client-id").value = savedCID;
  document.getElementById("spotify-client-secret").value = savedCSEC;
  if (savedCID && savedCSEC) document.getElementById("spotify-status").textContent = "✅ Connected";
  document.getElementById("spotify-save-creds").addEventListener("click", () => {
    const cid = document.getElementById("spotify-client-id").value.trim();
    const csec = document.getElementById("spotify-client-secret").value.trim();
    localStorage.setItem("spotify-cid", cid);
    localStorage.setItem("spotify-csec", csec);
    spotifyToken = null;
    document.getElementById("spotify-status").textContent = "✅ Saved! Testing...";
    getSpotifyToken().then(t => {
      document.getElementById("spotify-status").textContent = t ? "✅ Connected successfully!" : "❌ Invalid credentials";
    });
  });

  // --- Link form ---
  document.getElementById("add-link-btn").addEventListener("click", () => toggleForm("add-link-form"));
  document.getElementById("link-cancel").addEventListener("click", () => document.getElementById("add-link-form").classList.remove("open"));
  document.getElementById("link-platform-in").addEventListener("change", (e) => {
    const nameIn = document.getElementById("link-name-in");
    nameIn.style.display = e.target.value === "Custom" ? "block" : "none";
  });
  document.getElementById("link-save").addEventListener("click", () => {
    const platform = document.getElementById("link-platform-in").value;
    if (!platform) return;
    const url = document.getElementById("link-url-in").value.trim() || "#";
    let name = platform;
    if (platform === "Custom") {
      name = document.getElementById("link-name-in").value.trim() || "Link";
    }
    P.socials.push({ name, icon: SOCIAL_ICONS[platform] || "🔗", url });
    save(); renderLinks();
    document.getElementById("link-platform-in").value = "";
    document.getElementById("link-url-in").value = "";
    document.getElementById("link-name-in").value = "";
    document.getElementById("link-name-in").style.display = "none";
    document.getElementById("add-link-form").classList.remove("open");
  });

  // --- Vibe form ---
  document.getElementById("add-vibe-btn").addEventListener("click", () => toggleForm("add-vibe-form"));
  document.getElementById("vibe-cancel").addEventListener("click", () => document.getElementById("add-vibe-form").classList.remove("open"));
  document.getElementById("vibe-save").addEventListener("click", () => {
    const v = document.getElementById("vibe-name-in").value.trim();
    if (!v) return;
    P.vibes.push(v); save(); renderVibes();
    document.getElementById("vibe-name-in").value = "";
    document.getElementById("add-vibe-form").classList.remove("open");
  });
  // Enter key to save vibe
  document.getElementById("vibe-name-in").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); document.getElementById("vibe-save").click(); }
  });

  // --- Background panel ---
  const closeBg = () => {
    if (editMode) toggleEdit();
    else document.getElementById("bg-panel").classList.remove("open");
  };
  document.getElementById("bg-close").addEventListener("click", closeBg);
  document.querySelectorAll(".bg-preset").forEach(el => {
    el.addEventListener("click", () => applyBgPreset(el.dataset.bg));
  });
  document.getElementById("bg-apply").addEventListener("click", () => {
    const c1 = document.getElementById("bg-c1").value;
    const c2 = document.getElementById("bg-c2").value;
    applyBgPreset("custom:linear-gradient(135deg," + c1 + " 0%," + c2 + " 100%)");
    document.querySelectorAll(".bg-preset").forEach(p => p.classList.remove("active"));
  });

  // Target Selector
  document.getElementById("target-profile").addEventListener("click", (e) => {
    document.getElementById("target-profile").classList.add("active");
    document.getElementById("target-home").classList.remove("active");
    currentBgTarget = "profile";
    document.getElementById("home-screen").classList.add("hidden");
    updateBgUI();
  });
  document.getElementById("target-home").addEventListener("click", (e) => {
    document.getElementById("target-home").classList.add("active");
    document.getElementById("target-profile").classList.remove("active");
    currentBgTarget = "home";
    document.getElementById("home-screen").classList.remove("hidden");
    updateBgUI();
  });



  // Settings Tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Image upload
  document.getElementById("bg-media-upload").addEventListener("change", (e) => {
    const file = e.target.files[0]; if (!file) return;
    applyBgImage(file);
    e.target.value = "";
  });
  // Video URL
  document.getElementById("bg-video-url").addEventListener("change", (e) => {
    const url = e.target.value.trim();
    if (url) applyBgVideo(url);
  });
  // Clear
  document.getElementById("bg-clear").addEventListener("click", () => {
    clearBgMedia(); applyBgPreset(currentBgTarget === "home" ? "black" : "default");
    document.getElementById("bg-video-url").value = "";
  });

  // Auto-save on blur
  document.addEventListener("blur", (e) => {
    if (!editMode) return;
    const map = {"f-name":"name","f-pronouns":"pronouns","f-quote":"quote"};
    if (map[e.target.id]) { P[map[e.target.id]] = e.target.textContent.trim(); save(); }
    if (e.target.id === "f-status") {
      const old = P.status.text;
      P.status.text = e.target.textContent.trim();
      if (P.status.text !== old) P.status.at = new Date().toISOString();
      save();
    }
    if (e.target.id === "f-about") {
      const old = P.about.text;
      P.about.text = e.target.textContent.trim();
      if (P.about.text !== old) P.about.at = new Date().toISOString();
      save();
    }
    if (e.target.id === "f-name" && !P.avatar) {
      document.getElementById("avatar-img").src = genAvatar(P.name);
    }
  }, true);
}

// Start polling for live Spotify data
setInterval(fetchLiveSpotify, 10000);
