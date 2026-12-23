import { useEffect, useState } from 'react';
import { api } from './api';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
const EMPTY = { company: '', role: '', status: 'Applied', deadline: '' };

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;
    const query = new URLSearchParams({ status, search });
    api(`/applications?${query}`)
      .then((data) => { if (!ignore) { setItems(data); setError(''); } })
      .catch((err) => { if (!ignore) setError(err.message); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [status, search, reload]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => { setForm(EMPTY); setEditId(null); };

  const save = async (e) => {
    e.preventDefault();
    try {
      await api(editId ? `/applications/${editId}` : '/applications',
        { method: editId ? 'PUT' : 'POST', body: form });
      reset();
      setReload((n) => n + 1);
    } catch (err) {
      setError(err.message);
    }
  };

  const edit = ({ _id, company, role, status, deadline }) => {
    setEditId(_id);
    setForm({ company, role, status, deadline: deadline?.slice(0, 10) || '' });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      await api(`/applications/${id}`, { method: 'DELETE' });
      if (id === editId) reset();
      setReload((n) => n + 1);
    } catch (err) {
      setError(err.message);
    }
  };

  const options = STATUSES.map((s) => <option key={s}>{s}</option>);

  return (
    <>
      <h3>{editId ? 'Edit' : 'Add'} Application</h3>
      <form onSubmit={save}>
        <input name="company" placeholder="Company" value={form.company} onChange={change} required />
        <input name="role" placeholder="Role" value={form.role} onChange={change} required />
        <select name="status" value={form.status} onChange={change}>{options}</select>
        <input name="deadline" type="date" value={form.deadline} onChange={change} />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      <h3>Applications ({items.length})</h3>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">All statuses</option>
        {options}
      </select>
      <input placeholder="Search company" value={search} onChange={(e) => setSearch(e.target.value)} />

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading ? <p>Loading...</p> : items.length === 0 ? <p>No applications found.</p> : (
        <table cellPadding="8">
          <thead>
            <tr><th>Company</th><th>Role</th><th>Status</th><th>Deadline</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td>{item.company}</td>
                <td>{item.role}</td>
                <td>{item.status}</td>
                <td>{item.deadline ? item.deadline.slice(0, 10) : '-'}</td>
                <td>
                  <button onClick={() => edit(item)}>Edit</button>
                  <button onClick={() => remove(item._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}