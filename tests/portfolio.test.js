import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { portfolioData } from '../src/data/portfolioData.js';
import { calculateAcademicStats } from '../src/utils/academicStats.js';
import { buildWhatsAppUrl } from '../src/utils/contactLinks.js';
import { renderPortfolio } from '../src/scripts/render.js';

test('calculateAcademicStats computes accurate BCA CGPA and progress for 2 semesters', () => {
  const stats = calculateAcademicStats(portfolioData.bcaProgram);

  assert.equal(stats.completedSemesters, 2);
  assert.equal(stats.totalSemesters, 6);
  assert.equal(stats.progressPercent, 33);
  assert.equal(stats.totalCredits, 40);
  assert.equal(stats.totalCreditPoints, 308);
  assert.equal(stats.cgpa, '7.70');
  assert.equal(stats.latestSgpa, '8.29');
  assert.equal(stats.sgpaDelta, 1.24);
  assert.equal(stats.totalMarksObtained, 690);
  assert.equal(stats.totalMaxMarks, 1000);
  assert.equal(stats.overallPercentage, '69.0');
});

test('calculateAcademicStats updates dynamically when a future semester is added', () => {
  const extendedProgram = {
    ...portfolioData.bcaProgram,
    semesters: [
      ...portfolioData.bcaProgram.semesters,
      {
        id: 'sem-3',
        semesterNumber: 3,
        label: 'Semester 3',
        examSession: 'DEC 2026',
        publishedDate: 'Feb 2027',
        sgpa: 9.0,
        credits: 20,
        creditPoints: 180,
        marksObtained: 410,
        maxMarks: 500,
        status: 'PASS',
        subjects: [{ name: 'DBMS', grade: 'A+', marks: '68/75' }],
      },
    ],
  };

  const stats = calculateAcademicStats(extendedProgram);
  assert.equal(stats.completedSemesters, 3);
  assert.equal(stats.progressPercent, 50);
  assert.equal(stats.totalCredits, 60);
  assert.equal(stats.cgpa, '8.13');
  assert.equal(stats.latestSgpa, '9.00');
});

test('portfolioData has complete profile, contact links, and local static assets', () => {
  assert.equal(portfolioData.profile.name, 'Subhash Kumar');
  assert.match(portfolioData.contact.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.ok(portfolioData.contact.github.startsWith('https://github.com/'));
  assert.ok(portfolioData.skills.categories.length >= 3);
  assert.ok(portfolioData.certifications.length >= 2);
  assert.ok(portfolioData.projects.length >= 3);

  const avatarRelPath = portfolioData.profile.avatar.replace(/^\.\//, '');
  const avatarAbsPath = path.resolve(process.cwd(), avatarRelPath);
  assert.equal(fs.existsSync(avatarAbsPath), true, `Missing avatar at ${avatarAbsPath}`);

  const threeModule = path.resolve(process.cwd(), 'src/vendor/three.module.min.js');
  const threeCore = path.resolve(process.cwd(), 'src/vendor/three.core.min.js');
  assert.equal(fs.existsSync(threeModule), true, 'Missing vendored three.module.min.js');
  assert.equal(fs.existsSync(threeCore), true, 'Missing vendored three.core.min.js');
});

test('renderPortfolio outputs expected content and escapes untrusted HTML', () => {
  const stats = calculateAcademicStats(portfolioData.bcaProgram);
  const html = renderPortfolio(portfolioData, stats);

  assert.match(html, /Subhash/);
  assert.match(html, /DPG Degree College, Gurugram/);
  assert.match(html, /7\.70/);
  assert.match(html, /8\.29/);
  assert.match(html, /ADCA/);
  assert.match(html, /SPARKATHON/);
  assert.match(html, /id="pull-cord-btn"/);
  assert.match(html, /id="light-mode"/);
  assert.match(html, /value="warm"/);
  assert.match(html, /value="cool"/);
  assert.match(html, /value="daylight"/);
  assert.match(html, /value="rgb"/);
  assert.match(html, /id="audio-toggle"/);
  for (const id of ['kharchsetu', 'scamshieldai', 'airfarex']) assert.ok(portfolioData.projects.some((project) => project.id === id));
  assert.match(html, /id="workshops"/);
  assert.match(html, /data-door-target="web-workshop"/);
  assert.match(html, /id="journey"/);
  assert.match(html, /id="timeline-year"/);
  assert.match(html, /id="services"/);
  assert.match(html, /Web Development &amp; 3D UI/);
  assert.match(html, /data-cert-open="adca-2024"/);
  assert.match(html, /id="cert-modal"/);
  assert.match(html, /https:\/\/wa\.me\/916200774545/);

  const xssData = structuredClone(portfolioData);
  xssData.profile.name = '<script>alert("xss")</script>';
  const safeHtml = renderPortfolio(xssData, stats);
  assert.equal(safeHtml.includes('<script>alert("xss")</script>'), false);
  assert.equal(safeHtml.includes('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'), true);
});

test('buildWhatsAppUrl generates clean wa.me link only when valid number is configured', () => {
  assert.equal(buildWhatsAppUrl({ number: '' }), '');
  assert.equal(buildWhatsAppUrl({ number: '12345' }), '');

  const url = buildWhatsAppUrl({
    number: '+91 98765-43210',
    defaultMessage: 'Hello Subhash!',
  });
  assert.equal(url, 'https://wa.me/919876543210?text=Hello%20Subhash!');

  const dataWithWa = structuredClone(portfolioData);
  dataWithWa.contact.whatsapp.number = '919876543210';
  const stats = calculateAcademicStats(dataWithWa.bcaProgram);
  const htmlWithWa = renderPortfolio(dataWithWa, stats);
  assert.match(htmlWithWa, /https:\/\/wa\.me\/919876543210/);
});

test('certificate modal markup has no empty image src and every cert button maps to data', () => {
  const stats = calculateAcademicStats(portfolioData.bcaProgram);
  const html = renderPortfolio(portfolioData, stats);

  assert.equal(/src=""/.test(html), false, 'no <img src=""> allowed (causes a bogus request)');

  const ids = new Set(portfolioData.certifications.map((c) => c.id));
  const openers = [...html.matchAll(/data-cert-open="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(openers.length > 0);
  for (const id of openers) {
    assert.ok(ids.has(id), `data-cert-open="${id}" has no matching certification`);
  }
});

test('timeline groups render in descending year order and every group has items', () => {
  const stats = calculateAcademicStats(portfolioData.bcaProgram);
  const html = renderPortfolio(portfolioData, stats);
  const years = [...html.matchAll(/data-year-group="(\d{4})"/g)].map((m) => Number(m[1]));

  assert.ok(years.length >= 2);
  assert.deepEqual(years, [...years].sort((a, b) => b - a));
});

test('index.html applies saved theme before paint and declares a favicon', () => {
  const html = fs.readFileSync(path.resolve('index.html'), 'utf8');
  assert.match(html, /subhash-theme/);
  assert.match(html, /rel="icon"/);
});

test('studio controls expose four light modes and audio mute, with a mobile layout breakpoint', () => {
  const html = renderPortfolio(portfolioData, calculateAcademicStats(portfolioData.bcaProgram));
  const css = fs.readFileSync(path.resolve('src/styles/main.css'), 'utf8');
  for (const mode of ['warm', 'cool', 'daylight', 'rgb']) assert.match(html, new RegExp(`value="${mode}"`));
  assert.match(html, /id="audio-toggle"/);
  assert.match(css, /@media\s*\(max-width:\s*600px\)/);
  assert.match(css, /@media\s*\(max-width:\s*1100px\)/);
  assert.match(css, /\.nav-toggle\s*\{\s*display:\s*inline-flex/s);
  assert.match(css, /\[data-light-mode='rgb'\]/);
});
