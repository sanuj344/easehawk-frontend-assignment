export const parseCsvText = (text) => {
  const lines = text.trim().split('\n').filter(Boolean);
  if (lines.length === 0) return [];

  const headers = lines[0].split(',').map((h) => h.trim().replace(/^"|"$/g, ''));
  const rows = lines.slice(1).map((line, idx) => {
    const values = line.split(',').map((v) => v.trim().replace(/^"|"$/g, ''));
    const row = { id: idx + 1 };
    headers.forEach((h, i) => (row[h] = values[i] ?? ''));
    return row;
  });

  return rows;
};
