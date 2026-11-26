export const APPS_SCRIPT_TEMPLATE = `/**
 * Google Apps Script — Mau Pintar Bimbingan Belajar (SAS Kelas 5 SD)
 * Simpan otomatis 24 jam ke Google Spreadsheet tanpa login siswa.
 *
 * Cara Pasang:
 * 1. Buka Google Spreadsheet Anda di Google Drive.
 * 2. Klik menu Ekstensi -> Apps Script.
 * 3. Hapus semua kode bawaan, tempel seluruh kode ini, lalu simpan (Ctrl+S).
 * 4. Klik Terapkan (Deploy) -> Deployment baru (New deployment).
 * 5. Pilih jenis: Aplikasi Web (Web app).
 * 6. Execute as: Me (Saya) | Who has access: Anyone (Siapa saja).
 * 7. Klik Deploy, izinkan akses, lalu salin Web App URL (/exec) ke Panel Guru.
 */

const REKAP_SHEET = "Rekap Nilai";
const DETAIL_SHEET = "Detail Jawaban";

function getOrCreateSheets() {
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
      "Nilai",
      "Benar",
      "Salah",
      "Kosong",
      "Total Soal",
      "Durasi (Detik)",
      "Pelanggaran Fokus",
      "Pelanggaran Salin",
      "Total Kecurangan",
      "Status Kejujuran",
      "Ketuntasan KKM 75",
      "Analisis Bacaan",
      "Nomor Soal Salah",
      "Ringkasan Jawaban",
      "JSON Payload"
    ]);
    rekap.setFrozenRows(1);
  }

  let detail = ss.getSheetByName(DETAIL_SHEET);
  if (!detail) {
    detail = ss.insertSheet(DETAIL_SHEET);
    detail.appendRow([
      "ID Sesi",
      "Waktu Kirim",
      "Nama Siswa",
      "Kelas",
      "Mata Pelajaran",
      "Nomor Soal",
      "Jawaban Siswa",
      "Kunci Benar",
      "Status",
      "Soal Bacaan",
      "Cuplikan Soal"
    ]);
    detail.setFrozenRows(1);
  }

  return { rekap, detail };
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
      const { rekap } = getOrCreateSheets();
      const lastRow = rekap.getLastRow();
      if (lastRow <= 1) {
        return jsonOut({ ok: true, records: [] });
      }
      const rows = rekap.getRange(2, 1, lastRow - 1, 21).getValues();
      const records = [];
      for (let i = rows.length - 1; i >= 0; i--) {
        const jsonStr = rows[i][20];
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

    const { rekap, detail } = getOrCreateSheets();

    // Anti-duplikat berdasarkan ID Sesi di kolom A tab "Rekap Nilai"
    const lastRow = rekap.getLastRow();
    if (lastRow > 1) {
      const existingIds = rekap.getRange(2, 1, lastRow - 1, 1).getValues().flat();
      if (existingIds.indexOf(sessionId) !== -1) {
        return jsonOut({ ok: true, status: "duplicate", sessionId: sessionId });
      }
    }

    const analysis = data.analysis || {};
    rekap.appendRow([
      sessionId,
      data.submittedAt || new Date().toISOString(),
      data.studentName || "",
      data.studentClass || "",
      data.subjectName || "",
      data.mode === "cepat" ? "Latihan Cepat" : "Simulasi Penuh",
      Number(data.score || 0),
      Number(data.correctCount || 0),
      Number(data.wrongCount || 0),
      Number(data.unansweredCount || 0),
      Number(data.totalQuestions || 0),
      Number(data.durationSeconds || 0),
      Number(data.focusViolations || 0),
      Number(data.copyShortcutViolations || 0),
      Number(data.totalViolations || 0),
      data.honestyStatus || "",
      analysis.kkmLabel || "",
      analysis.readingComprehensionNote || "",
      Array.isArray(analysis.wrongQuestionNumbers) ? analysis.wrongQuestionNumbers.join(", ") : "",
      data.answerSummary || "",
      JSON.stringify(data)
    ]);

    const details = Array.isArray(data.details) ? data.details : [];
    if (details.length > 0) {
      const detailRows = details.map(function(d) {
        return [
          sessionId,
          data.submittedAt || "",
          data.studentName || "",
          data.studentClass || "",
          data.subjectName || "",
          Number(d.questionNumber || 0),
          d.selectedDisplayLetter || "-",
          d.correctKey || "",
          d.isCorrect ? "Benar" : "Salah",
          d.isPassageQuestion ? "Ya" : "Tidak",
          d.questionSnippet || ""
        ];
      });
      detail.getRange(detail.getLastRow() + 1, 1, detailRows.length, 11).setValues(detailRows);
    }

    return jsonOut({ ok: true, status: "saved", sessionId: sessionId });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
`;
