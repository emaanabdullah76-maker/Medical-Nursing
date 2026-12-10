import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const FACEBOOK_URL = 'https://www.facebook.com/share/153thXjanYV/';

export function DeveloperFooter() {
  const { isRtl, t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  return (
    <>
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="no-print pt-3 pb-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-center"
      >
        <span className="text-[12px] leading-[18px] text-on-surface-variant">
          {t.developerFooter.developedByLine}
        </span>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-lowest border border-outline-variant text-[11px] leading-[16px] font-medium text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-primary-container/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal"
        >
          <span>{t.developerFooter.contactTrigger}</span>
        </button>
      </div>

      {modalOpen && (
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
          className={`no-print fixed inset-0 z-[60] bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 ${
            isRtl ? "font-['Noto_Sans_Arabic',sans-serif]" : ''
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="developer-modal-title"
        >
          <div className="w-full sm:max-w-sm bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl shadow-xl border border-outline-variant overflow-hidden">
            <header className="flex items-center justify-between px-4 py-3.5 border-b border-outline-variant bg-surface-container-low">
              <h2 id="developer-modal-title" className="text-[16px] font-semibold text-on-surface">
                {t.developerFooter.modalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={t.common.close}
                className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="p-5 flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-container border border-outline-variant flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  person
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <div className="text-[17px] font-bold text-on-surface">
                  {t.developerFooter.name}
                </div>
                <div className="text-[13px] leading-[18px] text-on-surface-variant">
                  {t.developerFooter.role}
                </div>
              </div>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[14px] bg-secondary text-on-secondary font-semibold text-[14px] hover:opacity-95 active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  open_in_new
                </span>
                <span>{t.developerFooter.facebookLabel}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
