const SUPABASE_URL = "https://tfgedfxdamgthwcakygx.supabase.co";
const SUPABASE_KEY = "sb_publishable_NvpPB4lhNb4_CgP95wmvkg_7QL6QEr7";
const TABLE = "sarki_onerileri";

const CODES = {
  D: "Dram", C: "Chill", S: "Spor", G: "Doğa", P: "Pop", R: "Rap", K: "Rock",
  N: "Gece Sürüşü", O: "Odaklanma", Z: "Nostalji", M: "Melankolik", E: "Enerjik",
  A: "Akustik", L: "Elektronik", B: "Arabesk/Damar", H: "R&B", I: "Indie"
};
const TAGS = Object.values(CODES);
const NOTES = {
  "Dram": "Duygusu yoğun, hikâyeli bir parça.",
  "Chill": "Arkana yaslanıp dinlemelik.",
  "Spor": "Tempoyu yükseltmek için.",
  "Doğa": "Açık havaya yakışan bir ses.",
  "Pop": "Kolay eşlik edilen bir melodi.",
  "Rap": "Sözleri ve ritmi önde.",
  "Rock": "Gitarların öne çıktığı bir parça.",
  "Gece Sürüşü": "Şehir ışıkları eşliğinde.",
  "Odaklanma": "Çalışırken eşlik eder.",
  "Nostalji": "Eski günlere götürür.",
  "Melankolik": "Hüzünlü anlar için.",
  "Enerjik": "Yerinde durdurmaz.",
  "Akustik": "Sade ve sıcak bir tını.",
  "Elektronik": "Synth ağırlıklı bir akış.",
  "Arabesk/Damar": "Derinden gelen bir sitem.",
  "R&B": "Yumuşak ve ritimli.",
  "Indie": "Alternatif sevenlere."
};

// Biçim: "Şarkı|Sanatçı|Konu kodları"
const TR = [
  "Gülpembe|Barış Manço|ZMD", "Dönence|Barış Manço|KZN", "Dağlar Dağlar|Barış Manço|ZGA",
  "Resimdeki Gözyaşları|Cem Karaca|KZD", "Islak Islak|Barış Akarsu|KMD",
  "Bir Derdim Var|mor ve ötesi|KDN", "Cambaz|mor ve ötesi|KE", "Senden Daha Güzel|Duman|KAC",
  "Her Şeyi Yak|Duman|KDE", "Bu Akşam|Duman|KNM", "Paramparça|Teoman|KMD",
  "İstanbul'da Sonbahar|Teoman|MNA", "Şımarık|Tarkan|PEZ", "Kuzu Kuzu|Tarkan|PZ",
  "Dudu|Tarkan|PEZ", "Gülümse|Sezen Aksu|PZC", "Firuze|Sezen Aksu|ZMD",
  "Neyim Var Ki|Ceza & Sagopa Kajmer|RM", "Holocaust|Ceza|RSE", "Suspus|Ceza|RES",
  "Galiba|Sagopa Kajmer|RMO", "Susamam|Şanışer ve konuklar|RD", "Geceler|Ezhel|RNC",
  "Martılar|Edis|PEN", "Antidepresan|Mabel Matiz & Mert Demir|PIC",
  "Dünyanın Sonuna Doğmuşum|maNga|KE", "Cevapsız Sorular|maNga|KMD",
  "Elfida|Haluk Levent|KDM", "İtirazım Var|Müslüm Gürses|BDZ", "Nilüfer|Müslüm Gürses|BMN",
  "Affet|Müslüm Gürses|BDM", "Batsın Bu Dünya|Orhan Gencebay|BDZ",
  "Hatasız Kul Olmaz|Orhan Gencebay|BZM", "Uzun İnce Bir Yoldayım|Âşık Veysel|AGZ",
  "Değmesin Ellerimiz|Model|KMD", "Pembe Mezarlık|Model|KDI"
];
const YB = [
  "Blinding Lights|The Weeknd|PNLE", "Starboy|The Weeknd|HPN", "Nightcall|Kavinsky|LNO",
  "Midnight City|M83|LNI", "Instant Crush|Daft Punk|LNM", "One More Time|Daft Punk|LEZ",
  "Strobe|deadmau5|LON", "Wake Me Up|Avicii|LSEG", "Titanium|David Guetta ft. Sia|LSE",
  "Lose Yourself|Eminem|RSE", "Till I Collapse|Eminem|RSE", "HUMBLE.|Kendrick Lamar|RSE",
  "SICKO MODE|Travis Scott|RNE", "Stronger|Kanye West|RSL", "Eye of the Tiger|Survivor|KSZ",
  "Thunderstruck|AC/DC|KSE", "Bohemian Rhapsody|Queen|KDZ",
  "Smells Like Teen Spirit|Nirvana|KEZ", "Numb|Linkin Park|KMS", "Hotel California|Eagles|KZN",
  "Yellow|Coldplay|KCA", "Do I Wanna Know?|Arctic Monkeys|IKN",
  "The Less I Know the Better|Tame Impala|IPC", "Sweater Weather|The Neighbourhood|ICN",
  "Skinny Love|Bon Iver|IAM", "Holocene|Bon Iver|IAGO", "Fast Car|Tracy Chapman|ADZN",
  "Someone Like You|Adele|PMD", "Billie Jean|Michael Jackson|PHZ", "Levitating|Dua Lipa|PES",
  "No Scrubs|TLC|HZP", "Redbone|Childish Gambino|HCN", "Snooze|SZA|HC",
  "Weightless|Marconi Union|COL", "Experience|Ludovico Einaudi|ODG",
  "Take On Me|a-ha|PZE", "Here Comes the Sun|The Beatles|GAZ"
];

function parse(line, dil) {
  const [sarki_adi, sanatci, codes] = line.split("|");
  return { sarki_adi, sanatci, dil, konular: [...codes].map(c => CODES[c]) };
}

let songs = [...TR.map(s => parse(s, "Türkçe")), ...YB.map(s => parse(s, "Yabancı"))];
let lang = "Tümü";
const selected = new Set();
const formSelected = new Set();

const $ = id => document.getElementById(id);
const norm = s => s.toLocaleLowerCase("tr").replace(/ı/g, "i").trim();
const keyOf = s => norm(s.sarki_adi) + "|" + norm(s.sanatci);

// songs_data.js içindeki ek şarkıları havuza kat
if (typeof EK_SARKILAR !== "undefined") {
  songs.push(...EK_SARKILAR.map(([sarki_adi, sanatci, dil, konular, not_mesaji]) =>
    ({ sarki_adi, sanatci, dil, konular, not_mesaji })));
  const gorulen = new Set();
  songs = songs.filter(s => !gorulen.has(keyOf(s)) && gorulen.add(keyOf(s)));
}

const db = SUPABASE_URL.startsWith("http") && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function chip(label, pressed, onClick) {
  const b = el("button", label);
  b.type = "button";
  b.setAttribute("aria-pressed", pressed);
  b.addEventListener("click", () => onClick(b));
  return b;
}

function toggle(set, tag, button) {
  set.has(tag) ? set.delete(tag) : set.add(tag);
  button.setAttribute("aria-pressed", set.has(tag));
}

function card(song, score) {
  const box = el("article", "", "card");
  if (score !== undefined) box.append(el("p", `%${score} eşleşme`, "match"));
  box.append(
    el("h3", song.sarki_adi),
    el("p", song.sanatci),
    el("p", `${song.dil} | ${song.konular.join(", ")}`, "meta"),
    el("p", song.not_mesaji || NOTES[song.konular[0]] || "Topluluk önerisi.")
  );
  if (song.rumuz) box.append(el("p", `Öneren: ${song.rumuz}`, "meta"));
  const button = el("button", "Benzerlerini Bul");
  button.type = "button";
  button.addEventListener("click", () => showSimilar(song));
  box.append(button);
  return box;
}

function render() {
  const query = norm($("search").value);
  const hits = s => s.konular.filter(t => selected.has(t)).length;
  const result = songs
    .filter(s => lang === "Tümü" || s.dil === lang)
    .filter(s => hits(s) === selected.size) // seçili etiketlerin hepsi olmalı
    .filter(s => norm(s.sarki_adi + " " + s.sanatci).includes(query));

  $("count").textContent = songs.length;
  $("listTitle").textContent = `Şarkılar (${result.length})`;
  $("list").replaceChildren(...result.map(s => card(s)));
  if (!result.length) {
    $("list").append(el("p", "Sonuç yok. Bir filtreyi kaldır veya aramayı kısalt."));
  }
}

function similarity(a, b) {
  const common = a.konular.filter(t => b.konular.includes(t)).length;
  if (!common) return 0;
  const union = new Set([...a.konular, ...b.konular]).size;
  return Math.round(80 * common / union + (a.dil === b.dil ? 20 : 0));
}

function showSimilar(song) {
  const matches = songs
    .filter(s => keyOf(s) !== keyOf(song))
    .map(s => ({ s, score: similarity(song, s) }))
    .filter(m => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  $("similarTitle").textContent = `"${song.sarki_adi}" şarkısına benzeyenler`;
  $("similarList").replaceChildren(...matches.map(m => card(m.s, m.score)));
  if (!matches.length) $("similarList").append(el("p", "Ortak etiketli şarkı bulunamadı."));
  $("similar").hidden = false;
  $("similar").scrollIntoView({ behavior: "smooth" });
}

function addSongs(rows) {
  const clean = rows.map(r => {
    const raw = Array.isArray(r.konular) ? r.konular : String(r.konular || "").split(",");
    return {
      ...r,
      sarki_adi: String(r.sarki_adi || ""),
      sanatci: String(r.sanatci || ""),
      konular: raw.map(t => String(t).trim()).filter(t => TAGS.includes(t))
    };
  });
  const seen = new Set();
  songs = [...clean, ...songs].filter(s => !seen.has(keyOf(s)) && seen.add(keyOf(s)));
  render();
}

async function loadCommunity() {
  if (!db) return;
  const { data, error } = await db.from(TABLE).select("*")
    .order("created_at", { ascending: false }).limit(1000);
  if (error) {
    $("status").textContent = "Topluluk şarkıları yüklenemedi. Sayfayı yenile.";
    return;
  }
  addSongs(data);
}

function drawFilters() {
  $("langs").replaceChildren(...["Tümü", "Türkçe", "Yabancı"].map(l =>
    chip(l, l === lang, () => { lang = l; drawFilters(); render(); })));
  $("tags").replaceChildren(...TAGS.map(t =>
    chip(t, selected.has(t), b => { toggle(selected, t, b); render(); })));
}

function drawFormTags() {
  $("formTags").replaceChildren(...TAGS.map(t =>
    chip(t, formSelected.has(t), b => toggle(formSelected, t, b))));
}

$("search").addEventListener("input", render);
$("closeSimilar").addEventListener("click", () => { $("similar").hidden = true; });
$("clear").addEventListener("click", () => {
  lang = "Tümü";
  selected.clear();
  $("search").value = "";
  drawFilters();
  render();
});

$("form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const row = { dil: data.get("dil"), konular: [...formSelected] };
  for (const field of ["rumuz", "sarki_adi", "sanatci", "not_mesaji"]) {
    row[field] = data.get(field).trim();
  }
  const say = message => { $("status").textContent = message; };

  if (!row.rumuz || !row.sarki_adi || !row.sanatci || !row.konular.length) {
    return say("Takma ad, şarkı, sanatçı ve en az bir konu gerekli.");
  }
  if (songs.some(s => keyOf(s) === keyOf(row))) return say("Bu şarkı zaten havuzda.");

  $("submit").disabled = true;
  try {
    let saved = row;
    if (db) {
      const response = await db.from(TABLE).insert(row).select().single();
      if (response.error) throw response.error;
      saved = response.data;
    }
    addSongs([saved]);
    form.reset();
    formSelected.clear();
    drawFormTags();
    say(db ? "Şarkı eklendi." : "Supabase bağlı değil: şarkı yalnızca bu oturuma eklendi.");
  } catch {
    say("Şarkı eklenemedi. Bağlantını kontrol edip tekrar dene.");
  } finally {
    $("submit").disabled = false;
  }
});

drawFilters();
drawFormTags();
render();
loadCommunity();