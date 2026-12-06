/* Lecteur de musique personnel : les morceaux sont ajoutés depuis l'appareil
   (PC ou téléphone) et gardés dans le navigateur (IndexedDB). Rien n'est envoyé en ligne. */
(function () {
  const DB_NAME = "pythonnn-musique", STORE = "morceaux";
  let dbp = null;
  function db() {
    if (!dbp) dbp = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("IndexedDB indisponible"));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: "id" });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbp;
  }
  async function tx(mode, fn) {
    const d = await db();
    return new Promise((resolve, reject) => {
      const t = d.transaction(STORE, mode);
      const store = t.objectStore(STORE);
      let out;
      Promise.resolve(fn(store)).then((v) => (out = v));
      t.oncomplete = () => resolve(out);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error || new Error("Transaction annulée"));
    });
  }
  const reqP = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });

  const audio = new Audio();
  audio.preload = "metadata";
  let tracks = [];            // {id, name, size, type, added, order}
  let current = -1, objectUrl = null, shuffle = false, repeat = "all";
  const subs = new Set();
  const emit = () => subs.forEach((fn) => fn(api.snapshot()));

  try {
    const p = JSON.parse(localStorage.getItem("pythonnn:musique") || "{}");
    audio.volume = typeof p.volume === "number" ? p.volume : 0.7;
    shuffle = !!p.shuffle; repeat = p.repeat || "all";
  } catch (e) { audio.volume = 0.7; }
  function savePrefs() { try { localStorage.setItem("pythonnn:musique", JSON.stringify({ volume: audio.volume, shuffle, repeat })); } catch (e) {} }

  function cleanName(n) { return n.replace(/\.[a-z0-9]{2,4}$/i, "").replace(/[_]+/g, " ").trim() || "Morceau"; }

  async function load() {
    try {
      const all = await tx("readonly", (s) => reqP(s.getAll()));
      tracks = (all || []).map(({ blob, ...meta }) => meta).sort((a, b) => a.order - b.order);
    } catch (e) { tracks = []; api.error = "Ton navigateur ne permet pas de garder des morceaux (navigation privée ?)."; }
    emit();
  }

  async function add(fileList) {
    const files = [...fileList].filter((f) => f.type.startsWith("audio/") || /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|webm)$/i.test(f.name));
    if (!files.length) return { added: 0, skipped: fileList.length };
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
    let order = tracks.length ? Math.max(...tracks.map((t) => t.order)) + 1 : 0, added = 0, failed = 0;
    for (const f of files) {
      const rec = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), name: cleanName(f.name), size: f.size, type: f.type || "audio/mpeg", added: Date.now(), order: order++ };
      try {
        await tx("readwrite", (s) => s.put({ ...rec, blob: f }));
        tracks.push(rec); added++;
      } catch (e) { failed++; }
    }
    emit();
    return { added, skipped: fileList.length - files.length, failed };
  }

  async function remove(id) {
    const idx = tracks.findIndex((t) => t.id === id);
    if (idx < 0) return;
    if (idx === current) { audio.pause(); audio.removeAttribute("src"); current = -1; }
    else if (idx < current) current--;
    await tx("readwrite", (s) => s.delete(id));
    tracks.splice(idx, 1);
    emit();
  }

  async function rename(id, name) {
    const t = tracks.find((x) => x.id === id); if (!t || !name.trim()) return;
    t.name = name.trim();
    await tx("readwrite", async (s) => { const r = await reqP(s.get(id)); if (r) { r.name = t.name; s.put(r); } });
    emit();
  }

  async function playIndex(i) {
    if (i < 0 || i >= tracks.length) return;
    const t = tracks[i];
    const rec = await tx("readonly", (s) => reqP(s.get(t.id)));
    if (!rec || !rec.blob) return;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(rec.blob);
    current = i;
    audio.src = objectUrl;
    try { await audio.play(); } catch (e) {}
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.name, artist: "Ma musique · Pythonnn" });
      cover(t.id).then((u) => { if (u && current === i) try { navigator.mediaSession.metadata = new MediaMetadata({ title: t.name, artist: "Ma musique · Pythonnn", artwork: [{ src: u, sizes: "512x512" }] }); } catch (e) {} });
    }
    emit();
  }

  function nextIndex(dir) {
    if (!tracks.length) return -1;
    if (shuffle && tracks.length > 1) {
      let r; do { r = Math.floor(Math.random() * tracks.length); } while (r === current);
      return r;
    }
    let n = current + dir;
    if (n >= tracks.length) n = repeat === "all" ? 0 : -1;
    if (n < 0) n = dir < 0 ? (repeat === "all" ? tracks.length - 1 : 0) : n;
    return n;
  }

  audio.addEventListener("ended", () => {
    if (repeat === "one") { audio.currentTime = 0; audio.play(); return; }
    const n = nextIndex(1);
    if (n >= 0) playIndex(n); else emit();
  });
  ["play", "pause", "loadedmetadata"].forEach((e) => audio.addEventListener(e, emit));
  audio.addEventListener("timeupdate", () => subs.forEach((fn) => fn(api.snapshot(), true)));

  if ("mediaSession" in navigator) {
    const ms = navigator.mediaSession;
    try {
      ms.setActionHandler("play", () => api.toggle());
      ms.setActionHandler("pause", () => api.toggle());
      ms.setActionHandler("nexttrack", () => api.next());
      ms.setActionHandler("previoustrack", () => api.prev());
    } catch (e) {}
  }

  /* Pochette intégrée au fichier (MP3 : ID3v2 APIC ; M4A : atome covr ; FLAC : bloc PICTURE). null s'il n'y en a pas. */
  const covers = new Map();
  function u32(b, i) { return ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0; }
  function findCover(b) {
    const mime = (o) => (b[o] === 0x89 && b[o + 1] === 0x50 ? "image/png" : "image/jpeg");
    if (b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) { // ID3v2
      const ver = b[3], size = ((b[6] & 127) << 21) | ((b[7] & 127) << 14) | ((b[8] & 127) << 7) | (b[9] & 127);
      let i = 10; if (b[5] & 0x40) i += ver === 4 ? ((b[10] & 127) << 21 | (b[11] & 127) << 14 | (b[12] & 127) << 7 | (b[13] & 127)) : u32(b, 10) + 4;
      while (i + 10 < Math.min(b.length, size + 10)) {
        const id = String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]);
        const fs = ver === 4 ? ((b[i + 4] & 127) << 21 | (b[i + 5] & 127) << 14 | (b[i + 6] & 127) << 7 | (b[i + 7] & 127)) : u32(b, i + 4);
        if (!/^[A-Z0-9]{4}$/.test(id) || !fs) break;
        if (id === "APIC") {
          let j = i + 10; const enc = b[j++]; while (j < i + 10 + fs && b[j] !== 0) j++; j++; j++; // type MIME, type d'image
          if (enc === 1 || enc === 2) { while (j + 1 < i + 10 + fs && !(b[j] === 0 && b[j + 1] === 0)) j += 2; j += 2; } else { while (j < i + 10 + fs && b[j] !== 0) j++; j++; }
          return { start: j, end: i + 10 + fs, type: mime(j) };
        }
        i += 10 + fs;
      }
      return null;
    }
    if (b[0] === 0x66 && b[1] === 0x4c && b[2] === 0x61 && b[3] === 0x43) { // FLAC
      let i = 4;
      while (i + 4 < b.length) {
        const last = b[i] & 128, type = b[i] & 127, len = (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3];
        if (type === 6) { let j = i + 8; const ml = u32(b, j); j += 4; const mt = new TextDecoder().decode(b.subarray(j, j + ml)); j += ml; j += 4 + u32(b, j); j += 16; const dl = u32(b, j); j += 4; return { start: j, end: j + dl, type: mt || mime(j) }; }
        if (last) break; i += 4 + len;
      }
      return null;
    }
    for (let i = 4; i < b.length - 16; i++) { // M4A : …covr….data + 8 octets
      if (b[i] === 0x63 && b[i + 1] === 0x6f && b[i + 2] === 0x76 && b[i + 3] === 0x72 && b[i + 8] === 0x64 && b[i + 9] === 0x61 && b[i + 10] === 0x74 && b[i + 11] === 0x61) {
        const len = u32(b, i + 4) - 16, st = i + 20; return { start: st, end: st + len, type: mime(st) };
      }
    }
    return null;
  }
  async function cover(id) {
    if (covers.has(id)) return covers.get(id);
    const p = (async () => {
      try {
        const rec = await tx("readonly", (s) => reqP(s.get(id))); if (!rec || !rec.blob) return null;
        const head = new Uint8Array(await rec.blob.slice(0, Math.min(rec.blob.size, 3 * 1048576)).arrayBuffer());
        const c = findCover(head); if (!c || c.end <= c.start || c.end > head.length) return null;
        return URL.createObjectURL(new Blob([head.subarray(c.start, c.end)], { type: c.type }));
      } catch (e) { return null; }
    })();
    covers.set(id, p); return p;
  }

  const api = {
    error: null, cover,
    load, add, remove, rename,
    subscribe(fn) { subs.add(fn); fn(api.snapshot()); return () => subs.delete(fn); },
    snapshot() {
      return { tracks, current, playing: !audio.paused && current >= 0, time: audio.currentTime || 0, duration: isFinite(audio.duration) ? audio.duration : 0, volume: audio.volume, shuffle, repeat, error: api.error };
    },
    play(i) { return playIndex(i); },
    toggle() {
      if (current < 0) { if (tracks.length) playIndex(shuffle ? nextIndex(1) : 0); return; }
      if (audio.paused) audio.play().catch(() => {}); else audio.pause();
    },
    next() { const n = nextIndex(1); if (n >= 0) playIndex(n); },
    prev() { if (audio.currentTime > 3) { audio.currentTime = 0; return; } const n = nextIndex(-1); if (n >= 0) playIndex(n); },
    seek(ratio) { if (audio.duration) audio.currentTime = ratio * audio.duration; },
    setVolume(v) { audio.volume = Math.max(0, Math.min(1, v)); savePrefs(); emit(); },
    toggleShuffle() { shuffle = !shuffle; savePrefs(); emit(); },
    cycleRepeat() { repeat = repeat === "all" ? "one" : repeat === "one" ? "off" : "all"; savePrefs(); emit(); },
    async usage() {
      try { const e = await navigator.storage.estimate(); return { used: e.usage || 0, quota: e.quota || 0 }; } catch (e) { return null; }
    },
  };
  window.Music = api;
})();
