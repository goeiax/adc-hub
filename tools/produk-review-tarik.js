/* ============================================================================
   produk-review-tarik.js — tarik hasil review katalog produk topikal dari Google Sheet
   ----------------------------------------------------------------------------
   Sheet "ADC_Katalog_Produk_Resep_OTC_REVIEW" (sheet "Resep Topikal" + "OTC Rekomendasi",
   dibagikan lewat tautan) → tools/produk-review.json. Berkas itu dipakai
   tools/produk-ke-form.js untuk: nama yang sudah dibetulkan, kolom Program
   (produk muncul di tahap program mana) dan status review ("Hapus dari katalog" = dibuang).

   Pakai:  node tools/produk-review-tarik.js      lalu  node tools/produk-ke-form.js
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path'), https = require('https');
const ID = '1N99ElVqsVQcQ2dx1beiNMQW9_bzCPyP1Q8C_h0KVnXE';
const SHEET = [['MedEx', '927286797'], ['OTC', '1131745402']];
const ambil = (url, n = 0) => new Promise((ok, gagal) => https.get(url, r => {
  if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location && n < 5) return ok(ambil(r.headers.location, n + 1));
  if (r.statusCode !== 200) return gagal(new Error('HTTP ' + r.statusCode));
  const b = []; r.on('data', d => b.push(d)); r.on('end', () => ok(Buffer.concat(b).toString('utf8')));
}).on('error', gagal));
function csv(t) { const R = []; let r = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"') q = true; else if (ch === ',') { r.push(c); c = ''; } else if (ch === '\n') { r.push(c); R.push(r); r = []; c = ''; } else if (ch !== '\r') c += ch; }
  if (c || r.length) { r.push(c); R.push(r); } return R; }
(async () => {
  const baris = [];
  for (const [sumber, gid] of SHEET) {
    const R = csv(await ambil('https://docs.google.com/spreadsheets/d/' + ID + '/export?format=csv&gid=' + gid));
    if (!R.length || R[0][0] !== 'ID') throw new Error('sheet ' + sumber + ': bukan CSV katalog (tautan tidak lagi dibagikan?)');
    const kol = n => R[0].indexOf(n), g = (r, n) => { const i = kol(n); return i < 0 ? '' : String(r[i] || '').replace(/\s+/g, ' ').trim(); };
    R.slice(1).filter(r => r[0]).forEach(r => baris.push({ id: g(r, 'ID'), sumber, kode: g(r, 'Kode'), nama: g(r, 'Nama produk'), guna: g(r, 'Kegunaan'), program: g(r, 'Program'), tanda: g(r, 'Penanda keamanan'), isu: g(r, 'Isu / perlu konfirmasi'), status: g(r, 'Status review'), catatan: g(r, 'Catatan reviewer') }));
  }
  const hit = {}; baris.forEach(b => { hit[b.status] = (hit[b.status] || 0) + 1; });
  fs.writeFileSync(path.join(__dirname, 'produk-review.json'), JSON.stringify({ sumber: 'Google Sheet ADC_Katalog_Produk_Resep_OTC_REVIEW', diambil: new Date().toISOString().slice(0, 10), baris }, null, 1) + '\n');
  console.log('produk-review.json:', baris.length, 'baris |', JSON.stringify(hit));
})().catch(e => { console.error('GAGAL:', e.message); process.exit(1); });
