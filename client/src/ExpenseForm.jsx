import { useEffect, useState } from 'react';
import { CATEGORIES } from './constants';

const empty = { title: '', amount: '', category: 'Food', date: '', note: '' };

export default function ExpenseForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);

  // When "Edit" is clicked, fill the form with that expense
  useEffect(() => {
    setForm(
      editing
        ? {
            title: editing.title,
            amount: editing.amount,
            category: editing.category,
            date: editing.date.slice(0, 10),
            note: editing.note || '',
          }
        : empty
    );
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const ok = await onSubmit({ ...form, amount: Number(form.amount) });
    if (ok) setForm(empty);
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{editing ? 'Edit expense' : 'Add expense'}</h2>
      <input name="title" placeholder="Title (e.g. Bus pass)" value={form.title} onChange={change} />
      <input name="amount" type="number" step="0.01" placeholder="Amount" value={form.amount} onChange={change} />
      <select name="category" value={form.category} onChange={change}>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input name="date" type="date" value={form.date} onChange={change} />
      <input name="note" placeholder="Note (optional)" value={form.note} onChange={change} />
      <div className="row">
        <button type="submit">{editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}