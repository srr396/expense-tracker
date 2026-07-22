import { useEffect, useState } from "react";

const emptyForm = {
  type: "expense",
  category: "",
  amount: "",
  description: "",
  date: new Date().toISOString().slice(0, 10),
};

export default function TransactionForm({ onSubmit, editingTransaction, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        type: editingTransaction.type,
        category: editingTransaction.category,
        amount: editingTransaction.amount,
        description: editingTransaction.description || "",
        date: editingTransaction.date?.slice(0, 10) || emptyForm.date,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingTransaction]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, amount: Number(form.amount) });
    setForm(emptyForm);
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h3>{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h3>
      <div className="form-row">
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input
          type="text"
          name="category"
          placeholder="Category (e.g. Food, Rent)"
          value={form.category}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-row">
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          min="0"
          step="0.01"
          required
        />
        <input type="date" name="date" value={form.date} onChange={handleChange} />
      </div>
      <input
        type="text"
        name="description"
        placeholder="Description (optional)"
        value={form.description}
        onChange={handleChange}
      />
      <div className="form-actions">
        <button type="submit">{editingTransaction ? "Update" : "Add"}</button>
        {editingTransaction && (
          <button type="button" className="secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
