import { useCallback, useEffect, useMemo, useState } from 'react';
import { api, getThemeColors, REPORT_NAMES } from '../api';
import { BarChart, DoughnutChart } from '../components/Charts';
import RichTable from '../components/RichTable';

export default function Reports({ dark, onToast }) {
  const [reportList, setReportList] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState('');
  const [loadingList, setLoadingList] = useState(true);
  const [loadingReport, setLoadingReport] = useState(false);

  const loadReport = useCallback(
    async (index) => {
      setSelectedIndex(index);
      setLoadingReport(true);
      try {
        const data = await api(`/api/report/${index}`);
        setRows(data);
      } catch (err) {
        onToast(err.message, 'err');
      } finally {
        setLoadingReport(false);
      }
    },
    [onToast]
  );

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const list = await api('/api/reports');
        if (!active) return;
        setReportList(list);
        setLoadingList(false);
        await loadReport(0);
      } catch (err) {
        if (active) {
          onToast(err.message, 'err');
          setLoadingList(false);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [loadReport, onToast]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(q)));
  }, [rows, search]);

  const chartConfig = useMemo(() => {
    if (!rows.length) return null;
    const keys = Object.keys(rows[0]);
    const numKey = keys.find((k) => typeof rows[0][k] === 'number' || !Number.isNaN(parseFloat(rows[0][k])));
    const lblKey = keys[0];
    if (!numKey || lblKey === numKey) return null;

    return {
      numKey,
      labels: rows.slice(0, 10).map((r) => String(r[lblKey]).slice(0, 18)),
      values: rows.slice(0, 10).map((r) => parseFloat(r[numKey]) || 0),
    };
  }, [rows]);

  const exportCsv = () => {
    if (!rows.length) return;
    const keys = Object.keys(rows[0]);
    const csv = [keys.join(','), ...rows.map((r) => keys.map((k) => JSON.stringify(r[k] ?? '')).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'report.csv';
    a.click();
    onToast('CSV exported!');
  };

  if (loadingList) {
    return (
      <div className="spinner">
        <div className="spin" /> Loading…
      </div>
    );
  }

  const c = getThemeColors();

  return (
    <>
      <div className="page-header">
        <div>
          <h2>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
            Reports
          </h2>
          <div className="subtitle">Analytical reports across all hostel mess data</div>
        </div>
        <div className="flex-gap">
          <button type="button" className="btn btn-ghost" onClick={exportCsv}>
            ⬇ Export CSV
          </button>
        </div>
      </div>

      <div className="report-bar">
        {reportList.map((title, i) => (
          <button
            key={title}
            type="button"
            className={`report-btn${i === selectedIndex ? ' on' : ''}`}
            onClick={() => loadReport(i)}
          >
            {REPORT_NAMES[i] || title}
          </button>
        ))}

        <div className="search-box">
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

      {!loadingReport && chartConfig && (
        <div className="report-chart-row" key={dark ? 'dark' : 'light'}>
          <div className="card">
            <div className="card-header">
              <h3>
                {REPORT_NAMES[selectedIndex] || reportList[selectedIndex]} — {chartConfig.numKey}
              </h3>
              <span className="badge">Bar</span>
            </div>
            <BarChart
              labels={chartConfig.labels}
              values={chartConfig.values}
              label={chartConfig.numKey}
              color={c.ac}
            />
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Distribution</h3>
              <span className="badge">Doughnut</span>
            </div>
            <DoughnutChart labels={chartConfig.labels} values={chartConfig.values} />
          </div>
        </div>
      )}

      <div className="card">
        {loadingReport ? (
          <div className="spinner">
            <div className="spin" /> Loading…
          </div>
        ) : (
          <RichTable rows={filteredRows} pageSize={15} />
        )}
      </div>
    </>
  );
}
