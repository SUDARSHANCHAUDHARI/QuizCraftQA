/**
 * Quotes one CSV cell. Text that starts with = + - @ tab or CR gets a leading
 * apostrophe so spreadsheet apps do not run PDF-derived text as a formula.
 * @param {unknown} value
 * @returns {string}
 */
export function toCsvCell(value) {
  let text = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}
