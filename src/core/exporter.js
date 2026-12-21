export function downloadCSV(filename, metaRows, seriesRows) {
  const rows = [
    ['SAM Physics 3D Lab'],
    ...metaRows,
    [],
    ['t', 'value'],
    ...seriesRows.map(p => [p.time.toFixed(3), p.value.toFixed(3)])
  ];

  const csv = rows
    .map(r => r.map(v => '"' + String(v ?? '').replaceAll('"', '""') + '"').join(','))
    .join('\n');

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
