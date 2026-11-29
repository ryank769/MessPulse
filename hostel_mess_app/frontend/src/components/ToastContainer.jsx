const ICONS = { ok: '✓', err: '✕', info: 'ℹ' };

export default function ToastContainer({ toasts }) {
  return (
    <div id="toast-wrap">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{ICONS[t.type] || 'ℹ'}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}
