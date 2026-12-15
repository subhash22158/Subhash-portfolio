import { icon } from './icons.js';
import { buildWhatsAppUrl } from '../utils/contactLinks.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getGradeClass(grade) {
  if (grade === 'A+') return 'grade-aplus';
  if (grade === 'A' || grade === 'B+') return 'grade-a';
  if (grade === 'B') return 'grade-b';
  return 'grade-c';
}

export function renderPortfolio(data, academicStats) {
  const {
    profile,
    contact,
    workshops = [],
    timeline = [],
    services = [],
    bcaProgram,
    schooling,
    skills,
    certifications,
    projects,
  } = data;

  const whatsappUrl = buildWhatsAppUrl(contact.whatsapp);
  const firstWorkshop = workshops[0] || null;
  const initialYear = timeline[0]?.year || '2026';

  return `
    <header class="navbar" id="navbar">
      <div class="container nav-inner">
        <a href="#hero" class="brand" aria-label="${escapeHtml(profile.name)} Home">
          <span class="brand-mark">${escapeHtml(profile.monogram)}</span>
          <span class="brand-text">${escapeHtml(profile.name)}</span>
        </a>

        <nav class="nav-links" aria-label="Primary navigation">
          <a href="#workshops" class="nav-link">Workshops</a>
          <a href="#journey" class="nav-link">Journey</a>
          <a href="#academics" class="nav-link">Academics</a>
          <a href="#projects" class="nav-link">Projects</a>
          <a href="#services" class="nav-link">Services</a>
          <a href="#certifications" class="nav-link">Credentials</a>
          <a href="#contact" class="nav-link">Contact</a>
        </nav>

        <div class="nav-actions">
          ${
            whatsappUrl
              ? `<a href="${escapeHtml(whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
                  ${icon('whatsapp')}
                  <span>WhatsApp</span>
                </a>`
              : `<a href="#contact" class="btn btn-sm btn-primary">Let's Connect</a>`
          }
          <button type="button" class="nav-toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
            ${icon('menu')}
          </button>
        </div>
      </div>

      <!-- INTERACTIVE PULL CORD THEME SWITCH (REEL SIGNATURE) -->
      <button
        type="button"
        class="pull-cord"
        id="pull-cord-btn"
        aria-label="Pull cord to switch between light and dark mode"
        title="Pull or click cord to toggle Dark / Light Lab mode"
      >
        <span class="cord-track" id="cord-track">
          <span class="cord-line"></span>
          <span class="cord-beads" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </span>
          <span class="cord-knob"></span>
        </span>
        <span class="cord-hint" id="cord-hint">Pull me</span>
      </button>

      <div class="studio-controls" aria-label="Studio settings">
        <label class="sr-only" for="light-mode">Lighting mode</label>
        <select id="light-mode" class="studio-select" aria-label="Lighting mode">
          <option value="warm">Warm</option><option value="cool">Cool</option>
          <option value="daylight">Daylight</option><option value="rgb">RGB</option>
        </select>
        <button type="button" class="studio-audio" id="audio-toggle" aria-pressed="false" aria-label="Play soft ambient audio">♫ Sound off</button>
      </div>

      <div class="mobile-menu" id="mobile-menu" hidden>
        <a href="#workshops" class="mobile-link">Workshops</a>
        <a href="#journey" class="mobile-link">Journey</a>
        <a href="#academics" class="mobile-link">Academics</a>
        <a href="#skills" class="mobile-link">Skills</a>
        <a href="#projects" class="mobile-link">Projects</a>
        <a href="#services" class="mobile-link">Services</a>
        <a href="#certifications" class="mobile-link">Credentials</a>
        <a href="#contact" class="mobile-link">Contact</a>
      </div>
    </header>

    <main>
      <!-- HERO SECTION (REEL SPLIT PATTERN) -->
      <section class="hero section" id="hero">
        <div class="container hero-grid">
          <div class="hero-copy reveal">
            <div class="status-pill">
              <span class="pulse-dot" aria-hidden="true"></span>
              <span>${escapeHtml(profile.badge)}</span>
            </div>

            <h1 class="hero-title">
              Hi, I'm <span class="gradient-text">${escapeHtml(profile.shortName)}.</span>
              <span class="hero-build-line">
                I build <span class="build-pill" id="role-rotator">${escapeHtml(profile.roles[0])}</span>
              </span>
            </h1>

            <p class="hero-bio">${escapeHtml(profile.bio)}</p>

            <div class="hero-cta">
              ${
                whatsappUrl
                  ? `<a href="${escapeHtml(whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                      ${icon('whatsapp')}
                      <span>Start a project</span>
                    </a>`
                  : `<a href="#contact" class="btn btn-primary">
                      <span>Start a project</span>
                      ${icon('arrowUpRight')}
                    </a>`
              }
              <a href="#workshops" class="btn btn-glass">
                <span>See my work</span>
                ${icon('arrowUpRight')}
              </a>
              <button type="button" class="btn btn-ghost copy-email-btn" data-email="${escapeHtml(contact.email)}">
                ${icon('copy')}
                <span>Copy Email</span>
              </button>
            </div>

            <div class="hero-socials">
              ${
                whatsappUrl
                  ? `<a href="${escapeHtml(whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="social-chip social-whatsapp" aria-label="WhatsApp">
                      ${icon('whatsapp')}
                      <span>${escapeHtml(contact.whatsapp?.displayNumber || 'WhatsApp')}</span>
                    </a>`
                  : ''
              }
              <a href="${escapeHtml(contact.github)}" target="_blank" rel="noopener noreferrer" class="social-chip" aria-label="GitHub">
                ${icon('github')}
                <span>GitHub</span>
              </a>
              <a href="${escapeHtml(contact.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-chip" aria-label="LinkedIn">
                ${icon('linkedin')}
                <span>LinkedIn</span>
              </a>
              <a href="${escapeHtml(contact.instagram)}" target="_blank" rel="noopener noreferrer" class="social-chip" aria-label="Instagram">
                ${icon('instagram')}
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <!-- 3D FLOATING PROFILE STAGE -->
          <div class="hero-visual reveal">
            <div class="profile-stage" data-tilt data-tilt-max="10">
              <div class="stage-glow" aria-hidden="true"></div>
              <div class="stage-frame">
                <div class="stage-header">
                  <span class="stage-code">BCA · ${escapeHtml(bcaProgram.batch)}</span>
                  <span class="stage-loc">${icon('mapPin')} ${escapeHtml(profile.currentLocation)}</span>
                </div>

                <div class="portrait-wrap">
                  <img
                    src="${escapeHtml(profile.avatar)}"
                    alt="${escapeHtml(profile.name)} portrait"
                    class="portrait-img"
                    loading="eager"
                  />
                </div>

                <div class="stage-metrics">
                  <div class="metric-box">
                    <span class="metric-val">${escapeHtml(academicStats.cgpa)}</span>
                    <span class="metric-lbl">BCA CGPA</span>
                  </div>
                  <div class="metric-box">
                    <span class="metric-val">${escapeHtml(academicStats.latestSgpa)}</span>
                    <span class="metric-lbl">Sem ${academicStats.completedSemesters} SGPA</span>
                  </div>
                  <div class="metric-box">
                    <span class="metric-val">${academicStats.completedSemesters}/${academicStats.totalSemesters}</span>
                    <span class="metric-lbl">Semesters</span>
                  </div>
                </div>
              </div>

              <div class="floating-chip chip-top">
                ${icon('code')}
                <span>Java · DSA · Node.js</span>
              </div>
              <div class="floating-chip chip-bottom">
                ${icon('video')}
                <span>Video Shoot &amp; Editing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- INTERACTIVE 3D DOORS WORKSHOPS (REEL SIGNATURE) -->
      <section class="section" id="workshops">
        <div class="container">
          <div class="section-head section-head-center reveal">
            <span class="section-kicker">01 / Interactive Workshops</span>
            <h2 class="section-title">Every door opens a different workshop</h2>
            <p class="section-desc">
              Click any 3D studio door below to swing it open and explore my engineering, video production, CS core, and design work.
            </p>
          </div>

          <div class="doors-grid reveal" role="tablist" aria-label="Workshop doors">
            ${workshops
              .map(
                (ws, idx) => `
                <button
                  type="button"
                  role="tab"
                  class="door-card ${idx === 0 ? 'is-open' : ''}"
                  data-door-target="${escapeHtml(ws.id)}"
                  aria-selected="${idx === 0 ? 'true' : 'false'}"
                >
                  <span class="door-frame">
                    <span class="door-portal door-portal-${escapeHtml(ws.doorColor)}">
                      <span class="door-portal-icon">${icon(ws.icon)}</span>
                      <span class="door-portal-tag">ENTER</span>
                    </span>
                    <span class="door-leaf door-leaf-${escapeHtml(ws.doorColor)}">
                      <span class="door-arch-panel"></span>
                      <span class="door-knob"></span>
                    </span>
                  </span>
                  <span class="door-label">${escapeHtml(ws.label)}</span>
                </button>
              `
              )
              .join('')}
          </div>

          ${
            firstWorkshop
              ? `<div class="glass-card workshop-stage reveal" id="workshop-stage" role="tabpanel">
                  ${workshops
                    .map(
                      (ws, idx) => `
                      <div class="workshop-panel ${idx === 0 ? 'active' : ''}" id="ws-${escapeHtml(ws.id)}" ${idx === 0 ? '' : 'hidden'}>
                        <div class="workshop-info">
                          <span class="pill-tag">${escapeHtml(ws.shortTitle)}</span>
                          <h3>${escapeHtml(ws.headline)}</h3>
                          <p class="workshop-summary">${escapeHtml(ws.summary)}</p>
                          <ul class="workshop-highlights">
                            ${ws.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                          </ul>
                          <div class="tech-row">
                            ${ws.tags.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('')}
                          </div>
                          ${
                            ws.ctaUrl
                              ? `<a
                                  href="${escapeHtml(ws.ctaUrl)}"
                                  ${ws.ctaUrl.startsWith('#') ? '' : 'target="_blank" rel="noopener noreferrer"'}
                                  class="btn btn-sm btn-primary"
                                >
                                  <span>${escapeHtml(ws.ctaLabel)}</span>
                                  ${icon('arrowUpRight')}
                                </a>`
                              : ''
                          }
                        </div>

                        <div class="workshop-mockup" data-tilt data-tilt-max="6">
                          <div class="mockup-bar">
                            <span></span><span></span><span></span>
                            <span class="mockup-url">${escapeHtml(ws.shortTitle.toLowerCase().replace(/\s+/g, '-'))}.subhash.dev</span>
                          </div>
                          <div class="mockup-screen mockup-accent-${escapeHtml(ws.doorColor)}">
                            <div class="mockup-icon-lg">${icon(ws.icon)}</div>
                            <span class="mockup-title">${escapeHtml(ws.mockupTitle)}</span>
                            <span class="mockup-sub">${escapeHtml(ws.mockupSubtitle)}</span>
                          </div>
                        </div>
                      </div>
                    `
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>
      </section>

      <!-- STICKY YEAR-MORPHING TIMELINE (REEL SIGNATURE) -->
      <section class="section" id="journey">
        <div class="container">
          <div class="timeline-layout">
            <div class="timeline-sticky reveal">
              <span class="section-kicker">02 / Timeline</span>
              <h2 class="timeline-heading">Let's go back in time.</h2>
              <div class="timeline-year-display" id="timeline-year" aria-live="polite">
                ${escapeHtml(initialYear)}
              </div>
              <p class="timeline-note">
                From Darbhanga classrooms to Gurugram hackathons &amp; 8.29 SGPA — scroll to watch the timeline move.
              </p>
            </div>

            <div class="timeline-stream">
              ${timeline
                .map(
                  (group) => `
                  <div class="timeline-year-block" data-year-group="${escapeHtml(group.year)}">
                    ${group.items
                      .map(
                        (item) => `
                        <article class="glass-card timeline-card reveal" data-tilt data-tilt-max="4">
                          <div class="timeline-card-top">
                            <span class="pill-tag">${escapeHtml(item.tag)}</span>
                            <span class="timeline-year-mini">${escapeHtml(group.year)}</span>
                          </div>
                          <h3>${escapeHtml(item.title)}</h3>
                          <p class="timeline-org">${escapeHtml(item.org)}</p>
                          <p class="timeline-desc">${escapeHtml(item.description)}</p>
                          ${
                            item.certId
                              ? `<button type="button" class="btn btn-sm btn-glass" data-cert-open="${escapeHtml(item.certId)}">
                                  ${icon('eye')}
                                  <span>View Certificate</span>
                                </button>`
                              : item.anchor
                              ? `<a href="${escapeHtml(item.anchor)}" class="btn btn-sm btn-glass">
                                  <span>Inspect Grades</span>
                                  ${icon('arrowUpRight')}
                                </a>`
                              : ''
                          }
                        </article>
                      `
                      )
                      .join('')}
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- ACADEMIC JOURNEY & LIVE SEMESTER TRACKER -->
      <section class="section" id="academics">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-kicker">03 / Academics</span>
            <h2 class="section-title">Modular Academic Tracker</h2>
            <p class="section-desc">
              Built to grow semester by semester — cumulative CGPA, credits, and performance trajectory update dynamically as each new semester result is added.
            </p>
          </div>

          <div class="glass-card academic-overview reveal">
            <div class="academic-top">
              <div>
                <span class="pill-tag">${escapeHtml(bcaProgram.batch)} • ${escapeHtml(bcaProgram.accreditation)}</span>
                <h3 class="degree-name">${escapeHtml(bcaProgram.degree)}</h3>
                <p class="college-meta">${escapeHtml(bcaProgram.college)} · ${escapeHtml(bcaProgram.affiliation)}</p>
              </div>
              <div class="cgpa-showcase">
                <div class="cgpa-ring">
                  <span class="cgpa-number">${escapeHtml(academicStats.cgpa)}</span>
                  <span class="cgpa-caption">Cumulative CGPA</span>
                </div>
              </div>
            </div>

            <div class="progress-block">
              <div class="progress-meta">
                <span>Degree Progress: <strong>${academicStats.completedSemesters} of ${academicStats.totalSemesters} Semesters Completed</strong></span>
                <span>${academicStats.totalCredits} Credits Earned · ${academicStats.overallPercentage}% Aggregate (${academicStats.totalMarksObtained}/${academicStats.totalMaxMarks})</span>
              </div>
              <div class="progress-track" role="progressbar" aria-valuenow="${academicStats.progressPercent}" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-fill" style="width: ${academicStats.progressPercent}%"></div>
              </div>
            </div>

            <!-- SGPA Trajectory Bars -->
            <div class="trajectory-grid">
              ${academicStats.semesters
                .map(
                  (sem) => `
                  <div class="trajectory-item">
                    <div class="traj-head">
                      <span>${escapeHtml(sem.label)} (${escapeHtml(sem.examSession)})</span>
                      <strong>SGPA ${sem.sgpa.toFixed(2)}</strong>
                    </div>
                    <div class="traj-bar-track">
                      <div class="traj-bar-fill" style="width: ${Math.min(100, (sem.sgpa / 10) * 100)}%"></div>
                    </div>
                  </div>
                `
                )
                .join('')}
              ${
                academicStats.sgpaDelta > 0
                  ? `<div class="delta-badge">+${academicStats.sgpaDelta.toFixed(2)} SGPA Boost in Sem ${academicStats.completedSemesters}</div>`
                  : ''
              }
            </div>

            <!-- Interactive Semester Tabs -->
            <div class="semester-tabs" role="tablist" aria-label="Semester details">
              ${academicStats.semesters
                .map(
                  (sem, idx) => `
                  <button
                    type="button"
                    role="tab"
                    class="sem-tab ${idx === academicStats.semesters.length - 1 ? 'active' : ''}"
                    data-sem-target="${escapeHtml(sem.id)}"
                    aria-selected="${idx === academicStats.semesters.length - 1 ? 'true' : 'false'}"
                  >
                    ${escapeHtml(sem.label)} · ${sem.sgpa.toFixed(2)}
                  </button>
                `
                )
                .join('')}
              <span class="sem-tab upcoming" title="Ready for future updates in src/data/portfolioData.js">
                Sem ${academicStats.completedSemesters + 1}–${academicStats.totalSemesters} · Upcoming
              </span>
            </div>

            <div class="semester-panels">
              ${academicStats.semesters
                .map((sem, idx) => {
                  const isLatest = idx === academicStats.semesters.length - 1;
                  return `
                  <div class="sem-panel ${isLatest ? 'active' : ''}" id="panel-${escapeHtml(sem.id)}" role="tabpanel" ${isLatest ? '' : 'hidden'}>
                    <div class="sem-summary-row">
                      <span>Exam: <strong>${escapeHtml(sem.examSession)}</strong></span>
                      <span>Marks: <strong>${sem.marksObtained} / ${sem.maxMarks}</strong></span>
                      <span>Credits: <strong>${sem.credits}</strong> (Points: ${sem.creditPoints})</span>
                      <span>Status: <strong class="pass-tag">${escapeHtml(sem.status)}</strong></span>
                      <span>Published: ${escapeHtml(sem.publishedDate)}</span>
                    </div>
                    <div class="subjects-grid">
                      ${sem.subjects
                        .map(
                          (sub) => `
                          <div class="subject-chip">
                            <span class="subject-name">${escapeHtml(sub.name)}</span>
                            <div class="subject-right">
                              <span class="subject-marks">${escapeHtml(sub.marks)}</span>
                              <span class="grade-badge ${getGradeClass(sub.grade)}">${escapeHtml(sub.grade)}</span>
                            </div>
                          </div>
                        `
                        )
                        .join('')}
                    </div>
                  </div>
                `;
                })
                .join('')}
            </div>
          </div>

          <!-- Schooling Foundation -->
          <div class="schooling-grid">
            ${schooling
              .map(
                (edu) => `
                <article class="glass-card school-card reveal" data-tilt data-tilt-max="5">
                  <div class="school-top">
                    <span class="pill-tag">${escapeHtml(edu.year)} · ${escapeHtml(edu.division)}</span>
                    <span class="school-score">${escapeHtml(edu.score)}</span>
                  </div>
                  <h3>${escapeHtml(edu.level)}</h3>
                  <p class="school-inst">${escapeHtml(edu.institution)}</p>
                  <p class="school-board">${escapeHtml(edu.board)}</p>
                  <p class="school-stream">${escapeHtml(edu.stream)}</p>
                  <p class="school-highlight">${escapeHtml(edu.highlight)}</p>
                </article>
              `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- SKILLS MATRIX -->
      <section class="section" id="skills">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-kicker">04 / Capabilities</span>
            <h2 class="section-title">Technical &amp; Creative Stack</h2>
            <p class="section-desc">
              A balanced toolkit spanning frontend/backend web development, core CS fundamentals, and video production.
            </p>
          </div>

          <div class="filter-bar reveal" id="skill-filters">
            <button type="button" class="filter-btn active" data-skill-filter="all">All Skills</button>
            ${skills.categories
              .map(
                (cat) => `
                <button type="button" class="filter-btn" data-skill-filter="${escapeHtml(cat.id)}">
                  ${escapeHtml(cat.title)}
                </button>
              `
              )
              .join('')}
          </div>

          <div class="skills-grid">
            ${skills.categories
              .map(
                (cat) => `
                <article class="glass-card skill-card reveal" data-skill-cat="${escapeHtml(cat.id)}" data-tilt data-tilt-max="6">
                  <div class="skill-card-head">
                    <h3>${escapeHtml(cat.title)}</h3>
                    <p>${escapeHtml(cat.subtitle)}</p>
                  </div>
                  <div class="skill-tags">
                    ${cat.items
                      .map(
                        (item) => `
                        <div class="skill-pill accent-${escapeHtml(cat.accent)}">
                          <span class="skill-name">${escapeHtml(item.name)}</span>
                          <span class="skill-meta">${escapeHtml(item.tag)}</span>
                        </div>
                      `
                      )
                      .join('')}
                  </div>
                </article>
              `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- PROJECTS & CREATIVE WORK -->
      <section class="section" id="projects">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-kicker">05 / Showcase</span>
            <h2 class="section-title">Projects &amp; Creative Work</h2>
            <p class="section-desc">
              Code builds, hackathon participation, academic capstones, and visual content production.
            </p>
          </div>

          <div class="filter-bar reveal" id="project-filters">
            <button type="button" class="filter-btn active" data-project-filter="all">All Work</button>
            <button type="button" class="filter-btn" data-project-filter="web">Web &amp; Code</button>
            <button type="button" class="filter-btn" data-project-filter="creative">Content &amp; Editing</button>
          </div>

          <div class="projects-grid">
            ${projects
              .map(
                (proj) => `
                <article class="glass-card project-card reveal" data-project-cat="${escapeHtml(proj.category)}" data-tilt data-tilt-max="7">
                  <div class="project-top">
                    <span class="pill-tag">${escapeHtml(proj.categoryLabel)}</span>
                    <span class="project-year">${escapeHtml(proj.status)} · ${escapeHtml(proj.year)}</span>
                  </div>
                  <h3 class="project-title">${escapeHtml(proj.title)}</h3>
                  <p class="project-summary">${escapeHtml(proj.summary)}</p>
                  <div class="tech-row">
                    ${proj.tech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('')}
                  </div>
                  ${
                    proj.links.length > 0
                      ? `<div class="project-links">
                          ${proj.links
                            .map(
                              (lnk) => `
                              <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${lnk.primary ? 'btn-primary' : 'btn-glass'}">
                                <span>${escapeHtml(lnk.label)}</span>
                                ${icon('arrowUpRight')}
                              </a>
                            `
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                </article>
              `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- SERVICES & COLLABORATION -->
      <section class="section" id="services">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-kicker">06 / Services</span>
            <h2 class="section-title">How I Can Help You</h2>
            <p class="section-desc">
              Available for freelance web builds, short-form/YouTube video editing, and visual design collaborations.
            </p>
          </div>

          <div class="services-grid">
            ${services
              .map((srv) => {
                const srvWaUrl = buildWhatsAppUrl(
                  contact.whatsapp,
                  `Hi Subhash! I'd like to discuss "${srv.title}" with you.`
                );
                return `
                  <article class="glass-card service-card reveal" data-tilt data-tilt-max="6">
                    <div class="service-top">
                      <div class="card-icon ${escapeHtml(srv.accent)}">${icon(srv.icon)}</div>
                      <span class="pill-tag">${escapeHtml(srv.tag)}</span>
                    </div>
                    <h3>${escapeHtml(srv.title)}</h3>
                    <p class="service-desc">${escapeHtml(srv.description)}</p>
                    <ul class="service-list">
                      ${srv.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
                    </ul>
                    <div class="service-cta">
                      ${
                        srvWaUrl
                          ? `<a href="${escapeHtml(srvWaUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
                              ${icon('whatsapp')}
                              <span>WhatsApp Me</span>
                            </a>`
                          : `<a href="#contact" class="btn btn-sm btn-glass">
                              <span>Book / Collaborate</span>
                              ${icon('arrowUpRight')}
                            </a>`
                      }
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>

      <!-- CERTIFICATIONS & ACHIEVEMENTS -->
      <section class="section" id="certifications">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-kicker">07 / Credentials</span>
            <h2 class="section-title">Certifications &amp; Hackathons</h2>
            <p class="section-desc">
              Verified diplomas and college innovation events — click any credential to inspect its full details &amp; marksheet breakdown.
            </p>
          </div>

          <div class="certs-grid">
            ${certifications
              .map(
                (cert) => `
                <article class="glass-card cert-card reveal" data-tilt data-tilt-max="6">
                  <div class="cert-header">
                    <div class="card-icon cyan">${icon('award')}</div>
                    <div class="cert-badges">
                      <span class="pill-tag">${escapeHtml(cert.category)}</span>
                      <span class="cert-score-badge">${escapeHtml(cert.badge)}</span>
                    </div>
                  </div>
                  <h3>${escapeHtml(cert.title)}</h3>
                  <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
                  <p class="cert-meta">${escapeHtml(cert.credentialMeta)} · ${escapeHtml(cert.period)}</p>
                  <p class="cert-summary-line"><strong>Result / Scope:</strong> ${escapeHtml(cert.marksSummary)} (Issued: ${escapeHtml(cert.issueDate)})</p>
                  <ul class="cert-details">
                    ${cert.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
                  </ul>
                  <div class="cert-actions">
                    <button type="button" class="btn btn-sm btn-glass cert-open-btn" data-cert-open="${escapeHtml(cert.id)}">
                      ${icon('eye')}
                      <span>View Certificate</span>
                    </button>
                  </div>
                </article>
              `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- CONTACT SECTION (REEL CLOSING CTA) -->
      <section class="section" id="contact">
        <div class="container">
          <div class="glass-card contact-panel reveal">
            <div class="contact-info">
              <span class="section-kicker">08 / Contact</span>
              <h2 class="section-title">Got a project? Let's build it together.</h2>
              <p class="section-desc">
                Open to web development internships, freelance frontend/Node.js projects, hackathon teams, and video editing / content collaborations.
              </p>

              <div class="contact-cards">
                ${
                  whatsappUrl
                    ? `<a href="${escapeHtml(whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="contact-item contact-link-card contact-wa-highlight">
                        <div class="card-icon emerald">${icon('whatsapp')}</div>
                        <div class="contact-item-body">
                          <span class="contact-label">WhatsApp (Fastest Reply)</span>
                          <span class="contact-value">${escapeHtml(contact.whatsapp?.displayNumber || 'wa.me/916200774545')}</span>
                        </div>
                        ${icon('arrowUpRight', 'icon arrow-end')}
                      </a>`
                    : ''
                }

                <div class="contact-item">
                  <div class="card-icon cyan">${icon('mail')}</div>
                  <div class="contact-item-body">
                    <span class="contact-label">Email</span>
                    <a href="mailto:${escapeHtml(contact.email)}" class="contact-value">${escapeHtml(contact.email)}</a>
                  </div>
                  <button type="button" class="btn btn-sm btn-glass copy-email-btn" data-email="${escapeHtml(contact.email)}" aria-label="Copy email address">
                    ${icon('copy')}
                    <span>Copy</span>
                  </button>
                </div>

                <a href="${escapeHtml(contact.github)}" target="_blank" rel="noopener noreferrer" class="contact-item contact-link-card">
                  <div class="card-icon indigo">${icon('github')}</div>
                  <div class="contact-item-body">
                    <span class="contact-label">GitHub</span>
                    <span class="contact-value">github.com/${escapeHtml(contact.githubHandle)}</span>
                  </div>
                  ${icon('arrowUpRight', 'icon arrow-end')}
                </a>

                <a href="${escapeHtml(contact.linkedin)}" target="_blank" rel="noopener noreferrer" class="contact-item contact-link-card">
                  <div class="card-icon cyan">${icon('linkedin')}</div>
                  <div class="contact-item-body">
                    <span class="contact-label">LinkedIn</span>
                    <span class="contact-value">Subhash Kumar</span>
                  </div>
                  ${icon('arrowUpRight', 'icon arrow-end')}
                </a>

                <a href="${escapeHtml(contact.instagram)}" target="_blank" rel="noopener noreferrer" class="contact-item contact-link-card">
                  <div class="card-icon emerald">${icon('instagram')}</div>
                  <div class="contact-item-body">
                    <span class="contact-label">Instagram (Content &amp; Edits)</span>
                    <span class="contact-value">${escapeHtml(contact.instagramHandle)}</span>
                  </div>
                  ${icon('arrowUpRight', 'icon arrow-end')}
                </a>
              </div>
            </div>

            <form class="contact-form" id="contact-form">
              <h3>Send a Quick Message</h3>
              <div class="field">
                <label for="sender-name">Your Name</label>
                <input type="text" id="sender-name" name="name" placeholder="e.g. Rahul Sharma" required />
              </div>
              <div class="field">
                <label for="sender-topic">Topic</label>
                <select id="sender-topic" name="topic">
                  <option value="Web Development / Internship">Web Development / Internship</option>
                  <option value="Video Editing / Content Creation">Video Editing / Content Creation</option>
                  <option value="Hackathon / Tech Collaboration">Hackathon / Tech Collaboration</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>
              <div class="field">
                <label for="sender-message">Message</label>
                <textarea id="sender-message" name="message" rows="4" placeholder="Tell me about your project or opportunity..." required></textarea>
              </div>
              <div class="contact-form-actions">
                <button type="submit" class="btn btn-primary btn-full">
                  ${icon('mail')}
                  <span>Open in Email App</span>
                </button>
                ${
                  whatsappUrl
                    ? `<button type="button" class="btn btn-glass btn-full" id="send-wa-form-btn">
                        ${icon('whatsapp')}
                        <span>Send via WhatsApp</span>
                      </button>`
                    : ''
                }
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer-inner">
        <p>© ${new Date().getFullYear()} <strong>${escapeHtml(profile.name)}</strong> · ${escapeHtml(bcaProgram.college)}</p>
        <p class="footer-note">Modular 3D Portfolio · Pull the cord anytime · Easy updates via <code>src/data/portfolioData.js</code></p>
      </div>
    </footer>

    <div class="cert-modal-backdrop" id="cert-modal" role="dialog" aria-modal="true" aria-labelledby="cert-modal-title" hidden>
      <div class="cert-modal-panel glass-card">
        <div class="cert-modal-top">
          <div class="cert-badges">
            <span class="pill-tag" id="cert-modal-cat"></span>
            <span class="cert-score-badge" id="cert-modal-badge"></span>
          </div>
          <button type="button" class="cert-modal-close" id="cert-modal-close" aria-label="Close certificate preview">
            ${icon('close')}
          </button>
        </div>

        <h3 class="cert-modal-title" id="cert-modal-title"></h3>
        <p class="cert-modal-issuer" id="cert-modal-issuer"></p>
        <p class="cert-modal-meta" id="cert-modal-meta"></p>

        <div class="cert-modal-image-wrap" id="cert-modal-image-wrap" hidden>
          <img alt="" id="cert-modal-image" />
        </div>

        <div class="cert-modal-body" id="cert-modal-body"></div>
      </div>
    </div>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  `;
}
