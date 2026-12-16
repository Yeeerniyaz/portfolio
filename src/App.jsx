import React, { useState } from "react";
import {
  CONTACTS,
  DOMAINS,
  EXPERIENCE,
  PROJECTS,
  SKILLS,
  SPEC_RAIL,
} from "./data/portfolio";

const DOMAIN_COLORS = {
  devops: "#1d4ed8",
  frontend: "#0f766e",
  backend: "#b45309",
  iot: "#57534e",
};

export default function App() {
  const [activeDomain, setActiveDomain] = useState("all");
  const [expandedId, setExpandedId] = useState("castbox");
  const [copiedKey, setCopiedKey] = useState(null);

  const visibleProjects =
    activeDomain === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.domainKey === activeDomain);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      window.prompt("Скопируйте значение:", text);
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

        <nav className="topnav" aria-label="Основная навигация">
          <a href="#projects">Проекты</a>
          <a href="#stack">Стек</a>
          <a href="#experience">Опыт</a>
          <a href="#contacts">Контакты</a>
        </nav>

        <div className="status-pill mono">
          <span className="status-dot" aria-hidden="true" />
          <span>АЛМАТЫ · ОТКРЫТ К ПРОЕКТАМ</span>
        </div>
      </header>

      <main id="top">
        <section className="hero-spread" aria-label="Вводная информация">
          <div className="hero-main">
            <p className="hero-kicker mono">
              ИНЖЕНЕРНАЯ МОНОГРАФИЯ · FULLSTACK · LINUX / DEVOPS · CCTV / IOT
            </p>
            <h1 className="hero-title">Ернияз Талғатұлы</h1>
            <p className="hero-lead">
              Fullstack-разработчик и системный инженер в Алматы. Проектирую
              веб-приложения, self-hosted инфраструктуру и физические сети — от
              React и Python до Docker, Headscale и систем безопасности.
            </p>
            <div className="hero-actions">
              <a
                href="https://t.me/yeeeerniyaz"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Написать в Telegram →
              </a>
              <button
                type="button"
                className="btn btn-secondary mono"
                onClick={() => handleCopy("hero-email", "yerniyaz@nrty.dev")}
              >
                {copiedKey === "hero-email" ? "Скопировано: yerniyaz@nrty.dev" : "yerniyaz@nrty.dev"}
              </button>
              <a
                href="https://github.com/Yeeerniyaz"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-subtle mono"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <aside className="spec-rail" aria-label="Спецификация профиля">
            <div>
              <p className="spec-rail-label mono">ПАСПОРТ СПЕЦИАЛИСТА</p>
              <dl className="spec-list">
                {SPEC_RAIL.map((item) => (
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
            <p className="spec-note">
              Все перечисленные проекты работают в продакшене или открыты в
              репозитории GitHub. Объединяю разработку софта и реальную
              инженерную эксплуатацию.
            </p>
          </aside>
        </section>

        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <p className="section-kicker mono">01 / РЕЕСТР СИСТЕМ</p>
              <h2 className="section-title">Введённые проекты</h2>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Фильтр проектов по домену">
              {DOMAINS.map((domain) => {
                const count =
                  domain.id === "all"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.domainKey === domain.id).length;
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
                      style={{ background: isActive ? "#ffffff" : domain.color }}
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
                        <span className="domain-muted mono">{project.domain}</span>
                      )}

                      <button
                        type="button"
                        className="details-toggle mono"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedId(isExpanded ? null : project.id)
                        }
                      >
                        {isExpanded ? "Скрыть детали" : "Архитектура"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="stack" className="section">
          <div className="section-header">
            <div>
              <p className="section-kicker mono">02 / КОМПЕТЕНЦИИ</p>
              <h2 className="section-title">Технический стек по доменам</h2>
            </div>
          </div>

          <div className="skills-grid">
            {SKILLS.map((skill) => (
              <div className="skill-col" key={skill.group}>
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
              <p className="section-kicker mono">03 / ХРОНОЛОГИЯ</p>
              <h2 className="section-title">Опыт работы</h2>
            </div>
          </div>

          <div className="exp-list">
            {EXPERIENCE.map((item) => (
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
              <p className="section-kicker mono">04 / ПРЯМАЯ СВЯЗЬ</p>
              <h2 className="section-title">Контакты для проектов и найма</h2>
            </div>
          </div>

          <div className="contact-grid">
            {CONTACTS.map((contact) => (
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
                      {copiedKey === contact.id ? "Скопировано" : "Копировать"}
                    </button>
                  )}
                  <a
                    href={contact.href}
                    target={contact.id === "email" ? undefined : "_blank"}
                    rel={contact.id === "email" ? undefined : "noopener noreferrer"}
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
        <div>© 2026 Ернияз Талғатұлы · NRTY (Network &amp; Remote Tech by Yerniyaz)</div>
        <div className="footer-links">
          <a href="https://nrty.dev" target="_blank" rel="noopener noreferrer">
            nrty.dev
          </a>
          <a href="https://castbox.nrty.dev" target="_blank" rel="noopener noreferrer">
            castbox.nrty.dev
          </a>
          <a href="https://procam.nrty.dev" target="_blank" rel="noopener noreferrer">
            procam.nrty.dev
          </a>
          <a href="https://banners.nrty.dev" target="_blank" rel="noopener noreferrer">
            banners.nrty.dev
          </a>
        </div>
      </footer>
    </div>
  );
}
