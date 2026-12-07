import React from 'react';
import { calculateNews2Summary } from '../data/clinicalConstants';
import { useAssessment } from '../context/AssessmentContext';
import { useLanguage } from '../context/LanguageContext';

interface SavedAssessmentsModalProps {
  open: boolean;
  onClose: () => void;
}

export function SavedAssessmentsModal({ open, onClose }: SavedAssessmentsModalProps) {
  const { savedAssessments, loadSavedRecord, removeSavedRecord } = useAssessment();
  const { isRtl, t } = useLanguage();

  if (!open) return null;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 ${
        isRtl ? "font-['Noto_Sans_Arabic',sans-serif]" : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-modal-title"
    >
      <div className="w-full sm:max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl shadow-xl border border-outline-variant overflow-hidden max-h-[85vh] flex flex-col">
        <header className="flex items-center justify-between px-4 py-3.5 border-b border-outline-variant bg-surface-container-low">
          <div>
            <h2 id="saved-modal-title" className="text-[16px] font-semibold text-on-surface">
              {t.savedModal.title}
            </h2>
            <p className="text-[12px] text-on-surface-variant">
              {t.savedModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-4 overflow-y-auto flex-1 flex flex-col gap-2.5">
          {savedAssessments.length === 0 ? (
            <div className="text-center py-8 text-[13px] text-on-surface-variant">
              {t.savedModal.empty}
            </div>
          ) : (
            savedAssessments.map((rec) => {
              const news = calculateNews2Summary(rec.news2.selectedIndices);
              const translatedRisk = t.step8.riskLevels[news.riskLevel] || news.riskLevel;
              return (
                <div
                  key={rec.id}
                  className="bg-surface-container-low rounded-xl p-3 border border-outline-variant flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-on-surface truncate">
                      {rec.historyTemplate.patientName || t.savedModal.unnamedPatient}
                    </div>
                    <div className="text-[12px] text-on-surface-variant tabular-nums">
                      {rec.caseSetup.date} · {t.savedModal.studentLabel}:{' '}
                      {rec.caseSetup.studentName || '—'} ·{' '}
                      <span dir="ltr">NEWS2: {news.total}</span> ({translatedRisk})
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        loadSavedRecord(rec);
                        onClose();
                      }}
                      className="px-3.5 py-2 min-h-[36px] rounded-lg bg-primary text-on-primary text-[12px] font-semibold hover:bg-on-primary-container transition-colors whitespace-nowrap"
                    >
                      {t.common.open}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSavedRecord(rec.id)}
                      aria-label={t.savedModal.deleteLabel}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-error hover:bg-error/10 transition-colors shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
