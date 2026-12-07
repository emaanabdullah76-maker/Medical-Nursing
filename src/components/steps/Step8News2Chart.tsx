import React, { useState } from 'react';
import {
  calculateNews2Summary,
  NEWS2_OBSERVATION_SECTIONS,
} from '../../data/clinicalConstants';
import { useAssessment } from '../../context/AssessmentContext';
import { useLanguage } from '../../context/LanguageContext';

export function Step8News2Chart() {
  const { assessmentData, updateAssessment } = useAssessment();
  const { t } = useLanguage();
  const { news2 } = assessmentData;
  const [chart1Expanded, setChart1Expanded] = useState(false);

  const summary = calculateNews2Summary(news2.selectedIndices);
  const translatedRisk = t.step8.riskLevels[summary.riskLevel] || summary.riskLevel;
  const translatedResponse = t.step8.responses[summary.responseSummary] || summary.responseSummary;

  const updateNews2Field = <K extends keyof typeof news2>(field: K, value: (typeof news2)[K]) => {
    updateAssessment((prev) => ({
      ...prev,
      news2: {
        ...prev.news2,
        [field]: value,
      },
    }));
  };

  const selectObservationRow = (
    secId: keyof typeof news2.selectedIndices,
    rowIdx: number
  ) => {
    updateAssessment((prev) => {
      const nextIndices = {
        ...prev.news2.selectedIndices,
        [secId]: rowIdx,
      };
      return {
        ...prev,
        news2: {
          ...prev.news2,
          selectedIndices: nextIndices,
        },
      };
    });
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Card 1: Chart 1 — The NEWS Scoring System (READ-ONLY REFERENCE ACCORDION) */}
      <section
        aria-labelledby="news-ref-title"
        className="bg-surface-container-lowest rounded-[18px] shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-outline-variant/60 overflow-hidden"
      >
        <button
          id="news-ref-toggle"
          type="button"
          aria-expanded={chart1Expanded}
          aria-controls="news-ref-panel"
          onClick={() => setChart1Expanded((v) => !v)}
          className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-start hover:bg-surface-container-low/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal focus-visible:ring-inset"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <span
              className="w-8 h-8 rounded-lg bg-medical-blue text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-[18px]">clinical_notes</span>
            </span>
            <div className="flex flex-col gap-1 min-w-0">
              <h2
                id="news-ref-title"
                className="text-[15px] font-semibold text-on-surface leading-snug"
              >
                {t.step8.chart1Title}
              </h2>
              <div className="flex items-center">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-semibold">
                  <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                    visibility
                  </span>
                  {t.step8.readOnlyRef}
                </span>
              </div>
            </div>
          </div>

          <span
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant shrink-0"
            aria-hidden="true"
          >
            <span
              className={`material-symbols-outlined text-[20px] transition-transform duration-200 ${
                chart1Expanded ? 'rotate-180' : ''
              }`}
            >
              expand_more
            </span>
          </span>
        </button>

        <div
          id="news-ref-panel"
          className="accordion-content"
          data-collapsed={!chart1Expanded ? 'true' : 'false'}
        >
          <div className="accordion-inner">
            <div className="border-t border-outline-variant px-3.5 pt-3.5 pb-4 flex flex-col gap-4">
              {/* Table 1: Physiological Parameter Scoring Table */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-medium text-on-surface-variant uppercase tracking-wide">
                    {t.step8.physParamScoring}
                  </span>
                  <span className="text-[11px] text-on-surface-variant lg:hidden">
                    {t.step8.swipeTable}
                  </span>
                </div>

                <div className="overflow-x-auto rounded-lg border border-outline-variant">
                  <table className="w-full border-collapse text-center min-w-[600px]">
                    <thead>
                      <tr className="border-b border-blue-700/30">
                        <th
                          rowSpan={2}
                          scope="col"
                          className="sticky start-0 z-10 bg-medical-blue text-white text-start px-2.5 py-2 text-[11px] font-semibold leading-tight min-w-[140px] shadow-[2px_0_6px_rgba(0,0,0,0.08)]"
                        >
                          {t.step8.physParamCol}
                        </th>
                        <th
                          colSpan={7}
                          scope="colgroup"
                          className="bg-medical-blue text-white text-start px-3 py-1.5 text-[11px] font-semibold tracking-wide border-s border-white/20"
                        >
                          {t.step8.scoreCol}
                        </th>
                      </tr>
                      <tr className="border-b border-outline-variant">
                        <th scope="col" className="px-2 py-1 news-band-3 text-[11px] font-semibold border-s border-outline-variant">3</th>
                        <th scope="col" className="px-2 py-1 news-band-2 text-[11px] font-semibold border-s border-outline-variant">2</th>
                        <th scope="col" className="px-2 py-1 news-band-1 text-[11px] font-semibold border-s border-outline-variant">1</th>
                        <th scope="col" className="px-2 py-1 news-band-0 text-[11px] font-semibold border-s border-outline-variant">0</th>
                        <th scope="col" className="px-2 py-1 news-band-1 text-[11px] font-semibold border-s border-outline-variant">1</th>
                        <th scope="col" className="px-2 py-1 news-band-2 text-[11px] font-semibold border-s border-outline-variant">2</th>
                        <th scope="col" className="px-2 py-1 news-band-3 text-[11px] font-semibold border-s border-outline-variant">3</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant text-[11px] leading-snug tabular-nums">
                      <tr>
                        <th scope="row" className="sticky start-0 z-10 bg-medical-blue text-white text-start px-2.5 py-2 font-medium shadow-[2px_0_6px_rgba(0,0,0,0.08)]">
                          {t.step8.chart1Rows.rr}
                        </th>
                        <td dir="ltr" className="px-1.5 py-2 news-band-3 border-s border-outline-variant">≤8</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">—</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-1 border-s border-outline-variant">9–11</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-0 border-s border-outline-variant">12–20</td>
                        <td className="px-1.5 py-2 news-band-1 border-s border-outline-variant">—</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-2 border-s border-outline-variant">21–24</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-3 border-s border-outline-variant">≥25</td>
                      </tr>
                      <tr>
                        <th scope="row" className="sticky start-0 z-10 bg-medical-blue text-white text-start px-2.5 py-2 font-medium border-t border-white/15 shadow-[2px_0_6px_rgba(0,0,0,0.08)]">
                          {t.step8.chart1Rows.spo2_1}
                        </th>
                        <td dir="ltr" className="px-1.5 py-2 news-band-3 border-s border-outline-variant">≤91</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-2 border-s border-outline-variant">92–93</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-1 border-s border-outline-variant">94–95</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-0 border-s border-outline-variant">≥96</td>
                        <td className="px-1.5 py-2 news-band-1 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-3 border-s border-outline-variant">—</td>
                      </tr>
                      <tr>
                        <th scope="row" className="sticky start-0 z-10 bg-medical-blue text-white text-start px-2.5 py-2 font-medium border-t border-white/15 shadow-[2px_0_6px_rgba(0,0,0,0.08)]">
                          {t.step8.chart1Rows.spo2_2}
                        </th>
                        <td dir="ltr" className="px-1.5 py-2 news-band-3 border-s border-outline-variant">≤83</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-2 border-s border-outline-variant">84–85</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-1 border-s border-outline-variant">86–87</td>
                        <td className="px-1.5 py-2 news-band-0 border-s border-outline-variant">{t.step8.chart1Rows.scale2Air}</td>
                        <td className="px-1.5 py-2 news-band-1 border-s border-outline-variant">{t.step8.chart1Rows.scale2O2_1}</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">{t.step8.chart1Rows.scale2O2_2}</td>
                        <td className="px-1.5 py-2 news-band-3 border-s border-outline-variant">{t.step8.chart1Rows.scale2O2_3}</td>
                      </tr>
                      <tr>
                        <th scope="row" className="sticky start-0 z-10 bg-medical-blue text-white text-start px-2.5 py-2 font-medium border-t border-white/15 shadow-[2px_0_6px_rgba(0,0,0,0.08)]">
                          {t.step8.chart1Rows.airO2}
                        </th>
                        <td className="px-1.5 py-2 news-band-3 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">{t.step8.chart1Rows.oxygen}</td>
                        <td className="px-1.5 py-2 news-band-1 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-0 border-s border-outline-variant">{t.step8.chart1Rows.air}</td>
                        <td className="px-1.5 py-2 news-band-1 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-3 border-s border-outline-variant">—</td>
                      </tr>
                      <tr>
                        <th scope="row" className="sticky start-0 z-10 bg-medical-blue text-white text-start px-2.5 py-2 font-medium border-t border-white/15 shadow-[2px_0_6px_rgba(0,0,0,0.08)]">
                          {t.step8.chart1Rows.sbp}
                        </th>
                        <td dir="ltr" className="px-1.5 py-2 news-band-3 border-s border-outline-variant">≤90</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-2 border-s border-outline-variant">91–100</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-1 border-s border-outline-variant">101–110</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-0 border-s border-outline-variant">111–219</td>
                        <td className="px-1.5 py-2 news-band-1 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">—</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-3 border-s border-outline-variant">≥220</td>
                      </tr>
                      <tr>
                        <th scope="row" className="sticky start-0 z-10 bg-medical-blue text-white text-start px-2.5 py-2 font-medium border-t border-white/15 shadow-[2px_0_6px_rgba(0,0,0,0.08)]">
                          {t.step8.chart1Rows.pulse}
                        </th>
                        <td dir="ltr" className="px-1.5 py-2 news-band-3 border-s border-outline-variant">≤40</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">—</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-1 border-s border-outline-variant">41–50</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-0 border-s border-outline-variant">51–90</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-1 border-s border-outline-variant">91–110</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-2 border-s border-outline-variant">111–130</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-3 border-s border-outline-variant">≥131</td>
                      </tr>
                      <tr>
                        <th scope="row" className="sticky start-0 z-10 bg-medical-blue text-white text-start px-2.5 py-2 font-medium border-t border-white/15 shadow-[2px_0_6px_rgba(0,0,0,0.08)]">
                          {t.step8.chart1Rows.consciousness}
                        </th>
                        <td className="px-1.5 py-2 news-band-3 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-1 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-0 border-s border-outline-variant">{t.step8.chart1Rows.alert}</td>
                        <td className="px-1.5 py-2 news-band-1 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">—</td>
                        <td className="px-1.5 py-2 news-band-3 border-s border-outline-variant">CVPU</td>
                      </tr>
                      <tr>
                        <th scope="row" className="sticky start-0 z-10 bg-medical-blue text-white text-start px-2.5 py-2 font-medium border-t border-white/15 shadow-[2px_0_6px_rgba(0,0,0,0.08)]">
                          {t.step8.chart1Rows.temp}
                        </th>
                        <td dir="ltr" className="px-1.5 py-2 news-band-3 border-s border-outline-variant">≤35.0</td>
                        <td className="px-1.5 py-2 news-band-2 border-s border-outline-variant">—</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-1 border-s border-outline-variant">35.1–36.0</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-0 border-s border-outline-variant">36.1–38.0</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-1 border-s border-outline-variant">38.1–39.0</td>
                        <td dir="ltr" className="px-1.5 py-2 news-band-2 border-s border-outline-variant">≥39.1</td>
                        <td className="px-1.5 py-2 news-band-3 border-s border-outline-variant">—</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table 2: NEW Score Clinical Risk & Response */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[12px] font-medium text-on-surface-variant uppercase tracking-wide">
                  {t.step8.riskTableTitle}
                </span>

                <div className="overflow-hidden rounded-lg border border-outline-variant">
                  <table className="w-full border-collapse text-start">
                    <thead>
                      <tr className="bg-medical-blue text-white">
                        <th scope="col" className="px-2.5 py-2 text-[11px] font-semibold leading-tight w-[38%]">
                          {t.step8.newScoreCol}
                        </th>
                        <th scope="col" className="px-2 py-2 text-[11px] font-semibold leading-tight border-s border-white/20 w-[26%] text-center">
                          {t.step8.clinicalRiskCol}
                        </th>
                        <th scope="col" className="px-2.5 py-2 text-[11px] font-semibold leading-tight border-s border-white/20 w-[36%]">
                          {t.step8.responseCol}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant text-[11px] leading-snug">
                      <tr className="bg-surface-container-lowest">
                        <td className="px-2.5 py-2 font-medium text-on-surface">{t.step8.agg04}</td>
                        <td className="px-2 py-2 border-s border-outline-variant text-center font-semibold news-band-0">
                          {t.step8.riskLevels.Low}
                        </td>
                        <td className="px-2.5 py-2 border-s border-outline-variant text-on-surface">
                          {t.step8.responses['Ward-based response']}
                        </td>
                      </tr>
                      <tr className="bg-surface-container-lowest">
                        <td className="px-2.5 py-2 font-medium text-on-surface">{t.step8.redScore}</td>
                        <td className="px-2 py-2 border-s border-outline-variant text-center font-semibold news-band-1">
                          {t.step8.riskLevels['Low–Medium']}
                        </td>
                        <td className="px-2.5 py-2 border-s border-outline-variant text-on-surface">
                          {t.step8.responses['Urgent ward-based response']}*
                        </td>
                      </tr>
                      <tr className="bg-surface-container-lowest">
                        <td className="px-2.5 py-2 font-medium text-on-surface">{t.step8.agg56}</td>
                        <td className="px-2 py-2 border-s border-outline-variant text-center font-semibold news-band-2">
                          {t.step8.riskLevels.Medium}
                        </td>
                        <td className="px-2.5 py-2 border-s border-outline-variant text-on-surface">
                          {t.step8.responses['Key threshold for urgent response']}*
                        </td>
                      </tr>
                      <tr className="bg-surface-container-lowest">
                        <td className="px-2.5 py-2 font-medium text-on-surface">{t.step8.agg7Plus}</td>
                        <td className="px-2 py-2 border-s border-outline-variant text-center font-semibold news-band-3">
                          {t.step8.riskLevels.High}
                        </td>
                        <td className="px-2.5 py-2 border-s border-outline-variant text-on-surface">
                          {t.step8.responses['Urgent or emergency response']}**
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Card 2: Chart 3 — The NEWS2 Observation Chart (SINGLE-COLUMN INTERACTIVE TABLE) */}
      <section
        aria-labelledby="chart3-title"
        className="bg-surface-container-lowest rounded-[18px] p-4 shadow-[0_4px_18px_rgba(0,0,0,0.06)] border border-outline-variant/60 flex flex-col gap-3"
      >
        <header className="pb-2 border-b border-outline-variant/60 flex items-center justify-between gap-2">
          <h2 id="chart3-title" className="text-[15px] font-semibold text-on-surface">
            {t.step8.chart3Title}
          </h2>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold tabular-nums shrink-0 ${summary.badgeClass}`}
          >
            {translatedRisk} {t.step8.riskSuffix}
          </span>
        </header>

        {/* Patient & Observation Info Header */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <label className="col-span-2 md:col-span-4 flex flex-col gap-0.5">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              {t.step8.fullName}
            </span>
            <input
              type="text"
              value={news2.fullName}
              onChange={(e) => updateNews2Field('fullName', e.target.value)}
              placeholder={t.step8.fullNamePlaceholder}
              className="w-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/60 text-[13px] px-2.5 py-2 rounded-lg border border-outline-variant focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none"
            />
          </label>
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center justify-between gap-1 min-h-[24px]">
              <label
                htmlFor="news2-dob-input"
                className="text-[11px] font-semibold text-on-surface-variant leading-tight"
              >
                {t.step8.dob}
              </label>
              <button
                type="button"
                aria-pressed={Boolean(news2.dobNotApplicable)}
                onClick={() =>
                  updateAssessment((prev) => {
                    const nextNa = !prev.news2.dobNotApplicable;
                    return {
                      ...prev,
                      news2: {
                        ...prev.news2,
                        dobNotApplicable: nextNa,
                        dob: nextNa ? '' : prev.news2.dob,
                      },
                    };
                  })
                }
                className={`px-2 py-0.5 min-h-[24px] rounded border text-[10px] font-semibold shrink-0 whitespace-nowrap transition-colors ${
                  news2.dobNotApplicable
                    ? 'bg-primary border-primary text-on-primary'
                    : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:border-clinical-teal'
                }`}
              >
                {t.common.na}
              </button>
            </div>
            {news2.dobNotApplicable ? (
              <div className="w-full min-h-[38px] flex items-center bg-surface-container text-on-surface-variant text-[13px] px-2.5 py-2 rounded-lg border border-outline-variant">
                {t.common.notAppliedNA}
              </div>
            ) : (
              <input
                id="news2-dob-input"
                type="date"
                value={news2.dob}
                onChange={(e) =>
                  updateAssessment((prev) => ({
                    ...prev,
                    news2: {
                      ...prev.news2,
                      dob: e.target.value,
                      dobNotApplicable: false,
                    },
                  }))
                }
                className="w-full min-h-[38px] bg-surface-container-low text-on-surface text-[13px] tabular-nums px-2 py-2 rounded-lg border border-outline-variant focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none"
              />
            )}
          </div>

          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center justify-between gap-1 min-h-[24px]">
              <label
                htmlFor="news2-admission-input"
                className="text-[11px] font-semibold text-on-surface-variant leading-tight"
              >
                {t.step8.dateOfAdmission}
              </label>
              <button
                type="button"
                aria-pressed={Boolean(news2.dateOfAdmissionNotApplicable)}
                onClick={() =>
                  updateAssessment((prev) => {
                    const nextNa = !prev.news2.dateOfAdmissionNotApplicable;
                    return {
                      ...prev,
                      news2: {
                        ...prev.news2,
                        dateOfAdmissionNotApplicable: nextNa,
                        dateOfAdmission: nextNa ? '' : prev.news2.dateOfAdmission,
                      },
                    };
                  })
                }
                className={`px-2 py-0.5 min-h-[24px] rounded border text-[10px] font-semibold shrink-0 whitespace-nowrap transition-colors ${
                  news2.dateOfAdmissionNotApplicable
                    ? 'bg-primary border-primary text-on-primary'
                    : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:border-clinical-teal'
                }`}
              >
                {t.common.na}
              </button>
            </div>
            {news2.dateOfAdmissionNotApplicable ? (
              <div className="w-full min-h-[38px] flex items-center bg-surface-container text-on-surface-variant text-[13px] px-2.5 py-2 rounded-lg border border-outline-variant">
                {t.common.notAppliedNA}
              </div>
            ) : (
              <input
                id="news2-admission-input"
                type="date"
                value={news2.dateOfAdmission}
                onChange={(e) =>
                  updateAssessment((prev) => ({
                    ...prev,
                    news2: {
                      ...prev.news2,
                      dateOfAdmission: e.target.value,
                      dateOfAdmissionNotApplicable: false,
                    },
                  }))
                }
                className="w-full min-h-[38px] bg-surface-container-low text-on-surface text-[13px] tabular-nums px-2 py-2 rounded-lg border border-outline-variant focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none"
              />
            )}
          </div>
          <label className="flex flex-col gap-1 min-w-0">
            <span className="text-[11px] font-semibold text-on-surface-variant min-h-[24px] flex items-center leading-tight">
              {t.step8.obsDate}
            </span>
            <input
              type="date"
              value={news2.observationDate}
              onChange={(e) => updateNews2Field('observationDate', e.target.value)}
              className="w-full min-h-[38px] bg-surface-container-low text-on-surface text-[13px] tabular-nums px-2 py-2 rounded-lg border border-outline-variant focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1 min-w-0">
            <span className="text-[11px] font-semibold text-on-surface-variant min-h-[24px] flex items-center leading-tight">
              {t.step8.obsTime}
            </span>
            <input
              type="time"
              value={news2.observationTime}
              onChange={(e) => updateNews2Field('observationTime', e.target.value)}
              className="w-full min-h-[38px] bg-surface-container-low text-on-surface text-[13px] tabular-nums px-2 py-2 rounded-lg border border-outline-variant focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none"
            />
          </label>
        </div>

        {/* Single Vertical Observation Table (3 Columns) */}
        <div className="rounded-xl border border-outline-variant overflow-hidden">
          <table className="w-full border-collapse text-start">
            <thead>
              <tr className="bg-surface-container border-b border-outline-variant">
                <th className="px-2.5 py-2 border-e border-outline-variant text-[12px] font-semibold text-on-surface">
                  {t.step8.rangeValueCol}
                </th>
                <th className="px-2 py-2 border-e border-outline-variant text-center w-14 text-[12px] font-semibold text-on-surface-variant">
                  {t.common.score}
                </th>
                <th className="px-2 py-2 text-center w-16 text-[12px] font-semibold text-primary">
                  {t.common.mark}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {NEWS2_OBSERVATION_SECTIONS.map((sec) => {
                const secTitle = t.step8.sections[sec.id] || sec.title;
                return (
                  <React.Fragment key={sec.id}>
                    <tr className="bg-secondary-container/70">
                      <td
                        colSpan={3}
                        className="px-2.5 py-1.5 text-[12px] font-semibold text-on-secondary-container"
                      >
                        {secTitle}
                      </td>
                    </tr>
                    {sec.rows.map((r, rIdx) => {
                      const isSelected = news2.selectedIndices[sec.id] === rIdx;
                      const bandClass = `news-band-${r.score}`;
                      const rowLabel =
                        sec.id === 'air'
                          ? r.type === 'o2flow'
                            ? t.step8.airRows.o2flow
                            : r.type === 'o2device'
                              ? t.step8.airRows.o2device
                              : t.step8.airRows.air
                          : sec.id === 'avpu'
                            ? t.step8.avpuLabels[r.label] || r.label
                            : r.label;
                      const rowPlaceholder =
                        r.type === 'o2flow'
                          ? t.step8.airRows.o2flowPlaceholder
                          : r.type === 'o2device'
                            ? t.step8.airRows.o2devicePlaceholder
                            : r.placeholder;

                      return (
                        <tr key={`${sec.id}-${r.label}`} className={bandClass}>
                          <td
                            onClick={() => {
                              if (!r.type || r.type === 'dot') {
                                selectObservationRow(sec.id, rIdx);
                              }
                            }}
                            className={`px-2.5 py-1.5 border-e border-outline-variant text-[13px] tabular-nums ${
                              !r.type || r.type === 'dot' ? 'cursor-pointer' : ''
                            }`}
                          >
                            {r.type === 'o2flow' ? (
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  onClick={() => selectObservationRow(sec.id, rIdx)}
                                  className="shrink-0 cursor-pointer"
                                >
                                  {rowLabel}
                                </span>
                                <input
                                  type="text"
                                  value={news2.o2FlowRate}
                                  onFocus={() => selectObservationRow(sec.id, rIdx)}
                                  onChange={(e) => {
                                    updateNews2Field('o2FlowRate', e.target.value);
                                    if (news2.selectedIndices.air !== rIdx) {
                                      selectObservationRow(sec.id, rIdx);
                                    }
                                  }}
                                  placeholder={rowPlaceholder}
                                  className="min-w-0 flex-1 max-w-[160px] bg-surface-container-lowest/90 text-on-surface placeholder:text-on-surface-variant/60 text-[12px] px-2 py-1 rounded-md border border-outline-variant focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none"
                                />
                              </div>
                            ) : r.type === 'o2device' ? (
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  onClick={() => selectObservationRow(sec.id, rIdx)}
                                  className="shrink-0 cursor-pointer"
                                >
                                  {rowLabel}
                                </span>
                                <input
                                  type="text"
                                  value={news2.o2Device}
                                  onFocus={() => selectObservationRow(sec.id, rIdx)}
                                  onChange={(e) => {
                                    updateNews2Field('o2Device', e.target.value);
                                    if (news2.selectedIndices.air !== rIdx) {
                                      selectObservationRow(sec.id, rIdx);
                                    }
                                  }}
                                  placeholder={rowPlaceholder}
                                  className="min-w-0 flex-1 max-w-[160px] bg-surface-container-lowest/90 text-on-surface placeholder:text-on-surface-variant/60 text-[12px] px-2 py-1 rounded-md border border-outline-variant focus:border-clinical-teal focus:ring-2 focus:ring-clinical-teal/20 focus:outline-none"
                                />
                              </div>
                            ) : sec.id === 'air' || sec.id === 'avpu' ? (
                              rowLabel
                            ) : (
                              <span dir="ltr" className="inline-block">
                                {rowLabel}
                              </span>
                            )}
                          </td>
                          <td className="px-2 py-1.5 border-e border-outline-variant text-center text-[12px] font-semibold tabular-nums">
                            {r.score}
                          </td>
                          <td className="px-2 py-1 text-center">
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              aria-label={`${secTitle} ${rowLabel}`}
                              onClick={() => selectObservationRow(sec.id, rIdx)}
                              className="w-full h-7 flex items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal"
                            >
                              {isSelected ? (
                                <span className="w-3.5 h-3.5 rounded-full bg-secondary shadow-sm inline-block" />
                              ) : (
                                <span className="w-3 h-3 rounded-full border border-outline/70 inline-block" />
                              )}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Bottom Summary & Clinical Response Row */}
        <div className="rounded-xl border border-outline-variant overflow-hidden bg-surface-container-low">
          <div className="flex items-center justify-between px-3 py-2.5 gap-2">
            <div className="flex flex-col min-w-0">
              <span className="text-[13px] font-semibold text-on-surface">
                {t.step8.newsTotal}
              </span>
              <span className="text-[12px] text-on-surface-variant">{translatedResponse}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`px-3 py-1 rounded-lg text-[13px] font-semibold tabular-nums whitespace-nowrap ${summary.badgeClass}`}
              >
                {summary.total} · {translatedRisk}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
