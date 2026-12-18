import { useCallback, useEffect, useState } from 'react';
import './App.css';
import { CATEGORIES } from './constants';
import { getExpenses, getSummary, createExpense, updateExpense, deleteExpense } from './api';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import Summary from './Summary';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ total: 0, byCategory: [] });
  const [filters, setFilters] = useState({ category: '', month: '' });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Loads the list and totals from the server
  const load = useCallback(async () => {
    try {
      setLoading(true);
      const [list, sum] = await Promise.all([getExpenses(filters), getSummary(filters)]);
      setExpenses(list);
      setSummary(sum);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  // Returns true if saved, so the form knows whether to clear itself
  const save = async (data) => {
    try {
      if (editing) await updateExpense(editing._id, data);
      else await createExpense(data);
      setEditing(null);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await deleteExpense(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const changeFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      {error && <p className="error">{error}</p>}

      <ExpenseForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} />
      <Summary summary={summary} />

      <div className="card row">
        <select name="category" value={filters.category} onChange={changeFilter}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="month" type="month" value={filters.month} onChange={changeFilter} />
        <button className="secondary" onClick={() => setFilters({ category: '', month: '' })}>Clear</button>
      </div>

      {loading ? <p>Loading…</p> : <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={remove} />}
    </div>
  );
}