import React, { useMemo, useRef, useState } from 'react';
import html2pdf from 'html2pdf.js';
import {
  calculateNews2Summary,
  CARE_PLAN_SECTION_DEFS,
  EDEMA_GRADES,
  EDUCATION_OPTIONS,
  GCS_EYE_OPTIONS,
  GCS_MOTOR_OPTIONS,
  GCS_VERBAL_OPTIONS,
  MRS_OPTIONS,
  NEWS2_OBSERVATION_SECTIONS,
  PMH_JAM_THREADS,
  PSYCHIATRIC_CONDITIONS,
  SOCRATES_FIELDS,
  SYSTEMS_ENQUIRY_GROUPS,
  VACCINE_LIST,
  WONG_BAKER_FACES,
} from '../data/clinicalConstants';
import { useLanguage } from '../context/LanguageContext';
import type { AssessmentData } from '../types/assessment';
import { DeveloperFooter } from './DeveloperFooter';
import { LanguageToggle } from './LanguageToggle';

interface AssessmentSummaryViewProps {
  record: AssessmentData;
  saveWarning?: string | null;
  onDismissSaveWarning?: () => void;
  onEdit: () => void;
  onStartNew: () => void;
}

const dash = (val?: string | number | null): string => {
  if (val === undefined || val === null) return '—';
  const str = String(val).trim();
  return str.length > 0 ? str : '—';
};

function createCheckboxPngDataUrl(checked: boolean): string | null {
  if (typeof document === 'undefined') return null;
  try {
    const size = 28;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const r = 6;
    const x = 1.5;
    const y = 1.5;
    const w = size - 3;
    const h = size - 3;

    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();

    if (checked) {
      ctx.fillStyle = '#0369A1';
      ctx.fill();
      ctx.strokeStyle = '#0369A1';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(7, 14.5);
      ctx.lineTo(12, 19.5);
      ctx.lineTo(21, 9);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    return canvas.toDataURL('image/png');
  } catch {
    return null;
  }
}

function SectionHeading({
  number,
  title,
  isRtl,
}: {
  number: string;
  title: string;
  isRtl: boolean;
}) {
  return (
    <div
      style={{
        backgroundColor: '#eff6ff',
        borderBottom: '1px solid #cbd5e1',
        borderLeft: isRtl ? undefined : '4px solid #1d4ed8',
        borderRight: isRtl ? '4px solid #1d4ed8' : undefined,
        padding: '5px 10px',
        color: '#1e3a8a',
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: isRtl ? '0' : '0.03em',
        textTransform: isRtl ? 'none' : 'uppercase',
        lineHeight: '1.35',
        textAlign: isRtl ? 'right' : 'left',
      }}
    >
      {number}. {title}
    </div>
  );
}

function PdfCheckBox({
  checked,
  checkedSrc,
  uncheckedSrc,
}: {
  checked: boolean;
  checkedSrc: string | null;
  uncheckedSrc: string | null;
}) {
  const src = checked ? checkedSrc : uncheckedSrc;
  if (src) {
    return (
      <img
        src={src}
        alt={checked ? 'Checked' : 'Unchecked'}
        width={13}
        height={13}
        style={{
          display: 'inline-block',
          width: '13px',
          height: '13px',
          minWidth: '13px',
          maxWidth: '13px',
          verticalAlign: 'middle',
          margin: 0,
        }}
      />
    );
  }

  return (
    <span
      aria-label={checked ? 'Checked' : 'Unchecked'}
      style={{
        display: 'inline-block',
        width: '13px',
        height: '13px',
        border: `1.5px solid ${checked ? '#0369A1' : '#94a3b8'}`,
        borderRadius: '3px',
        backgroundColor: checked ? '#0369A1' : '#ffffff',
        color: '#ffffff',
        fontSize: '9px',
        fontWeight: 700,
        lineHeight: '11px',
        textAlign: 'center',
        verticalAlign: 'middle',
      }}
    >
      {checked ? '✓' : ''}
    </span>
  );
}

function chunkPairs<T>(items: T[]): Array<[T, T | null]> {
  const pairs: Array<[T, T | null]> = [];
  for (let i = 0; i < items.length; i += 2) {
    pairs.push([items[i], items[i + 1] ?? null]);
  }
  return pairs;
}

function chunkTriplets<T>(items: T[]): Array<[T, T | null, T | null]> {
  const triplets: Array<[T, T | null, T | null]> = [];
  for (let i = 0; i < items.length; i += 3) {
    triplets.push([items[i], items[i + 1] ?? null, items[i + 2] ?? null]);
  }
  return triplets;
}

const cellBaseStyle: React.CSSProperties = {
  border: '1px solid #e2e8f0',
  padding: '3.5px 6px',
  lineHeight: '1.42',
  verticalAlign: 'top',
  wordBreak: 'break-word',
  overflowWrap: 'break-word',
};

const cellUnpaddedStyle: React.CSSProperties = {
  border: '1px solid #e2e8f0',
  verticalAlign: 'top',
  wordBreak: 'break-word',
  overflowWrap: 'break-word',
};

const checkboxTdBaseStyle: React.CSSProperties = {
  border: '1px solid #e2e8f0',
  padding: '3px 2px',
  textAlign: 'center',
  verticalAlign: 'middle',
  lineHeight: 1,
};

export function AssessmentSummaryView({
  record,
  saveWarning,
  onDismissSaveWarning,
  onEdit,
  onStartNew,
}: AssessmentSummaryViewProps) {
  const { isRtl, t } = useLanguage();
  const reportRef = useRef<HTMLElement | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const checkedBoxSrc = useMemo(() => createCheckboxPngDataUrl(true), []);
  const uncheckedBoxSrc = useMemo(() => createCheckboxPngDataUrl(false), []);

  const textAlignStart: 'left' | 'right' = isRtl ? 'right' : 'left';
  const textAlignEnd: 'left' | 'right' = isRtl ? 'left' : 'right';

  const thBaseStyle: React.CSSProperties = {
    ...cellBaseStyle,
    backgroundColor: '#f8fafc',
    color: '#475569',
    fontWeight: 600,
    textAlign: textAlignStart,
  };

  const thUnpaddedStyle: React.CSSProperties = {
    ...cellUnpaddedStyle,
    backgroundColor: '#f8fafc',
    color: '#475569',
    fontWeight: 600,
    textAlign: textAlignStart,
  };

  const theadThStyle: React.CSSProperties = {
    ...cellBaseStyle,
    backgroundColor: '#f1f5f9',
    color: '#334155',
    fontWeight: 700,
    textAlign: textAlignStart,
  };

  const theadThUnpaddedStyle: React.CSSProperties = {
    ...cellUnpaddedStyle,
    backgroundColor: '#f1f5f9',
    color: '#334155',
    fontWeight: 700,
    textAlign: textAlignStart,
    wordBreak: 'normal',
  };

  const {
    caseSetup,
    historyTemplate,
    medicalDrugHistory,
    socialImmunizationVitals,
    systemsEnquiry,
    gcsPain,
    functionalEdema,
    news2,
    carePlan,
  } = record;

  const formattedCompletedAt = useMemo(() => {
    const dt = record.completedAt ? new Date(record.completedAt) : new Date();
    if (Number.isNaN(dt.getTime())) return '—';
    return dt.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }, [record.completedAt]);

  const gcsTotal = gcsPain.eye + gcsPain.verbal + gcsPain.motor;
  const eyeOpt = GCS_EYE_OPTIONS.find((o) => o.score === gcsPain.eye);
  const verbalOpt = GCS_VERBAL_OPTIONS.find((o) => o.score === gcsPain.verbal);
  const motorOpt = GCS_MOTOR_OPTIONS.find((o) => o.score === gcsPain.motor);

  const eyeLabel = eyeOpt ? t.step6.eyeOptions[eyeOpt.score] || eyeOpt.label : '—';
  const verbalLabel = verbalOpt
    ? t.step6.verbalOptions[verbalOpt.score] || verbalOpt.label
    : '—';
  const motorLabel = motorOpt ? t.step6.motorOptions[motorOpt.score] || motorOpt.label : '—';

  const nearestWongBaker = WONG_BAKER_FACES.reduce((prev, curr) =>
    Math.abs(curr.score - gcsPain.painScore) <= Math.abs(prev.score - gcsPain.painScore)
      ? curr
      : prev
  );
  const wongBakerFaceText = t.step6.faces[nearestWongBaker.score] || nearestWongBaker.label;

  const genderLabel =
    historyTemplate.gender === 'male'
      ? t.step2.male
      : historyTemplate.gender === 'female'
        ? t.step2.female
        : '—';

  const maritalLabel = historyTemplate.maritalStatus
    ? t.step2.maritalOptions[historyTemplate.maritalStatus] || historyTemplate.maritalStatus
    : '—';

  const arrivalLabel = historyTemplate.modeOfArrival
    ? t.step2.arrivalModes[historyTemplate.modeOfArrival] || historyTemplate.modeOfArrival
    : '—';

  const matchedEducation = EDUCATION_OPTIONS.find(
    (e) => e.value === historyTemplate.educationLevel && e.value !== ''
  );
  const educationLabel = matchedEducation
    ? t.step2.educationOptions[matchedEducation.value] || matchedEducation.label
    : dash(historyTemplate.educationLevel);

  const mrsOpt =
    functionalEdema.mrs !== null
      ? MRS_OPTIONS.find((m) => m.score === functionalEdema.mrs)
      : undefined;
  const mrsLabel = mrsOpt ? t.step7.mrsOptions[mrsOpt.score] || mrsOpt.label : '—';

  const edemaOpt =
    functionalEdema.edema && functionalEdema.edema !== 'none'
      ? EDEMA_GRADES.find((e) => e.grade === functionalEdema.edema)
      : undefined;
  const edemaLoc = edemaOpt ? t.step7.edemaGrades[edemaOpt.grade] : undefined;

  const newsSummary = calculateNews2Summary(news2.selectedIndices);
  const translatedRiskLevel = t.step8.riskLevels[newsSummary.riskLevel] || newsSummary.riskLevel;
  const newsRiskColors =
    newsSummary.riskLevel === 'High'
      ? { bg: '#fee2e2', text: '#7f1d1d', border: '#fca5a5' }
      : newsSummary.riskLevel === 'Medium'
        ? { bg: '#ffedd5', text: '#7c2d12', border: '#fdba74' }
        : newsSummary.riskLevel === 'Low–Medium'
          ? { bg: '#fef9c3', text: '#713f12', border: '#fde047' }
          : { bg: '#dcfce7', text: '#14532d', border: '#86efac' };

  const selectedNewsParams = NEWS2_OBSERVATION_SECTIONS.map((sec) => {
    const idx = news2.selectedIndices[sec.id];
    const row = typeof idx === 'number' ? sec.rows[idx] : undefined;
    let extra = '';
    if (sec.id === 'air' && row?.type === 'o2flow' && news2.o2FlowRate.trim()) {
      extra = ` (${news2.o2FlowRate.trim()})`;
    } else if (sec.id === 'air' && row?.type === 'o2device' && news2.o2Device.trim()) {
      extra = ` (${news2.o2Device.trim()})`;
    }
    let rowDisplay = '—';
    if (row) {
      if (sec.id === 'air') {
        const base =
          row.type === 'o2flow'
            ? t.step8.airRows.o2flow
            : row.type === 'o2device'
              ? t.step8.airRows.o2device
              : t.step8.airRows.air;
        rowDisplay = `${base}${extra}`;
      } else if (sec.id === 'avpu') {
        rowDisplay = t.step8.avpuLabels[row.label] || row.label;
      } else {
        rowDisplay = row.label;
      }
    }
    return {
      id: sec.id,
      title: t.step8.sections[sec.id] || sec.title,
      value: rowDisplay,
      isNumericRange: Boolean(row && sec.id !== 'air' && sec.id !== 'avpu'),
      score: row ? row.score : 0,
    };
  });

  const hospitalizationsToRender =
    medicalDrugHistory.hospitalizations.length > 0
      ? medicalDrugHistory.hospitalizations
      : [{ id: 'empty-hosp', when: '', reason: '' }];

  const medicationsToRender =
    medicalDrugHistory.medications.length > 0
      ? medicalDrugHistory.medications
      : [
          {
            id: 'empty-med',
            name: '',
            group: '',
            dosage: '',
            frequency: '',
            route: 'Oral' as const,
            note: '',
          },
        ];

  const socialRows = [
    {
      key: 'smoking',
      label: t.step4.smokingQ,
      answer: socialImmunizationVitals.smoking ? t.common.yes : t.common.no,
      detail: socialImmunizationVitals.smoking
        ? socialImmunizationVitals.cigarettesPerDay.trim()
          ? `${socialImmunizationVitals.cigarettesPerDay.trim()} ${t.step4.cigPerDayUnit}`
          : '—'
        : '—',
    },
    {
      key: 'vapes',
      label: t.step4.vapes,
      answer: socialImmunizationVitals.vapes ? t.common.yes : t.common.no,
      detail: socialImmunizationVitals.vapes
        ? dash(socialImmunizationVitals.vapesNotes)
        : '—',
    },
    {
      key: 'hookah',
      label: t.step4.hookah,
      answer: socialImmunizationVitals.hookah ? t.common.yes : t.common.no,
      detail: socialImmunizationVitals.hookah
        ? dash(socialImmunizationVitals.hookahNotes)
        : '—',
    },
    {
      key: 'alcohol',
      label: t.step4.alcoholQ,
      answer: socialImmunizationVitals.alcohol ? t.common.yes : t.common.no,
      detail: socialImmunizationVitals.alcohol
        ? dash(socialImmunizationVitals.alcoholNotes)
        : '—',
    },
    {
      key: 'illicit',
      label: t.step4.illicitDrugs,
      answer: socialImmunizationVitals.illicitDrugUse ? t.common.yes : t.common.no,
      detail: socialImmunizationVitals.illicitDrugUse
        ? dash(socialImmunizationVitals.illicitDrugNotes)
        : '—',
    },
  ];

  const pmhPairs = chunkPairs(PMH_JAM_THREADS);
  const psychPairs = chunkPairs(['None', ...PSYCHIATRIC_CONDITIONS]);
  const systemTriplets = chunkTriplets(SYSTEMS_ENQUIRY_GROUPS);

  const handleDownloadPdf = async () => {
    if (!reportRef.current || isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfError(null);
    try {
      const cleanPatient =
        (historyTemplate.patientName || 'Patient')
          .trim()
          .replace(/[^a-zA-Z0-9\u0600-\u06FF]+/g, '_')
          .replace(/^_+|_+$/g, '') || 'Patient';
      const cleanStudent =
        (caseSetup.studentName || 'Student')
          .trim()
          .replace(/[^a-zA-Z0-9\u0600-\u06FF]+/g, '_')
          .replace(/^_+|_+$/g, '') || 'Student';
      const cleanDate = (caseSetup.date || 'Record').replace(/[^a-zA-Z0-9-]+/g, '-');
      const filename = `AdultClinic_Patient_${cleanPatient}_Student_${cleanStudent}_${cleanDate}.pdf`;

      const options = {
        margin: [8, 10, 8, 10] as [number, number, number, number],
        filename,
        image: { type: 'jpeg' as const, quality: 0.98 },
        pagebreak: { mode: ['css', 'legacy'], avoid: ['.pdf-section', '.pdf-keep-together', 'tr'] },
        html2canvas: {
          scale: 2,
          useCORS: true,
          windowWidth: 820,
          backgroundColor: '#ffffff',
          onclone: (clonedDoc: Document) => {
            clonedDoc.body.style.background = '#ffffff';
            const clonedReport = clonedDoc.getElementById('clinical-pdf-report');
            if (clonedReport) {
              clonedReport.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
              clonedReport.style.width = '730px';
              clonedReport.style.maxWidth = '730px';
              clonedReport.style.padding = '8px';
              clonedReport.style.margin = '0 auto';
              clonedReport.style.border = 'none';
              clonedReport.style.gap = '10px';
              clonedReport.style.fontFamily = isRtl
                ? "'Noto Sans Arabic', sans-serif"
                : 'Inter, sans-serif';
            }
            const style = clonedDoc.createElement('style');
            style.textContent = `
              * {
                --tw-shadow: 0 0 #0000 !important;
                --tw-inset-shadow: 0 0 #0000 !important;
                --tw-ring-shadow: 0 0 #0000 !important;
                --tw-inset-ring-shadow: 0 0 #0000 !important;
                --tw-ring-color: rgba(13, 148, 136, 0.2) !important;
                box-sizing: border-box !important;
              }
            `;
            clonedDoc.head.appendChild(style);
          },
        },
        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait' as const,
        },
      };

      const worker = html2pdf();
      await worker
        .set(options as unknown as Parameters<typeof worker.set>[0])
        .from(reportRef.current)
        .save();
    } catch (err) {
      setPdfError(
        err instanceof Error ? err.message : t.summary.pdfErrorFallback
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen w-full overflow-x-hidden medical-pattern-bg flex flex-col justify-between ${
        isRtl ? "font-['Noto_Sans_Arabic',sans-serif]" : ''
      }`}
    >
      <div className="w-full max-w-[860px] mx-auto px-3 sm:px-4 pt-4 pb-28 flex flex-col gap-4 print-only-full">
        {/* Top Completion Banner (hidden in PDF & Print) */}
        <section className="no-print bg-primary-container border border-clinical-teal/40 rounded-[18px] p-4 shadow-[0_6px_24px_rgba(0,0,0,0.06)] flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[28px] text-primary shrink-0"
                aria-hidden="true"
              >
                verified
              </span>
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">
                  {t.summary.stepLabel}
                </span>
                <h1 className="text-[18px] font-bold text-on-primary-container">
                  {t.summary.completedHeading}
                </h1>
                <p className="text-[13px] text-on-primary-container/85">
                  {t.summary.storedLocallyFor(historyTemplate.patientName || t.savedModal.unnamedPatient)} ·{' '}
                  <span dir="ltr">{formattedCompletedAt}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <LanguageToggle />
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant text-[13px] font-semibold hover:bg-surface-container transition-colors whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  print
                </span>
                <span>{t.summary.print}</span>
              </button>
            </div>
          </div>
        </section>

        {saveWarning && (
          <div
            role="status"
            className="no-print flex items-start justify-between gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-[13px] font-medium text-amber-900"
          >
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[18px] text-amber-700 shrink-0 mt-0.5" aria-hidden="true">
                cloud_off
              </span>
              <span>{saveWarning}</span>
            </div>
            {onDismissSaveWarning && (
              <button
                type="button"
                onClick={onDismissSaveWarning}
                className="text-amber-700 hover:text-amber-900 text-[12px] font-semibold shrink-0"
              >
                {t.common.close}
              </button>
            )}
          </div>
        )}

        {pdfError && (
          <div
            role="alert"
            className="no-print flex items-center gap-2 rounded-xl bg-error/10 border border-error/30 px-4 py-2.5 text-[13px] font-medium text-error"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              error
            </span>
            <span>{pdfError}</span>
          </div>
        )}

        {/* Printable / Exportable A4 Clinical Form Sheet (Compact 4-page layout) */}
        <article
          ref={reportRef}
          id="clinical-pdf-report"
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`pdf-report-sheet rounded-[14px] p-4 sm:p-5 flex flex-col gap-4 ${
            isRtl ? "font-['Noto_Sans_Arabic',sans-serif]" : ''
          }`}
          style={{
            backgroundColor: '#ffffff',
            color: '#1e293b',
            fontFamily: isRtl ? "'Noto Sans Arabic', sans-serif" : 'Inter, sans-serif',
          }}
        >
          {/* Official Top Header */}
          <header
            className="pdf-section rounded-lg border p-3 overflow-visible"
            style={{ backgroundColor: '#f8fafc', borderColor: '#cbd5e1' }}
          >
            <div
              className="h-auto flex flex-col items-center justify-center gap-2 pt-4 pb-5 px-6 text-center"
              style={{
                marginBottom: '8px',
                borderBottom: '2px solid #0369A1',
              }}
            >
              <div className="min-w-0 flex flex-col items-center gap-1">
                <div
                  className="leading-relaxed"
                  style={{
                    color: '#0369A1',
                    fontSize: '10px',
                    fontWeight: 700,
                    textTransform: isRtl ? 'none' : 'uppercase',
                    letterSpacing: isRtl ? '0' : '0.04em',
                  }}
                >
                  {t.summary.officialBanner}
                </div>
                <h2
                  className="leading-relaxed"
                  style={{
                    color: '#0f172a',
                    fontSize: '15.5px',
                    fontWeight: 700,
                    margin: 0,
                  }}
                >
                  {t.summary.formTitle}
                </h2>
              </div>

              <div
                className="inline-block max-w-full"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  padding: '5px 9px',
                  fontSize: '9.5px',
                  lineHeight: '1.4',
                  color: '#475569',
                }}
              >
                <table style={{ width: 'auto', borderCollapse: 'collapse', margin: '0 auto' }}>
                  <tbody>
                    <tr>
                      <td
                        style={{
                          paddingInlineEnd: '10px',
                          color: '#64748b',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          verticalAlign: 'top',
                          textAlign: textAlignStart,
                        }}
                      >
                        {t.summary.completed}
                      </td>
                      <td
                        dir="ltr"
                        style={{
                          color: '#0f172a',
                          fontWeight: 600,
                          textAlign: textAlignEnd,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {formattedCompletedAt}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Dual Summary Header Table */}
            <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
              <tbody>
                <tr>
                  <td
                    style={{
                      width: '49%',
                      verticalAlign: 'top',
                      padding: 0,
                      paddingInlineEnd: '4px',
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '6px',
                        padding: '6px 9px',
                        fontSize: '10.5px',
                        lineHeight: '1.42',
                      }}
                    >
                      <div
                        style={{
                          color: '#1d4ed8',
                          fontSize: '9.5px',
                          fontWeight: 700,
                          textTransform: isRtl ? 'none' : 'uppercase',
                          letterSpacing: isRtl ? '0' : '0.04em',
                          marginBottom: '2px',
                        }}
                      >
                        {t.summary.studentNurseDetails}
                      </div>
                      <div>
                        <span style={{ color: '#64748b' }}>{t.step1.studentName}:</span>{' '}
                        <strong style={{ color: '#0f172a', fontSize: '11.5px' }}>{dash(caseSetup.studentName)}</strong>
                      </div>
                      <div style={{ color: '#0369A1', fontSize: '9px', fontWeight: 600, marginTop: '1px' }}>
                        {isRtl ? 'ڕاپۆرتی کلینیکی پەرستاری و هەڵسەنگاندن' : 'Clinical Nursing Practice & Assessment Report'}
                      </div>
                      <div>
                        <span style={{ color: '#64748b' }}>{t.step1.supervisor}:</span>{' '}
                        <strong>{dash(caseSetup.supervisor)}</strong>
                      </div>
                      <div>
                        <span style={{ color: '#64748b' }}>{t.summary.assessmentDate}:</span>{' '}
                        <strong dir="ltr">{dash(caseSetup.date)}</strong>
                      </div>
                    </div>
                  </td>
                  <td
                    style={{
                      width: '51%',
                      verticalAlign: 'top',
                      padding: 0,
                      paddingInlineStart: '4px',
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '6px',
                        padding: '6px 9px',
                        fontSize: '10.5px',
                        lineHeight: '1.42',
                      }}
                    >
                      <div
                        style={{
                          color: '#0369A1',
                          fontSize: '9.5px',
                          fontWeight: 700,
                          textTransform: isRtl ? 'none' : 'uppercase',
                          letterSpacing: isRtl ? '0' : '0.04em',
                          marginBottom: '2px',
                        }}
                      >
                        {t.summary.patientDetails}
                      </div>
                      <div>
                        <span style={{ color: '#64748b' }}>{t.step2.patientName}:</span>{' '}
                        <strong>{dash(historyTemplate.patientName)}</strong>
                      </div>
                      <div>
                        <span style={{ color: '#64748b' }}>{t.summary.ageGender}:</span>{' '}
                        <strong style={{ textTransform: 'capitalize' }}>
                          {historyTemplate.age.trim()
                            ? `${historyTemplate.age.trim()} ${t.common.yrs}`
                            : '—'}{' '}
                          · {genderLabel}
                        </strong>{' '}
                        &nbsp;|&nbsp; <span style={{ color: '#64748b' }}>{t.summary.blood}:</span>{' '}
                        <strong dir="ltr">{dash(historyTemplate.bloodGroup)}</strong>
                      </div>
                      <div>
                        <span style={{ color: '#64748b' }}>{t.summary.ward}:</span>{' '}
                        <strong>{dash(historyTemplate.hospitalWard)}</strong> &nbsp;|&nbsp;{' '}
                        <span style={{ color: '#64748b' }}>{t.summary.admission}:</span>{' '}
                        <strong dir="ltr">{dash(historyTemplate.admissionDate)}</strong>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </header>

          {/* SECTION 1: Student & Case Info (Compact 4-column single row) */}
          <section
            className="pdf-section rounded-lg border overflow-visible"
            style={{ borderColor: '#cbd5e1' }}
          >
            <SectionHeading number="1" title={t.summary.sec1Title} isRtl={isRtl} />
            <div style={{ padding: '7px 10px', fontSize: '10.5px' }}>
              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ ...theadThStyle, width: '25%' }}>{t.step1.supervisor}</th>
                    <th style={{ ...theadThStyle, width: '26%' }}>{t.step1.studentName}</th>
                    <th style={{ ...theadThStyle, width: '18%' }}>{t.summary.assessmentDate}</th>
                    <th style={{ ...theadThStyle, width: '31%' }}>{t.step1.knownCase}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={cellBaseStyle}>{dash(caseSetup.supervisor)}</td>
                    <td style={cellBaseStyle}>{dash(caseSetup.studentName)}</td>
                    <td style={cellBaseStyle} dir="ltr">
                      {dash(caseSetup.date)}
                    </td>
                    <td style={cellBaseStyle}>{dash(caseSetup.knownCase)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 2: Patient Demographics, Admission Info & SOCRATES */}
          <section
            className="pdf-section rounded-lg border overflow-visible"
            style={{ borderColor: '#cbd5e1' }}
          >
            <SectionHeading number="2" title={t.summary.sec2Title} isRtl={isRtl} />
            <div style={{ padding: '7px 10px', fontSize: '10.5px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                <tbody>
                  <tr>
                    <td style={{ width: '50%', verticalAlign: 'top', padding: 0, paddingInlineEnd: '4px' }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#0369A1', marginBottom: '3px' }}>
                        {t.step2.demographicsTitle}
                      </div>
                      <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                        <tbody>
                          {[
                            {
                              id: 'hygiene',
                              label: t.summary.handHygieneLabel,
                              val: historyTemplate.hygieneConfirmed
                                ? t.summary.confirmed
                                : t.summary.notMarked,
                            },
                            {
                              id: 'name',
                              label: t.step2.patientName,
                              val: dash(historyTemplate.patientName),
                            },
                            {
                              id: 'gender',
                              label: t.step2.gender,
                              val: genderLabel,
                            },
                            {
                              id: 'age',
                              label: t.step2.age,
                              val: historyTemplate.age.trim()
                                ? `${historyTemplate.age.trim()} ${t.common.yrs}`
                                : '—',
                            },
                            {
                              id: 'marital',
                              label: t.step2.maritalStatus,
                              val: maritalLabel,
                            },
                            {
                              id: 'edu',
                              label: t.step2.educationLevel,
                              val: educationLabel,
                            },
                            {
                              id: 'occ',
                              label: t.step2.occupation,
                              val: dash(historyTemplate.occupation),
                            },
                            {
                              id: 'res',
                              label: t.step2.residence,
                              val: dash(historyTemplate.residence),
                            },
                            {
                              id: 'blood',
                              label: t.step2.bloodGroup,
                              val: dash(historyTemplate.bloodGroup),
                              ltr: true,
                            },
                          ].map((row) => (
                            <tr key={row.id}>
                              <th style={{ ...thBaseStyle, width: '48%' }}>{row.label}</th>
                              <td
                                dir={row.ltr ? 'ltr' : undefined}
                                style={{
                                  ...cellBaseStyle,
                                  textAlign: row.ltr && isRtl ? 'right' : undefined,
                                  textTransform: row.id === 'gender' ? 'capitalize' : undefined,
                                }}
                              >
                                {row.val}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>
                    <td style={{ width: '50%', verticalAlign: 'top', padding: 0, paddingInlineStart: '4px' }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#1d4ed8', marginBottom: '3px' }}>
                        {t.step2.admissionTitle}
                      </div>
                      <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                        <tbody>
                          {[
                            {
                              id: 'admDate',
                              label: t.step2.admissionDate,
                              val: dash(historyTemplate.admissionDate),
                              ltr: true,
                            },
                            {
                              id: 'ward',
                              label: t.step2.hospitalWard,
                              val: dash(historyTemplate.hospitalWard),
                            },
                            {
                              id: 'phys',
                              label: t.step2.admittingPhysician,
                              val: dash(historyTemplate.admittingPhysician),
                            },
                            {
                              id: 'arrival',
                              label: t.step2.modeOfArrival,
                              val: arrivalLabel,
                            },
                            {
                              id: 'arrivalNotes',
                              label: t.summary.arrivalNotes,
                              val: dash(historyTemplate.arrivalNotes),
                            },
                            {
                              id: 'chief',
                              label: t.summary.chiefComplaintShort,
                              val: dash(historyTemplate.chiefComplaint),
                            },
                          ].map((row) => {
                            const isChiefComplaint = row.id === 'chief';
                            return (
                              <tr key={row.id}>
                                <th
                                  style={{
                                    ...thBaseStyle,
                                    width: '48%',
                                    ...(isChiefComplaint
                                      ? {
                                          backgroundColor: '#fef08a',
                                          color: '#713f12',
                                          fontWeight: 700,
                                        }
                                      : {}),
                                  }}
                                >
                                  {row.label}
                                </th>
                                <td
                                  dir={row.ltr ? 'ltr' : undefined}
                                  style={{
                                    ...cellBaseStyle,
                                    textAlign: row.ltr && isRtl ? 'right' : undefined,
                                    ...(isChiefComplaint
                                      ? {
                                          backgroundColor: '#fef08a',
                                          color: '#0f172a',
                                          fontWeight: 700,
                                        }
                                      : {}),
                                  }}
                                >
                                  {row.val}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* SOCRATES Table */}
              <div>
                <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#0369A1', marginBottom: '3px' }}>
                  {t.summary.socratesHeader}
                </div>
                <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ ...theadThStyle, width: '34px', textAlign: 'center' }}>
                        {t.summary.keyCol}
                      </th>
                      <th style={{ ...theadThStyle, width: '28%' }}>{t.summary.itemCol}</th>
                      <th style={theadThStyle}>{t.summary.recordedFindingCol}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SOCRATES_FIELDS.map((field) => (
                      <tr key={field.key}>
                        <td
                          style={{
                            ...cellBaseStyle,
                            textAlign: 'center',
                            fontWeight: 700,
                            backgroundColor: '#e6f4f1',
                            color: '#0369A1',
                          }}
                        >
                          {field.letter}
                        </td>
                        <td style={{ ...cellBaseStyle, fontWeight: 600, color: '#334155' }}>
                          {t.step2.socratesFields[field.key]?.label || field.label}
                        </td>
                        <td style={cellBaseStyle}>
                          {dash(historyTemplate.socrates[field.key])}
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td
                        style={{
                          ...cellBaseStyle,
                          textAlign: 'center',
                          fontWeight: 700,
                          backgroundColor: '#e6f4f1',
                          color: '#0369A1',
                        }}
                      >
                        S
                      </td>
                      <td style={{ ...cellBaseStyle, fontWeight: 600, color: '#334155' }}>
                        {t.step2.severity} (0–10)
                      </td>
                      <td style={{ ...cellBaseStyle, fontWeight: 700 }}>
                        <span dir="ltr">{historyTemplate.socrates.severity} / 10</span>
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{
                          ...cellBaseStyle,
                          textAlign: 'center',
                          fontWeight: 700,
                          backgroundColor: '#f8fafc',
                          color: '#475569',
                        }}
                      >
                        +
                      </td>
                      <td style={{ ...cellBaseStyle, fontWeight: 600, color: '#334155' }}>
                        {t.summary.extraClinicalNotes}
                      </td>
                      <td style={cellBaseStyle}>
                        {historyTemplate.socrates.extraNotes.filter((n) => n.trim()).length > 0
                          ? historyTemplate.socrates.extraNotes.filter((n) => n.trim()).join(' · ')
                          : '—'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* SECTION 3: Medical, Psychiatric, Allergy & Drug History */}
          <section
            className="pdf-section rounded-lg border overflow-visible pb-1.5"
            style={{ borderColor: '#cbd5e1' }}
          >
            <SectionHeading number="3" title={t.summary.sec3Title} isRtl={isRtl} />
            <div style={{ padding: '7px 10px', fontSize: '10.5px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* PMH: JAM THREADS */}
              <div>
                <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#0369A1', marginBottom: '3px' }}>
                  {t.step3.pmhTitle} ({t.step3.pmhBadge})
                </div>
                <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                  <tbody>
                    {pmhPairs.map(([left, right], pIdx) => {
                      const leftChecked = medicalDrugHistory.pmhConditions.includes(left);
                      const rightChecked = right
                        ? medicalDrugHistory.pmhConditions.includes(right)
                        : false;
                      return (
                        <tr key={pIdx}>
                          <td style={{ ...cellBaseStyle, width: '42%', backgroundColor: leftChecked ? '#e6f4f1' : '#ffffff', fontWeight: leftChecked ? 600 : 400 }}>
                            {t.step3.pmhConditions[left] || left}
                          </td>
                          <td style={{ ...checkboxTdBaseStyle, width: '8%', backgroundColor: leftChecked ? '#e6f4f1' : '#ffffff' }}>
                            <PdfCheckBox
                              checked={leftChecked}
                              checkedSrc={checkedBoxSrc}
                              uncheckedSrc={uncheckedBoxSrc}
                            />
                          </td>
                          <td style={{ ...cellBaseStyle, width: '42%', backgroundColor: rightChecked ? '#e6f4f1' : '#ffffff', fontWeight: rightChecked ? 600 : 400 }}>
                            {right ? t.step3.pmhConditions[right] || right : '—'}
                          </td>
                          <td style={{ ...checkboxTdBaseStyle, width: '8%', backgroundColor: rightChecked ? '#e6f4f1' : '#ffffff' }}>
                            {right ? (
                              <PdfCheckBox
                                checked={rightChecked}
                                checkedSrc={checkedBoxSrc}
                                uncheckedSrc={uncheckedBoxSrc}
                              />
                            ) : (
                              '—'
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    <tr>
                      <th style={thBaseStyle}>{t.summary.otherPmhNote}</th>
                      <td colSpan={3} style={cellBaseStyle}>
                        {dash(medicalDrugHistory.pmhExtraNote)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* PSH & Hospitalizations */}
              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: '8px 0' }}>
                <tbody>
                  <tr>
                    <td style={{ width: '48%', verticalAlign: 'top', padding: 0 }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#1d4ed8', marginBottom: '3px' }}>
                        {t.step3.pshLabel}
                      </div>
                      <div
                        className="h-auto py-1.5 px-2 leading-[1.5] overflow-visible"
                        style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', minHeight: '40px' }}
                      >
                        {dash(medicalDrugHistory.pshNotes)}
                      </div>
                    </td>
                    <td style={{ width: '52%', verticalAlign: 'top', padding: 0 }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#1d4ed8', marginBottom: '3px' }}>
                        {t.step3.hospTitle}
                      </div>
                      <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                        <thead>
                          <tr>
                            <th style={{ ...theadThStyle, width: '36%' }}>{t.step3.when}</th>
                            <th style={theadThStyle}>{t.step3.reason}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {hospitalizationsToRender.map((h) => (
                            <tr key={h.id}>
                              <td style={cellBaseStyle}>{dash(h.when)}</td>
                              <td style={cellBaseStyle}>{dash(h.reason)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Psychiatric, Family & Allergies */}
              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: '8px 0' }}>
                <tbody>
                  <tr>
                    <td style={{ width: '50%', verticalAlign: 'top', padding: 0 }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#0369A1', marginBottom: '3px' }}>
                        {t.step3.psychTitle}
                      </div>
                      <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                        <tbody>
                          {psychPairs.map(([left, right], pIdx) => {
                            const leftChecked = medicalDrugHistory.psychiatricConditions.includes(left);
                            const rightChecked = right
                              ? medicalDrugHistory.psychiatricConditions.includes(right)
                              : false;
                            return (
                              <tr key={pIdx}>
                                <td style={{ ...cellBaseStyle, width: '40%', backgroundColor: leftChecked ? '#e6f4f1' : '#ffffff', fontWeight: leftChecked ? 600 : 400 }}>
                                  {t.step3.psychConditions[left] || left}
                                </td>
                                <td style={{ ...checkboxTdBaseStyle, width: '10%', backgroundColor: leftChecked ? '#e6f4f1' : '#ffffff' }}>
                                  <PdfCheckBox
                                    checked={leftChecked}
                                    checkedSrc={checkedBoxSrc}
                                    uncheckedSrc={uncheckedBoxSrc}
                                  />
                                </td>
                                <td style={{ ...cellBaseStyle, width: '40%', backgroundColor: rightChecked ? '#e6f4f1' : '#ffffff', fontWeight: rightChecked ? 600 : 400 }}>
                                  {right ? t.step3.psychConditions[right] || right : '—'}
                                </td>
                                <td style={{ ...checkboxTdBaseStyle, width: '10%', backgroundColor: rightChecked ? '#e6f4f1' : '#ffffff' }}>
                                  {right ? (
                                    <PdfCheckBox
                                      checked={rightChecked}
                                      checkedSrc={checkedBoxSrc}
                                      uncheckedSrc={uncheckedBoxSrc}
                                    />
                                  ) : (
                                    '—'
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </td>
                    <td style={{ width: '50%', verticalAlign: 'top', padding: 0 }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#1d4ed8', marginBottom: '3px' }}>
                        {t.step3.familyHistory} &amp; {t.step3.allergyHistory}
                      </div>
                      <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                        <tbody>
                          <tr>
                            <th style={{ ...thBaseStyle, width: '42%' }}>{t.step3.familyHistory}</th>
                            <td style={cellBaseStyle}>
                              {medicalDrugHistory.familyHistoryHas ? t.common.yes : t.common.no}
                            </td>
                          </tr>
                          <tr>
                            <th style={thBaseStyle}>{t.summary.familyDetails}</th>
                            <td style={cellBaseStyle}>
                              {medicalDrugHistory.familyHistoryHas
                                ? dash(medicalDrugHistory.familyHistoryDetail)
                                : '—'}
                            </td>
                          </tr>
                          <tr>
                            <th style={{ ...thBaseStyle, color: '#ba1a1a' }}>{t.step3.foodAllergy}</th>
                            <td style={cellBaseStyle}>
                              {medicalDrugHistory.foodAllergy === 'None'
                                ? t.common.none
                                : dash(medicalDrugHistory.foodAllergy)}
                            </td>
                          </tr>
                          <tr>
                            <th style={{ ...thBaseStyle, color: '#ba1a1a' }}>{t.step3.drugAllergy}</th>
                            <td style={cellBaseStyle}>
                              {medicalDrugHistory.drugAllergy === 'None'
                                ? t.common.none
                                : dash(medicalDrugHistory.drugAllergy)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Drug History Table */}
              <div>
                <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#0369A1', marginBottom: '3px' }}>
                  {t.step3.drugHistoryTitle}
                </div>
                <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th className="h-auto py-1 px-1 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '5%', textAlign: 'center' }}>#</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '19%' }}>{t.step3.drugName}</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '16%' }}>{t.step3.drugGroup}</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '12%' }}>{t.step3.dosage}</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '14%' }}>{t.step3.frequency}</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '14%' }}>{t.step3.route}</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '20%' }}>{t.step3.drugNote}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {medicationsToRender.map((med, idx) => (
                      <tr key={med.id}>
                        <td className="h-auto py-1 px-1 leading-[1.45] overflow-visible" style={{ ...cellUnpaddedStyle, textAlign: 'center' }}>{idx + 1}</td>
                        <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>{dash(med.name)}</td>
                        <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>{dash(med.group)}</td>
                        <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>{dash(med.dosage)}</td>
                        <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>{dash(med.frequency)}</td>
                        <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>
                          {med.name.trim()
                            ? t.step3.routeOptions[med.route] || dash(med.route)
                            : '—'}
                        </td>
                        <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>{dash(med.note)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* SECTION 4: Social History, Immunization History & Vital Signs */}
          <section
            className="pdf-section rounded-lg border overflow-visible pb-1.5"
            style={{ borderColor: '#cbd5e1' }}
          >
            <SectionHeading number="4" title={t.summary.sec4Title} isRtl={isRtl} />
            <div style={{ padding: '7px 10px', fontSize: '10.5px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: '8px 0' }}>
                <tbody>
                  <tr>
                    <td style={{ width: '46%', verticalAlign: 'top', padding: 0 }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#0369A1', marginBottom: '3px' }}>
                        {t.step4.socialTitle}
                      </div>
                      <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                        <thead>
                          <tr>
                            <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '48%' }}>{t.common.item}</th>
                            <th className="h-auto py-1 px-1 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '18%', textAlign: 'center' }}>
                              {t.common.status}
                            </th>
                            <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '34%' }}>{t.common.details}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {socialRows.map((row) => (
                            <tr key={row.key}>
                              <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>{row.label}</td>
                              <td className="h-auto py-1 px-1 leading-[1.45] overflow-visible" style={{ ...cellUnpaddedStyle, textAlign: 'center', fontWeight: 600 }}>
                                {row.answer}
                              </td>
                              <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>{row.detail}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>

                    <td style={{ width: '54%', verticalAlign: 'top', padding: 0 }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#1d4ed8', marginBottom: '3px' }}>
                        {t.step4.immunizationTitle}
                      </div>
                      <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                        <thead>
                          <tr>
                            <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '58%' }}>{t.summary.vaccineCol}</th>
                            <th className="h-auto py-1 px-0.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '14%', textAlign: 'center' }}>
                              {t.common.yes}
                            </th>
                            <th className="h-auto py-1 px-0.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '14%', textAlign: 'center' }}>
                              {t.common.no}
                            </th>
                            <th className="h-auto py-1 px-0.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '14%', textAlign: 'center' }}>
                              {t.common.unkShort}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {VACCINE_LIST.map((vax) => {
                            const st = socialImmunizationVitals.immunizations[vax.key] || 'unknown';
                            return (
                              <tr key={vax.key}>
                                <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>
                                  {t.step4.vaccines[vax.key] || vax.label}
                                </td>
                                <td style={{ ...checkboxTdBaseStyle, backgroundColor: st === 'yes' ? '#e6f4f1' : '#ffffff' }}>
                                  <PdfCheckBox
                                    checked={st === 'yes'}
                                    checkedSrc={checkedBoxSrc}
                                    uncheckedSrc={uncheckedBoxSrc}
                                  />
                                </td>
                                <td style={{ ...checkboxTdBaseStyle, backgroundColor: st === 'no' ? '#fee2e2' : '#ffffff' }}>
                                  <PdfCheckBox
                                    checked={st === 'no'}
                                    checkedSrc={checkedBoxSrc}
                                    uncheckedSrc={uncheckedBoxSrc}
                                  />
                                </td>
                                <td style={{ ...checkboxTdBaseStyle, backgroundColor: st === 'unknown' ? '#f1f5f9' : '#ffffff' }}>
                                  <PdfCheckBox
                                    checked={st === 'unknown'}
                                    checkedSrc={checkedBoxSrc}
                                    uncheckedSrc={uncheckedBoxSrc}
                                  />
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Vital Signs */}
              <div>
                <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#0369A1', marginBottom: '3px' }}>
                  {t.step4.vitalsTitle}
                </div>
                <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '20%' }}>{t.step4.bp} (mmHg)</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '20%' }}>{t.step4.pr} (bpm)</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '20%' }}>{t.step4.temp} (°C)</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '20%' }}>{t.step4.spo2} (%)</th>
                      <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '20%' }}>{t.step4.rr} (/min)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td dir="ltr" style={{ ...cellBaseStyle, fontWeight: 700, textAlign: textAlignStart }}>
                        {(() => {
                          const rawBp = socialImmunizationVitals.vitals.bp.trim();
                          if (!rawBp || rawBp === '/') return '—';
                          if (rawBp.includes('/')) {
                            const [sys = '', dia = ''] = rawBp.split('/');
                            if (!sys.trim() && !dia.trim()) return '—';
                            return `${sys.trim() || '—'}/${dia.trim() || '—'} mmHg`;
                          }
                          return `${rawBp} mmHg`;
                        })()}
                      </td>
                      <td dir="ltr" style={{ ...cellBaseStyle, fontWeight: 700, textAlign: textAlignStart }}>
                        {socialImmunizationVitals.vitals.pr.trim()
                          ? `${socialImmunizationVitals.vitals.pr.trim()} bpm`
                          : '—'}
                      </td>
                      <td dir="ltr" style={{ ...cellBaseStyle, fontWeight: 700, textAlign: textAlignStart }}>
                        {socialImmunizationVitals.vitals.temp.trim()
                          ? `${socialImmunizationVitals.vitals.temp.trim()} °C`
                          : '—'}
                      </td>
                      <td dir="ltr" style={{ ...cellBaseStyle, fontWeight: 700, textAlign: textAlignStart }}>
                        {socialImmunizationVitals.vitals.spo2.trim()
                          ? `${socialImmunizationVitals.vitals.spo2.trim()}%`
                          : '—'}
                      </td>
                      <td dir="ltr" style={{ ...cellBaseStyle, fontWeight: 700, textAlign: textAlignStart }}>
                        {socialImmunizationVitals.vitals.rr.trim()
                          ? `${socialImmunizationVitals.vitals.rr.trim()} /min`
                          : '—'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* SECTION 5: Systems Enquiry (Balanced 3x3 Grid for All 9 Systems) */}
          <section
            className="pdf-section rounded-lg border overflow-visible pb-1.5"
            style={{ borderColor: '#cbd5e1' }}
          >
            <SectionHeading number="5" title={t.summary.sec5Title} isRtl={isRtl} />
            <div style={{ padding: '7px 10px', fontSize: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: '6px 6px' }}>
                <tbody>
                  {systemTriplets.map((triplet, rowIdx) => (
                    <tr key={rowIdx}>
                      {triplet.map((group, colIdx) => (
                        <td key={group ? group.id : `empty-${colIdx}`} style={{ width: '33.33%', verticalAlign: 'top', padding: 0 }}>
                          {group ? (
                            <div
                              className="h-auto overflow-visible"
                              style={{ border: '1px solid #cbd5e1', borderRadius: '6px' }}
                            >
                              <div
                                className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible"
                                style={{
                                  backgroundColor: '#f1f5f9',
                                  borderBottom: '1px solid #cbd5e1',
                                  fontSize: '9.5px',
                                  fontWeight: 700,
                                  color: '#1e3a8a',
                                  textTransform: isRtl ? 'none' : 'uppercase',
                                }}
                              >
                                {t.step5.systems[group.id]?.title || group.title}
                              </div>
                              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                                <tbody>
                                  {group.items.map((item) => {
                                    const checked = Boolean(
                                      systemsEnquiry.checkedSymptoms[`${group.id}:${item}`]
                                    );
                                    return (
                                      <tr key={item}>
                                        <td
                                          className="h-auto py-1 px-1.5 leading-[1.4] overflow-visible"
                                          style={{
                                            borderBottom: '1px solid #f1f5f9',
                                            width: '84%',
                                            backgroundColor: checked ? '#e6f4f1' : '#ffffff',
                                            color: checked ? '#003732' : '#334155',
                                            fontWeight: checked ? 600 : 400,
                                            wordBreak: 'break-word',
                                            overflowWrap: 'break-word',
                                          }}
                                        >
                                          {t.step5.systems[group.id]?.items[item] || item}
                                        </td>
                                        <td
                                          style={{
                                            borderBottom: '1px solid #f1f5f9',
                                            borderLeft: isRtl ? undefined : '1px solid #f1f5f9',
                                            borderRight: isRtl ? '1px solid #f1f5f9' : undefined,
                                            padding: '3px 2px',
                                            width: '16%',
                                            textAlign: 'center',
                                            verticalAlign: 'middle',
                                            backgroundColor: checked ? '#e6f4f1' : '#ffffff',
                                            lineHeight: 1,
                                          }}
                                        >
                                          <PdfCheckBox
                                            checked={checked}
                                            checkedSrc={checkedBoxSrc}
                                            uncheckedSrc={uncheckedBoxSrc}
                                          />
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          ) : null}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              <div
                className="h-auto py-1.5 px-2 leading-[1.45] overflow-visible"
                style={{
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  fontSize: '10.5px',
                }}
              >
                <strong style={{ color: '#475569' }}>{t.summary.extraFindingsNotes}</strong>{' '}
                {dash(systemsEnquiry.extraFindings)}
              </div>
            </div>
          </section>

          {/* SECTION 6: Glasgow Coma Scale & Pain Score */}
          <section
            className="pdf-section rounded-lg border overflow-hidden"
            style={{ borderColor: '#cbd5e1' }}
          >
            <SectionHeading number="6" title={t.summary.sec6Title} isRtl={isRtl} />
            <div style={{ padding: '7px 10px', fontSize: '10.5px' }}>
              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: '8px 0' }}>
                <tbody>
                  <tr>
                    <td style={{ width: '50%', verticalAlign: 'top', padding: 0 }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#0369A1', marginBottom: '3px' }}>
                        {t.summary.gcsCardTitle}
                      </div>
                      <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                        <tbody>
                          <tr>
                            <th style={{ ...thBaseStyle, width: '46%' }}>{t.step6.eyeTitle} (E)</th>
                            <td style={cellBaseStyle}>
                              {gcsPain.eye} — {eyeLabel}
                            </td>
                          </tr>
                          <tr>
                            <th style={thBaseStyle}>{t.step6.verbalTitle} (V)</th>
                            <td style={cellBaseStyle}>
                              {gcsPain.verbal} — {verbalLabel}
                            </td>
                          </tr>
                          <tr>
                            <th style={thBaseStyle}>{t.step6.motorTitle} (M)</th>
                            <td style={cellBaseStyle}>
                              {gcsPain.motor} — {motorLabel}
                            </td>
                          </tr>
                          <tr style={{ backgroundColor: '#e6f4f1' }}>
                            <th style={{ ...thBaseStyle, backgroundColor: '#e6f4f1', color: '#003732', fontWeight: 700 }}>
                              {t.summary.totalGcsScore}
                            </th>
                            <td style={{ ...cellBaseStyle, color: '#0369A1', fontWeight: 700 }}>
                              <span dir="ltr">{gcsTotal} / 15</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                    <td style={{ width: '50%', verticalAlign: 'top', padding: 0 }}>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, textTransform: isRtl ? 'none' : 'uppercase', color: '#1d4ed8', marginBottom: '3px' }}>
                        {t.summary.painCardTitle}
                      </div>
                      <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                        <tbody>
                          <tr>
                            <th style={{ ...thBaseStyle, width: '46%' }}>{t.summary.numericalRating}</th>
                            <td style={{ ...cellBaseStyle, fontWeight: 700 }}>
                              <span dir="ltr">{gcsPain.painScore} / 10</span>
                            </td>
                          </tr>
                          <tr>
                            <th style={thBaseStyle}>{t.summary.wongBakerScale}</th>
                            <td style={{ ...cellBaseStyle, fontWeight: 600 }}>
                              {t.summary.faceLabel(nearestWongBaker.score, wongBakerFaceText)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 7: Modified Rankin Scale (mRS) & Edema Grade */}
          <section
            className="pdf-section rounded-lg border overflow-visible pb-1.5"
            style={{ borderColor: '#cbd5e1' }}
          >
            <SectionHeading number="7" title={t.summary.sec7Title} isRtl={isRtl} />
            <div style={{ padding: '7px 10px', fontSize: '10.5px' }}>
              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                <tbody>
                  <tr>
                    <th style={{ ...thBaseStyle, width: '34%' }}>{t.summary.mrsLabel}</th>
                    <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>
                      {mrsOpt ? t.summary.mrsScoreValue(mrsOpt.score, mrsLabel) : '—'}
                    </td>
                  </tr>
                  <tr>
                    <th style={thBaseStyle}>{t.summary.edemaGradeLabel}</th>
                    <td className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={cellUnpaddedStyle}>
                      {functionalEdema.edema === 'none'
                        ? t.summary.noPittingEdema
                        : edemaOpt
                          ? `${edemaLoc?.title || edemaOpt.title} (${edemaLoc?.depth || edemaOpt.depth}; ${edemaLoc?.rebound || edemaOpt.rebound})`
                          : '—'}
                    </td>
                  </tr>
                  <tr>
                    <th style={thBaseStyle}>{t.summary.edemaLocationLabel}</th>
                    <td style={cellBaseStyle}>{dash(functionalEdema.edemaLocation)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 8: NEWS2 Observation Chart */}
          <section
            className="pdf-section rounded-lg border overflow-visible pb-1.5"
            style={{ borderColor: '#cbd5e1' }}
          >
            <SectionHeading number="8" title={t.summary.sec8Title} isRtl={isRtl} />
            <div style={{ padding: '7px 10px', fontSize: '10.5px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '24%' }}>{t.step8.fullName}</th>
                    <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '19%' }}>{t.step8.dob}</th>
                    <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '21%' }}>{t.step8.dateOfAdmission}</th>
                    <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '19%' }}>{t.step8.obsDate}</th>
                    <th className="h-auto py-1 px-1.5 leading-[1.45] overflow-visible" style={{ ...theadThUnpaddedStyle, width: '17%' }}>{t.step8.obsTime}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ ...cellBaseStyle, fontWeight: 600 }}>{dash(news2.fullName)}</td>
                    <td dir="ltr" style={{ ...cellBaseStyle, textAlign: textAlignStart }}>
                      {news2.dobNotApplicable ? t.common.na : dash(news2.dob)}
                    </td>
                    <td dir="ltr" style={{ ...cellBaseStyle, textAlign: textAlignStart }}>
                      {news2.dateOfAdmissionNotApplicable ? t.common.na : dash(news2.dateOfAdmission)}
                    </td>
                    <td dir="ltr" style={{ ...cellBaseStyle, textAlign: textAlignStart }}>
                      {dash(news2.observationDate)}
                    </td>
                    <td dir="ltr" style={{ ...cellBaseStyle, textAlign: textAlignStart }}>
                      {dash(news2.observationTime)}
                    </td>
                  </tr>
                </tbody>
              </table>

              <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ ...theadThStyle, width: '54%' }}>{t.summary.physParameterCol}</th>
                    <th style={{ ...theadThStyle, width: '32%' }}>{t.summary.recordedRangeCol}</th>
                    <th style={{ ...theadThStyle, width: '14%', textAlign: 'center' }}>
                      {t.common.score}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {selectedNewsParams.map((p) => (
                    <tr key={p.id}>
                      <td style={{ ...cellBaseStyle, fontWeight: 600 }}>{p.title}</td>
                      <td style={cellBaseStyle}>
                        {p.isNumericRange ? <span dir="ltr">{p.value}</span> : p.value}
                      </td>
                      <td style={{ ...cellBaseStyle, textAlign: 'center', fontWeight: 700 }}>
                        {p.score}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td style={{ ...cellBaseStyle, fontWeight: 600, backgroundColor: '#f8fafc' }}>
                      {t.summary.supplementalO2Details}
                    </td>
                    <td colSpan={2} style={{ ...cellBaseStyle, backgroundColor: '#f8fafc' }}>
                      {t.summary.flowRate}: {dash(news2.o2FlowRate)} &nbsp;|&nbsp;{' '}
                      {t.summary.device}: {dash(news2.o2Device)}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div
                className="h-auto py-1.5 px-2.5 leading-[1.45] overflow-visible"
                style={{
                  backgroundColor: newsRiskColors.bg,
                  border: `1px solid ${newsRiskColors.border}`,
                  color: newsRiskColors.text,
                  borderRadius: '6px',
                }}
              >
                <strong>
                  {t.step8.newsTotal}: {newsSummary.total}
                </strong>{' '}
                ({t.summary.clinicalRiskLabel(translatedRiskLevel)})
              </div>
            </div>
          </section>

          {/* SECTION 9: Nursing Student Care Plan */}
          <section
            className="rounded-lg border overflow-visible pb-1.5"
            style={{ borderColor: '#cbd5e1' }}
          >
            <div className="pdf-keep-together">
              <SectionHeading number="9" title={t.summary.sec9Title} isRtl={isRtl} />
            </div>
            <div style={{ padding: '7px 10px', fontSize: '10.5px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {carePlan.entries.map((entry, idx) => {
                if (entry.kind === 'custom') {
                  const custom = entry.customData || { bullets: [], note: '' };
                  const cleanBullets = custom.bullets.filter((b) => b.trim().length > 0);
                  return (
                    <div
                      key={entry.id}
                      className="pdf-keep-together h-auto overflow-visible"
                      style={{ border: '1px solid #cbd5e1', borderRadius: '6px' }}
                    >
                      <div
                        className="h-auto py-1 px-2.5 leading-[1.45] overflow-visible"
                        style={{
                          backgroundColor: '#e6f4f1',
                          borderBottom: '1px solid #cbd5e1',
                          fontWeight: 700,
                          color: '#003732',
                        }}
                      >
                        {entry.customTitle?.trim() || t.step9.carePlanEntryTitle(idx + 1)}
                      </div>
                      <div className="h-auto py-1.5 px-2.5 leading-[1.45] overflow-visible">
                        <div>
                          <strong style={{ color: '#475569' }}>{t.step9.keyPoints}:</strong>{' '}
                          {cleanBullets.length > 0 ? (
                            <ul
                              style={{
                                margin: isRtl ? '3px 16px 4px 0' : '3px 0 4px 16px',
                                padding: 0,
                                listStyleType: 'disc',
                              }}
                            >
                              {cleanBullets.map((b, bIdx) => (
                                <li key={bIdx}>{b}</li>
                              ))}
                            </ul>
                          ) : (
                            <span>—</span>
                          )}
                        </div>
                        <div style={{ marginTop: '3px' }}>
                          <strong style={{ color: '#475569' }}>
                            {t.step9.descriptionLabel}:
                          </strong>{' '}
                          {dash(custom.note)}
                        </div>
                      </div>
                    </div>
                  );
                }

                const secPairs = chunkPairs(CARE_PLAN_SECTION_DEFS);
                return (
                  <div
                    key={entry.id}
                    className="pdf-keep-together h-auto overflow-visible"
                    style={{ border: '1px solid #cbd5e1', borderRadius: '6px' }}
                  >
                    <div
                      className="h-auto py-1 px-2.5 leading-[1.45] overflow-visible"
                      style={{
                        backgroundColor: '#f1f5f9',
                        borderBottom: '1px solid #cbd5e1',
                        fontWeight: 700,
                        color: '#0f172a',
                      }}
                    >
                      {t.step9.carePlanEntryTitle(idx + 1)}
                    </div>
                    <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: '6px 6px' }}>
                      <tbody>
                        {secPairs.map(([leftDef, rightDef], pIdx) => (
                          <tr key={pIdx}>
                            {[leftDef, rightDef].map((def, colIdx) => {
                              if (!def) return <td key={colIdx} style={{ width: '50%' }} />;
                              const sec = entry.sections[def.key];
                              const cleanBullets = sec.bullets.filter((b) => b.trim().length > 0);
                              const secTitle = t.step9.sections[def.key]?.title || def.title;
                              return (
                                <td
                                  key={def.key}
                                  className="h-auto py-1.5 px-2 leading-[1.45] overflow-visible"
                                  style={{
                                    width: '50%',
                                    verticalAlign: 'top',
                                    backgroundColor: '#f8fafc',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '6px',
                                  }}
                                >
                                  <div
                                    style={{
                                      fontWeight: 700,
                                      marginBottom: '3px',
                                      color: def.tone === 'blue' ? '#1d4ed8' : '#0369A1',
                                    }}
                                  >
                                    {secTitle}
                                  </div>
                                  <div>
                                    <strong style={{ color: '#475569' }}>
                                      {t.step9.keyPoints}:
                                    </strong>{' '}
                                    {cleanBullets.length > 0 ? (
                                      <ul
                                        style={{
                                          margin: isRtl ? '2px 15px 4px 0' : '2px 0 4px 15px',
                                          padding: 0,
                                          listStyleType: 'disc',
                                        }}
                                      >
                                        {cleanBullets.map((b, bIdx) => (
                                          <li key={bIdx}>{b}</li>
                                        ))}
                                      </ul>
                                    ) : (
                                      <span>—</span>
                                    )}
                                  </div>
                                  <div style={{ marginTop: '2px' }}>
                                    <strong style={{ color: '#475569' }}>
                                      {t.step9.descriptionLabel}:
                                    </strong>{' '}
                                    {dash(sec.note)}
                                  </div>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          </section>

          {/* System & Developer Attribution Footer Card */}
          <footer
            dir={isRtl ? 'rtl' : 'ltr'}
            className="pdf-section h-auto flex flex-col items-center justify-center gap-2.5 py-4 px-6 text-center rounded-lg"
            style={{
              breakInside: 'avoid',
              pageBreakInside: 'avoid',
              border: '1px solid #cbd5e1',
              backgroundColor: '#f8fafc',
              marginTop: '8px',
            }}
          >
            <p
              className="h-auto block leading-relaxed m-0"
              style={{
                fontSize: '11.5px',
                fontWeight: 700,
                color: '#0f172a',
              }}
            >
              {t.summary.footerSystemTitle}
            </p>
            <p
              className="h-auto block leading-relaxed m-0"
              style={{
                fontSize: '10.5px',
                color: '#475569',
              }}
            >
              {t.summary.footerUniversitySub}
            </p>
            <p
              className="h-auto block leading-relaxed m-0"
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#0369A1',
              }}
            >
              {t.summary.footerDevName}
            </p>
            <p
              className="h-auto block leading-relaxed m-0"
              style={{
                fontSize: '10.5px',
                color: '#475569',
              }}
            >
              {t.summary.footerDevSub}
            </p>
            <p
              className="h-auto block leading-relaxed m-0"
              style={{
                fontSize: '10px',
                fontStyle: 'italic',
                color: '#64748b',
              }}
            >
              {t.summary.footerQuote}
            </p>
            <p
              className="h-auto block leading-relaxed m-0"
              style={{
                fontSize: '10.5px',
                fontWeight: 600,
                color: '#1d4ed8',
              }}
            >
              {t.summary.footerFacebook}
            </p>
          </footer>
        </article>

        {/* Humble Developer Footer (hidden in PDF & Print) */}
        <DeveloperFooter />
      </div>

      {/* Fixed Bottom Action Bar (hidden when printing) */}
      <footer className="no-print fixed bottom-0 inset-x-0 z-50 bg-surface-container-lowest/95 backdrop-blur-xl border-t border-outline-variant px-4 py-3">
        <div className="w-full max-w-[860px] mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div className="grid grid-cols-2 sm:flex items-center gap-2">
            <button
              type="button"
              onClick={onEdit}
              className="min-w-0 inline-flex items-center justify-center gap-1.5 bg-surface-container-low text-on-surface border border-outline-variant font-semibold px-2.5 sm:px-4 py-3 rounded-[14px] hover:bg-surface-container active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal transition-colors text-[12px] sm:text-[13px] whitespace-nowrap"
            >
              <span>{t.summary.editCarePlan}</span>
            </button>
            <button
              type="button"
              onClick={onStartNew}
              className="min-w-0 inline-flex items-center justify-center gap-1.5 bg-surface-container-low text-on-surface border border-outline-variant font-semibold px-2.5 sm:px-4 py-3 rounded-[14px] hover:bg-surface-container active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal transition-colors text-[12px] sm:text-[13px] whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px] sm:text-[17px] shrink-0" aria-hidden="true">
                person_add
              </span>
              <span className="truncate">{t.summary.startNewPatient}</span>
            </button>
          </div>

          <button
            type="button"
            disabled={isGeneratingPdf}
            onClick={handleDownloadPdf}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-clinical-teal text-on-primary font-semibold px-6 py-3 rounded-[14px] shadow-[0_6px_20px_rgba(13,148,136,0.25)] hover:bg-primary active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal focus-visible:ring-offset-2 transition-colors disabled:opacity-60 text-[14px] whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              picture_as_pdf
            </span>
            <span>{isGeneratingPdf ? t.summary.generatingPdf : t.summary.downloadPdf}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
