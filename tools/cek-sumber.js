#!/usr/bin/env node
'use strict';
/* Penjaga sumber form.
   Sumber form ada di folder induk (Marketing/), www/ hanyalah salinannya. Agen cloud / kontributor lain
   hanya melihat repo, jadi mereka mengubah www/ langsung. Bila sesudah `git pull` sumber lokal yang
   sudah usang disalin ke www/, perubahan mereka hilang (terjadi 7 Des 2026). Skrip ini mencegahnya.

     node tools/cek-sumber.js           periksa: gagal (exit 1) bila www/ berubah sejak sinkron terakhir
     node tools/cek-sumber.js --tarik   salin www/ -> sumber untuk berkas yang berubah di repo (sumber belum disentuh)
     node tools/cek-sumber.js --catat   catat keadaan sekarang sebagai "sudah sinkron" (jalankan setelah menyalin sumber -> www/)

   Catatan sinkron disimpan di .sumber-sinkron.json (lokal, tidak ikut repo). Baris baru CRLF/LF diabaikan. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const HUB = path.join(__dirname, '..'), SRC = path.join(HUB, '..'), CATATAN = path.join(HUB, '.sumber-sinkron.json');
const BERKAS = ['ADC_Form1_Registrasi_Anamnesis_Pasien.html', 'ADC_Form2_Asesmen_Umum_Dokter.html', 'ADC_Panduan_Pengisian_Form.html',
  'ADC_Form_Asesmen_Slimming_SpGK.html', 'ADC_SkinQualityProgram_Journey_Outcome_Tracker.html'];
const CR = String.fromCharCode(13);
const baca = p => { try { return fs.readFileSync(p, 'utf8').split(CR).join(''); } catch (e) { return null; } };
const sidik = t => t == null ? null : crypto.createHash('sha1').update(t).digest('hex').slice(0, 16);
const mode = process.argv[2] || '';
let catatan = {}; try { catatan = JSON.parse(fs.readFileSync(CATATAN, 'utf8')); } catch (e) {}

const keadaan = BERKAS.map(f => {
  const tw = baca(path.join(HUB, 'www', f)), ts = baca(path.join(SRC, f)), c = catatan[f] || null;
  const w = sidik(tw), s = sidik(ts);
  /* www dianggap "berubah di repo" bila berbeda dari catatan sinkron terakhir; tanpa catatan: bila berbeda dari sumber */
  const wwwBerubah = w != null && (c ? w !== c.www : (s != null && w !== s));
  const sumberBerubah = s != null && c ? s !== c.src : false;
  return { f, tw, w, s, wwwBerubah, sumberBerubah, adaSumber: s != null };
});

if (mode === '--catat') {
  const baru = {}; keadaan.forEach(k => { if (k.w) baru[k.f] = { www: k.w, src: k.s }; });
  fs.writeFileSync(CATATAN, JSON.stringify(baru, null, 1));
  console.log('cek-sumber: keadaan dicatat (' + Object.keys(baru).length + ' berkas).'); process.exit(0);
}
if (!keadaan.some(k => k.adaSumber)) { console.log('cek-sumber: tidak ada sumber di folder induk — dilewati (PC klinik).'); process.exit(0); }

const tertinggal = keadaan.filter(k => k.adaSumber && k.wwwBerubah);
if (mode === '--tarik') {
  let bentrok = 0;
  tertinggal.forEach(k => {
    if (k.sumberBerubah) { bentrok++; console.error('BENTROK  ' + k.f + ' — www/ DAN sumber sama-sama berubah sejak sinkron terakhir. Gabungkan manual (git diff), lalu --catat.'); return; }
    fs.writeFileSync(path.join(SRC, k.f), k.tw); console.log('ditarik  ' + k.f + '  (www/ -> sumber)');
  });
  if (!tertinggal.length) console.log('cek-sumber: tidak ada yang perlu ditarik.');
  if (bentrok) process.exit(2);
  const baru = {}; BERKAS.forEach(f => { const w = sidik(baca(path.join(HUB, 'www', f))), s = sidik(baca(path.join(SRC, f))); if (w) baru[f] = { www: w, src: s }; });
  fs.writeFileSync(CATATAN, JSON.stringify(baru, null, 1)); process.exit(0);
}
if (tertinggal.length) {
  console.error('cek-sumber: www/ berubah sejak sinkron terakhir (mis. setelah git pull) — sumber di folder induk TERTINGGAL:');
  tertinggal.forEach(k => console.error('  - ' + k.f + (k.sumberBerubah ? '   (sumber juga berubah: BENTROK)' : '')));
  console.error('Jangan salin sumber ke www/ dulu. Jalankan:  node tools/cek-sumber.js --tarik');
  process.exit(1);
}
console.log('cek-sumber: aman — sumber tidak tertinggal dari www/.');
