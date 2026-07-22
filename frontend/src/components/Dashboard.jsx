import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/transactions");
      setTransactions(data.transactions);
      setSummary(data.summary);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAddOrUpdate = async (formData) => {
    try {
      if (editingTransaction) {
        await api.put(`/transactions/${editingTransaction._id}`, formData);
        setEditingTransaction(null);
      } else {
        await api.post("/transactions", formData);
      }
      fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save transaction");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      await api.delete(`/transactions/${id}`);
      fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete transaction");
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Expense Tracker</h1>
        <div>
          <span>Hi, {user?.name}</span>
          <button className="secondary" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {error && <p className="error">{error}</p>}

      <section className="summary-cards">
        <div className="card income">
          <span>Total Income</span>
          <strong>₹{summary.income.toFixed(2)}</strong>
        </div>
        <div className="card expense">
          <span>Total Expense</span>
          <strong>₹{summary.expense.toFixed(2)}</strong>
        </div>
        <div className="card balance">
          <span>Balance</span>
          <strong>₹{summary.balance.toFixed(2)}</strong>
        </div>
      </section>

      <TransactionForm
        onSubmit={handleAddOrUpdate}
        editingTransaction={editingTransaction}
        onCancelEdit={() => setEditingTransaction(null)}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <TransactionList
          transactions={transactions}
          onEdit={setEditingTransaction}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
