import React from 'react';
import { ASSESSMENT_STEPS, calculateNews2Summary } from '../data/clinicalConstants';
import { useAssessment } from '../context/AssessmentContext';
import { useLanguage } from '../context/LanguageContext';
import { isBlockedStudentName } from '../utils/studentNameValidator';
import { DeveloperFooter } from './DeveloperFooter';
import { LanguageToggle } from './LanguageToggle';

interface StepShellProps {
  children: React.ReactNode;
  onOpenSaved: () => void;
}

export function StepShell({ children, onOpenSaved }: StepShellProps) {
  const {
    assessmentData,
    currentStep,
    goToStep,
    nextStep,
    prevStep,
    isStep1Valid,
    showStep1Validation,
    isStep2Valid,
    showStep2Validation,
    isStep3Valid,
    showStep3Validation,
    completeAssessment,
    isSaving,
    startNewPatient,
    savedAssessments,
  } = useAssessment();
  const { isRtl, t } = useLanguage();

  const meta = ASSESSMENT_STEPS[currentStep - 1] || ASSESSMENT_STEPS[0];
  const stepText = t.steps[meta.step] || {
    shortTitle: meta.shortTitle,
    headerLabel: meta.headerLabel,
  };
  const gcsTotal =
    assessmentData.gcsPain.eye + assessmentData.gcsPain.verbal + assessmentData.gcsPain.motor;
  const newsSummary = calculateNews2Summary(assessmentData.news2.selectedIndices);
  const studentNameError = isBlockedStudentName(assessmentData.caseSetup.studentName)
    ? t.validation.step1InvalidStudent
    : '';

  const forwardArrow = isRtl ? '←' : '→';
  const backArrow = isRtl ? '→' : '←';

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen w-full overflow-x-hidden medical-pattern-bg text-on-surface flex flex-col lg:flex-row ${
        isRtl ? "font-['Noto_Sans_Arabic',sans-serif]" : ''
      }`}
    >
      {/* Desktop Step Navigation Rail */}
      <aside className="hidden lg:flex lg:w-72 lg:shrink-0 lg:flex-col lg:justify-between bg-surface-container-lowest border-e border-outline-variant/80 p-4 sticky top-0 h-screen z-30">
        <div className="flex flex-col gap-4 overflow-y-auto">
          {/* University Wordmark */}
          <div className="flex items-center gap-2.5 pb-3 border-b border-outline-variant/60">
            <div className="w-9 h-9 rounded-full bg-secondary-container border border-outline-variant flex items-center justify-center text-secondary shrink-0">
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                school
              </span>
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-secondary truncate">
                {t.common.university}
              </div>
              <div className="text-[12px] text-on-surface-variant truncate">
                {t.common.adultClinic} · {t.common.college}
              </div>
            </div>
          </div>

          {/* 9-Step Navigation */}
          <nav aria-label={t.step1.sectionsTitle} className="flex flex-col gap-1">
            {ASSESSMENT_STEPS.map((s) => {
              const isCurrent = s.step === currentStep;
              const isCompleted = s.step < currentStep;
              const lockedByStep1 = s.step > 1 && !isStep1Valid;
              const lockedByStep2 = s.step > 2 && !isStep2Valid;
              const lockedByStep3 = s.step > 3 && !isStep3Valid;
              const isLocked = lockedByStep1 || lockedByStep2 || lockedByStep3;
              const label = t.steps[s.step]?.shortTitle || s.shortTitle;

              return (
                <button
                  key={s.step}
                  type="button"
                  aria-disabled={isLocked}
                  title={
                    lockedByStep1
                      ? t.stepLocks.step1
                      : lockedByStep2
                        ? t.stepLocks.step2
                        : lockedByStep3
                          ? t.stepLocks.step3
                          : undefined
                  }
                  onClick={() => goToStep(s.step)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-start transition-colors ${
                    isCurrent
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : isLocked
                        ? 'text-on-surface-variant/60 hover:bg-surface-container-low/70'
                        : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold tabular-nums shrink-0 ${
                      isCurrent
                        ? 'bg-primary text-on-primary'
                        : isCompleted
                          ? 'bg-clinical-teal/15 text-primary'
                          : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {s.step}
                  </span>
                  <span className="text-[13px] truncate flex-1">{label}</span>
                  {isLocked && (
                    <span
                      className="material-symbols-outlined text-[15px] text-on-surface-variant/60 shrink-0"
                      aria-hidden="true"
                    >
                      lock
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact Live Clinical Snapshot */}
          <div className="bg-surface-container-low rounded-xl p-3 border border-outline-variant text-[12px] flex flex-col gap-1.5">
            <div className="font-semibold text-on-surface truncate">
              {assessmentData.historyTemplate.patientName || t.common.activePatientDraft}
            </div>
            <div dir="ltr" className="text-on-surface-variant tabular-nums flex items-center justify-between">
              <span>GCS: {gcsTotal}/15</span>
              <span>Pain: {assessmentData.gcsPain.painScore}/10</span>
              <span>NEWS2: {newsSummary.total}</span>
            </div>
          </div>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="pt-3 border-t border-outline-variant/60 flex flex-col gap-2">
          <button
            type="button"
            onClick={onOpenSaved}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant text-[12px] font-semibold text-on-surface hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              folder_open
            </span>
            <span>{t.common.savedRecords(savedAssessments.length)}</span>
          </button>
          <button
            type="button"
            onClick={startNewPatient}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-semibold text-primary hover:bg-primary-container/60 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              restart_alt
            </span>
            <span>{t.common.newPatientDraft}</span>
          </button>
        </div>
      </aside>

      {/* Main Content + Fixed Bottom Navigation */}
      <div className="flex-1 min-w-0 flex flex-col">
        <main className="w-full max-w-[440px] md:max-w-3xl lg:max-w-4xl mx-auto flex flex-col gap-3 px-4 pt-4 pb-28 flex-1">
          {/* Top Step Progress Bar + EN | کوردی Pill Toggle */}
          <header className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] leading-[18px] font-semibold text-primary tabular-nums min-w-0 truncate">
                {t.common.stepOf(meta.step, 9)} • {stepText.headerLabel}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[12px] leading-[16px] font-medium text-on-surface-variant tabular-nums shrink-0">
                  {meta.percent}%
                </span>
                <LanguageToggle />
              </div>
            </div>
            <div
              role="progressbar"
              aria-valuenow={meta.step}
              aria-valuemin={1}
              aria-valuemax={9}
              aria-label={`${t.common.stepOf(meta.step, 9)}`}
              className="w-full h-1.5 bg-outline-variant rounded-full overflow-hidden"
            >
              <div
                style={{ width: `${(meta.step / 9) * 100}%` }}
                className="h-full bg-clinical-teal rounded-full transition-all duration-200"
              />
            </div>
          </header>

          {/* Active Step View */}
          {children}

          {/* Humble Developer Footer */}
          <DeveloperFooter />
        </main>

        {/* Fixed RTL-Safe Bottom Action Bar */}
        <footer className="fixed bottom-0 inset-x-0 lg:ps-72 z-50 bg-surface-container-lowest/95 backdrop-blur-xl border-t border-outline-variant/80 px-4 pt-3 pb-4">
          <div className="w-full max-w-[440px] md:max-w-3xl lg:max-w-4xl mx-auto">
            {currentStep === 1 ? (
              <div className="flex flex-col gap-2">
                {showStep1Validation && !isStep1Valid && (
                  <p
                    role="status"
                    className="text-center text-[12px] leading-[16px] font-medium text-error"
                  >
                    {studentNameError || t.validation.step1Footer}
                  </p>
                )}
                <button
                  type="button"
                  disabled={Boolean(studentNameError)}
                  onClick={() => {
                    if (studentNameError) return;
                    nextStep();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-semibold px-6 py-3.5 rounded-[14px] shadow-[0_6px_20px_rgba(0,106,97,0.22)] hover:bg-on-primary-container active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal focus-visible:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 whitespace-nowrap"
                >
                  <span className="text-[16px]">
                    {t.common.saveNext} {forwardArrow}
                  </span>
                </button>
              </div>
            ) : currentStep === 9 ? (
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={prevStep}
                  className="inline-flex items-center justify-center gap-1 bg-surface-container-low text-on-surface border border-outline-variant font-semibold px-3.5 sm:px-4 py-3.5 rounded-[14px] hover:bg-surface-container active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal transition-colors shrink-0 whitespace-nowrap"
                >
                  <span className="text-[14px] whitespace-nowrap">
                    {backArrow} {t.common.back}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={completeAssessment}
                  className="w-full min-w-0 inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-semibold px-3 sm:px-4 py-3.5 rounded-[14px] shadow-[0_6px_20px_rgba(0,106,97,0.22)] hover:bg-on-primary-container active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal focus-visible:ring-offset-2 transition-colors disabled:opacity-70"
                >
                  {isSaving && (
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 border-2 border-on-primary/35 border-t-on-primary rounded-full animate-spin shrink-0"
                    />
                  )}
                  <span className="text-[13px] sm:text-[15px] leading-tight text-center">
                    {isSaving ? t.common.saving : t.common.saveComplete}
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {currentStep === 2 && showStep2Validation && !isStep2Valid && (
                  <p
                    role="status"
                    className="text-center text-[12px] leading-[16px] font-medium text-error"
                  >
                    {t.validation.step2Footer}
                  </p>
                )}
                {currentStep === 3 && showStep3Validation && !isStep3Valid && (
                  <p
                    role="status"
                    className="text-center text-[12px] leading-[16px] font-medium text-error"
                  >
                    {t.validation.step3Footer}
                  </p>
                )}
                <div className="grid grid-cols-[auto_1fr] gap-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="inline-flex items-center justify-center gap-1 bg-surface-container-low text-on-surface border border-outline-variant font-semibold px-5 py-3.5 rounded-[14px] hover:bg-surface-container active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal transition-colors shrink-0 whitespace-nowrap"
                  >
                    <span className="text-[15px] whitespace-nowrap">
                      {backArrow} {t.common.back}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-semibold px-6 py-3.5 rounded-[14px] shadow-[0_6px_20px_rgba(0,106,97,0.22)] hover:bg-on-primary-container active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
                  >
                    <span className="text-[15px] sm:text-[16px] whitespace-nowrap">
                      {t.common.saveNext} {forwardArrow}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
