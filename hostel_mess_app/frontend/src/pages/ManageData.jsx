import { useCallback, useEffect, useMemo, useState } from 'react';
import { api, JSON_HEADERS, TABLES } from '../api';
import RichTable from '../components/RichTable';

function parseEnumOptions(columnType) {
  return [...String(columnType || '').matchAll(/'([^']*)'/g)].map((m) => m[1]);
}

export default function ManageData({ onToast }) {
  const [table, setTable] = useState('Student');
  const [schema, setSchema] = useState([]);
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState('');
  const [formValues, setFormValues] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadTable = useCallback(
    async (targetTable) => {
      setLoading(true);
      setFormError('');
      try {
        const [schm, data] = await Promise.all([
          api(`/api/schema/${targetTable}`),
          api(`/api/table/${targetTable}`),
        ]);
        setSchema(schm);
        setRows(data);
        const defaults = {};
        for (const col of schm) {
          if (col.type === 'enum') {
            defaults[col.name] = parseEnumOptions(col.ct)[0] ?? '';
          } else {
            defaults[col.name] = '';
          }
        }
        setFormValues(defaults);
      } catch (err) {
        onToast(err.message, 'err');
      } finally {
        setLoading(false);
      }
    },
    [onToast]
  );

  useEffect(() => {
    loadTable(table);
  }, [table, loadTable]);

  const primaryKeys = useMemo(() => schema.filter((c) => c.k === 'PRI').map((c) => c.name), [schema]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(q)));
  }, [rows, search]);

  const handleDelete = async (row) => {
    const pkData = Object.fromEntries(primaryKeys.map((p) => [p, row[p]]));
    await api(`/api/table/${table}`, {
      method: 'DELETE',
      headers: JSON_HEADERS,
      body: JSON.stringify(pkData),
    });
    onToast('Row deleted');
    await loadTable(table);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await api(`/api/table/${table}`, {
        method: 'POST',
        headers: JSON_HEADERS,
        body: JSON.stringify(formValues),
      });
      onToast(`Row added to ${table}`);
      await loadTable(table);
    } catch (err) {
      setFormError(err.message);
      onToast(err.message, 'err');
    }
  };

  const handleReset = () => {
    const defaults = {};
    for (const col of schema) {
      defaults[col.name] = col.type === 'enum' ? parseEnumOptions(col.ct)[0] ?? '' : '';
    }
    setFormValues(defaults);
    setFormError('');
  };

  if (loading) {
    return (
      <div className="spinner">
        <div className="spin" /> Loading…
      </div>
    );
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h2>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Manage Data
          </h2>
          <div className="subtitle">View, add, and delete records across all tables</div>
        </div>
      </div>

      <div className="manage-top">
        <select
          className="table-select"
          value={table}
          onChange={(e) => {
            setSearch('');
            setTable(e.target.value);
          }}
        >
          {TABLES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <span className="kpi-sub" style={{ color: 'var(--mut)' }}>
          {rows.length} row{rows.length !== 1 ? 's' : ''} · {schema.length} col{schema.length !== 1 ? 's' : ''}
        </span>

        <div className="search-box" style={{ marginLeft: 'auto' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Filter rows…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="card section-gap">
        <RichTable
          rows={filteredRows}
          pageSize={15}
          onDelete={handleDelete}
          onError={(msg) => onToast(msg, 'err')}
        />
      </div>

      <div className="add-form">
        <h4>
          ➕ Add new row to <strong>{table}</strong>
        </h4>
        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="form-fields">
            {schema.map((col) => {
              const label = `${col.name}${col.k === 'PRI' ? ' ★' : ''}`;
              if (col.type === 'enum') {
                const opts = parseEnumOptions(col.ct);
                return (
                  <label key={col.name} className="fl">
                    <span>{label}</span>
                    <select
                      value={formValues[col.name] ?? ''}
                      onChange={(e) => setFormValues((prev) => ({ ...prev, [col.name]: e.target.value }))}
                    >
                      {opts.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                );
              }

              const inputType =
                col.type === 'date' ? 'date' : /int|decimal/.test(col.type) ? 'number' : 'text';

              return (
                <label key={col.name} className="fl">
                  <span>{label}</span>
                  <input
                    type={inputType}
                    step="any"
                    placeholder={col.type}
                    value={formValues[col.name] ?? ''}
                    onChange={(e) => setFormValues((prev) => ({ ...prev, [col.name]: e.target.value }))}
                  />
                </label>
              );
            })}
          </div>

          <div style={{ marginTop: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
            <button type="submit" className="btn">
              Add Row
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleReset}>
              Clear
            </button>
            {formError && <span style={{ color: 'var(--red)', fontSize: 13 }}>{formError}</span>}
          </div>
        </form>
      </div>
    </>
  );
}
