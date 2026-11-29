import React, { useMemo, useState } from "react";
import {
  Download,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Filter,
} from "lucide-react";
import { SUBJECTS } from "../data/questionBank";
import type { ExamResultRecord } from "../types/exam";

interface AnalyticsViewProps {
  results: ExamResultRecord[];
  isLoading: boolean;
  onRefresh: () => void;
}

type DateRangeFilter = "all" | "7d" | "30d";

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  results,
  isLoading,
  onRefresh,
}) => {
  const [studentFilter, setStudentFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [dateRange, setDateRange] = useState<DateRangeFilter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const uniqueStudents = useMemo(() => {
    const names = Array.from(new Set(results.map((r) => r.studentName).filter(Boolean)));
    return names.sort((a, b) => a.localeCompare(b, "id"));
  }, [results]);

  const filtered = useMemo(() => {
    const now = Date.now();
    const cutoff =
      dateRange === "7d"
        ? now - 7 * 24 * 60 * 60 * 1000
        : dateRange === "30d"
        ? now - 30 * 24 * 60 * 60 * 1000
        : 0;

    return results.filter((r) => {
      if (
        studentFilter.trim() &&
        !r.studentName.toLowerCase().includes(studentFilter.trim().toLowerCase())
      ) {
        return false;
      }
      if (subjectFilter !== "all" && r.subjectId !== subjectFilter) {
        return false;
      }
      if (cutoff > 0) {
        const t = new Date(r.submittedAt).getTime();
        if (Number.isNaN(t) || t < cutoff) return false;
      }
      return true;
    });
  }, [results, studentFilter, subjectFilter, dateRange]);

  const stats = useMemo(() => {
    if (filtered.length === 0) {
      return {
        avgScore: 0,
        totalSessions: 0,
        honestyPct: 0,
        bestSubject: "-",
        bestSubjectAvg: 0,
      };
    }
    const avgScore = Math.round(
      filtered.reduce((acc, r) => acc + r.score, 0) / filtered.length
    );
    const honestCount = filtered.filter((r) => r.honestyStatus === "Jujur Penuh").length;
    const honestyPct = Math.round((honestCount / filtered.length) * 100);

    const bySubject = new Map<string, { name: string; total: number; count: number }>();
    for (const r of filtered) {
      const cur = bySubject.get(r.subjectId) || {
        name: r.subjectName,
        total: 0,
        count: 0,
      };
      cur.total += r.score;
      cur.count += 1;
      bySubject.set(r.subjectId, cur);
    }

    let bestSubject = "-";
    let bestSubjectAvg = 0;
    for (const entry of bySubject.values()) {
      const avg = Math.round(entry.total / entry.count);
      if (avg >= bestSubjectAvg) {
        bestSubjectAvg = avg;
        bestSubject = entry.name;
      }
    }

    return {
      avgScore,
      totalSessions: filtered.length,
      honestyPct,
      bestSubject,
      bestSubjectAvg,
    };
  }, [filtered]);

  // Chronological trend points (oldest -> newest)
  const trendData = useMemo(() => {
    return [...filtered]
      .sort(
        (a, b) =>
          new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime()
      )
      .slice(-24);
  }, [filtered]);

  // Subject averages for bar chart
  const subjectBars = useMemo(() => {
    const bySubj = new Map<string, { id: string; label: string; sum: number; count: number }>();
    for (const r of filtered) {
      const subjMeta = SUBJECTS.find((s) => s.id === r.subjectId);
      const cur = bySubj.get(r.subjectId) || {
        id: r.subjectId,
        label: subjMeta?.shortName || r.subjectName,
        sum: 0,
        count: 0,
      };
      cur.sum += r.score;
      cur.count += 1;
      bySubj.set(r.subjectId, cur);
    }
    return Array.from(bySubj.values()).map((x) => ({
      ...x,
      avg: Math.round(x.sum / x.count),
    }));
  }, [filtered]);

  const handleExportCsv = () => {
    const headers = [
      "ID Sesi",
      "Waktu Kirim",
      "Nama Siswa",
      "Kelas",
      "Mata Pelajaran",
      "Mode",
      "Percobaan Ke-",
      "Nilai",
      "Benar",
      "Salah",
      "Total Soal",
      "Pelanggaran Fokus",
      "Pelanggaran Salin",
      "Total Kecurangan",
      "Status Kejujuran",
      "Keterangan Kesiapan",
      "Ketuntasan KKM 75",
      "Analisis Bacaan",
      "Nomor Soal Salah",
      "Status Sinkron",
    ];
    const escapeCsv = (val: unknown) => {
      const s = String(val ?? "");
      return `"${s.replace(/"/g, '""')}"`;
    };
    const rows = filtered.map((r) => [
      r.sessionId,
      formatDateTime(r.submittedAt),
      r.studentName,
      r.studentClass,
      r.subjectName,
      r.mode === "cepat" ? "Latihan Cepat" : "Simulasi Penuh",
      r.attemptNumber || 1,
      r.score,
      r.correctCount,
      r.wrongCount,
      r.totalQuestions,
      r.focusViolations,
      r.copyShortcutViolations,
      r.totalViolations,
      r.honestyStatus,
      r.analysis.readinessStatus || (r.score >= 75 ? "Sudah Siap Ujian Besok" : "Harus Belajar Lagi"),
      r.analysis.kkmLabel,
      r.analysis.readingComprehensionNote,
      r.analysis.wrongQuestionNumbers.join(", "),
      r.syncStatus,
    ]);
    const csv =
      "\uFEFF" +
      [headers.map(escapeCsv).join(","), ...rows.map((row) => row.map(escapeCsv).join(","))].join(
        "\n"
      );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rekap-nilai-sas5-mau-pintar-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // SVG Trend Chart Geometry
  const svgW = 760;
  const svgH = 240;
  const padL = 44;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const points = trendData.map((r, i) => {
    const x =
      trendData.length === 1
        ? padL + plotW / 2
        : padL + (i / (trendData.length - 1)) * plotW;
    const y = padT + ((100 - r.score) / 100) * plotH;
    return { x, y, record: r };
  });

  const polylineStr = points.map((p) => `${p.x},${p.y}`).join(" ");
  const kkmY = padT + ((100 - 75) / 100) * plotH;

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-pixel text-2xl sm:text-3xl text-[#1E1B16]">
            Analitik Perkembangan Nilai
          </h1>
          <p className="text-sm text-[#5A5348]">
            Pantau tren nilai berkala terhadap KKM 75, perbandingan tiap mapel, dan catatan kejujuran siswa.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            <span>Muat Ulang</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filtered.length === 0}
            className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <section className="mc-block p-4 bg-[#FFFDF8]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="filter-student"
              className="flex items-center gap-1.5 text-xs font-bold text-[#1E1B16] mb-1.5"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Nama Siswa</span>
            </label>
            <input
              id="filter-student"
              type="text"
              list="student-names-list"
              value={studentFilter}
              onChange={(e) => setStudentFilter(e.target.value)}
              placeholder="Semua siswa atau ketik nama..."
              className="w-full px-3 py-2 bg-white border-2 border-[#2E2720] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#179E4C]"
            />
            <datalist id="student-names-list">
              {uniqueStudents.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <label
              htmlFor="filter-subject"
              className="block text-xs font-bold text-[#1E1B16] mb-1.5"
            >
              Mata Pelajaran
            </label>
            <select
              id="filter-subject"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="w-full px-3 py-2 bg-white border-2 border-[#2E2720] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#179E4C]"
            >
              <option value="all">Semua Mata Pelajaran</option>
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#1E1B16] mb-1.5">
              Rentang Waktu
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { key: "all", label: "Semua" },
                { key: "7d", label: "7 Hari" },
                { key: "30d", label: "30 Hari" },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setDateRange(opt.key as DateRangeFilter)}
                  className={`mc-btn py-2 px-2 text-xs ${
                    dateRange === opt.key ? "mc-btn-emerald" : "mc-btn-stone"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="mc-block p-4 bg-[#FFFDF8]">
          <p className="text-xs font-bold text-[#5A5348]">Rata-Rata Nilai</p>
          <p className="font-mono-num text-3xl font-bold text-[#1E1B16] mt-1">
            {stats.avgScore}
          </p>
          <p className="text-xs text-[#5A5348] mt-1">
            {stats.avgScore >= 75 ? "Melampaui KKM 75" : "Target KKM: 75"}
          </p>
        </div>

        <div className="mc-block p-4 bg-[#FFFDF8]">
          <p className="text-xs font-bold text-[#5A5348]">Total Sesi Ujian</p>
          <p className="font-mono-num text-3xl font-bold text-[#1E1B16] mt-1">
            {stats.totalSessions}
          </p>
          <p className="text-xs text-[#5A5348] mt-1">
            Sesi tersimpan dalam filter ini
          </p>
        </div>

        <div className="mc-block p-4 bg-[#FFFDF8]">
          <p className="text-xs font-bold text-[#5A5348]">Tingkat Kejujuran</p>
          <p className="font-mono-num text-3xl font-bold text-[#179E4C] mt-1">
            {stats.honestyPct}%
          </p>
          <p className="text-xs text-[#5A5348] mt-1">
            Sesi berstatus Jujur Penuh
          </p>
        </div>

        <div className="mc-block p-4 bg-[#FFFDF8]">
          <p className="text-xs font-bold text-[#5A5348]">Mapel Terbaik</p>
          <p className="font-bold text-lg text-[#1E1B16] mt-1 truncate" title={stats.bestSubject}>
            {stats.bestSubject}
          </p>
          <p className="text-xs font-mono-num text-[#5A5348] mt-1">
            {stats.bestSubject !== "-" ? `Rata-rata ${stats.bestSubjectAvg}` : "Belum ada data"}
          </p>
        </div>
      </section>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Interactive SVG Line Chart */}
        <section className="lg:col-span-7 mc-block p-5 bg-[#FFFDF8] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-pixel text-base text-[#1E1B16]">
                Tren Perkembangan Nilai
              </h2>
              <p className="text-xs text-[#5A5348]">
                Garis putus-putus merah menandai target ketuntasan KKM 75
              </p>
            </div>
            {hoveredIdx !== null && points[hoveredIdx] && (
              <div className="p-2 bg-[#F7EEDF] border border-[#5C3A1E] text-xs">
                <strong className="text-[#1E1B16]">
                  {points[hoveredIdx].record.studentName}
                </strong>{" "}
                · {points[hoveredIdx].record.subjectName} ·{" "}
                <strong className="font-mono-num text-[#179E4C]">
                  Nilai {points[hoveredIdx].record.score}
                </strong>{" "}
                ({formatShortDate(points[hoveredIdx].record.submittedAt)})
              </div>
            )}
          </div>

          {trendData.length === 0 ? (
            <div className="h-56 flex items-center justify-center bg-[#F3EFE4] border-2 border-dashed border-[#C9BFA9] text-sm text-[#5A5348]">
              Belum ada riwayat ujian pada filter ini.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full min-w-[480px] h-auto"
                role="img"
                aria-label="Grafik garis perkembangan nilai siswa"
              >
                {/* Y grid lines */}
                {[0, 25, 50, 75, 100].map((val) => {
                  const y = padT + ((100 - val) / 100) * plotH;
                  return (
                    <g key={val}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={svgW - padR}
                        y2={y}
                        stroke={val === 75 ? "#C83232" : "#E5E0D3"}
                        strokeWidth={val === 75 ? 2 : 1}
                        strokeDasharray={val === 75 ? "6 4" : undefined}
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="11"
                        fontFamily="IBM Plex Mono, monospace"
                        fill={val === 75 ? "#C83232" : "#5A5348"}
                        fontWeight={val === 75 ? "700" : "500"}
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                <text
                  x={svgW - padR}
                  y={kkmY - 6}
                  textAnchor="end"
                  fontSize="11"
                  fontWeight="700"
                  fill="#C83232"
                >
                  Target KKM 75
                </text>

                {/* Line */}
                {points.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#179E4C"
                    strokeWidth="3"
                    points={polylineStr}
                  />
                )}

                {/* Nodes */}
                {points.map((p, idx) => {
                  const isHovered = hoveredIdx === idx;
                  return (
                    <g
                      key={p.record.sessionId}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={() => setHoveredIdx(idx)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={p.x - (isHovered ? 7 : 5)}
                        y={p.y - (isHovered ? 7 : 5)}
                        width={isHovered ? 14 : 10}
                        height={isHovered ? 14 : 10}
                        fill={p.record.score >= 75 ? "#179E4C" : "#D97706"}
                        stroke="#1E1B16"
                        strokeWidth="2"
                      />
                      <text
                        x={p.x}
                        y={svgH - 10}
                        textAnchor="middle"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                        fill="#5A5348"
                      >
                        #{idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </section>

        {/* Subject Comparison Bar Chart */}
        <section className="lg:col-span-5 mc-block p-5 bg-[#FFFDF8] space-y-3">
          <div>
            <h2 className="font-pixel text-base text-[#1E1B16]">
              Rata-Rata per Mata Pelajaran
            </h2>
            <p className="text-xs text-[#5A5348]">
              Perbandingan nilai rata-rata antar mata pelajaran
            </p>
          </div>

          {subjectBars.length === 0 ? (
            <div className="h-56 flex items-center justify-center bg-[#F3EFE4] border-2 border-dashed border-[#C9BFA9] text-sm text-[#5A5348]">
              Belum ada data mapel untuk dibandingkan.
            </div>
          ) : (
            <div className="space-y-3 pt-1">
              {subjectBars.map((bar) => (
                <div key={bar.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1E1B16]">{bar.label}</span>
                    <span className="font-mono-num text-[#1E1B16]">
                      {bar.avg} ({bar.count} sesi)
                    </span>
                  </div>
                  <div className="relative h-6 bg-[#F3EFE4] border-2 border-[#2E2720]">
                    <div
                      className="h-full transition-all"
                      style={{
                        width: `${Math.min(100, Math.max(2, bar.avg))}%`,
                        backgroundColor: bar.avg >= 75 ? "#179E4C" : "#D99B16",
                      }}
                    />
                    {/* KKM 75 marker */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-[#C83232]"
                      style={{ left: "75%" }}
                      title="KKM 75"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Expandable Full History Table */}
      <section className="mc-block bg-[#FFFDF8] overflow-hidden">
        <div className="p-5 border-b-2 border-[#2E2720] flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-pixel text-lg text-[#1E1B16]">
              Riwayat Lengkap Sesi Ujian
            </h2>
            <p className="text-xs text-[#5A5348]">
              Klik baris sesi untuk melihat ringkasan jawaban, analisis materi, koreksi soal, dan status sinkronisasi.
            </p>
          </div>
          <span className="text-xs font-mono-num font-bold text-[#5A5348]">
            Menampilkan {filtered.length} sesi
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#5A5348]">
            Belum ada sesi ujian yang sesuai dengan filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F3EFE4] border-b-2 border-[#2E2720] text-xs font-bold text-[#1E1B16]">
                  <th className="py-3 px-4">Waktu</th>
                  <th className="py-3 px-4">Siswa</th>
                  <th className="py-3 px-4">Mata Pelajaran</th>
                  <th className="py-3 px-4">Nilai</th>
                  <th className="py-3 px-4">Kejujuran</th>
                  <th className="py-3 px-4">Google Drive</th>
                  <th className="py-3 px-4 text-right">Detail</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => {
                  const isOpen = expandedId === r.sessionId;
                  return (
                    <React.Fragment key={r.sessionId}>
                      <tr
                        onClick={() => setExpandedId(isOpen ? null : r.sessionId)}
                        className="border-b border-[#E5E0D3] hover:bg-[#F7EEDF]/60 cursor-pointer text-sm"
                      >
                        <td className="py-3 px-4 font-mono-num text-xs text-[#5A5348] whitespace-nowrap">
                          {formatDateTime(r.submittedAt)}
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-bold text-[#1E1B16] block">
                            {r.studentName}
                          </span>
                          <span className="text-xs text-[#5A5348]">
                            Kelas {r.studentClass}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-semibold text-[#1E1B16] block">
                            {r.subjectName}
                          </span>
                          <span className="text-xs text-[#5A5348]">
                            {r.mode === "cepat" ? "Latihan Cepat (10)" : "Simulasi Penuh (30)"} · Percobaan ke-{r.attemptNumber || 1}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`font-mono-num font-bold text-base ${
                              r.score >= 75 ? "text-[#179E4C]" : "text-[#C83232]"
                            }`}
                          >
                            {r.score}
                          </span>
                          <span className="text-xs text-[#5A5348] block">
                            {r.correctCount}/{r.totalQuestions} benar ·{" "}
                            {r.analysis.readinessStatus ||
                              (r.score >= 75 ? "Siap Ujian Besok" : "Belajar Lagi")}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs">
                          <span
                            className={`font-bold block ${
                              r.honestyStatus === "Jujur Penuh"
                                ? "text-[#179E4C]"
                                : r.honestyStatus === "Perlu Perhatian"
                                ? "text-[#B45309]"
                                : "text-[#C83232]"
                            }`}
                          >
                            {r.honestyStatus}
                          </span>
                          <span className="font-mono-num text-[#5A5348]">
                            {r.totalViolations} kecurangan
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs font-semibold">
                          {r.syncStatus === "synced" ? (
                            <span className="text-[#179E4C]">Tersinkron</span>
                          ) : r.syncStatus === "pending" ? (
                            <span className="text-[#B45309]">Menunggu Sinkron</span>
                          ) : (
                            <span className="text-[#5A5348]">Lokal Server</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            className="mc-btn mc-btn-stone px-2.5 py-1 text-xs"
                          >
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </td>
                      </tr>

                      {isOpen && (
                        <tr className="bg-[#F3EFE4] border-b-2 border-[#2E2720]">
                          <td colSpan={7} className="p-5 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                              <div className="p-3 bg-[#FFFDF8] border border-[#C9BFA9] space-y-1">
                                <span className="font-bold text-[#1E1B16] block">
                                  Analisis Materi &amp; Bacaan
                                </span>
                                <p className="text-[#4A4338]">
                                  {r.analysis.kkmLabel} · {r.analysis.readingComprehensionNote}
                                </p>
                                <p className="text-[#5A5348]">
                                  Nomor salah:{" "}
                                  {r.analysis.wrongQuestionNumbers.length > 0
                                    ? r.analysis.wrongQuestionNumbers.join(", ")
                                    : "Tidak ada"}
                                </p>
                              </div>

                              <div className="p-3 bg-[#FFFDF8] border border-[#C9BFA9] space-y-1">
                                <span className="font-bold text-[#1E1B16] block">
                                  Catatan Pengawas Kejujuran
                                </span>
                                <p className="text-[#4A4338]">{r.analysis.honestyNote}</p>
                                <p className="font-mono-num text-[#5A5348]">
                                  Fokus: {r.focusViolations} · Salin/Pintasan:{" "}
                                  {r.copyShortcutViolations}
                                </p>
                              </div>

                              <div className="p-3 bg-[#FFFDF8] border border-[#C9BFA9] space-y-1">
                                <span className="font-bold text-[#1E1B16] block">
                                  Ringkasan Jawaban
                                </span>
                                <p className="font-mono-num text-[#4A4338] break-words">
                                  {r.answerSummary}
                                </p>
                              </div>
                            </div>

                            {Array.isArray(r.details) && r.details.length > 0 && (
                              <div className="space-y-2">
                                <p className="text-xs font-bold text-[#1E1B16]">
                                  Koreksi Per Nomor:
                                </p>
                                <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2">
                                  {r.details.map((d) => (
                                    <div
                                      key={d.questionNumber}
                                      className={`p-2 border text-xs flex items-center justify-between ${
                                        d.isCorrect
                                          ? "bg-[#E9F7EE] border-[#179E4C]"
                                          : "bg-[#FEE2E2] border-[#C83232]"
                                      }`}
                                      title={d.questionSnippet}
                                    >
                                      <span className="font-mono-num font-bold">
                                        {d.questionNumber}:{d.selectedOriginalKey || "-"}
                                      </span>
                                      {d.isCorrect ? (
                                        <CheckCircle2 className="w-3.5 h-3.5 text-[#179E4C]" />
                                      ) : (
                                        <XCircle className="w-3.5 h-3.5 text-[#C83232]" />
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
