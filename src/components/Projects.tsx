import { useState } from 'react';
import { featuredProjects, otherProjects, type Project } from '../data/projects';

interface Props {
  onOpen: (p: Project) => void;
}

const INITIAL_OTHER = 6;

const Arrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export function ProjectCover({ project }: { project: Project }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />;
  }
  return (
    <div className="cover" aria-hidden="true">
      <span className="cover__title">{project.title}</span>
      <span className="cover__tech">{project.tech.slice(0, 3).join(' · ')}</span>
    </div>
  );
}

export default function Projects({ onOpen }: Props) {
  const [showAll, setShowAll] = useState(false);
  const visibleOther = showAll ? otherProjects : otherProjects.slice(0, INITIAL_OTHER);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">Featured work</span>
          <h2 className="section__title">Four projects, start to finish.</h2>
          <p className="section__lead">
            The problem, my role, the decisions that mattered and what came out of
            it. Open a project for the full case study.
          </p>
        </div>

        <ul className="featured">
          {featuredProjects.map((p) => (
            <li key={p.id}>
              <article className="feature">
                <button
                  type="button"
                  className="feature__media"
                  onClick={() => onOpen(p)}
                  aria-label={`Open case study: ${p.title}`}
                >
                  <ProjectCover project={p} />
                </button>
                <div className="feature__body">
                  <div className="card__top">
                    <h3 className="feature__title">
                      {p.title}
                      {p.isPrivate && (
                        <span className="card__badge" title="Private repository">
                          Private
                        </span>
                      )}
                    </h3>
                    <span className="card__year">{p.year}</span>
                  </div>
                  <p className="feature__problem">{p.problem ?? p.tagline}</p>
                  {p.role && (
                    <p className="feature__role">
                      <span>My role</span> {p.role}
                    </p>
                  )}
                  {p.metrics && (
                    <ul className="feature__metrics">
                      {p.metrics.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  )}
                  <div className="feature__actions">
                    <button type="button" className="card__cta" onClick={() => onOpen(p)}>
                      Read case study <Arrow />
                    </button>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="feature__link">
                        Code
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="feature__link">
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="more">
          <h3 className="more__title">More projects</h3>
          <p className="more__lead">
            Smaller builds and experiments: AI audio, mobile, games, tools and algorithms.
          </p>
          <ul className="more__grid" id="more-projects">
            {visibleOther.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className="mini"
                  onClick={() => onOpen(p)}
                  aria-label={`Open details for ${p.title}`}
                >
                  <span className="mini__top">
                    <span className="mini__title">{p.title}</span>
                    <span className="card__year">{p.year}</span>
                  </span>
                  <span className="mini__tagline">{p.tagline}</span>
                  <span className="mini__tech">{p.tech.slice(0, 3).join(' · ')}</span>
                </button>
              </li>
            ))}
          </ul>
          {otherProjects.length > INITIAL_OTHER && (
            <button
              type="button"
              className="btn btn--ghost more__toggle"
              aria-expanded={showAll}
              aria-controls="more-projects"
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? 'Show fewer' : `Show all ${otherProjects.length} projects`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
