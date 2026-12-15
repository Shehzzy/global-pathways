const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts 0300 1234567, +92 300 1234567, +44 20 7946 0958
const PHONE_RE = /^\+?[0-9][0-9\s-]{8,16}[0-9]$/;

export const isEmail = (v) => EMAIL_RE.test(v.trim());
export const isPhone = (v) => PHONE_RE.test(v.trim());

/** Today's date as YYYY-MM-DD in local time. */
export function todayLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function nameError(v) {
  if (!v.trim()) return 'Please enter your full name.';
  if (v.trim().length < 2) return 'Name must be at least 2 characters.';
  return null;
}
function emailError(v) {
  if (!v.trim()) return 'Please enter your email address.';
  if (!isEmail(v)) return 'Please enter a valid email address.';
  return null;
}
function phoneError(v, required = true) {
  if (!v.trim()) return required ? 'Please enter your phone number.' : null;
  if (!isPhone(v)) return 'Please enter a valid phone number, e.g. +92 300 1234567.';
  return null;
}

export function validateConsultation(v) {
  const e = {};
  const checks = {
    fullName: nameError(v.fullName),
    email: emailError(v.email),
    phone: phoneError(v.phone),
    destination: v.destination ? null : 'Please choose a preferred destination.',
    educationLevel: v.educationLevel ? null : 'Please select your current education level.',
    degree: v.degree ? null : 'Please select your intended degree.',
    intake: v.intake ? null : 'Please select a preferred intake.',
    date: !v.date ? 'Please choose a preferred consultation date.' : v.date < todayLocal() ? 'Please choose today or a future date.' : null,
    message: v.message.length > 1000 ? 'Message must be 1,000 characters or fewer.' : null,
  };
  Object.entries(checks).forEach(([k, msg]) => msg && (e[k] = msg));
  return e;
}

export function validateContact(v) {
  const e = {};
  const checks = {
    name: nameError(v.name),
    email: emailError(v.email),
    phone: phoneError(v.phone, false),
    subject: v.subject.trim() ? null : 'Please enter a subject.',
    message: !v.message.trim() ? 'Please enter your message.' : v.message.trim().length < 10 ? 'Message must be at least 10 characters.' : null,
  };
  Object.entries(checks).forEach(([k, msg]) => msg && (e[k] = msg));
  return e;
}

export function validateNewsletter(v) {
  const msg = emailError(v.email);
  return msg ? { email: msg } : {};
}
