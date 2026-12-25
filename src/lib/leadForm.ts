// Shared checks for every lead form, so a typo or junk ("abc", "123") never
// reaches the thank-you page and never counts as a Google Ads conversion.
const digits = (v: string) => v.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
// A US number: 10 digits, and area code and exchange can't start with 0 or 1.
export const validPhone = (v: string) => /^[2-9]\d{2}[2-9]\d{6}$/.test(digits(v));

/** Checks the given fields in order; shows the browser message on the first bad one. */
export function checkFields(fields: Iterable<HTMLInputElement>): boolean {
  for (const el of fields) {
    if (!el.dataset.checked) {
      el.dataset.checked = '1';
      el.addEventListener('input', () => { el.setCustomValidity(''); el.removeAttribute('aria-invalid'); });
    }
    const v = el.value.trim();
    let msg = '';
    if (el.name === 'phone' && v && !validPhone(v)) msg = 'Please enter a 10-digit phone number, like (929) 555-0123.';
    else if (el.required && el.type !== 'radio' && el.tagName === 'INPUT' && !v) msg = 'Please fill in this field.';
    el.setCustomValidity(msg);
    if (!el.checkValidity()) { el.setAttribute('aria-invalid', 'true'); el.reportValidity(); return false; }
  }
  return true;
}

// The number to show if sending fails: ad landing pages use their own tracking
// number, so read it from the page instead of hard-coding one.
export function pagePhone(): string {
  const href = document.querySelector<HTMLAnchorElement>('a[href^="tel:"]')?.getAttribute('href') || '';
  const d = digits(href);
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : '(929) 370-1552';
}
export const sendFailed = () => `Sorry, that didn’t go through. Please call ${pagePhone()} and we’ll help right away.`;
