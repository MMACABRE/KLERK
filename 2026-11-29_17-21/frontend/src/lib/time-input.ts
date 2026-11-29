const DIGITS = '۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩';

/** Normalize user edits in an HH:MM input. Existing colon forms are kept as typed. */
export function formatTimeInput(value: string, deleting = false): string {
  const ascii = Array.from(value, (char) => {
    const index = DIGITS.indexOf(char);
    if (index < 10) return index < 0 ? char : String(index);
    return String(index - 10);
  }).join('');
  const clean = ascii.replace(/[^0-9:]/g, '').slice(0, 5);
  if (deleting && clean.endsWith(':')) return clean.slice(0, -1);
  if (clean.includes(':')) return clean;
  const digits = clean.slice(0, 4);
  if (digits.length < 2 || (deleting && digits.length === 2)) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2)}`.slice(0, 5);
}
