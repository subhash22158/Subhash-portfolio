import { portfolioData } from '../data/portfolioData.js';
import { calculateAcademicStats } from '../utils/academicStats.js';
import { buildWhatsAppUrl } from '../utils/contactLinks.js';
import { renderPortfolio } from './render.js';
import { init3DScene } from './scene3d.js';
import { init3DTiltCards } from './tilt3d.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove('visible');
  }, 2600);
}

function setupPullCordTheme(sceneCtrl, onPull = () => {}) {
  const btn = document.getElementById('pull-cord-btn');
  const track = document.getElementById('cord-track');
  const hint = document.getElementById('cord-hint');
  if (!btn || !track) return;

  let currentTheme = 'light';
  try {
    const saved = window.localStorage.getItem('subhash-theme');
    if (saved === 'dark' || saved === 'light') currentTheme = saved;
  } catch {
    // ignore storage errors
  }

  const applyTheme = (theme) => {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
    if (hint) {
      hint.textContent = theme === 'dark' ? 'Lights on' : 'Pull me';
    }
    sceneCtrl?.setTheme?.(theme);
    try {
      window.localStorage.setItem('subhash-theme', theme);
    } catch {
      // ignore storage errors
    }
  };

  applyTheme(currentTheme);

  const triggerPull = () => {
    btn.classList.remove('is-pulling');
    // Force reflow to restart spring animation
    void btn.offsetWidth;
    btn.classList.add('is-pulling');
    const next = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(next);
    onPull();
    showToast(next === 'dark' ? 'Studio lights on' : 'Studio lights dimmed');
  };

  let startY = 0;
  let dragging = false;
  let dragged = false;

  btn.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragged = false;
    startY = e.clientY;
    btn.setPointerCapture?.(e.pointerId);
  });

  btn.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const delta = Math.max(0, Math.min(44, e.clientY - startY));
    if (delta > 6) dragged = true;
    track.style.transform = `translateY(${delta}px)`;
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    track.style.transform = '';
    if (dragged) {
      triggerPull();
    }
  };

  btn.addEventListener('pointerup', endDrag);
  btn.addEventListener('pointercancel', endDrag);
  btn.addEventListener('click', () => {
    if (!dragged) triggerPull();
    dragged = false;
  });
}

function setupStudioLightsAndAudio() {
  const modes = ['warm', 'cool', 'daylight', 'rgb'];
  const labels = { warm: 'Warm light', cool: 'Cool light', daylight: 'Daylight', rgb: 'RGB light' };
  const selector = document.getElementById('light-mode');
  const audioButton = document.getElementById('audio-toggle');
  if (selector) {
    let mode = 'daylight';
    try { const saved = localStorage.getItem('portfolio-light-mode'); if (modes.includes(saved)) mode = saved; } catch {}
    const apply = (value) => {
      mode = value;
      document.documentElement.dataset.lightMode = value;
      selector.value = value;
      selector.setAttribute('aria-label', `Lighting mode: ${labels[value]}`);
      try { localStorage.setItem('portfolio-light-mode', value); } catch {}
    };
    apply(mode);
    selector.addEventListener('change', () => apply(selector.value));
  }
  if (!audioButton) return () => {};
  let context; let gain; let playing = false; let sequenceTimer;
  const frequencies = [261.63, 329.63, 392, 493.88, 392, 329.63, 293.66, 349.23];
  const startAudio = async () => {
    try {
      if (!context) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) throw new Error('Audio is not supported');
        context = new AudioContext();
        gain = context.createGain(); gain.gain.value = 0;
        gain.connect(context.destination);
        const playNote = (frequency, startAt) => {
          const osc = context.createOscillator(); const env = context.createGain();
          osc.type = 'sine'; osc.frequency.value = frequency;
          env.gain.setValueAtTime(0.0001, startAt); env.gain.exponentialRampToValueAtTime(0.18, startAt + 0.08);
          env.gain.exponentialRampToValueAtTime(0.0001, startAt + 1.8);
          osc.connect(env); env.connect(gain); osc.start(startAt); osc.stop(startAt + 1.9);
        };
        let step = 0;
        sequenceTimer = window.setInterval(() => {
          if (!playing || context.state !== 'running') return;
          const now = context.currentTime;
          playNote(frequencies[step % frequencies.length], now);
          if (step % 4 === 0) playNote(frequencies[step % frequencies.length] / 2, now);
          step += 1;
        }, 900);
      }
      await context.resume();
      playing = true;
      gain.gain.setTargetAtTime(0.12, context.currentTime, 0.35);
      audioButton.setAttribute('aria-pressed', 'true');
      audioButton.textContent = '♫ Sound on';
      audioButton.setAttribute('aria-label', 'Mute ambient audio');
    } catch {
      // Autoplay is commonly blocked until a visitor interacts with the page.
    }
  };
  const muteAudio = () => {
    if (!context || !playing) { startAudio(); return; }
    playing = false;
    gain.gain.setTargetAtTime(0, context.currentTime, 0.2);
    audioButton.setAttribute('aria-pressed', 'false');
    audioButton.textContent = '♫ Sound off';
    audioButton.setAttribute('aria-label', 'Play soft ambient audio');
  };
  audioButton.addEventListener('click', muteAudio);
  // Try ambient playback when the site opens; browsers may defer it until interaction.
  startAudio();
  return startAudio;
}

function setupRoleRotator(roles) {
  const el = document.getElementById('role-rotator');
  if (!el || !Array.isArray(roles) || roles.length <= 1) return;

  let index = 0;
  window.setInterval(() => {
    el.classList.add('fade-out');
    window.setTimeout(() => {
      index = (index + 1) % roles.length;
      el.textContent = roles[index];
      el.classList.remove('fade-out');
    }, 220);
  }, 2600);
}

function setupWorkshopDoors() {
  const doors = document.querySelectorAll('.door-card[data-door-target]');
  const panels = document.querySelectorAll('.workshop-panel');
  if (!doors.length) return;

  doors.forEach((door) => {
    door.addEventListener('click', () => {
      const targetId = door.dataset.doorTarget;

      doors.forEach((d) => {
        const active = d === door;
        d.classList.toggle('is-open', active);
        d.setAttribute('aria-selected', String(active));
      });

      panels.forEach((panel) => {
        const match = panel.id === `ws-${targetId}`;
        panel.classList.toggle('active', match);
        panel.hidden = !match;
      });
    });
  });
}

function setupTimelineYearSync() {
  const yearDisplay = document.getElementById('timeline-year');
  const groups = document.querySelectorAll('.timeline-year-block[data-year-group]');
  if (!yearDisplay || !groups.length || !('IntersectionObserver' in window)) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const yr = entry.target.dataset.yearGroup;
          if (yr && yearDisplay.textContent.trim() !== yr) {
            yearDisplay.classList.add('year-flip');
            yearDisplay.textContent = yr;
            window.setTimeout(() => yearDisplay.classList.remove('year-flip'), 240);
          }
        }
      });
    },
    { rootMargin: '-35% 0px -45% 0px' }
  );

  groups.forEach((g) => obs.observe(g));
}

function setupSemesterTabs() {
  const tabs = document.querySelectorAll('.sem-tab[data-sem-target]');
  const panels = document.querySelectorAll('.sem-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.semTarget;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      panels.forEach((panel) => {
        const match = panel.id === `panel-${targetId}`;
        panel.classList.toggle('active', match);
        panel.hidden = !match;
      });
    });
  });
}

function setupFilterGroup(buttonSelector, cardSelector, dataAttr) {
  const buttons = document.querySelectorAll(buttonSelector);
  const cards = document.querySelectorAll(cardSelector);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterValue = btn.dataset[dataAttr];

      buttons.forEach((b) => b.classList.toggle('active', b === btn));

      cards.forEach((card) => {
        const cardCat = card.dataset[dataAttr.replace('Filter', 'Cat')];
        const show = filterValue === 'all' || cardCat === filterValue;
        card.hidden = !show;
      });
    });
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.hidden = expanded;
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
    });
  });
}

function setupCopyEmail() {
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });
}

function setupContactForm(email, whatsappConfig) {
  const form = document.getElementById('contact-form');
  const waBtn = document.getElementById('send-wa-form-btn');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const topic = String(formData.get('topic') || 'Portfolio Inquiry').trim();
    const message = String(formData.get('message') || '').trim();

    const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name}`);
    const body = encodeURIComponent(`Hi Subhash,\n\n${message}\n\nRegards,\n${name}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    showToast('Opening your email client...');
  });

  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const topic = String(formData.get('topic') || 'Collaboration').trim();
      const message = String(formData.get('message') || '').trim();
      const fullMsg = message
        ? `Hi Subhash! I'm ${name || 'a visitor'} (${topic}).\n\n${message}`
        : `Hi Subhash! I'd like to discuss ${topic} with you.`;
      const waUrl = buildWhatsAppUrl(whatsappConfig, fullMsg);
      if (waUrl) {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }
}

function setupCertificateModal(certifications) {
  const modal = document.getElementById('cert-modal');
  const closeBtn = document.getElementById('cert-modal-close');
  const titleEl = document.getElementById('cert-modal-title');
  const catEl = document.getElementById('cert-modal-cat');
  const badgeEl = document.getElementById('cert-modal-badge');
  const issuerEl = document.getElementById('cert-modal-issuer');
  const metaEl = document.getElementById('cert-modal-meta');
  const imgWrap = document.getElementById('cert-modal-image-wrap');
  const imgEl = document.getElementById('cert-modal-image');
  const bodyEl = document.getElementById('cert-modal-body');

  if (!modal || !Array.isArray(certifications)) return;

  let lastTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  const openModal = (cert, trigger) => {
    lastTrigger = trigger || null;
    catEl.textContent = cert.category || '';
    badgeEl.textContent = cert.badge || '';
    titleEl.textContent = cert.title || '';
    issuerEl.textContent = cert.issuer || '';
    metaEl.textContent = [
      cert.credentialMeta,
      cert.regNo ? `ID: ${cert.regNo}` : '',
      cert.period,
      cert.issueDate ? `Issued ${cert.issueDate}` : '',
    ]
      .filter(Boolean)
      .join(' · ');

    if (cert.image) {
      imgEl.src = cert.image;
      imgEl.alt = `${cert.title} certificate`;
      imgWrap.hidden = false;
    } else {
      imgEl.removeAttribute('src');
      imgEl.alt = '';
      imgWrap.hidden = true;
    }

    if (Array.isArray(cert.modules) && cert.modules.length > 0) {
      bodyEl.innerHTML = `
        <div class="cert-table-wrap">
          <table class="cert-marks-table">
            <thead>
              <tr>
                <th>Module / Paper</th>
                <th>Full Marks</th>
                <th>Obtained</th>
              </tr>
            </thead>
            <tbody>
              ${cert.modules
                .map(
                  (m) => `
                  <tr>
                    <td>${escapeHtml(m.name)}</td>
                    <td>${escapeHtml(m.max)}</td>
                    <td><strong>${escapeHtml(m.obtained)}</strong></td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
          <p class="cert-modal-total">Total Result: <strong>${escapeHtml(cert.marksSummary)}</strong> (${escapeHtml(cert.badge)})</p>
        </div>
      `;
    } else {
      bodyEl.innerHTML = `
        <div class="cert-modal-notes">
          <p class="cert-modal-total"><strong>Overview:</strong> ${escapeHtml(cert.marksSummary)}</p>
          <ul class="cert-details">
            ${(cert.details || []).map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  document.querySelectorAll('[data-cert-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const certId = btn.dataset.certOpen;
      const cert = certifications.find((c) => c.id === certId);
      if (cert) openModal(cert, btn);
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;

    // Keep keyboard focus inside the open dialog
    const focusable = modal.querySelectorAll(
      'button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    } else if (!modal.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  });
}

function setupScrollRevealAndSpy() {
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((lnk) => {
              lnk.classList.toggle('active', lnk.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((sec) => spyObs.observe(sec));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }
}

function bootstrap() {
  const app = document.getElementById('app');
  if (!app) return;

  const academicStats = calculateAcademicStats(portfolioData.bcaProgram);
  app.innerHTML = renderPortfolio(portfolioData, academicStats);

  const canvas = document.getElementById('bg-canvas');
  const sceneCtrl = init3DScene(canvas, 'light');
  const startAudio = setupStudioLightsAndAudio();
  setupPullCordTheme(sceneCtrl, () => {
    const selector = document.getElementById('light-mode');
    if (selector) {
      const modes = ['warm', 'cool', 'daylight', 'rgb'];
      selector.value = modes[(modes.indexOf(selector.value) + 1) % modes.length];
      selector.dispatchEvent(new Event('change', { bubbles: true }));
    }
    startAudio();
  });
  init3DTiltCards();

  setupRoleRotator(portfolioData.profile.roles);
  setupWorkshopDoors();
  setupTimelineYearSync();
  setupSemesterTabs();
  setupFilterGroup('[data-skill-filter]', '[data-skill-cat]', 'skillFilter');
  setupFilterGroup('[data-project-filter]', '[data-project-cat]', 'projectFilter');
  setupMobileMenu();
  setupCopyEmail();
  setupContactForm(portfolioData.contact.email, portfolioData.contact.whatsapp);
  setupCertificateModal(portfolioData.certifications);
  setupScrollRevealAndSpy();
}

bootstrap();
