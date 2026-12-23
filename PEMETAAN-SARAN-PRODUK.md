# Pemetaan usulan produk "Sesuai pemeriksaan" — DRAF untuk disahkan dokter

Form 2 ▸ form program (Acne / Hiperpigmentasi) ▸ Tahap ▸ "Pilih perawatan" ▸ kolom **Obat oles**.
Bila Tipe kulit atau ICD-10 sudah diisi di langkah Pemeriksaan & diagnosis, paling banyak 8 produk
ditampilkan di atas daftar program dengan alasannya. Ini hanya usulan: dokter yang memilih.

**Hanya produk OTC yang diusulkan** (keputusan Alex, 14 Des 2026). Produk resep (sheet "Resep Topikal" / Med Ex)
tidak pernah muncul sebagai usulan: dokter meresepkannya sendiri setelah pemeriksaan & diagnosis, lewat
"Daftar program" atau kolom cari. Delapan tempat usulan dibagi bergiliran per isian (tipe kulit, tiap kode ICD),
supaya satu isian tidak menenggelamkan yang lain.

Yang dibaca: **Tipe kulit** dan **ICD-10** saja. Teks bebas (Diagnosis, Catatan klinis) tidak dibaca.

## 1. Isian pemeriksaan → tema

| Isian | Tema produk yang dicari |
|---|---|
| Tipe kulit: Kering | kering |
| Tipe kulit: Berminyak | minyak, pori |
| Tipe kulit: Kombinasi | minyak |
| Tipe kulit: Sensitif | kemerahan |
| Tipe kulit: Normal | (tidak ada usulan) |
| ICD L70.x (acne) | jerawat |
| ICD L81.0 / .1 / .2 / .4 / .9 (hiperpigmentasi, melasma, lentigo) | flek, matahari |
| ICD L71.x (dermatitis perioral, rosacea) | kemerahan |
| ICD L20, L85.3 (atopik, xerosis) | kering |
| ICD L23, L24, L30 (dermatitis) | kemerahan |
| ICD L57.x (photoaging) | penuaan, matahari |
| ICD L90.5, L91.0 (parut, keloid) | bekas |
| ICD L63–L66 (alopesia) | rambut |

## 2. Tema → kata yang dicari di kolom Kegunaan katalog

| Tema | Kata |
|---|---|
| kering | kering, lembap/lembab, hidrasi, barrier |
| minyak | minyak, sebum |
| pori | pori |
| kemerahan | kemerahan, iritasi, menenang(kan), penenang, sensitif |
| jerawat | jerawat, acne, komedo |
| flek | flek, noda, hiperpigment(asi), melanin, mencerah(kan), bintik, melasma |
| matahari | UV, matahari, SPF, tabir surya |
| penuaan | kerut, keriput, kolagen, elastis, aging, penuaan, garis halus |
| bekas | bekas, parut, scar |
| rambut | rambut, rontok |

## 3. Urutan dan pengecualian

- Produk yang cocok dengan lebih banyak isian tampil lebih dulu; lalu produk dari program yang sedang dibuka, lalu produk pendukung.
- Pasien hamil / menyusui (dari Form 1): produk yang kandungannya masuk daftar obat berisiko form tidak diusulkan.
- Produk Hair-Loss tidak diusulkan di form Acne / Hiperpigmentasi.

## Yang perlu diputuskan dokter

1. Apakah tabel 1 benar secara klinis (mis. kulit Kombinasi → hanya "minyak")?
2. Apakah ada isian lain yang seharusnya ikut (derajat IGA, hasil form program)?
3. Kolom Kegunaan beberapa produk terlalu singkat ("antibiotik krim", "membunuh bakteri") sehingga tidak pernah diusulkan — lengkapi di sheet katalog.
4. Kalimat Kegunaan juga dicetak di lembar pasien ("Untuk: …"): periksa kata-katanya layak dibaca pasien.

Aturan ini ada di `SARAN_PETA` dan `SARAN_TEMA` dalam `ADC_Form2_Asesmen_Umum_Dokter.html`.
