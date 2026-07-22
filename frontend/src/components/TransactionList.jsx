export default function TransactionList({ transactions, onEdit, onDelete }) {
  if (!transactions.length) {
    return <p className="empty-state">No transactions yet. Add one above.</p>;
  }

  return (
    <table className="transaction-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Category</th>
          <th>Description</th>
          <th>Amount</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr key={t._id} className={t.type}>
            <td>{new Date(t.date).toLocaleDateString()}</td>
            <td className="capitalize">{t.type}</td>
            <td>{t.category}</td>
            <td>{t.description}</td>
            <td className={t.type === "income" ? "amount-income" : "amount-expense"}>
              {t.type === "income" ? "+" : "-"}₹{t.amount.toFixed(2)}
            </td>
            <td>
              <button onClick={() => onEdit(t)}>Edit</button>
              <button className="danger" onClick={() => onDelete(t._id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
