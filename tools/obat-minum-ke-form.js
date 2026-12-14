/* ============================================================================
   obat-minum-ke-form.js — daftar obat minum ADC → pilihan di Form 2 (susun tahap)
   ----------------------------------------------------------------------------
   Sumber kebenaran: Google Sheet "ADC_Template_Obat_Minum" (sheet "Obat Minum"),
   diisi dokter / farmasi. Salinannya disimpan di tools/obat-minum.json — perbarui
   berkas itu dari sheet, lalu jalankan skrip ini dan update-forms.

   Skrip menyuntikkan `var ADC_OBAT_MINUM=[...]` ke ../../ADC_Form2_Asesmen_Umum_Dokter.html
   di antara penanda OBATMINUM-START / OBATMINUM-END (dibuat setelah PRODUK-END bila belum ada).

   Pakai:  node tools/obat-minum-ke-form.js          (suntik)
           node tools/obat-minum-ke-form.js --dry    (hanya ringkasan)
   ============================================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const FORM = path.join(ROOT, 'ADC_Form2_Asesmen_Umum_Dokter.html');
const DATA = path.join(__dirname, 'obat-minum.json');
const DRY = process.argv.includes('--dry');
const CR = String.fromCharCode(13);

const rapi = v => String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
const strip = v => { const t = rapi(v); return t === '-' ? '' : t; };
const d = JSON.parse(fs.readFileSync(DATA, 'utf8'));

const PROG = { 'acne': 'acne', 'melasma': 'melasma', 'hair-loss': 'hair', 'semua (pendukung)': 'semua' };
/* Program kosong di sheet: hanya tiga golongan yang jelas dipetakan dari namanya (ditandai pi:1) —
   sisanya tetap tanpa program dan hanya muncul lewat pencarian, sampai kolom Program diisi di sheet. */
const tebak = (generik, merek) => /tranexam|melasma/i.test(generik + ' ' + merek) ? 'melasma' : /spironolact|minocyclin/i.test(generik) ? 'acne' : '';

const seen = new Set();
const out = d.baris.map(r => {
  const [no, kode, generik, merek, kekuatan, bentuk, isi, aturan, durasi, program, golongan, tanda, kontra] = r;
  const m = rapi(merek), k = strip(kekuatan);
  /* label = merek; kekuatan ditambahkan bila belum tersebut di merek ("SPORACID" + "100 mg") */
  const padat = s => s.toLowerCase().replace(/\s+/g, '');
  let n = m; if (k && !padat(m).includes(padat(k))) n = m + ' ' + k;
  let p = PROG[rapi(program).toLowerCase()] || '', pi = 0;
  if (!p) { p = tebak(rapi(generik), m); if (p) pi = 1; }
  const o = { n, g: strip(generik), k, b: strip(bentuk), a: strip(aturan), d: strip(durasi), p, gol: strip(golongan), t: strip(tanda), x: strip(kontra), kode: rapi(kode) };
  if (pi) o.pi = 1;
  Object.keys(o).forEach(key => { if (o[key] === '') delete o[key]; });
  return o;
}).filter(o => { if (!o.n) return false; const key = o.n.toLowerCase(); if (seen.has(key)) return false; seen.add(key); return true; });

const hit = {}; out.forEach(o => { const p = o.p || '(tanpa program)'; hit[p] = (hit[p] || 0) + 1; });
console.log('obat minum:', out.length, 'sediaan |', JSON.stringify(hit), '| Rx:', out.filter(o => o.gol === 'Obat keras (Rx)').length, '| program ditebak:', out.filter(o => o.pi).map(o => o.n).join('; '));
if (DRY) process.exit(0);

let s = fs.readFileSync(FORM, 'utf8'); const crlf = s.includes(CR); s = s.split(CR).join('');
const blok = '/* OBATMINUM-START (dibuat tools/obat-minum-ke-form.js dari tools/obat-minum.json, sumber: sheet ADC_Template_Obat_Minum ' + d.diambil + ' — jangan edit manual) */\n' +
  'var ADC_OBAT_MINUM=' + JSON.stringify(out).replace(/<\//g, '<\\/') + ';\n/* OBATMINUM-END */';
const a = s.indexOf('/* OBATMINUM-START'), b = s.indexOf('/* OBATMINUM-END */');
if (a >= 0 && b > a) s = s.slice(0, a) + blok + s.slice(b + '/* OBATMINUM-END */'.length);
else { const p = s.indexOf('/* PRODUK-END */'); if (p < 0) throw new Error('penanda PRODUK-END tidak ditemukan'); const z = p + '/* PRODUK-END */'.length; s = s.slice(0, z) + '\n' + blok + s.slice(z); }
fs.writeFileSync(FORM, crlf ? s.split('\n').join(CR + '\n') : s);
console.log('disuntikkan ke', path.basename(FORM));
