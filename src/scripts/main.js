import { portfolioData } from '../data/portfolioData.js';
import { calculateAcademicStats } from '../utils/academicStats.js';
import { renderPortfolio } from './render.js';
import { init3DScene } from './scene3d.js';
import { init3DTiltCards } from './tilt3d.js';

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
  }, 2800);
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

function setupContactForm(email) {
  const form = document.getElementById('contact-form');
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
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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
      imgEl.src = '';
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
    if (e.key === 'Escape' && !modal.hidden) closeModal();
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
  init3DScene(canvas);
  init3DTiltCards();

  setupRoleRotator(portfolioData.profile.roles);
  setupSemesterTabs();
  setupFilterGroup('[data-skill-filter]', '[data-skill-cat]', 'skillFilter');
  setupFilterGroup('[data-project-filter]', '[data-project-cat]', 'projectFilter');
  setupMobileMenu();
  setupCopyEmail();
  setupContactForm(portfolioData.contact.email);
  setupCertificateModal(portfolioData.certifications);
  setupScrollRevealAndSpy();
}

bootstrap();
