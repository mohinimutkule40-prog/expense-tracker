export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) return <p className="empty">No expenses found.</p>;

  return (
    <table className="card">
      <thead>
        <tr><th>Date</th><th>Title</th><th>Category</th><th>Amount</th><th></th></tr>
      </thead>
      <tbody>
        {expenses.map((e) => (
          <tr key={e._id}>
            <td>{new Date(e.date).toLocaleDateString('en-IN', { timeZone: 'UTC' })}</td>
            <td>{e.title}{e.note && <small> – {e.note}</small>}</td>
            <td>{e.category}</td>
            <td>₹{e.amount}</td>
            <td className="actions">
              <button className="secondary" onClick={() => onEdit(e)}>Edit</button>
              <button className="danger" onClick={() => onDelete(e._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}