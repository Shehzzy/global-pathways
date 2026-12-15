/**
 * API layer — the ONLY place components get data from.
 *
 * DEMO MODE (default): when VITE_API_URL is not set, reads come from the
 * sample data in src/data and form submissions are NOT sent anywhere. Form
 * functions resolve with `{ demo: true }` and the UI tells the user clearly.
 *
 * LIVE MODE: set VITE_API_URL (e.g. https://api.example.com) and every call
 * below hits your Express/MERN backend instead. Expected endpoints:
 *
 *   GET  /universities        GET  /programs?country=&degree=&subject=&intake=&budget=
 *   GET  /scholarships        GET  /posts        GET /posts/:slug
 *   POST /consultations       POST /contact      POST /newsletter
 */
import { universities } from '../data/universities';
import { programs } from '../data/programs';
import { scholarships } from '../data/scholarships';
import { posts } from '../data/posts';

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export const isDemoMode = !API_URL;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function http(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = new Error(`Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return res.status === 204 ? null : res.json();
}

const post = (path, data) => http(path, { method: 'POST', body: JSON.stringify(data) });

/* ---------- Reads ---------- */

export async function getUniversities() {
  if (!isDemoMode) return http('/universities');
  await wait(500);
  return universities;
}

/** Filters programs. In live mode the server does the filtering. */
export async function searchPrograms(filters = {}) {
  if (!isDemoMode) return http(`/programs?${new URLSearchParams(filters)}`);
  await wait(650);
  const { country, degree, subject, intake, budget } = filters;
  return programs.filter(
    (p) =>
      (!country || p.country === country) &&
      (!degree || p.degree === degree) &&
      (!subject || p.subject === subject) &&
      (!intake || p.intakes.includes(intake)) &&
      (!budget || p.tuitionUSD <= Number(budget)),
  );
}

export async function getScholarships() {
  if (!isDemoMode) return http('/scholarships');
  await wait(500);
  return scholarships;
}

export async function getPosts() {
  if (!isDemoMode) return http('/posts');
  await wait(500);
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPostBySlug(slug) {
  if (!isDemoMode) return http(`/posts/${encodeURIComponent(slug)}`);
  await wait(350);
  const found = posts.find((p) => p.slug === slug);
  if (!found) {
    const err = new Error('Article not found');
    err.status = 404;
    throw err;
  }
  return found;
}

/* ---------- Writes ---------- */

async function submit(path, data) {
  if (!isDemoMode) {
    const res = await post(path, data);
    return { demo: false, ...res };
  }
  await wait(900);
  if (import.meta.env.DEV) console.info(`[Global Pathways demo] ${path} — not sent:`, data);
  return { demo: true };
}

/** Consultation request. The backend should return { reference } and confirm by email. */
export const requestConsultation = (data) => submit('/consultations', data);
export const sendContactMessage = (data) => submit('/contact', data);
export const subscribeNewsletter = (email) => submit('/newsletter', { email });
