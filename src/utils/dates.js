// Due dates are stored as "YYYY-MM-DD" strings (what <input type="date"> gives us).
// Adding the time part avoids the timezone shift you get from new Date("2026-12-07").
function parseDate(dateString) {
  return new Date(`${dateString}T00:00:00`);
}

export function formatDue(dueDate) {
  if (!dueDate) return '';
  return parseDate(dueDate).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
  });
}

export function isOverdue(dueDate, done) {
  if (!dueDate || done) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return parseDate(dueDate) < today;
}
