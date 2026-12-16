import { useEffect } from 'react';
import { ArrowUpRight, Code2, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import { assetUrl } from '../utils/assets';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
        {project.banner && (
          <div className="modal-banner">
            <img src={assetUrl(project.banner)} alt={`${project.name} banner`} />
          </div>
        )}
        <div className="modal-header">
          <div className="project-identity">
            <div className="project-icon" style={{ backgroundColor: project.iconBg }}>
              {project.image ? (
                <img src={assetUrl(project.image)} alt={`${project.name} icon`} />
              ) : (
                <span>{project.iconText}</span>
              )}
            </div>
            <div>
              <h3 id="modal-project-title" className="project-name">
                {project.name}
              </h3>
              <p className="project-type">
                {project.role} · {project.year}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        {project.metrics && (
          <div className="impact-strip">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="impact-pill">
                <span className="impact-value">{metric.value}</span>
                <span className="impact-label">{metric.label}</span>
              </div>
            ))}
          </div>
        )}

        <p className="project-desc">{project.description}</p>

        {project.story && (
          <>
            <span className="mono-label">{copy.engineeringImpact}</span>
            <div className="story-callout" style={{ marginTop: 8 }}>
              {project.story}
            </div>
          </>
        )}

        {project.challenges && project.challenges.length > 0 && (
          <div className="challenges-block">
            <span className="mono-label">{copy.challengesTitle}</span>
            <div className="challenge-grid">
              {project.challenges.map((item, idx) => (
                <div key={idx} className="challenge-card">
                  <div className="challenge-row">
                    <span className="challenge-badge problem">{copy.challengeLabel}</span>
                    <p>{item.challenge}</p>
                  </div>
                  <div className="challenge-row">
                    <span className="challenge-badge solution">{copy.solutionLabel}</span>
                    <p>{item.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <span className="mono-label">{copy.keyHighlights}</span>
        <ul className="modal-list">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <span className="mono-label">{copy.stackLabel}</span>
        <div className="tech-list" style={{ marginTop: 10 }}>
          {project.tech.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="hero-cta">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              <Code2 size={15} /> {copy.viewRepo}
            </a>
          )}
          {project.playStore && (
            <a
              href={project.playStore}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Google Play <ArrowUpRight size={15} />
            </a>
          )}
          {project.appStore && (
            <a
              href={project.appStore}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              App Store <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
