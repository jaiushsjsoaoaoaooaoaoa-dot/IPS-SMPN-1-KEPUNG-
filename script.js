'use strict';
/* ===== ECO QUEST — script.js =====
   Cara mengedit soal: ubah array "q" pada GAMES.
   Format soal: {s:'emoji ilustrasi', t:'pertanyaan', o:[pilihan...], a:indeks jawaban benar, e:'penjelasan'}
   Mini-game 2: pilihan = [teks, perubahan modal]. Mini-game 4: pilihan = [teks, ekonomi, lingkungan]. */

/* ---------- DATA ---------- */
const GAMES = [
 { n:'Tebak Potensi', ic:'🗺️', kind:'mc',
   learn:['Persawahan → pertanian padi & penggilingan padi','Sungai → perikanan & wisata sungai','Perkebunan → hasil kebun (kopi, teh, karet)','Dekat pasar → perdagangan','Peternakan → susu, telur, daging'],
   q:[
   {s:'🌾🚜🌾💧',t:'Daerah persawahan luas dengan saluran irigasi. Potensi ekonomi yang paling sesuai?',o:['Pertanian padi dan penggilingan padi','Pertambangan batu bara','Industri kapal laut','Wisata pantai'],a:0,e:'Lahan sawah dan air irigasi cocok untuk menanam padi, lalu diolah di penggilingan padi.'},
   {s:'🌊🐟🛶',t:'Sungai besar yang airnya bersih dan banyak ikannya. Potensi ekonominya?',o:['Perkebunan teh','Perikanan dan usaha wisata sungai','Pertanian di lereng gunung','Pabrik baja'],a:1,e:'Sungai menjadi sumber ikan dan bisa dikembangkan menjadi wisata sungai.'},
   {s:'☕🌳🌿',t:'Lahan perkebunan di dataran tinggi yang sejuk. Usaha yang cocok?',o:['Tambak garam','Pelabuhan peti kemas','Produksi hasil perkebunan seperti kopi dan teh','Penangkapan ikan laut'],a:2,e:'Tanaman perkebunan seperti kopi dan teh tumbuh baik di dataran tinggi yang sejuk.'},
   {s:'🏪🛒🚚',t:'Wilayah dekat pasar yang selalu ramai pembeli dan penjual. Potensi ekonominya?',o:['Kehutanan','Perdagangan (jual beli)','Penambangan batu','Budidaya rumput laut'],a:1,e:'Keramaian pasar membuka peluang perdagangan: warung, toko, dan jasa angkut barang.'},
   {s:'🐄🐔🥛🥚',t:'Desa dengan banyak kandang sapi dan ayam. Apa yang bisa dihasilkan?',o:['Garam dan ikan asin','Susu, telur, dan daging','Kayu jati','Hasil tambang emas'],a:1,e:'Peternakan menghasilkan susu, telur, dan daging yang dibutuhkan masyarakat.'}]},
 { n:'Modal Usaha Desa', ic:'💰', kind:'cap',
   learn:['Usaha harus sesuai potensi lingkungan','Memanfaatkan sumber daya lokal menekan biaya','Usaha yang tidak cocok berisiko rugi','Kewirausahaan = berani memulai usaha dengan perhitungan'],
   q:[
   {s:'🌱💧🏞️',t:'Wilayahmu memiliki lahan subur dan sumber air yang cukup. Usaha apa yang paling cocok?',o:[['Pertanian sayuran',200000],['Bengkel kendaraan',-150000],['Toko pakaian',-100000],['Pabrik baja',-300000]],a:0,e:'Lahan subur dan air cukup adalah modal utama pertanian sayuran. Usaha lain tidak memanfaatkan potensi lokal.'},
   {s:'🌊⚓🐟',t:'Desa tepi pantai punya banyak ikan, tetapi sering busuk sebelum terjual. Usaha apa yang tepat?',o:[['Peternakan sapi perah',-200000],['Pengolahan ikan (ikan asin, abon, es balok)',250000],['Toko sepatu',-100000],['Menanam padi di pasir pantai',-250000]],a:1,e:'Mengolah ikan menambah nilai jual dan membuatnya awet. Ini memanfaatkan sumber daya lokal.'},
   {s:'⛰️🏡🌄',t:'Desa di kaki gunung berudara sejuk, pemandangan indah, dan jalannya sudah baik. Usaha apa yang cocok?',o:[['Pabrik baja besar',-300000],['Kapal penangkap ikan',-200000],['Homestay dan wisata desa',200000],['Tambang pasir pantai',-150000]],a:2,e:'Keindahan alam adalah potensi wisata. Homestay dan wisata desa membuka lapangan kerja bagi warga.'}]},
 { n:'Pasar Lokal', ic:'🛒', kind:'mc',
   learn:['Produksi: membuat/menghasilkan barang','Distribusi: menyalurkan barang ke konsumen','Konsumsi: memakai barang untuk memenuhi kebutuhan','Harga wajar: ada untung, tidak merugikan pembeli'],
   q:[
   {s:'🥬💵⚖️',t:'Kamu membeli sayuran dengan modal Rp10.000 per kg. Berapa harga jual yang wajar?',o:['Rp25.000 per kg','Rp12.000 per kg','Rp8.000 per kg','Rp10.000 per kg'],a:1,e:'Rp12.000 memberi untung Rp2.000 per kg. Harga Rp25.000 terlalu mahal bagi pembeli, Rp8.000 membuatmu rugi.'},
   {s:'🌧️☔🧥',t:'Musim hujan tiba dan warga butuh jas hujan. Sikap pedagang yang tepat?',o:['Menaikkan harga 3 kali lipat karena warga butuh','Menyediakan jas hujan dengan harga wajar','Menjual pakaian renang saja','Menutup toko'],a:1,e:'Pedagang yang baik memenuhi kebutuhan masyarakat dengan harga wajar, bukan mengambil untung berlebihan.'},
   {s:'🌾🚚🍚',t:'Pak Budi menanam padi, truk membawa beras ke toko, Bu Rina membeli beras untuk dimakan keluarganya. Kegiatan Bu Rina disebut?',o:['Produksi','Distribusi','Konsumsi','Investasi'],a:2,e:'Memakai barang untuk memenuhi kebutuhan = konsumsi. Pak Budi berproduksi, truk melakukan distribusi.'},
   {s:'🥦🚛🏙️',t:'Sayuran segar dari desa harus sampai ke pasar kota sebelum layu. Distribusi yang paling efisien?',o:['Disimpan seminggu di gudang','Dibawa jalan kaki oleh petani','Diangkut truk langsung ke pasar pagi hari','Dijual lewat lima perantara'],a:2,e:'Truk langsung cepat dan hemat. Perantara yang terlalu banyak menaikkan harga dan sayuran bisa rusak.'},
   {s:'🍊🧮💰',t:'Modal 20 jeruk adalah Rp100.000. Semua terjual Rp7.000 per buah. Berapa keuntunganmu?',o:['Rp20.000','Rp40.000','Rp140.000','Rp100.000'],a:1,e:'Pendapatan 20 × Rp7.000 = Rp140.000. Keuntungan = pendapatan − modal = Rp140.000 − Rp100.000 = Rp40.000.'}]},
 { n:'Misi Lestari', ic:'♻️', kind:'eco',
   learn:['Pemanfaatan SDA harus berkelanjutan','Limbah tidak boleh dibuang ke sungai','Sampah dapat diolah menjadi produk bernilai ekonomi','Ekonomi dan lingkungan harus seimbang'],
   q:[
   {s:'🌾🌱🚜',t:'Misi 1: Sawah desa ingin dipanen terus agar hasil naik, tetapi tanahnya mulai kurang subur. Pilihanmu?',o:[['Rotasi tanaman dan pupuk kompos',10,10],['Pupuk kimia berlebihan dan membakar jerami',15,-15],['Menjual sawah untuk dijadikan pabrik tanpa kajian',10,-20]],a:0,e:'Rotasi tanaman dan kompos menjaga kesuburan tanah, sehingga panen tetap baik dalam jangka panjang.'},
   {s:'🏭🍲🏞️',t:'Misi 2: Pabrik tahu kecil di tepi sungai menghasilkan limbah cair. Apa yang sebaiknya dilakukan?',o:[['Membuang limbah ke sungai saat malam',10,-20],['Membuat tempat pengolahan limbah (IPAL) sederhana',5,10],['Mengganti sungai dengan saluran baru',0,-15]],a:1,e:'Limbah harus diolah dulu agar sungai tidak tercemar. Sungai bersih juga dipakai warga untuk ikan dan air bersih.'},
   {s:'🏞️🎒🗑️',t:'Misi 3: Wisata lokal makin ramai, tetapi sampah pengunjung bertambah. Langkah terbaik?',o:[['Membiarkan pengunjung membuang sampah sembarangan',10,-15],['Menaikkan harga tiket tanpa mengelola sampah',5,-10],['Menyediakan tempat sampah, petugas kebersihan, dan ajakan menjaga kebersihan',10,10]],a:2,e:'Wisata yang bersih membuat pengunjung nyaman dan datang kembali, sekaligus menjaga alam.'},
   {s:'♻️🧴🪴',t:'Misi 4: Sampah plastik dan sisa dapur menumpuk di desa. Bagaimana mengolahnya?',o:[['Dibakar di lapangan',0,-20],['Dibuang ke sungai',0,-20],['Dibuat kompos dan kerajinan, dikelola bank sampah',10,15]],a:2,e:'Sampah organik jadi kompos, plastik jadi kerajinan. Sampah berubah menjadi produk bernilai ekonomi.'},
   {s:'🌳🪵🏡',t:'Misi 5: Warga ingin menebang pohon di hutan desa untuk dijual. Keputusan yang seimbang?',o:[['Menebang semua pohon sekarang',20,-25],['Melarang semua kegiatan di hutan',-10,10],['Tebang selektif, tanam kembali, dan jual hasil hutan non-kayu (madu, jamur)',8,8]],a:2,e:'Tebang selektif dan menanam kembali menjaga hutan lestari sambil tetap memberi penghasilan.'}]}
];
const TOTAL_Q = GAMES.reduce((s,g)=>s+g.q.length,0);
const BADGES = {
  beginner:'🌱 Eco Beginner', explorer:'🌾 Local Explorer', trader:'💰 Smart Trader', guardian:'♻️ Eco Guardian', master:'🏆 Economic Master'
};
const RANKS = [[0,'🌱 Eco Beginner'],[31,'🥉 Local Explorer'],[51,'🥈 Smart Trader'],[76,'🥇 Eco Guardian'],[91,'🏆 Economic Master']];
const KEY = 'ecoquest7a';
/* ---------- PENGATURAN PENGIRIMAN HASIL (ISI DI SINI) ----------
   githubRepo  : 'usernameKamu/nama-repo' → tombol "Kirim via GitHub" membuka Issue baru berisi hasil siswa.
                 Biarkan 'USERNAME/NAMA-REPO' jika tidak dipakai (tombol disembunyikan).
   formEndpoint: URL Formspree / Google Apps Script untuk kirim otomatis. Kosongkan jika tidak dipakai. */
const CONFIG = { githubRepo:'USERNAME/NAMA-REPO', formEndpoint:'' };

/* ---------- STATE ---------- */
const newState = () => ({name:'',cls:'7A',gi:0,next:0,qi:0,score:0,xp:0,streak:0,lives:3,c:0,n:0,gs:[],badges:[],modal:1000000,ek:50,li:50});
let RES = null, ST = newState(), Q = [], locked = false, tId = null, left = 0, timerOn = false, mute = false, best = 0, audio = null;

/* ---------- UTIL ---------- */
const $ = s => document.querySelector(s);
const rp = n => 'Rp' + n.toLocaleString('id-ID');
const lvl = () => Math.floor(ST.xp / 250) + 1;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = v => Math.max(0, Math.min(100, v));
function show(id){ document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id)); window.scrollTo(0,0); }
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.remove('hide'); clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.add('hide'), 2200); }
function beep(f, d, type){ if (mute) return; try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); const o = audio.createOscillator(), g = audio.createGain(); o.type = type || 'sine'; o.frequency.value = f; g.gain.value = .08; o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + d); } catch(e){} }
function sparks(ok){ if (!ok) return; for (let i = 0; i < 8; i++){ const s = document.createElement('span'); s.className = 'spark'; s.textContent = ['✨','🌟','🍃'][i % 3]; s.style.left = (20 + Math.random()*60) + 'vw'; s.style.top = (45 + Math.random()*20) + 'vh'; document.body.appendChild(s); setTimeout(() => s.remove(), 1000); } }
function save(){ try { localStorage.setItem(KEY, JSON.stringify({st:ST,best:best})); } catch(e){} }
function load(){ try { return JSON.parse(localStorage.getItem(KEY)); } catch(e){ return null; } }
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function updateKelas(){ $('#kelasLbl').textContent = 'KELAS ' + $('#pClass').value + ' — SMPN 1 KEPUNG'; }
function resultText(){ const r = RES; return ['ECO QUEST — Hasil Siswa','Nama: ' + r.nama,'Kelas: ' + r.kelas,'Skor: ' + r.skor,'XP: ' + r.xp,'Level: ' + r.level,'Benar: ' + r.benar + '/' + r.total + ' (' + r.persen + '%)','Rank: ' + r.rank,'Badge: ' + (r.badge.join(', ') || '-'),'Waktu: ' + r.waktu].join('\n'); }
function sendGitHub(){ const t = 'Hasil Eco Quest - ' + RES.nama + ' (' + RES.kelas + ')'; window.open('https://github.com/' + CONFIG.githubRepo + '/issues/new?title=' + encodeURIComponent(t) + '&body=' + encodeURIComponent(resultText()), '_blank', 'noopener'); }
async function sendForm(btn){ btn.disabled = true; try { const r = await fetch(CONFIG.formEndpoint, {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body:JSON.stringify(RES)}); if (!r.ok) throw new Error('gagal'); btn.textContent = '✅ Terkirim'; toast('✅ Hasil terkirim ke guru!'); } catch(e){ btn.disabled = false; toast('Gagal mengirim. Cek internet lalu coba lagi.'); } }
function copyResult(){ const t = resultText(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('📋 Hasil disalin')).catch(() => prompt('Salin hasil ini:', t)); }
function addBadge(k){ if (!ST.badges.includes(k)){ ST.badges.push(k); toast('Badge baru: ' + BADGES[k]); beep(880,.25); } }

/* ---------- MENU ---------- */
function refreshMenu(){
  const d = load();
  const has = d && d.st && d.st.next > 0 && d.st.next <= GAMES.length && d.st.n > 0;
  $('#bCont').classList.toggle('hide', !has);
  $('#hi').textContent = best ? '🏅 Skor tertinggi: ' + best : '';
}
function startNew(){
  const name = $('#pName').value.trim();
  if (!name){ toast('✏️ Tulis namamu dulu ya'); $('#pName').focus(); show('menu'); return; }
  ST = newState(); ST.name = name; ST.cls = $('#pClass').value; startGame(0);
}
function startGame(i){
  ST.gi = i; ST.qi = 0; ST.lives = 3; ST.streak = 0; ST.gs[i] = {c:0,n:0};
  if (i === 1) ST.modal = 1000000;
  if (i === 3){ ST.ek = 50; ST.li = 50; }
  Q = shuffle(GAMES[i].q).map(q => ({...q, opts: shuffle(q.o.map((x,k) => { const a = Array.isArray(x) ? x : [x]; return {t:a[0], v1:a[1]||0, v2:a[2]||0, ok:k === q.a}; }))}));
  show('play'); showQ();
}

/* ---------- PERMAINAN ---------- */
function hud(){
  $('#hLives').textContent = '❤️'.repeat(ST.lives) + '🖤'.repeat(3 - ST.lives);
  $('#hScore').textContent = ST.score;
  $('#hLvl').textContent = '🎖️ Lv ' + lvl() + ' · ' + ST.xp + ' XP';
  $('#hCombo').textContent = ST.streak > 1 ? '🔥 Combo x' + ST.streak : '';
}
function indicators(){
  const k = GAMES[ST.gi].kind, el = $('#ind');
  if (k === 'cap') el.innerHTML = '<div class="money">💰 Modal: ' + rp(ST.modal) + '</div>';
  else if (k === 'eco') el.innerHTML = '<div>💼 Ekonomi: ' + ST.ek + '<div class="meter"><i class="ek" style="width:' + ST.ek + '%"></i></div></div><div>🌿 Lingkungan: ' + ST.li + '<div class="meter"><i class="li" style="width:' + ST.li + '%"></i></div></div>';
  else el.innerHTML = '';
}
function showQ(){
  const g = GAMES[ST.gi], q = Q[ST.qi]; locked = false;
  $('#gName').textContent = g.ic + ' Mini-game ' + (ST.gi + 1) + '/' + GAMES.length + ': ' + g.n + ' — Soal ' + (ST.qi + 1) + '/' + Q.length;
  $('#prog').style.width = (ST.qi / Q.length * 100) + '%';
  $('#scene').textContent = q.s; $('#qText').textContent = q.t;
  $('#fb').classList.add('hide'); $('#next').classList.add('hide');
  const box = $('#opts'); box.innerHTML = '';
  q.opts.forEach((o,k) => { const b = document.createElement('button'); b.className = 'opt'; b.textContent = String.fromCharCode(65 + k) + '. ' + o.t; b.onclick = () => answer(k); box.appendChild(b); });
  hud(); indicators(); startTimer();
}
function startTimer(){
  clearInterval(tId); $('#hTime').textContent = '';
  if (!timerOn) return;
  left = 30; $('#hTime').textContent = '⏱️ ' + left;
  tId = setInterval(() => { left--; $('#hTime').textContent = '⏱️ ' + left; if (left <= 0) answer(-1); }, 1000);
}
function answer(k){
  if (locked) return; locked = true; clearInterval(tId);
  const q = Q[ST.qi], kind = GAMES[ST.gi].kind, o = k >= 0 ? q.opts[k] : null, ok = !!(o && o.ok), gs = ST.gs[ST.gi];
  ST.n++; gs.n++;
  let extra = '';
  if (ok){
    ST.streak++; const pts = 100 + Math.min(ST.streak - 1, 5) * 10;
    ST.score += pts; ST.xp += pts; ST.c++; gs.c++;
    addBadge('beginner');
    if (ST.streak > 0 && ST.streak % 3 === 0 && ST.lives < 3){ ST.lives++; extra += ' ❤️ Nyawa kembali +1!'; }
    extra = '+' + pts + ' skor' + (ST.streak > 1 ? ' (combo x' + ST.streak + ')' : '') + '.' + extra;
    beep(660,.12); setTimeout(() => beep(880,.18), 120); sparks(true);
    const s = $('#hScore'); s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop');
  } else {
    ST.streak = 0; if (o) ST.lives--;
    beep(200,.25,'triangle');
  }
  if (o && kind === 'cap'){ ST.modal = Math.max(0, ST.modal + o.v1); extra += ' Hasil usaha: ' + (o.v1 > 0 ? '+' : '−') + rp(Math.abs(o.v1)) + ' → modal sekarang ' + rp(ST.modal) + '.'; }
  if (o && kind === 'eco'){ ST.ek = clamp(ST.ek + o.v1); ST.li = clamp(ST.li + o.v2); extra += ' Ekonomi ' + (o.v1 >= 0 ? '+' : '') + o.v1 + ', Lingkungan ' + (o.v2 >= 0 ? '+' : '') + o.v2 + '.'; }
  document.querySelectorAll('.opt').forEach((b,i) => { b.disabled = true; if (q.opts[i].ok) b.classList.add('good'); else if (i === k) b.classList.add('bad'); });
  const fb = $('#fb'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
  const head = ok ? '✅ Benar! Hebat!' : (o ? '💡 Belum tepat, tidak apa-apa!' : '⏰ Waktu habis, ayo coba lagi di soal berikutnya!');
  const rightTxt = ok ? '' : '<br>Jawaban yang tepat: <b>' + q.opts.find(x => x.ok).t + '</b>.';
  fb.innerHTML = '<b>' + head + '</b>' + rightTxt + '<br>' + q.e + (extra ? '<br><b>' + extra + '</b>' : '');
  hud(); indicators();
  const last = ST.qi + 1 >= Q.length, dead = ST.lives <= 0;
  $('#next').textContent = (last || dead) ? 'Lihat Ringkasan ➜' : 'Lanjut ➜';
  $('#next').classList.remove('hide');
  if (lvl() > (answer.lv || 1)) toast('🎉 Naik ke Level ' + lvl() + '!');
  answer.lv = lvl();
}
function next(){
  if (ST.qi + 1 >= Q.length || ST.lives <= 0) return endGame();
  ST.qi++; showQ();
}
function endGame(){
  clearInterval(tId);
  const i = ST.gi, g = GAMES[i], gs = ST.gs[i], finished = ST.qi + 1 >= Q.length;
  let bonus = 0;
  if (finished){ bonus = 50; ST.score += bonus; ST.xp += bonus; }
  if (i === 0 && gs.c >= 4) addBadge('explorer');
  if (i === 2 && gs.c >= 4) addBadge('trader');
  if (i === 3 && gs.c >= 4) addBadge('guardian');
  ST.next = i + 1; best = Math.max(best, ST.score); save();
  const lastGame = i === GAMES.length - 1;
  $('#sumBox').innerHTML = '<h2>' + g.ic + ' Selesai: ' + g.n + '</h2>' +
    (finished ? '' : '<p>❤️ Nyawa habis, tetapi kamu tetap bisa lanjut ke mini-game berikutnya. Semangat!</p>') +
    '<div class="stats"><div class="stat"><b>' + gs.c + '/' + Q.length + '</b>Benar</div><div class="stat"><b>' + ST.score + '</b>Total skor</div><div class="stat"><b>+' + bonus + '</b>Bonus misi</div></div>' +
    (i === 1 ? '<p>💰 Modal akhir: <b>' + rp(ST.modal) + '</b></p>' : '') +
    (i === 3 ? '<p>💼 Ekonomi <b>' + ST.ek + '</b> · 🌿 Lingkungan <b>' + ST.li + '</b></p>' : '') +
    '<h2>📚 Yang sudah kamu pelajari</h2><ul class="list">' + g.learn.map(x => '<li>✔️ ' + x + '</li>').join('') + '</ul>' +
    '<div class="row"><button class="btn" id="bNext">' + (lastGame ? '🏁 Lihat Hasil Akhir' : '➜ Mini-game Berikutnya') + '</button><button class="btn ghost" data-go="menu">🏠 Menu</button></div>';
  $('#bNext').onclick = () => lastGame ? finalScreen() : startGame(i + 1);
  show('sum');
}
function finalScreen(){
  const pct = Math.round(ST.c / TOTAL_Q * 100);
  if (pct >= 91) addBadge('master');
  let rank = RANKS[0][1]; RANKS.forEach(r => { if (pct >= r[0]) rank = r[1]; });
  best = Math.max(best, ST.score); ST.next = GAMES.length; save();
  RES = {nama:ST.name, kelas:ST.cls, skor:ST.score, xp:ST.xp, level:lvl(), benar:ST.c, total:TOTAL_Q, persen:pct, rank:rank, badge:ST.badges.map(k => BADGES[k]), waktu:new Date().toLocaleString('id-ID')};
  const useGit = CONFIG.githubRepo && !CONFIG.githubRepo.startsWith('USERNAME');
  const bd = Object.keys(BADGES).map(k => '<span class="badge' + (ST.badges.includes(k) ? '' : ' lock') + '">' + BADGES[k] + '</span>').join('');
  $('#finBox').innerHTML = '<h2 style="text-align:center">🏁 Petualangan Selesai!</h2><div class="rank">' + rank + '</div><p class="who-line">👤 <b>' + esc(ST.name) + '</b> — Kelas ' + ST.cls + '</p>' +
    '<div class="stats"><div class="stat"><b>' + ST.score + '</b>Total skor</div><div class="stat"><b>' + ST.xp + '</b>Total XP</div><div class="stat"><b>' + pct + '%</b>Jawaban benar</div><div class="stat"><b>Lv ' + lvl() + '</b>Level akhir</div></div>' +
    '<h2>🏅 Badge</h2><div class="badges">' + bd + '</div>' +
    '<h2>📚 Ringkasan materi</h2><ul class="list">' + GAMES.map(g => '<li>' + g.ic + ' <b>' + g.n + ':</b> ' + g.learn.join('; ') + '</li>').join('') + '</ul>' +
    '<div class="row send">' + (CONFIG.formEndpoint ? '<button class="btn alt" id="bForm">📨 Kirim ke Guru</button>' : '') + (useGit ? '<button class="btn alt" id="bGit">🐙 Kirim via GitHub</button>' : '') + '<button class="btn ghost" id="bCopy">📋 Salin Hasil</button></div>' +
    '<div class="row"><button class="btn big" id="bAgain">🔄 MAIN LAGI</button><button class="btn ghost" data-go="menu">🏠 KEMBALI KE MENU</button></div>';
  $('#bAgain').onclick = startNew;
  $('#bCopy').onclick = copyResult;
  if ($('#bGit')) $('#bGit').onclick = sendGitHub;
  if ($('#bForm')) $('#bForm').onclick = e => sendForm(e.target);
  show('final');
}

/* ---------- EVENT ---------- */
document.addEventListener('click', e => { const t = e.target.closest('[data-go]'); if (t){ clearInterval(tId); refreshMenu(); show(t.dataset.go); } });
$('#bStart').onclick = startNew;
$('#bHow').onclick = () => show('howto');
$('#bCont').onclick = () => { const d = load(); if (!d) return; ST = Object.assign(newState(), d.st); $('#pName').value = ST.name; $('#pClass').value = ST.cls; updateKelas(); ST.next >= GAMES.length ? finalScreen() : startGame(ST.next); };
$('#bReset').onclick = () => { if (confirm('Hapus semua progres dan skor tertinggi?')){ try { localStorage.removeItem(KEY); } catch(err){} best = 0; ST = newState(); refreshMenu(); toast('Progres direset'); } };
$('#pClass').onchange = updateKelas;
$('#cTimer').onchange = e => { timerOn = e.target.checked; };
$('#next').onclick = next;
$('#quit').onclick = () => { clearInterval(tId); if (ST.n > 0) save(); refreshMenu(); show('menu'); };
$('#mute').onclick = () => { mute = !mute; $('#mute').textContent = mute ? '🔇' : '🔊'; };

/* ---------- INIT ---------- */
(function init(){ const d = load(); if (d && d.best) best = d.best; if (d && d.st){ $('#pName').value = d.st.name || ''; $('#pClass').value = d.st.cls || '7A'; updateKelas(); } refreshMenu(); })();
