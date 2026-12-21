import { useEffect, useState } from 'react';
import { api } from './api.js';
import ApplicationForm from './ApplicationForm.jsx';
import EditApplication from './EditApplication.jsx';

export const STATUSES = ['Applied', 'Online Test', 'Interview', 'Offer', 'Rejected'];

export default function App() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({});
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0); // bump to refetch
  const [editingId, setEditingId] = useState(null); // id of application with edit form open

  useEffect(() => {
    const controller = new AbortController();
    // Debounce typing and cancel stale requests.
    const timer = setTimeout(async () => {
      try {
        const [list, counts] = await Promise.all([
          api.list({ status, search }, controller.signal),
          api.stats(controller.signal),
        ]);
        setItems(list);
        setStats(counts);
        setError('');
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [status, search, version]);

  // Run a change, then reload so the list and counts stay in sync.
  async function mutate(action) {
    try {
      await action();
      setError('');
      setVersion((v) => v + 1);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  return (
    <main>
      <h1>Placement Tracker</h1>
      <nav aria-label="Filter by status">
        {['', ...STATUSES].map((s) => (
          <button key={s} aria-pressed={status === s} onClick={() => setStatus(s)}>
            {s || 'All'}
            <strong>{s ? stats[s] ?? 0 : Object.values(stats).reduce((a, b) => a + b, 0)}</strong>
          </button>
        ))}
      </nav>

      <ApplicationForm onAdd={(data) => mutate(() => api.create(data))} />

      <input type="search" aria-label="Search" placeholder="Search company or role"
        value={search} onChange={(e) => setSearch(e.target.value)} />

      {error && <p role="alert">{error}</p>}
      {loading && <p>Loading applications…</p>}
      {!loading && !error && items.length === 0 && (
        <p>No applications to show. Add one above or change the filter.</p>
      )}

      <ul>
        {items.map((a) => (
          <li key={a._id}>
            <div>
              <h2>{a.company}</h2>
              <p>{a.role}</p>
              {a.packageLpa != null && <p>{a.packageLpa} LPA</p>}
              {a.nextDate && (
                <p>Next round: {new Date(a.nextDate).toLocaleDateString('en-IN', { timeZone: 'UTC' })}</p>
              )}
            </div>
            <select aria-label={`Status for ${a.company}`} value={a.status}
              onChange={(e) => mutate(() => api.update(a._id, { status: e.target.value }))}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => window.confirm(`Delete ${a.company}?`) && mutate(() => api.remove(a._id))}>
              Delete
            </button>
            <button onClick={() => setEditingId(a._id)}>Edit</button>
            {editingId === a._id && (
              <EditApplication app={a}
                onUpdate={(data) => mutate(() => api.update(a._id, data))}
                onCancel={() => setEditingId(null)} />
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
