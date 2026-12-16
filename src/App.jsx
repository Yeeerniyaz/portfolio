import React, { useEffect, useRef, useState } from "react";
import { CONTENT, DOMAIN_COLORS, LANGS, LANG_LABELS } from "./data/portfolio";

function getInitialLang() {
  if (typeof window === "undefined") return "ru";
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang && LANGS.includes(urlLang)) return urlLang;
  try {
    const saved = window.localStorage.getItem("pf_lang");
    if (saved && LANGS.includes(saved)) return saved;
  } catch {
    // ignore storage restrictions
  }
  return "ru";
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [activeDomain, setActiveDomain] = useState("all");
  const [expandedId, setExpandedId] = useState("castbox");
  const [copiedKey, setCopiedKey] = useState(null);
  const [videoPaused, setVideoPaused] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const videoRef = useRef(null);
  const t = CONTENT[lang] || CONTENT.ru;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    try {
      window.localStorage.setItem("pf_lang", lang);
    } catch {
      // ignore storage restrictions
    }
  }, [lang, t.pageTitle]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (videoPaused) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  }, [videoPaused]);

  const visibleProjects =
    activeDomain === "all"
      ? t.projectsSection.items
      : t.projectsSection.items.filter(
          (project) => project.domainKey === activeDomain
        );

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      window.prompt(t.contactsSection.copyPrompt, text);
    }
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <a href="#top" className="brand mono">
          <span>NRTY</span>
          <span className="brand-sep">/</span>
          <span>PORTFOLIO</span>
        </a>

        <nav className="topnav" aria-label={t.navAria}>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#stack">{t.nav.stack}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#contacts">{t.nav.contacts}</a>
        </nav>

        <div className="topbar-right">
          <div className="lang-switch mono" role="group" aria-label={t.langAria}>
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-btn${lang === code ? " active" : ""}`}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {LANG_LABELS[code]}
              </button>
            ))}
          </div>

          <div className="status-pill mono">
            <span className="status-dot" aria-hidden="true" />
            <span>{t.statusPill}</span>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-spread" aria-label={t.hero.aria}>
          <div className="hero-main">
            <div className="hero-video-layer" aria-hidden="true">
              <video
                ref={videoRef}
                className="hero-video"
                autoPlay={!videoPaused}
                muted
                loop
                playsInline
                preload="metadata"
                poster="/assets/hero-poster.jpg"
              >
                <source src="/assets/hero-bg.mp4" type="video/mp4" />
              </video>
              <div className="hero-scrim" />
            </div>

            <div className="hero-content">
              <div className="hero-top-meta">
                <p className="hero-kicker mono">{t.hero.kicker}</p>
                <button
                  type="button"
                  className="hero-media-toggle mono"
                  onClick={() => setVideoPaused((prev) => !prev)}
                  aria-pressed={videoPaused}
                >
                  {videoPaused ? t.hero.videoPlay : t.hero.videoPause}
                </button>
              </div>

              <h1 className="hero-title">{t.hero.title}</h1>
              <p className="hero-lead">{t.hero.lead}</p>

              <div className="hero-actions">
                <a
                  href="https://t.me/yeeeerniyaz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  {t.hero.ctaTelegram}
                </a>
                <button
                  type="button"
                  className="btn btn-hero-ghost mono"
                  onClick={() => handleCopy("hero-email", "yerniyaz@nrty.dev")}
                >
                  {copiedKey === "hero-email"
                    ? t.hero.copiedEmail
                    : "yerniyaz@nrty.dev"}
                </button>
                <a
                  href="https://github.com/Yeeerniyaz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-hero-subtle mono"
                >
                  {t.hero.githubLabel}
                </a>
              </div>
            </div>
          </div>

          <aside className="spec-rail" aria-label={t.specRail.aria}>
            <div>
              <p className="spec-rail-label mono">{t.specRail.label}</p>
              <dl className="spec-list">
                {t.specRail.items.map((item) => (
                  <div className="spec-row" key={item.key}>
                    <dt className="spec-key mono">{item.key}</dt>
                    <dd className="spec-val">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mono"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="spec-note">{t.specRail.note}</p>
          </aside>
        </section>

        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <p className="section-kicker mono">{t.projectsSection.kicker}</p>
              <h2 className="section-title">{t.projectsSection.title}</h2>
            </div>

            <div
              className="filter-bar"
              role="tablist"
              aria-label={t.projectsSection.filterAria}
            >
              {t.projectsSection.domains.map((domain) => {
                const count =
                  domain.id === "all"
                    ? t.projectsSection.items.length
                    : t.projectsSection.items.filter(
                        (p) => p.domainKey === domain.id
                      ).length;
                const isActive = activeDomain === domain.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-btn mono${isActive ? " active" : ""}`}
                    onClick={() => setActiveDomain(domain.id)}
                  >
                    <span
                      className="swatch"
                      style={{
                        background: isActive ? "#ffffff" : domain.color,
                      }}
                      aria-hidden="true"
                    />
                    <span>
                      {domain.label} [{count}]
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ledger">
            {visibleProjects.map((project) => {
              const isExpanded = expandedId === project.id;
              const dotColor = DOMAIN_COLORS[project.domainKey] || "#161614";
              return (
                <article className="ledger-item" key={project.id}>
                  <div className="ledger-row">
                    <div className="ledger-num mono">{project.index}</div>

                    <div className="ledger-title-wrap">
                      <h3 className="ledger-title">{project.title}</h3>
                      <span className="ledger-cat mono">
                        <span
                          className="swatch"
                          style={{ background: dotColor }}
                          aria-hidden="true"
                        />
                        {project.category}
                      </span>
                    </div>

                    <div className="ledger-meta mono">
                      <span className="ledger-year">{project.year}</span>
                      <span
                        className={`ledger-status${
                          project.status === "LIVE" ? " live" : ""
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="ledger-body">
                      <p className="ledger-summary">{project.summary}</p>
                      {isExpanded && (
                        <p className="ledger-arch">{project.architecture}</p>
                      )}
                      <div className="tag-list">
                        {project.tags.map((tag) => (
                          <span className="tag mono" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="ledger-action">
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="domain-link mono"
                        >
                          {project.domain} ↗
                        </a>
                      ) : (
                        <span className="domain-muted mono">
                          {project.domain}
                        </span>
                      )}

                      <button
                        type="button"
                        className="details-toggle mono"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedId(isExpanded ? null : project.id)
                        }
                      >
                        {isExpanded
                          ? t.projectsSection.hideDetails
                          : t.projectsSection.showDetails}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section infra-section" aria-label={t.infraSection.title}>
          <div className="infra-band">
            <div className="infra-visual">
              <picture>
                <source srcSet="/assets/systems.webp" type="image/webp" />
                <img
                  src="/assets/systems.jpg"
                  alt={t.infraSection.imageAlt}
                  className="infra-image"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className="infra-caption mono">{t.infraSection.caption}</div>
            </div>

            <div className="infra-copy">
              <p className="section-kicker mono">{t.infraSection.kicker}</p>
              <h2 className="section-title">{t.infraSection.title}</h2>
              <p className="infra-lead">{t.infraSection.lead}</p>

              <div className="infra-specs">
                {t.infraSection.specs.map((spec) => (
                  <div className="infra-spec-item" key={spec.code}>
                    <span className="infra-spec-code mono">{spec.code}</span>
                    <div>
                      <div className="infra-spec-label">{spec.label}</div>
                      <div className="infra-spec-detail">{spec.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="stack" className="section">
          <div className="section-header">
            <div>
              <p className="section-kicker mono">{t.stackSection.kicker}</p>
              <h2 className="section-title">{t.stackSection.title}</h2>
            </div>
          </div>

          <div className="skills-grid">
            {t.stackSection.skills.map((skill) => (
              <div className="skill-col" key={skill.code}>
                <div className="skill-head">
                  <h3 className="skill-title">{skill.group}</h3>
                  <span className="skill-code mono">{skill.code}</span>
                </div>
                <div
                  className="skill-bar"
                  style={{ background: skill.color }}
                  aria-hidden="true"
                />
                <ul className="skill-items">
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-header">
            <div>
              <p className="section-kicker mono">{t.experienceSection.kicker}</p>
              <h2 className="section-title">{t.experienceSection.title}</h2>
            </div>
          </div>

          <div className="exp-list">
            {t.experienceSection.items.map((item) => (
              <div className="exp-row" key={item.period}>
                <div>
                  <div className="exp-period mono">{item.period}</div>
                  <div className="exp-location mono">{item.location}</div>
                </div>
                <div>
                  <h3 className="exp-role">{item.role}</h3>
                  <p className="exp-detail">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contacts" className="section">
          <div className="section-header">
            <div>
              <p className="section-kicker mono">{t.contactsSection.kicker}</p>
              <h2 className="section-title">{t.contactsSection.title}</h2>
            </div>
          </div>

          <div className="contact-grid">
            {t.contactsSection.items.map((contact) => (
              <div className="contact-cell" key={contact.id}>
                <div>
                  <div className="contact-label mono">{contact.label}</div>
                  <div className="contact-value mono">{contact.value}</div>
                </div>

                <div className="contact-actions">
                  {contact.copyValue && (
                    <button
                      type="button"
                      className="contact-btn mono"
                      onClick={() => handleCopy(contact.id, contact.copyValue)}
                    >
                      {copiedKey === contact.id
                        ? t.contactsSection.copied
                        : t.contactsSection.copy}
                    </button>
                  )}
                  <a
                    href={contact.href}
                    target={contact.id === "email" ? undefined : "_blank"}
                    rel={
                      contact.id === "email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="contact-btn primary mono"
                  >
                    {contact.actionText} ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer mono">
        <div>{t.footer.copy}</div>
        <div className="footer-links">
          <a href="https://nrty.dev" target="_blank" rel="noopener noreferrer">
            nrty.dev
          </a>
          <a
            href="https://castbox.nrty.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            castbox.nrty.dev
          </a>
          <a
            href="https://procam.nrty.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            procam.nrty.dev
          </a>
          <a
            href="https://banners.nrty.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            banners.nrty.dev
          </a>
        </div>
      </footer>
    </div>
  );
}
