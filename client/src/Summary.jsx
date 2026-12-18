export default function Summary({ summary }) {
  return (
    <div className="card summary">
      <h2>Total: ₹{summary.total}</h2>
      <div className="chips">
        {summary.byCategory.map((c) => (
          <span key={c._id} className="chip">{c._id}: ₹{c.total}</span>
        ))}
      </div>
    </div>
  );
}