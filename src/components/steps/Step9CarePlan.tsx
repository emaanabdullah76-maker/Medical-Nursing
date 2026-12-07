import React from 'react';
import { CARE_PLAN_SECTION_DEFS } from '../../data/clinicalConstants';
import { useAssessment } from '../../context/AssessmentContext';
import { useLanguage } from '../../context/LanguageContext';
import { createCustomCarePlanEntry } from '../../types/assessment';

export function Step9CarePlan() {
  const { assessmentData, updateAssessment } = useAssessment();
  const { t } = useLanguage();
  const { entries } = assessmentData.carePlan;

  const addEntry = () => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: [...prev.carePlan.entries, createCustomCarePlanEntry()],
      },
    }));
  };

  const removeEntry = (entryId: string) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.filter((e) => e.id !== entryId),
      },
    }));
  };

  const updateCustomTitle = (entryId: string, title: string) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.map((entry) =>
          entry.id === entryId ? { ...entry, customTitle: title } : entry
        ),
      },
    }));
  };

  const updateCustomBullet = (entryId: string, bulletIdx: number, value: string) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.map((entry) => {
          if (entry.id !== entryId) return entry;
          const current = entry.customData || { bullets: [''], note: '' };
          const nextBullets = [...current.bullets];
          nextBullets[bulletIdx] = value;
          return {
            ...entry,
            customData: {
              ...current,
              bullets: nextBullets,
            },
          };
        }),
      },
    }));
  };

  const addCustomBullet = (entryId: string) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.map((entry) => {
          if (entry.id !== entryId) return entry;
          const current = entry.customData || { bullets: [''], note: '' };
          return {
            ...entry,
            customData: {
              ...current,
              bullets: [...current.bullets, ''],
            },
          };
        }),
      },
    }));
  };

  const removeCustomBullet = (entryId: string, bulletIdx: number) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.map((entry) => {
          if (entry.id !== entryId) return entry;
          const current = entry.customData || { bullets: [''], note: '' };
          const nextBullets =
            current.bullets.length > 1
              ? current.bullets.filter((_, idx) => idx !== bulletIdx)
              : [''];
          return {
            ...entry,
            customData: {
              ...current,
              bullets: nextBullets,
            },
          };
        }),
      },
    }));
  };

  const updateCustomNote = (entryId: string, value: string) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.map((entry) => {
          if (entry.id !== entryId) return entry;
          const current = entry.customData || { bullets: [''], note: '' };
          return {
            ...entry,
            customData: {
              ...current,
              note: value,
            },
          };
        }),
      },
    }));
  };

  const updateBullet = (
    entryId: string,
    sectionKey: (typeof CARE_PLAN_SECTION_DEFS)[number]['key'],
    bulletIdx: number,
    value: string
  ) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.map((entry) => {
          if (entry.id !== entryId) return entry;
          const nextBullets = [...entry.sections[sectionKey].bullets];
          nextBullets[bulletIdx] = value;
          return {
            ...entry,
            sections: {
              ...entry.sections,
              [sectionKey]: {
                ...entry.sections[sectionKey],
                bullets: nextBullets,
              },
            },
          };
        }),
      },
    }));
  };

  const addBullet = (
    entryId: string,
    sectionKey: (typeof CARE_PLAN_SECTION_DEFS)[number]['key']
  ) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.map((entry) => {
          if (entry.id !== entryId) return entry;
          return {
            ...entry,
            sections: {
              ...entry.sections,
              [sectionKey]: {
                ...entry.sections[sectionKey],
                bullets: [...entry.sections[sectionKey].bullets, ''],
              },
            },
          };
        }),
      },
    }));
  };

  const removeBullet = (
    entryId: string,
    sectionKey: (typeof CARE_PLAN_SECTION_DEFS)[number]['key'],
    bulletIdx: number
  ) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.map((entry) => {
          if (entry.id !== entryId) return entry;
          const cur = entry.sections[sectionKey].bullets;
          const nextBullets =
            cur.length > 1 ? cur.filter((_, idx) => idx !== bulletIdx) : [''];
          return {
            ...entry,
            sections: {
              ...entry.sections,
              [sectionKey]: {
                ...entry.sections[sectionKey],
                bullets: nextBullets,
              },
            },
          };
        }),
      },
    }));
  };

  const updateNote = (
    entryId: string,
    sectionKey: (typeof CARE_PLAN_SECTION_DEFS)[number]['key'],
    value: string
  ) => {
    updateAssessment((prev) => ({
      ...prev,
      carePlan: {
        entries: prev.carePlan.entries.map((entry) => {
          if (entry.id !== entryId) return entry;
          return {
            ...entry,
            sections: {
              ...entry.sections,
              [sectionKey]: {
                ...entry.sections[sectionKey],
                note: value,
              },
            },
          };
        }),
      },
    }));
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Elevated Header Card */}
      <section
        aria-label={t.step9.title}
        className="bg-surface-container-lowest rounded-[18px] p-4 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-outline-variant/60 flex items-center gap-3"
      >
        <div
          className="w-11 h-11 rounded-full bg-primary-container border border-clinical-teal/25 flex items-center justify-center text-primary shrink-0"
          aria-hidden="true"
        >
          <span className="material-symbols-outlined text-[22px]">medical_services</span>
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <h1 className="text-[20px] leading-[26px] font-bold text-on-surface text-balance">
            {t.step9.title}
          </h1>
          <p className="text-[13px] leading-[18px] text-on-surface-variant">
            {t.step9.subtitle}
          </p>
        </div>
      </section>

      {/* Care Plan Entries */}
      <div className="flex flex-col gap-4">
        {entries.map((entry, entryIdx) => {
          if (entry.kind === 'custom') {
            const custom = entry.customData || { bullets: [''], note: '' };
            return (
              <section
                key={entry.id}
                aria-label={entry.customTitle?.trim() || t.step9.entryNum(entryIdx + 1)}
                className="bg-surface-container-lowest rounded-[18px] shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-outline-variant/60 overflow-hidden flex flex-col"
              >
                {/* Custom Entry Top Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 bg-primary-container/70 border-b border-outline-variant">
                  <div className="flex items-center justify-between gap-2 sm:contents">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className="material-symbols-outlined text-[18px] text-primary shrink-0"
                        aria-hidden="true"
                      >
                        edit_note
                      </span>
                      <span className="text-[13px] font-semibold text-on-primary-container tabular-nums shrink-0">
                        {t.step9.entryNum(entryIdx + 1)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeEntry(entry.id)}
                      className="sm:order-last text-error text-[12px] font-semibold px-2.5 py-1 min-h-[32px] rounded-md hover:bg-error/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error shrink-0"
                    >
                      {t.common.remove}
                    </button>
                  </div>
                  <input
                    type="text"
                    aria-label={t.step9.entryNum(entryIdx + 1)}
                    value={entry.customTitle || ''}
                    onChange={(e) => updateCustomTitle(entry.id, e.target.value)}
                    placeholder={t.step9.customTitlePlaceholder}
                    className="w-full sm:flex-1 min-w-0 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 text-[14px] font-semibold px-3 py-1.5 rounded-lg border border-outline-variant focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none"
                  />
                </div>

                {/* Custom Entry Body */}
                <div className="p-4 flex flex-col gap-3">
                  <div className="flex flex-col gap-2">
                    <span className="text-[12px] font-semibold text-on-surface-variant">
                      {t.step9.keyPoints}
                    </span>

                    {custom.bullets.map((val, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full bg-clinical-teal shrink-0"
                          aria-hidden="true"
                        />
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => updateCustomBullet(entry.id, bIdx, e.target.value)}
                          placeholder={t.step9.bulletPlaceholder}
                          className="flex-1 min-w-0 bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/65 text-[13px] px-3 py-2 rounded-lg border border-outline-variant focus:bg-surface-container-lowest focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none transition-colors"
                        />
                        <button
                          type="button"
                          aria-label={t.common.remove}
                          onClick={() => removeCustomBullet(entry.id, bIdx)}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-error shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            close
                          </span>
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => addCustomBullet(entry.id)}
                      className="self-start inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-surface-container text-primary text-[12px] font-semibold hover:bg-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        add
                      </span>
                      <span>{t.step9.addBullet}</span>
                    </button>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-on-surface-variant">
                      {t.step9.descriptionLabel}
                    </span>
                    <textarea
                      rows={2}
                      value={custom.note}
                      onChange={(e) => updateCustomNote(entry.id, e.target.value)}
                      placeholder={t.step9.customNotePlaceholder}
                      className="w-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/65 text-[13px] px-3 py-2 rounded-xl border border-outline-variant focus:bg-surface-container-lowest focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none resize-y transition-colors"
                    />
                  </label>
                </div>
              </section>
            );
          }

          return (
            <section
              key={entry.id}
              aria-label={t.step9.carePlanEntryTitle(entryIdx + 1)}
              className="bg-surface-container-lowest rounded-[18px] shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-outline-variant/60 overflow-hidden flex flex-col"
            >
              {/* Entry Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-surface-container-low border-b border-outline-variant">
                <span className="text-[15px] font-semibold text-on-surface tabular-nums">
                  {t.step9.carePlanEntryTitle(entryIdx + 1)}
                </span>
                {entries.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeEntry(entry.id)}
                    className="text-error text-[12px] font-semibold px-2.5 py-1 min-h-[32px] rounded-md hover:bg-error/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                  >
                    {t.common.remove}
                  </button>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[12px] font-semibold">
                    {t.step9.fourStepBadge}
                  </span>
                )}
              </div>

              {/* 4 Stacked Sections */}
              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:gap-px lg:bg-outline-variant">
                {CARE_PLAN_SECTION_DEFS.map((def) => {
                  const secData = entry.sections[def.key];
                  const isBlue = def.tone === 'blue';
                  const secText = t.step9.sections[def.key];
                  return (
                    <div
                      key={def.key}
                      className="flex flex-col bg-surface-container-lowest"
                    >
                      {/* Tinted Section Header Bar */}
                      <div
                        className={`flex items-center gap-2 px-4 py-2.5 ${
                          isBlue
                            ? 'bg-secondary-container/80 text-on-secondary-container'
                            : 'bg-primary-container/80 text-on-primary-container'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            isBlue ? 'text-secondary' : 'text-primary'
                          }`}
                          aria-hidden="true"
                        >
                          {def.icon}
                        </span>
                        <h2 className="text-[15px] font-semibold">{secText.title}</h2>
                      </div>

                      {/* Section Body */}
                      <div className="p-4 flex flex-col gap-3 flex-1">
                        <div className="flex flex-col gap-2">
                          <span className="text-[12px] font-semibold text-on-surface-variant">
                            {t.step9.keyPoints}
                          </span>

                          {secData.bullets.map((val, bIdx) => (
                            <div key={bIdx} className="flex items-center gap-2">
                              <span
                                className="w-2 h-2 rounded-full bg-clinical-teal shrink-0"
                                aria-hidden="true"
                              />
                              <input
                                type="text"
                                value={val}
                                onChange={(e) =>
                                  updateBullet(entry.id, def.key, bIdx, e.target.value)
                                }
                                placeholder={secText.bulletPlaceholder}
                                className="flex-1 min-w-0 bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/65 text-[13px] px-3 py-2 rounded-lg border border-outline-variant focus:bg-surface-container-lowest focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none transition-colors"
                              />
                              <button
                                type="button"
                                aria-label={t.common.remove}
                                onClick={() => removeBullet(entry.id, def.key, bIdx)}
                                className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-error shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal"
                              >
                                <span
                                  className="material-symbols-outlined text-[16px]"
                                  aria-hidden="true"
                                >
                                  close
                                </span>
                              </button>
                            </div>
                          ))}

                          <button
                            type="button"
                            onClick={() => addBullet(entry.id, def.key)}
                            className="self-start inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-surface-container text-primary text-[12px] font-semibold hover:bg-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal"
                          >
                            <span
                              className="material-symbols-outlined text-[16px]"
                              aria-hidden="true"
                            >
                              add
                            </span>
                            <span>{t.step9.addBullet}</span>
                          </button>
                        </div>

                        <label className="flex flex-col gap-1.5 mt-auto">
                          <span className="text-[12px] font-semibold text-on-surface-variant">
                            {t.step9.descriptionLabel}
                          </span>
                          <textarea
                            rows={2}
                            value={secData.note}
                            onChange={(e) => updateNote(entry.id, def.key, e.target.value)}
                            placeholder={secText.notePlaceholder}
                            className="w-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/65 text-[13px] px-3 py-2 rounded-xl border border-outline-variant focus:bg-surface-container-lowest focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none resize-y transition-colors"
                          />
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Add More Care Plan Entry Button */}
      <button
        type="button"
        onClick={addEntry}
        className="w-full inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary-container border border-clinical-teal/30 font-semibold px-4 py-3 rounded-[14px] hover:bg-primary-container/80 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal transition-colors"
      >
        <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
          add_circle
        </span>
        <span className="text-[13px]">{t.step9.addMoreEntry}</span>
      </button>
    </div>
  );
}
