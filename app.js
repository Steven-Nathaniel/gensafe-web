// GenSafe – versi demo front-end (data disimpan di localStorage browser)
const KEY = "gensafe-demo-v1";
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tgl = d => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
const jam = d => new Date(d).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const nowIso = () => new Date().toISOString().slice(0, 16);

function load() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
  if (!s) {
    s = { users: [{ nama: "Admin GenSafe", email: "admin@gensafe.demo", pass: null, role: "admin" }], sesi: null,
      forum: SEED.forum, laporan: [], konsultasi: [], kontak: {}, sosLog: {}, hasilKuis: {} };
  }
  return s;
}
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* mode privat: data hanya di memori */ } }
async function hash(t) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
(async () => { if (S.users[0].pass === null) { S.users[0].pass = await hash("admin123"); save(); } })();

const user = () => S.users.find(u => u.email === S.sesi) || null;
const isAdmin = () => user()?.role === "admin";
const butuhLogin = () => { if (!user()) { location.hash = "#/masuk"; return true; } return false; };

function renderMenu(path) {
  const u = user();
  const items = [["#/artikel", "Artikel"], ["#/kuis", "Kuis"], ["#/forum", "Forum"]];
  if (u) items.push(["#/laporan", "Laporan"], ["#/konsultasi", "Konsultasi"], ["#/dashboard", "Dashboard"]);
  if (isAdmin()) items.push(["#/admin", "Admin"]);
  let h = items.map(([href, t]) => `<a href="${href}" class="${path.startsWith(href.slice(1)) ? "aktif" : ""}">${t}</a>`).join("");
  h += `<a href="#/sos" class="sos">SOS</a>`;
  h += u ? `<a href="#" id="keluar">Keluar</a>` : `<a href="#/masuk">Masuk</a><a href="#/daftar">Daftar</a>`;
  $("#menu").innerHTML = h;
  const k = $("#keluar"); if (k) k.onclick = e => { e.preventDefault(); S.sesi = null; save(); location.hash = "#/"; };
}

function modal(html) {
  $("#modal").innerHTML = `<div class="modal-bg"><div class="modal">${html}</div></div>`;
  $("#modal .modal-bg").onclick = e => { if (e.target.classList.contains("modal-bg")) tutupModal(); };
}
function tutupModal() { $("#modal").innerHTML = ""; }

// ---------- Halaman ----------
const P = {};

P.home = () => `
  <section class="hero">
    <h1>GenSafe</h1>
    <p>Ruang aman untuk melaporkan kasus, mendapatkan dukungan, belajar tentang kesetaraan gender, dan membangun komunitas yang suportif.</p>
    <div class="row">${user() ? `<a class="btn" href="#/dashboard">Buka Dashboard</a>` : `<a class="btn" href="#/daftar">Buat Akun Baru</a><a class="btn out" href="#/masuk">Masuk</a>`}</div>
  </section>
  <div class="grid fitur">
    <div class="card"><div class="ik">📝</div><h3>Laporkan Kasus</h3><p class="meta">Sampaikan laporan secara aman, bisa tanpa menyertakan identitas.</p></div>
    <div class="card"><div class="ik">💬</div><h3>Konsultasi Gratis</h3><p class="meta">Buat jadwal konsultasi dengan konselor yang dipercaya GenSafe.</p></div>
    <div class="card"><div class="ik">📚</div><h3>Pelajari &amp; Berkembang</h3><p class="meta">Modul edukasi, kuis interaktif, dan forum diskusi seputar kesetaraan gender.</p></div>
  </div>
  <div class="grid" style="margin-top:24px">
    <div class="card"><h2>Tentang GenSafe</h2><p>GenSafe adalah platform edukasi dan dukungan yang mendukung SDG 5: Kesetaraan Gender. Kami ingin menciptakan ruang publik yang aman dan inklusif bagi semua gender.</p></div>
    <div class="card"><h2>Visi dan Misi</h2><p><b>Visi:</b> ruang digital yang aman dan setara bagi semua orang.</p><p><b>Misi:</b> meningkatkan kesadaran kesetaraan gender, memberi rasa aman lewat fitur perlindungan dan pelaporan, serta menghubungkan pengguna dengan jaringan dukungan.</p></div>
  </div>
  <h2 style="margin-top:28px">Artikel Terbuka</h2>
  <div class="grid">${SEED.artikel.filter(a => a.publik).map(kartuArtikel).join("")}</div>`;

function kartuArtikel(a) {
  return `<div class="card"><span class="badge">${esc(a.kategori)}</span><h3 style="margin-top:8px">${esc(a.judul)}</h3>
    <p class="meta">${tgl(a.tanggal)} · ${esc(a.penulis)}</p><p style="margin:8px 0 12px">${esc(a.ringkasan)}</p>
    <a class="btn kecil" href="#/artikel/${a.id}">Baca Artikel</a></div>`;
}

P.masuk = () => `
  <div class="card" style="max-width:420px;margin:0 auto">
    <h1>Masuk</h1><p class="sub">Belum punya akun? <a href="#/daftar">Daftar di sini</a>.</p>
    <div id="pesan"></div>
    <form id="fm">
      <div class="f"><label>Email</label><input type="email" name="email" required></div>
      <div class="f"><label>Password</label><input type="password" name="pass" required></div>
      <button class="btn" style="width:100%">Masuk</button>
    </form>
    <p class="meta" style="margin-top:12px">Akun demo admin: admin@gensafe.demo / admin123</p>
  </div>`;
P.masuk.after = () => {
  $("#fm").onsubmit = async e => {
    e.preventDefault();
    const f = new FormData(e.target), h = await hash(f.get("pass"));
    const u = S.users.find(x => x.email === f.get("email").trim().toLowerCase() && x.pass === h);
    if (!u) { $("#pesan").innerHTML = `<div class="alert">Email atau password salah.</div>`; return; }
    S.sesi = u.email; save(); location.hash = u.role === "admin" ? "#/admin" : "#/dashboard";
  };
};

P.daftar = () => `
  <div class="card" style="max-width:420px;margin:0 auto">
    <h1>Daftar Akun</h1><p class="sub">Sudah punya akun? <a href="#/masuk">Masuk</a>.</p>
    <div id="pesan"></div>
    <form id="fd">
      <div class="f"><label>Nama lengkap</label><input name="nama" required></div>
      <div class="f"><label>Email</label><input type="email" name="email" required></div>
      <div class="f"><label>Password (minimal 6 karakter)</label><input type="password" name="pass" minlength="6" required></div>
      <div class="f"><label>Konfirmasi password</label><input type="password" name="pass2" required></div>
      <button class="btn" style="width:100%">Daftar Akun</button>
    </form>
  </div>`;
P.daftar.after = () => {
  $("#fd").onsubmit = async e => {
    e.preventDefault();
    const f = new FormData(e.target), email = f.get("email").trim().toLowerCase();
    if (f.get("pass") !== f.get("pass2")) { $("#pesan").innerHTML = `<div class="alert">Konfirmasi password tidak sama.</div>`; return; }
    if (S.users.some(u => u.email === email)) { $("#pesan").innerHTML = `<div class="alert">Email sudah terdaftar.</div>`; return; }
    S.users.push({ nama: f.get("nama").trim(), email, pass: await hash(f.get("pass")), role: "user" });
    S.sesi = email; save(); location.hash = "#/dashboard";
  };
};

P.dashboard = () => {
  if (butuhLogin()) return "";
  const u = user(), lap = S.laporan.filter(l => l.pemilik === u.email), kon = S.konsultasi.filter(k => k.pemilik === u.email);
  const kuis = Object.keys(S.hasilKuis[u.email] || {}).length;
  return `<h1>Halo, ${esc(u.nama)} 👋</h1><p class="sub">Ringkasan aktivitas Anda di GenSafe.</p>
    <div class="grid">
      <div class="stat-card" style="background:var(--biru)"><div class="stat">${lap.length}</div>Laporan dibuat</div>
      <div class="stat-card" style="background:#14a2b8"><div class="stat">${kon.length}</div>Jadwal konsultasi</div>
      <div class="stat-card" style="background:var(--hijau)"><div class="stat">${lap.filter(l => l.status === "Selesai").length}</div>Laporan selesai ditangani</div>
      <div class="stat-card" style="background:var(--ungu)"><div class="stat">${kuis}</div>Kuis dikerjakan</div>
    </div>
    <div class="card" style="margin-top:20px"><h2>Profil</h2>
      <p><b>Nama:</b> ${esc(u.nama)}</p><p><b>Email:</b> ${esc(u.email)}</p><p><b>Peran:</b> <span class="badge">${u.role === "admin" ? "Admin" : "Pengguna"}</span></p></div>`;
};

P.artikel = () => {
  const u = user(), list = SEED.artikel.filter(a => u || a.publik);
  return `<h1>Modul Edukasi</h1><p class="sub">Artikel seputar kesetaraan gender, pencegahan kekerasan, kesehatan mental, dan hak korban.</p>
    ${u ? "" : `<div class="info">Anda melihat artikel terbuka. <a href="#/masuk">Masuk</a> untuk membaca semua modul.</div>`}
    <div class="grid">${list.map(kartuArtikel).join("")}</div>`;
};
P.artikelDetail = id => {
  const a = SEED.artikel.find(x => x.id == id);
  if (!a) return `<div class="alert">Artikel tidak ditemukan.</div>`;
  if (!a.publik && !user()) { location.hash = "#/masuk"; return ""; }
  return `<div class="card" style="max-width:760px;margin:0 auto"><a href="#/artikel">← Kembali</a>
    <p style="margin-top:12px"><span class="badge">${esc(a.kategori)}</span></p><h1 style="margin-top:8px">${esc(a.judul)}</h1>
    <p class="meta">${tgl(a.tanggal)} · ${esc(a.penulis)}</p>
    ${a.isi.split("\n\n").map(p => `<p style="margin-top:14px">${esc(p)}</p>`).join("")}</div>`;
};

P.kuis = () => `<h1>Kuis Edukasi</h1><p class="sub">Uji dan tingkatkan pemahaman Anda.</p>
  <div class="grid">${SEED.kuis.map(k => `<div class="card"><div class="row"><span class="badge">${esc(k.kategori)}</span><span class="badge ${k.level === "Mudah" ? "hijau" : "kuning"}">${k.level}</span></div>
    <h3 style="margin-top:10px">${esc(k.judul)}</h3><p class="meta">${esc(k.deskripsi)}</p>
    <p class="meta" style="margin:8px 0 12px">${k.soal.length} soal · lulus ${k.minLulus}% · ${k.menit} menit</p>
    <a class="btn kecil" href="#/kuis/${k.id}">Lihat Kuis</a></div>`).join("")}</div>`;

P.kuisDetail = id => {
  const k = SEED.kuis.find(x => x.id == id); if (!k) return `<div class="alert">Kuis tidak ditemukan.</div>`;
  const u = user(), r = u && (S.hasilKuis[u.email] || {})[k.id];
  return `<div class="card" style="max-width:640px;margin:0 auto"><a href="#/kuis">← Semua kuis</a>
    <h1 style="margin-top:10px">${esc(k.judul)}</h1><p class="sub">${esc(k.deskripsi)}</p>
    <table><tr><td>Jumlah soal</td><td><b>${k.soal.length}</b></td></tr><tr><td>Batas waktu</td><td><b>${k.menit} menit</b></td></tr>
    <tr><td>Nilai minimum lulus</td><td><b>${k.minLulus}%</b></td></tr><tr><td>Riwayat</td><td>${r ? `Terakhir: <b>${r.skor}%</b> (${r.lulus ? "Lulus" : "Belum lulus"}), ${jam(r.tanggal)}` : "Belum pernah dikerjakan"}</td></tr></table>
    <div style="margin-top:16px">${u ? `<a class="btn" href="#/kuis/${k.id}/mulai">Mulai Kuis</a>` : `<a class="btn" href="#/masuk">Masuk untuk mengerjakan</a>`}</div></div>`;
};

let timerId = null;
P.kuisMulai = id => {
  if (butuhLogin()) return "";
  const k = SEED.kuis.find(x => x.id == id); if (!k) return "";
  return `<div class="card" style="max-width:720px;margin:0 auto">
    <div class="row spread"><h2>${esc(k.judul)}</h2><span>Sisa waktu: <span class="timer" id="timer"></span></span></div>
    <form id="fk">${k.soal.map((s, i) => `<div style="margin:16px 0"><p><b>${i + 1}. ${esc(s.q)}</b></p>
      ${s.o.map((o, j) => `<label class="opsi"><input type="radio" name="q${i}" value="${j}">${esc(o)}</label>`).join("")}</div>`).join("")}
    <button class="btn">Kumpulkan Jawaban</button></form></div>`;
};
P.kuisMulai.after = id => {
  const k = SEED.kuis.find(x => x.id == id); if (!k) return;
  const mulai = Date.now(), batas = k.menit * 60;
  const selesai = () => {
    clearInterval(timerId);
    const f = new FormData($("#fk")), jawab = k.soal.map((_, i) => f.get("q" + i));
    const benar = k.soal.filter((s, i) => Number(jawab[i]) === s.a && jawab[i] !== null).length;
    const skor = Math.round(benar / k.soal.length * 100);
    const r = { skor, benar, lulus: skor >= k.minLulus, detik: Math.round((Date.now() - mulai) / 1000), tanggal: new Date().toISOString(), jawab };
    const u = user(); S.hasilKuis[u.email] = S.hasilKuis[u.email] || {}; S.hasilKuis[u.email][k.id] = r; save();
    location.hash = `#/kuis/${k.id}/hasil`;
  };
  const tick = () => {
    const sisa = batas - Math.floor((Date.now() - mulai) / 1000);
    const el = $("#timer"); if (!el) { clearInterval(timerId); return; }
    el.textContent = `${Math.floor(Math.max(sisa, 0) / 60)}:${String(Math.max(sisa, 0) % 60).padStart(2, "0")}`;
    if (sisa <= 0) selesai();
  };
  clearInterval(timerId); tick(); timerId = setInterval(tick, 1000);
  $("#fk").onsubmit = e => { e.preventDefault(); selesai(); };
};
P.kuisHasil = id => {
  if (butuhLogin()) return "";
  const k = SEED.kuis.find(x => x.id == id), r = (S.hasilKuis[user().email] || {})[id];
  if (!k || !r) return `<div class="info">Belum ada hasil. <a href="#/kuis/${id}">Kerjakan kuis</a>.</div>`;
  return `<div class="card" style="max-width:720px;margin:0 auto;text-align:center">
    <h1>${r.skor}%</h1><p><span class="badge ${r.lulus ? "hijau" : "merah"}">${r.lulus ? "LULUS" : "BELUM LULUS"}</span></p>
    <p class="meta" style="margin-top:8px">${r.benar} dari ${k.soal.length} benar · waktu ${Math.floor(r.detik / 60)} menit ${r.detik % 60} detik · ${jam(r.tanggal)}</p></div>
    <div class="card" style="max-width:720px;margin:16px auto"><h2>Jawaban Detail</h2>
    ${k.soal.map((s, i) => { const j = r.jawab[i] === null ? null : Number(r.jawab[i]), ok = j === s.a;
      return `<div style="margin:12px 0"><p><b>${i + 1}. ${esc(s.q)}</b></p><div class="opsi ${ok ? "benar" : "salah"}">Jawaban Anda: ${j === null ? "<i>tidak dijawab</i>" : esc(s.o[j])} ${ok ? "✔" : "✘"}</div>
      ${ok ? "" : `<div class="opsi benar">Jawaban benar: ${esc(s.o[s.a])}</div>`}</div>`; }).join("")}
    <div class="row" style="margin-top:12px"><a class="btn" href="#/kuis/${k.id}/mulai">Coba Lagi</a><a class="btn out" href="#/kuis">Kuis Lain</a></div></div>`;
};

P.forum = () => `<div class="row spread"><div><h1>Forum Diskusi</h1><p class="sub">Berdiskusi dengan aman dan saling menghargai.</p></div>
  ${user() ? `<a class="btn" href="#/forum/baru">+ Diskusi Baru</a>` : `<a class="btn out" href="#/masuk">Masuk untuk berdiskusi</a>`}</div>
  <div class="card">${S.forum.length ? S.forum.slice().reverse().map(p => `<div class="post"><a href="#/forum/${p.id}"><h3>${esc(p.judul)}</h3></a>
    <p class="meta"><span class="badge">${esc(p.kategori)}</span> · ${esc(p.penulis)} · ${jam(p.waktu)} · ${p.dilihat} kali dilihat · ${p.balasan.length} balasan</p></div>`).join("") : `<p>Belum ada diskusi.</p>`}</div>`;

P.forumBaru = () => butuhLogin() ? "" : `<div class="card" style="max-width:640px;margin:0 auto"><h1>Diskusi Baru</h1>
  <form id="ff"><div class="f"><label>Judul</label><input name="judul" required></div>
  <div class="f"><label>Kategori</label><select name="kategori"><option>Diskusi Umum</option><option>Pendidikan</option><option>Pekerjaan</option><option>Keluarga</option><option>Ruang Publik</option></select></div>
  <div class="f"><label>Isi diskusi</label><textarea name="isi" required></textarea></div>
  <div class="row"><button class="btn">Posting</button><a class="btn out" href="#/forum">Batal</a></div></form></div>`;
P.forumBaru.after = () => {
  const f = $("#ff"); if (!f) return;
  f.onsubmit = e => { e.preventDefault(); const d = new FormData(f);
    const id = Math.max(0, ...S.forum.map(p => p.id)) + 1;
    S.forum.push({ id, judul: d.get("judul"), kategori: d.get("kategori"), isi: d.get("isi"), penulis: user().nama, waktu: nowIso(), dilihat: 0, balasan: [] });
    save(); location.hash = `#/forum/${id}`; };
};
P.forumDetail = id => {
  const p = S.forum.find(x => x.id == id); if (!p) return `<div class="alert">Diskusi tidak ditemukan.</div>`;
  if (!P.forumDetail._last || P.forumDetail._last !== id) { p.dilihat++; save(); P.forumDetail._last = id; }
  const u = user();
  return `<div class="card" style="max-width:760px;margin:0 auto"><a href="#/forum">← Forum</a>
    <h1 style="margin-top:10px">${esc(p.judul)}</h1><p class="meta"><span class="badge">${esc(p.kategori)}</span> · ${esc(p.penulis)} · ${jam(p.waktu)} · ${p.dilihat} kali dilihat</p>
    <p style="margin-top:14px;white-space:pre-line">${esc(p.isi)}</p>
    ${isAdmin() ? `<button class="btn merah kecil" id="hapusPost" style="margin-top:12px">Hapus Diskusi</button>` : ""}
    <h2 style="margin-top:24px">Balasan (${p.balasan.length})</h2>
    ${p.balasan.map((b, i) => `<div class="post"><p class="meta">${esc(b.penulis)} · ${jam(b.waktu)}</p><p style="white-space:pre-line">${esc(b.isi)}</p>
      ${u && (u.nama === b.penulis || isAdmin()) ? `<button class="btn out kecil hapusBalasan" data-i="${i}" style="margin-top:6px">Hapus</button>` : ""}</div>`).join("") || `<p class="meta">Belum ada balasan.</p>`}
    ${u ? `<form id="fb" style="margin-top:16px"><div class="f"><label>Tulis balasan</label><textarea name="isi" required></textarea></div>
      <div class="row"><button class="btn">Kirim Balasan</button><button type="reset" class="btn out">Batal</button></div></form>` : `<p style="margin-top:12px"><a href="#/masuk">Masuk</a> untuk membalas.</p>`}</div>`;
};
P.forumDetail.after = id => {
  const p = S.forum.find(x => x.id == id); if (!p) return;
  const fb = $("#fb"); if (fb) fb.onsubmit = e => { e.preventDefault(); p.balasan.push({ penulis: user().nama, isi: new FormData(fb).get("isi"), waktu: nowIso() }); save(); route(); };
  document.querySelectorAll(".hapusBalasan").forEach(b => b.onclick = () => { p.balasan.splice(+b.dataset.i, 1); save(); route(); });
  const hp = $("#hapusPost"); if (hp) hp.onclick = () => { S.forum = S.forum.filter(x => x.id !== p.id); save(); location.hash = "#/forum"; };
};

const statusBadge = s => `<span class="badge ${s === "Selesai" ? "hijau" : s === "Diproses" ? "biru" : "kuning"}">${s}</span>`;
P.laporan = () => {
  if (butuhLogin()) return "";
  const list = S.laporan.filter(l => l.pemilik === user().email);
  return `<div class="row spread"><div><h1>Daftar Laporan Saya</h1><p class="sub">Pantau status laporan yang Anda buat.</p></div><a class="btn" href="#/laporan/baru">+ Buat Laporan Baru</a></div>
    <div class="card">${list.length ? `<table><tr><th>Tanggal</th><th>Kategori</th><th>Lokasi</th><th>Identitas</th><th>Status</th></tr>
      ${list.map(l => `<tr><td>${tgl(l.tanggal)}</td><td>${esc(l.kategori)}</td><td>${esc(l.lokasi)}</td><td>${l.anonim ? "Anonim" : "Tercantum"}</td><td>${statusBadge(l.status)}</td></tr>`).join("")}</table>`
      : `<div class="info" style="margin:0">Anda belum membuat laporan. <a href="#/laporan/baru">Buat laporan pertama Anda</a>.</div>`}</div>`;
};
P.laporanBaru = () => butuhLogin() ? "" : `<div class="card" style="max-width:640px;margin:0 auto"><h1>Buat Laporan Kasus</h1>
  <p class="sub">Data laporan dijaga kerahasiaannya. Anda bisa melapor secara anonim.</p>
  <form id="fl"><div class="f"><label>Kategori laporan</label><select name="kategori"><option>Pelecehan verbal</option><option>Pelecehan fisik</option><option>Diskriminasi</option><option>Kekerasan dalam rumah tangga</option><option>Perundungan daring</option><option>Lainnya</option></select></div>
  <div class="f"><label>Deskripsi singkat peristiwa</label><textarea name="deskripsi" required></textarea></div>
  <div class="row"><div class="f" style="flex:1"><label>Tanggal peristiwa</label><input type="date" name="tanggal" required></div>
  <div class="f" style="flex:1"><label>Lokasi</label><input name="lokasi" required></div></div>
  <div class="f"><label>Nomor yang bisa dihubungi (opsional)</label><input name="kontak"></div>
  <div class="f"><label class="opsi" style="font-weight:600"><input type="checkbox" name="anonim" checked>Kirim secara anonim</label></div>
  <div class="row"><button class="btn">Kirim Laporan</button><a class="btn out" href="#/laporan">Batal</a></div></form></div>`;
P.laporanBaru.after = () => {
  const f = $("#fl"); if (!f) return;
  f.onsubmit = e => { e.preventDefault(); const d = new FormData(f);
    S.laporan.push({ id: Date.now(), pemilik: user().email, kategori: d.get("kategori"), deskripsi: d.get("deskripsi"), tanggal: d.get("tanggal"),
      lokasi: d.get("lokasi"), kontak: d.get("kontak"), anonim: d.get("anonim") === "on", status: "Menunggu", dibuat: nowIso() });
    save(); location.hash = "#/laporan"; };
};

P.konsultasi = () => {
  if (butuhLogin()) return "";
  const list = S.konsultasi.filter(k => k.pemilik === user().email);
  return `<h1>Jadwal Konsultasi</h1><p class="sub">Buat jadwal konsultasi dengan konselor GenSafe.</p>
    <div class="grid"><div class="card"><h2>Buat Jadwal</h2><form id="fko">
      <div class="f"><label>Judul konsultasi</label><input name="judul" required></div>
      <div class="f"><label>Konselor</label><select name="konselor">${SEED.konselor.map(k => `<option>${k}</option>`).join("")}</select></div>
      <div class="f"><label>Deskripsi</label><textarea name="deskripsi" required></textarea></div>
      <div class="f"><label>Jadwal</label><input type="datetime-local" name="jadwal" required></div>
      <button class="btn">Buat Jadwal</button></form></div>
    <div class="card"><h2>Jadwal Saya</h2>${list.length ? `<table><tr><th>Judul</th><th>Konselor</th><th>Jadwal</th><th>Status</th></tr>
      ${list.map(k => `<tr><td>${esc(k.judul)}</td><td>${esc(k.konselor)}</td><td>${jam(k.jadwal)}</td><td>${statusBadge(k.status)}</td></tr>`).join("")}</table>` : `<p class="meta">Belum ada jadwal konsultasi.</p>`}</div></div>`;
};
P.konsultasi.after = () => {
  const f = $("#fko"); if (!f) return;
  f.onsubmit = e => { e.preventDefault(); const d = new FormData(f);
    S.konsultasi.push({ id: Date.now(), pemilik: user().email, judul: d.get("judul"), konselor: d.get("konselor"), deskripsi: d.get("deskripsi"), jadwal: d.get("jadwal"), status: "Menunggu" });
    save(); route(); };
};

P.sos = () => {
  const u = user(), kontak = u ? (S.kontak[u.email] || []) : [], log = u ? (S.sosLog[u.email] || []) : [];
  return `<h1>Kontak Darurat</h1><p class="sub">Akses bantuan dengan cepat dalam situasi mendesak.</p>
    <div class="alert"><b>Jika Anda dalam bahaya, segera hubungi 112</b> (layanan darurat nasional). Untuk layanan pengaduan kekerasan terhadap perempuan dan anak, hubungi <b>SAPA 129</b>. Tombol SOS di versi demo ini tidak benar-benar mengirim panggilan.</div>
    <button class="sos-big" id="sosBtn">🚨 SOS DARURAT</button>
    ${u ? `<div class="card" style="margin-top:20px"><div class="row spread"><h2>Daftar Kontak Darurat</h2><button class="btn kecil" id="tambahKontak">+ Tambah Kontak</button></div>
      ${kontak.length ? kontak.map((k, i) => `<div class="post row spread"><div><b>${esc(k.nama)}</b> ${k.utama ? `<span class="badge hijau">Kontak utama</span>` : ""}<br><span class="meta">${esc(k.nomor)}</span></div>
        <div class="row"><button class="btn out kecil bintang" data-i="${i}" title="Jadikan kontak utama">★</button><button class="btn out kecil hapusK" data-i="${i}" title="Hapus">🗑</button></div></div>`).join("") : `<p class="meta">Belum ada kontak darurat.</p>`}</div>
      <div class="card" style="margin-top:16px"><h2>Riwayat SOS</h2>${log.length ? `<table><tr><th>Waktu</th><th>Jenis keadaan</th><th>Keterangan</th></tr>${log.slice().reverse().map(l => `<tr><td>${jam(l.waktu)}</td><td>${esc(l.jenis)}</td><td>${esc(l.ket)}</td></tr>`).join("")}</table>` : `<p class="meta">Belum ada riwayat.</p>`}</div>`
      : `<div class="info" style="margin-top:20px"><a href="#/masuk">Masuk</a> untuk menyimpan kontak darurat pribadi dan riwayat SOS.</div>`}`;
};
P.sos.after = () => {
  const u = user();
  $("#sosBtn").onclick = () => modal(`<h2>🚨 Panggilan Darurat SOS</h2>
    <div class="f"><label>Jenis keadaan darurat</label><select id="jenis"><option>Pelecehan</option><option>Kekerasan fisik</option><option>Diikuti orang asing</option><option>Lainnya</option></select></div>
    <div class="f"><label>Deskripsi singkat</label><input id="ket"></div>
    <div class="info">Pada aplikasi sebenarnya, kontak utama akan dihubungi. Di versi demo ini hanya dicatat ke riwayat. Dalam keadaan darurat nyata, hubungi 112.</div>
    <div class="row"><button class="btn merah" id="kirimSos">Catat SOS</button><button class="btn out" id="batal">Batal</button></div>`) || (() => {
      $("#batal").onclick = tutupModal;
      $("#kirimSos").onclick = () => { if (u) { S.sosLog[u.email] = S.sosLog[u.email] || []; S.sosLog[u.email].push({ waktu: nowIso(), jenis: $("#jenis").value, ket: $("#ket").value }); save(); } tutupModal(); route(); };
    })();
  if (!u) return;
  const kontak = S.kontak[u.email] = S.kontak[u.email] || [];
  $("#tambahKontak").onclick = () => { modal(`<h2>Tambah Kontak</h2><div class="f"><label>Nama</label><input id="kn"></div><div class="f"><label>Nomor telepon</label><input id="kp"></div>
      <div class="row"><button class="btn" id="simpanK">Simpan</button><button class="btn out" id="batalK">Batal</button></div>`);
    $("#batalK").onclick = tutupModal;
    $("#simpanK").onclick = () => { const n = $("#kn").value.trim(), p = $("#kp").value.trim(); if (!n || !p) return; kontak.push({ nama: n, nomor: p, utama: kontak.length === 0 }); save(); tutupModal(); route(); }; };
  document.querySelectorAll(".bintang").forEach(b => b.onclick = () => { kontak.forEach((k, i) => k.utama = i === +b.dataset.i); save(); route(); });
  document.querySelectorAll(".hapusK").forEach(b => b.onclick = () => { kontak.splice(+b.dataset.i, 1); save(); route(); });
};

P.admin = () => {
  if (butuhLogin()) return "";
  if (!isAdmin()) return `<div class="alert">Halaman ini khusus admin.</div>`;
  const opsi = s => ["Menunggu", "Diproses", "Selesai"].map(x => `<option ${x === s ? "selected" : ""}>${x}</option>`).join("");
  return `<h1>Dashboard Admin</h1><p class="sub">Kelola laporan, konsultasi, dan pengguna.</p>
    <div class="grid">
      <div class="stat-card" style="background:var(--biru)"><div class="stat">${S.laporan.length}</div>Total laporan</div>
      <div class="stat-card" style="background:var(--kuning);color:#3d2c00"><div class="stat">${S.laporan.filter(l => l.status !== "Selesai").length}</div>Laporan belum selesai</div>
      <div class="stat-card" style="background:var(--hijau)"><div class="stat">${S.konsultasi.length}</div>Jadwal konsultasi</div>
      <div class="stat-card" style="background:#14a2b8"><div class="stat">${S.users.length}</div>Pengguna</div>
    </div>
    <div class="card" style="margin-top:20px"><h2>Kelola Laporan</h2>${S.laporan.length ? `<table><tr><th>Tanggal</th><th>Kategori</th><th>Deskripsi</th><th>Pelapor</th><th>Status</th></tr>
      ${S.laporan.map(l => `<tr><td>${tgl(l.tanggal)}</td><td>${esc(l.kategori)}</td><td>${esc(l.deskripsi)}</td><td>${l.anonim ? "Anonim" : esc(l.pemilik)}</td>
      <td><select class="stLap" data-id="${l.id}">${opsi(l.status)}</select></td></tr>`).join("")}</table>` : `<p class="meta">Belum ada laporan.</p>`}</div>
    <div class="card" style="margin-top:16px"><h2>Kelola Konsultasi</h2>${S.konsultasi.length ? `<table><tr><th>Judul</th><th>Konselor</th><th>Jadwal</th><th>Status</th></tr>
      ${S.konsultasi.map(k => `<tr><td>${esc(k.judul)}</td><td>${esc(k.konselor)}</td><td>${jam(k.jadwal)}</td><td><select class="stKon" data-id="${k.id}">${opsi(k.status)}</select></td></tr>`).join("")}</table>` : `<p class="meta">Belum ada jadwal konsultasi.</p>`}</div>
    <div class="card" style="margin-top:16px"><h2>Pengguna</h2><table><tr><th>Nama</th><th>Email</th><th>Peran</th></tr>
      ${S.users.map(u => `<tr><td>${esc(u.nama)}</td><td>${esc(u.email)}</td><td>${u.role === "admin" ? "Admin" : "Pengguna"}</td></tr>`).join("")}</table></div>`;
};
P.admin.after = () => {
  document.querySelectorAll(".stLap").forEach(s => s.onchange = () => { S.laporan.find(l => l.id == s.dataset.id).status = s.value; save(); });
  document.querySelectorAll(".stKon").forEach(s => s.onchange = () => { S.konsultasi.find(k => k.id == s.dataset.id).status = s.value; save(); });
};

// ---------- Router ----------
const ROUTES = [
  [/^\/$/, "home"], [/^\/masuk$/, "masuk"], [/^\/daftar$/, "daftar"], [/^\/dashboard$/, "dashboard"],
  [/^\/artikel$/, "artikel"], [/^\/artikel\/(\d+)$/, "artikelDetail"],
  [/^\/kuis$/, "kuis"], [/^\/kuis\/(\d+)$/, "kuisDetail"], [/^\/kuis\/(\d+)\/mulai$/, "kuisMulai"], [/^\/kuis\/(\d+)\/hasil$/, "kuisHasil"],
  [/^\/forum$/, "forum"], [/^\/forum\/baru$/, "forumBaru"], [/^\/forum\/(\d+)$/, "forumDetail"],
  [/^\/laporan$/, "laporan"], [/^\/laporan\/baru$/, "laporanBaru"], [/^\/konsultasi$/, "konsultasi"], [/^\/sos$/, "sos"], [/^\/admin$/, "admin"]
];
function route() {
  clearInterval(timerId); tutupModal();
  const path = (location.hash || "#/").slice(1) || "/";
  renderMenu(path);
  for (const [re, name] of ROUTES) {
    const m = path.match(re);
    if (m) { const html = P[name](m[1]); if (location.hash.slice(1) !== path && location.hash) return; $("#app").innerHTML = html; if (P[name].after) P[name].after(m[1]); window.scrollTo(0, 0); return; }
  }
  $("#app").innerHTML = `<div class="alert">Halaman tidak ditemukan. <a href="#/">Kembali ke beranda</a>.</div>`;
}
window.addEventListener("hashchange", route);
route();
