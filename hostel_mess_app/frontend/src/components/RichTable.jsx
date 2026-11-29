import { useMemo, useState } from 'react';

export default function RichTable({ rows, pageSize = 20, highlightMaxKey, onDelete, onError }) {
  const [page, setPage] = useState(0);
  const [sortCol, setSortCol] = useState(null);
  const [asc, setAsc] = useState(true);

  const sortedRows = useMemo(() => {
    if (!rows.length || sortCol === null) return rows;
    return [...rows].sort((a, b) => {
      const av = String(a[sortCol] ?? '').trim();
      const bv = String(b[sortCol] ?? '').trim();
      const n = parseFloat(av) - parseFloat(bv);
      const cmp = Number.isNaN(n) ? av.localeCompare(bv) : n;
      return asc ? cmp : -cmp;
    });
  }, [rows, sortCol, asc]);

  const maxHighlightValue = useMemo(() => {
    if (!highlightMaxKey || !rows.length) return null;
    const nums = rows.map((r) => Number(r[highlightMaxKey])).filter((n) => !Number.isNaN(n));
    return nums.length ? Math.max(...nums) : null;
  }, [rows, highlightMaxKey]);

  if (!rows.length) {
    return (
      <div className="empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        No data found
      </div>
    );
  }

  const keys = Object.keys(rows[0]);
  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const slice = sortedRows.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const handleSort = (key) => {
    if (sortCol === key) {
      setAsc((prev) => !prev);
    } else {
      setSortCol(key);
      setAsc(true);
    }
    setPage(0);
  };

  const handleDelete = async (row) => {
    if (!window.confirm('Delete this row?')) return;
    try {
      await onDelete(row);
    } catch (err) {
      if (onError) onError(err.message);
    }
  };

  const renderCell = (key, value) => {
    if (key === 'AttendanceStatus') {
      return (
        <span className={`badge-pill ${value === 'Present' ? 'pill-green' : 'pill-red'}`}>
          {value}
        </span>
      );
    }
    if (key === 'Rating') {
      const n = Math.round(Number(value) || 0);
      return '★'.repeat(n) + '☆'.repeat(Math.max(0, 5 - n));
    }
    if (highlightMaxKey && key === highlightMaxKey && maxHighlightValue !== null && Number(value) === maxHighlightValue) {
      return <span className="waste-alert-val">{value}</span>;
    }
    return value ?? '';
  };

  return (
    <>
      <div className="tbl-wrap">
        <table>
          <thead>
            <tr>
              {keys.map((k) => {
                const isSorted = sortCol === k;
                const cls = isSorted ? (asc ? 'asc' : 'desc') : '';
                const ico = isSorted ? (asc ? '▲' : '▼') : '⇅';
                return (
                  <th key={k} className={cls} onClick={() => handleSort(k)}>
                    {k}
                    <span className="sort-ico">{ico}</span>
                  </th>
                );
              })}
              {onDelete && <th />}
            </tr>
          </thead>
          <tbody>
            {slice.map((row, idx) => (
              <tr key={idx}>
                {keys.map((k) => (
                  <td key={k} title={k === 'Rating' ? String(row[k] ?? '') : undefined}>
                    {renderCell(k, row[k])}
                  </td>
                ))}
                {onDelete && (
                  <td>
                    <button
                      type="button"
                      className="del-row"
                      onClick={() => handleDelete(row)}
                    >
                      ✕ Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <span className="pag-info">
          Showing {safePage * pageSize + 1}–{Math.min((safePage + 1) * pageSize, sortedRows.length)} of{' '}
          {sortedRows.length}
        </span>
        <button
          type="button"
          className="pag-btn"
          disabled={safePage === 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
        >
          ‹ Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            type="button"
            className={`pag-btn${i === safePage ? ' on' : ''}`}
            onClick={() => setPage(i)}
          >
            {i + 1}
          </button>
        ))}
        <button
          type="button"
          className="pag-btn"
          disabled={safePage >= totalPages - 1}
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
        >
          Next ›
        </button>
      </div>
    </>
  );
}
