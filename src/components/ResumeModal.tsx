import { useEffect } from 'react';
import { ArrowUpRight, Download, FileText, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import { assetUrl } from '../utils/assets';

export function ResumeModal() {
  const { lang, resumeOpen, closeResume } = usePreferences();
  const copy = UI_COPY[lang];
  const pdfUrl = assetUrl(portfolio.hero.cvUrl);
  const docxUrl = assetUrl(portfolio.hero.cvDocxUrl);

  useEffect(() => {
    if (!resumeOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeResume();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [resumeOpen, closeResume]);

  if (!resumeOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={closeResume}
    >
      <div
        className="modal-panel resume-modal-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="resume-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <FileText size={18} color="var(--copper)" />
            <h3 id="resume-modal-title" className="project-name" style={{ fontSize: '1.08rem' }}>
              {copy.resumePreviewTitle}
            </h3>
          </div>

          <div className="resume-modal-actions">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              {copy.openNewTab} <ArrowUpRight size={14} />
            </a>
            <a href={pdfUrl} download className="btn btn-primary btn-sm">
              <Download size={14} /> {copy.downloadPdf}
            </a>
            <a href={docxUrl} download className="btn btn-secondary btn-sm">
              <Download size={14} /> {copy.downloadDocx}
            </a>
            <button
              type="button"
              className="modal-close"
              onClick={closeResume}
              aria-label="Close resume preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-frame-wrap">
          <iframe
            src={`${pdfUrl}#view=FitH`}
            title={copy.resumePreviewTitle}
            className="resume-iframe"
          />
        </div>
      </div>
    </div>
  );
}
