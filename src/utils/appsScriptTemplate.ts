export const APPS_SCRIPT_TEMPLATE = `/**
 * Google Apps Script — Mau Pintar Bimbingan Belajar (SAS Kelas 5 SD)
 * Menyimpan otomatis nilai siswa, percobaan ke-, kecurangan, dan keterangan kesiapan ujian
 * langsung ke Google Spreadsheet akun Guru 24 jam tanpa login siswa.
 *
 * Cara Pasang:
 * 1. Buka Google Spreadsheet Anda di Google Drive.
 * 2. Klik menu Ekstensi -> Apps Script.
 * 3. Hapus semua kode bawaan, tempel seluruh kode ini, lalu simpan (Ctrl+S).
 * 4. Klik Terapkan (Deploy) -> Deployment baru (New deployment) atau Manage deployments -> New version.
 * 5. Pilih jenis: Aplikasi Web (Web app).
 * 6. Execute as: Me (Saya) | Who has access: Anyone (Siapa saja).
 * 7. Klik Deploy, izinkan akses, lalu salin Web App URL (/exec) ke Panel Guru.
 */

const REKAP_SHEET = "Rekap Nilai";

function getOrCreateRekapSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let rekap = ss.getSheetByName(REKAP_SHEET);
  if (!rekap) {
    rekap = ss.insertSheet(REKAP_SHEET);
    rekap.appendRow([
      "ID Sesi",
      "Waktu Kirim",
      "Nama Siswa",
      "Kelas",
      "Mata Pelajaran",
      "Mode",
      "Percobaan Ke-",
      "Nilai",
      "Total Kecurangan",
      "Rincian Kecurangan",
      "Status Kejujuran",
      "Keterangan Kesiapan",
      "JSON Payload"
    ]);
    rekap.setFrozenRows(1);
  }

  return rekap;
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action) : "ping";
    if (action === "ping") {
      return jsonOut({
        ok: true,
        app: "Mau Pintar SAS Kelas 5 SD",
        timestamp: new Date().toISOString()
      });
    }

    if (action === "list") {
      const rekap = getOrCreateRekapSheet();
      const lastRow = rekap.getLastRow();
      if (lastRow <= 1) {
        return jsonOut({ ok: true, records: [] });
      }
      const rows = rekap.getRange(2, 1, lastRow - 1, 13).getValues();
      const records = [];
      for (let i = rows.length - 1; i >= 0; i--) {
        const jsonStr = rows[i][12];
        if (jsonStr) {
          try {
            records.push(JSON.parse(jsonStr));
          } catch (err) {}
        }
      }
      return jsonOut({ ok: true, records: records });
    }

    return jsonOut({ ok: true, message: "Endpoint aktif" });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const bodyText = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(bodyText);
    const sessionId = String(data.sessionId || "").trim();
    if (!sessionId) {
      return jsonOut({ ok: false, error: "sessionId wajib diisi" });
    }

    const rekap = getOrCreateRekapSheet();

    // Anti-duplikat berdasarkan ID Sesi di kolom A tab "Rekap Nilai"
    const lastRow = rekap.getLastRow();
    if (lastRow > 1) {
      const existingIds = rekap.getRange(2, 1, lastRow - 1, 1).getValues().flat();
      if (existingIds.indexOf(sessionId) !== -1) {
        return jsonOut({ ok: true, status: "duplicate", sessionId: sessionId });
      }
    }

    const analysis = data.analysis || {};
    const fokus = Number(data.focusViolations || 0);
    const salin = Number(data.copyShortcutViolations || 0);
    const rincianKecurangan = "Pindah fokus/split-screen: " + fokus + "x, Salin/pintasan: " + salin + "x";
    const keterangan = (analysis.readinessStatus || analysis.kkmLabel || "") + " — " + (analysis.readinessNote || "");

    rekap.appendRow([
      sessionId,
      data.submittedAt || new Date().toISOString(),
      data.studentName || "",
      data.studentClass || "",
      data.subjectName || "",
      data.mode === "cepat" ? "Latihan Cepat" : "Simulasi Penuh",
      "Ke-" + Number(data.attemptNumber || 1),
      Number(data.score || 0),
      Number(data.totalViolations || 0),
      rincianKecurangan,
      data.honestyStatus || "",
      keterangan,
      JSON.stringify(data)
    ]);

    return jsonOut({ ok: true, status: "saved", sessionId: sessionId });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
`;
