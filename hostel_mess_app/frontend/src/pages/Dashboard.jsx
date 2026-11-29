import { useCallback, useEffect, useState } from 'react';
import { api, getThemeColors } from '../api';
import { BarChart, DoughnutChart, LineChart } from '../components/Charts';
import RichTable from '../components/RichTable';

function AnimatedNumber({ value, suffix = '' }) {
  const target = Number(value) || 0;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (target === 0) {
      setDisplay(0);
      return;
    }
    let current = 0;
    const duration = 900;
    const step = 16;
    const increment = target / (duration / step);

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setDisplay(target);
        clearInterval(timer);
      } else {
        setDisplay(Number.isInteger(target) ? Math.floor(current) : Number(current.toFixed(1)));
      }
    }, step);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <>
      {display}
      {suffix}
    </>
  );
}

export default function Dashboard({ dark, onToast }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api('/api/dashboard');
      setData(res);
    } catch (err) {
      onToast(err.message, 'err');
    } finally {
      setLoading(false);
    }
  }, [onToast]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading || !data) {
    return (
      <div className="spinner">
        <div className="spin" /> Loading…
      </div>
    );
  }

  const s = data.stats;
  const c = getThemeColors();
  const wasteLabels = data.waste.map((r) => r.DishName);
  const wasteValues = data.waste.map((r) => Number(r.TotalWaste));
  const ratingLabels = data.ratings.map((r) => r.Meal);
  const ratingValues = data.ratings.map((r) => Number(r.AvgRating));
  const top5 = data.waste.slice(0, 5);

  return (
    <>
      <div className="page-header">
        <div>
          <h2>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
            Dashboard
          </h2>
          <div className="subtitle">Live overview of your hostel mess operations</div>
        </div>
        <button type="button" className="btn btn-ghost" onClick={load}>
          ↻ Refresh
        </button>
      </div>

      <div className="kpi-grid">
        <div className="kpi">
          <div className="kpi-icon" style={{ '--kpi-icon-color': c.ac }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <small>Total Students</small>
          <strong>
            <AnimatedNumber value={s.students} />
          </strong>
          <div className="kpi-sub">Registered residents</div>
        </div>

        <div className="kpi">
          <div className="kpi-icon" style={{ '--kpi-icon-color': c.ac }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 2h18" />
              <rect x="3" y="6" width="18" height="16" rx="2" />
              <path d="M16 10c0 2.2-4 6-4 6s-4-3.8-4-6a4 4 0 0 1 8 0z" />
            </svg>
          </div>
          <small>Total Meals</small>
          <strong>
            <AnimatedNumber value={s.meals} />
          </strong>
          <div className="kpi-sub">Meals served</div>
        </div>

        <div className="kpi">
          <div className="kpi-icon" style={{ '--kpi-icon-color': c.green }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <small>Attendance</small>
          <strong>
            <AnimatedNumber value={s.attendance_pct} suffix="%" />
          </strong>
          <div className="kpi-sub">Overall attendance rate</div>
        </div>

        <div className="kpi">
          <div className="kpi-icon" style={{ '--kpi-icon-color': c.orange }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <small>Avg Rating</small>
          <strong>
            <AnimatedNumber value={s.avg_rating} />
          </strong>
          <div className="kpi-sub">Out of 5 stars</div>
        </div>

        <div className="kpi kpi-alert">
          <div className="kpi-icon" style={{ '--kpi-icon-color': c.red }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
          </div>
          <small>Food Waste</small>
          <strong>
            <AnimatedNumber value={s.waste_kg} suffix=" kg" />
          </strong>
          <div className="kpi-sub">Total waste recorded</div>
        </div>
      </div>

      <div className="chart-grid" key={dark ? 'dark' : 'light'}>
        <div className="card">
          <div className="card-header">
            <h3>Waste per Dish (kg)</h3>
            <span className="badge">Bar</span>
          </div>
          <BarChart labels={wasteLabels} values={wasteValues} label="Waste (kg)" color={c.red} highlightMax />
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Average Rating per Meal</h3>
            <span className="badge">Line</span>
          </div>
          <LineChart labels={ratingLabels} values={ratingValues} label="Avg Rating" color={c.ac} />
        </div>
      </div>

      <div className="chart-grid" key={`bottom-${dark ? 'dark' : 'light'}`}>
        <div className="card">
          <div className="card-header">
            <h3>Waste Distribution</h3>
            <span className="badge">Doughnut</span>
          </div>
          <DoughnutChart
            labels={top5.map((r) => r.DishName)}
            values={top5.map((r) => Number(r.TotalWaste))}
          />
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Top 5 Most Wasted Dishes</h3>
            <span className="badge">Table</span>
          </div>
          <RichTable rows={top5} pageSize={5} highlightMaxKey="TotalWaste" />
        </div>
      </div>
    </>
  );
}
