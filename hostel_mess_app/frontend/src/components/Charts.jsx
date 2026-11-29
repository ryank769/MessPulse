import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { getThemeColors } from '../api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

export function BarChart({ labels, values, label = '', color, highlightMax = false }) {
  const c = getThemeColors();
  const baseColor = color || c.ac;
  const maxVal = values.length ? Math.max(...values) : 0;

  const backgroundColor = labels.map((_, i) => {
    if (highlightMax) {
      return values[i] === maxVal && maxVal > 0
        ? baseColor
        : `color-mix(in srgb, ${baseColor} 42%, transparent)`;
    }
    return i === 0
      ? baseColor
      : `color-mix(in srgb, ${baseColor} ${Math.max(35, 72 - i * 6)}%, transparent)`;
  });

  const data = {
    labels,
    datasets: [
      {
        label,
        data: values,
        backgroundColor,
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (ctx) => `${ctx.parsed.y}` } },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: c.mut, maxRotation: 30 } },
      y: { grid: { color: c.bd }, ticks: { color: c.mut }, beginAtZero: true },
    },
  };

  return <Bar data={data} options={options} />;
}

export function LineChart({ labels, values, label = '', color }) {
  const c = getThemeColors();
  const baseColor = color || c.ac;

  const data = {
    labels,
    datasets: [
      {
        label,
        data: values,
        borderColor: baseColor,
        backgroundColor: `color-mix(in srgb, ${baseColor} 12%, transparent)`,
        borderWidth: 2,
        tension: 0.35,
        fill: true,
        pointRadius: 3.5,
        pointHoverRadius: 5.5,
        pointBackgroundColor: baseColor,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: c.mut, maxRotation: 30 } },
      y: { grid: { color: c.bd }, ticks: { color: c.mut }, beginAtZero: true },
    },
  };

  return <Line data={data} options={options} />;
}

export function DoughnutChart({ labels, values, colors }) {
  const c = getThemeColors();

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: colors || [c.ac, c.green, c.orange, c.ac2, c.red, c.mut],
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: '68%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: c.mut, boxWidth: 11, padding: 12 },
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}
