@echo off
rem Salin versi form terbaru dari folder induk (Marketing) ke www\ yang disajikan hub.
rem Jalankan setiap kali form diperbarui. Server tidak perlu di-restart.
cd /d "%~dp0"
rem Di PC pengembangan (ada repo git + node): pastikan sumber tidak tertinggal dari www\ (mis. setelah git pull).
set JAGA=0
if exist .git ( where node >nul 2>nul && set JAGA=1 )
if "%JAGA%"=="1" (
  node tools\cek-sumber.js
  if errorlevel 1 ( echo. & echo Dibatalkan - lihat pesan di atas. & pause & exit /b 1 )
)
copy /Y "..\ADC_Form1_Registrasi_Anamnesis_Pasien.html" www\ >nul && echo Form 1 diperbarui
copy /Y "..\ADC_Form2_Asesmen_Umum_Dokter.html" www\ >nul && echo Form 2 diperbarui
copy /Y "..\ADC_Panduan_Pengisian_Form.html" www\ >nul && echo Panduan diperbarui
copy /Y "..\ADC_Form_Asesmen_Slimming_SpGK.html" www\ >nul && echo Slimming diperbarui
copy /Y "..\ADC_SkinQualityProgram_Journey_Outcome_Tracker.html" www\ >nul && echo Tracker diperbarui
if "%JAGA%"=="1" node tools\cek-sumber.js --catat
pause
