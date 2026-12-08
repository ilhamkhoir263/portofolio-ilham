"use client";

import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  FilePlus2,
  Paperclip,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import type { ProjectMockupType } from "@/data/portfolio";

interface ProjectMockupProps {
  type: ProjectMockupType;
  title: string;
}

interface MockupFrameProps {
  code: string;
  badge: string;
  liveDot?: boolean;
  children: React.ReactNode;
}

function MockupFrame({
  code,
  badge,
  liveDot = false,
  children,
}: MockupFrameProps) {
  return (
    <div className="relative flex min-h-[268px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background/95 shadow-inner">
      {/* Grid arsitektural tipis sebagai tekstur latar */}
      <div
        aria-hidden="true"
        className="bg-engineer-grid pointer-events-none absolute inset-0 opacity-35"
      />

      {/* Top Window Bar Editorial (monokrom, tanpa traffic-light klise) */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-border/80 bg-surface/90 px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-border"
          />
          <span className="truncate font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
            {code}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border/80 bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-foreground/85">
          {liveDot && (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
          )}
          {badge}
        </span>
      </div>

      {/* Isi Antarmuka Spesifik Domain */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        {children}
      </div>
    </div>
  );
}

/* 1. SISTEM DELTA: Mutasi, Rental, Usia Palet & Otomatisasi Invoice */
function DeltaPalletMockup() {
  const rows = [
    {
      code: "INV-RNT-084",
      label: "Rental Palet · WH-01",
      meta: "14 hr",
      status: "Auto-Invoice",
      highlight: true,
    },
    {
      code: "MUT-DLT-219",
      label: "Mutasi Palet Keluar",
      meta: "21 hr",
      status: "Terekap",
      highlight: false,
    },
    {
      code: "CLM-LOS-019",
      label: "Klaim Pallet Loss",
      meta: "4 unit",
      status: "Tagihan Siap",
      highlight: true,
    },
  ];

  return (
    <MockupFrame code="DELTA // PALLET LEDGER" badge="Auto-Invoice" liveDot>
      {/* Ringkasan KPI Palet */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-border/80 bg-surface p-2">
          <p className="font-mono text-[9px] text-muted uppercase">Mutasi</p>
          <p className="mt-0.5 font-display text-sm font-bold text-foreground">
            1.240
          </p>
        </div>
        <div className="rounded-lg border border-border/80 bg-surface p-2">
          <p className="font-mono text-[9px] text-muted uppercase">Usia Rata²</p>
          <p className="mt-0.5 font-display text-sm font-bold text-foreground">
            18 <span className="font-mono text-[10px] font-normal text-muted">hr</span>
          </p>
        </div>
        <div className="rounded-lg border border-accent/30 bg-accent-soft/60 p-2">
          <p className="font-mono text-[9px] text-accent uppercase">Invoice</p>
          <p className="mt-0.5 font-display text-sm font-bold text-foreground">
            Otomatis
          </p>
        </div>
      </div>

      {/* Mini Ledger Table */}
      <div className="mt-3 space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.code}
            className="flex items-center justify-between gap-2 rounded-lg border border-border/75 bg-surface/90 px-2.5 py-2"
          >
            <div className="min-w-0">
              <p className="truncate font-mono text-[10px] font-semibold text-foreground">
                {row.code}
              </p>
              <p className="truncate text-[10px] text-muted">{row.label}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden font-mono text-[10px] text-muted sm:inline">
                {row.meta}
              </span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-medium ${
                  row.highlight
                    ? "bg-accent-soft text-accent"
                    : "bg-surface-elevated text-muted"
                }`}
              >
                {row.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer status rekonsiliasi */}
      <div className="mt-3 flex items-center justify-between border-t border-border/70 pt-2 font-mono text-[10px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Receipt className="h-3 w-3 text-accent" />
          Rekap Rental &amp; Loss
        </span>
        <span>Ilustrasi UI</span>
      </div>
    </MockupFrame>
  );
}

/* 2. SISTEM DIGITAL FORM: Alur SPK, Surat Jalan, QC, BAST, Kasbon & Bukti */
function DigitalFormMockup() {
  const steps = ["SPK", "Surat Jalan", "QC Palet", "BAST"];
  const docs = [
    {
      code: "SPK-GDG-204",
      title: "SPK Gudang & Transport",
      status: "Disetujui",
    },
    {
      code: "QC-PLT-118",
      title: "QC Pengiriman & Cek Rusak",
      status: "Lolos QC",
    },
    {
      code: "KSB-FIN-092",
      title: "Pengajuan Kasbon Operasional",
      status: "Bukti OK",
    },
  ];

  return (
    <MockupFrame code="DMX // DIGITAL FORM" badge="2 Gudang" liveDot>
      {/* Pipeline Tahapan Dokumen */}
      <div className="flex items-center justify-between gap-1 rounded-lg border border-border/80 bg-surface px-2.5 py-2">
        {steps.map((step, idx) => (
          <div key={step} className="flex items-center gap-1">
            <span
              className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[9px] font-medium ${
                idx < 3
                  ? "bg-accent-soft text-accent"
                  : "border border-border bg-surface-elevated text-foreground"
              }`}
            >
              {idx < 3 && <CheckCircle2 className="h-2.5 w-2.5" />}
              {step}
            </span>
            {idx < steps.length - 1 && (
              <ArrowRight className="h-2.5 w-2.5 shrink-0 text-muted/60" />
            )}
          </div>
        ))}
      </div>

      {/* Daftar Formulir Aktif */}
      <div className="mt-2.5 space-y-1.5">
        {docs.map((doc) => (
          <div
            key={doc.code}
            className="flex items-center justify-between gap-2 rounded-lg border border-border/75 bg-surface/90 px-2.5 py-1.5"
          >
            <div className="min-w-0">
              <p className="truncate font-mono text-[10px] font-semibold text-foreground">
                {doc.code}
              </p>
              <p className="truncate text-[10px] text-muted">{doc.title}</p>
            </div>
            <span className="shrink-0 rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-[9px] text-foreground/85">
              {doc.status}
            </span>
          </div>
        ))}
      </div>

      {/* Verifikasi Unggahan Tanda Terima & Bukti Transfer */}
      <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-border/70 pt-2.5">
        <div className="flex items-center gap-1.5 rounded-md border border-border/80 bg-surface-elevated/80 px-2 py-1">
          <Paperclip className="h-3 w-3 shrink-0 text-accent" />
          <span className="truncate font-mono text-[9px] text-foreground/90">
            Tanda_Terima.pdf
          </span>
        </div>
        <div className="flex items-center gap-1.5 rounded-md border border-border/80 bg-surface-elevated/80 px-2 py-1">
          <Paperclip className="h-3 w-3 shrink-0 text-accent" />
          <span className="truncate font-mono text-[9px] text-foreground/90">
            Bukti_Transfer.jpg
          </span>
        </div>
      </div>
    </MockupFrame>
  );
}

/* 3. E-UJIKOM: Verifikasi Dokumen Digital & Basis Data Kepegawaian */
function VerificationMockup() {
  const documents = [
    {
      name: "SK Jabatan Fungsional",
      note: "Format PDF · Terverifikasi",
      verified: true,
    },
    {
      name: "Penilaian Angka Kredit (PAK)",
      note: "Sinkron data pegawai",
      verified: true,
    },
    {
      name: "Berkas Uji Kompetensi",
      note: "Antrean penilaian tim",
      verified: false,
    },
  ];

  return (
    <MockupFrame code="E-UJIKOM // VERIFIKASI" badge="JF-PKP">
      {/* Header Progres Kelengkapan Berkas */}
      <div className="rounded-lg border border-border/80 bg-surface p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            Validasi Kenaikan Jenjang
          </span>
          <span className="font-mono text-[10px] font-semibold text-accent">
            2/3 Valid
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
          <div className="h-full w-2/3 rounded-full bg-accent" />
        </div>
      </div>

      {/* Checklist Dokumen Digital */}
      <div className="mt-3 space-y-1.5">
        {documents.map((doc) => (
          <div
            key={doc.name}
            className="flex items-center justify-between gap-2 rounded-lg border border-border/75 bg-surface/90 px-2.5 py-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              {doc.verified ? (
                <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-accent" />
              ) : (
                <Clock className="h-3.5 w-3.5 shrink-0 text-muted" />
              )}
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium text-foreground">
                  {doc.name}
                </p>
                <p className="truncate font-mono text-[9px] text-muted">
                  {doc.note}
                </p>
              </div>
            </div>
            <span
              className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-medium ${
                doc.verified
                  ? "bg-accent-soft text-accent"
                  : "bg-surface-elevated text-muted"
              }`}
            >
              {doc.verified ? "Valid" : "Review"}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border/70 pt-2 font-mono text-[10px] text-muted">
        <span>Basis Data Kepegawaian</span>
        <span>Ilustrasi UI</span>
      </div>
    </MockupFrame>
  );
}

/* 4. SISTEM INPUT KASUS DP3A: Formulir Pencatatan & Rekap Data Kasus */
function MonitoringMockup() {
  const recentCases = [
    {
      code: "REG-2026-041",
      note: "Data kasus baru tercatat",
      status: "Tersimpan",
    },
    {
      code: "REG-2026-040",
      note: "Pembaruan kelengkapan berkas",
      status: "Terdata",
    },
  ];

  return (
    <MockupFrame code="DP3A // INPUT KASUS" badge="Form Terstruktur">
      {/* Mini Form Pencatatan Kasus */}
      <div className="rounded-lg border border-border/80 bg-surface p-3">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-foreground">
            <FilePlus2 className="h-3.5 w-3.5 text-accent" />
            Entri Data Kasus Baru
          </span>
          <span className="font-mono text-[9px] text-accent">MySQL</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md border border-border/80 bg-surface-elevated/70 px-2.5 py-1.5">
            <p className="font-mono text-[8px] text-muted uppercase">
              No. Registrasi
            </p>
            <p className="mt-0.5 font-mono text-[10px] font-semibold text-foreground">
              REG-2026-042
            </p>
          </div>
          <div className="rounded-md border border-border/80 bg-surface-elevated/70 px-2.5 py-1.5">
            <p className="font-mono text-[8px] text-muted uppercase">
              Kategori Laporan
            </p>
            <p className="mt-0.5 truncate text-[10px] font-medium text-foreground">
              Layanan Pengaduan
            </p>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between rounded-md border border-accent/30 bg-accent-soft/50 px-2.5 py-1.5">
          <span className="font-mono text-[9px] text-foreground/90">
            Validasi field &amp; simpan rekap
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold text-accent">
            <CheckCircle2 className="h-3 w-3" />
            Simpan
          </span>
        </div>
      </div>

      {/* Daftar Rekap Kasus Terbaru (Data Anonim) */}
      <div className="mt-2.5 space-y-1.5">
        {recentCases.map((item) => (
          <div
            key={item.code}
            className="flex items-center justify-between gap-2 rounded-lg border border-border/75 bg-surface/90 px-2.5 py-1.5"
          >
            <div className="min-w-0">
              <p className="truncate font-mono text-[10px] font-semibold text-foreground">
                {item.code}
              </p>
              <p className="truncate text-[10px] text-muted">{item.note}</p>
            </div>
            <span className="shrink-0 rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-[9px] text-foreground/85">
              {item.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between border-t border-border/70 pt-2 font-mono text-[10px] text-muted">
        <span>Pencatatan Kasus Internal</span>
        <span>Ilustrasi UI</span>
      </div>
    </MockupFrame>
  );
}

export function ProjectMockup({ type, title }: ProjectMockupProps) {
  return (
    <div
      role="img"
      aria-label={`Ilustrasi antarmuka ${title}`}
      className="w-full select-none"
    >
      <div aria-hidden="true">
        {type === "warehouse" && <DeltaPalletMockup />}
        {type === "form" && <DigitalFormMockup />}
        {type === "verification" && <VerificationMockup />}
        {type === "monitoring" && <MonitoringMockup />}
      </div>
    </div>
  );
}