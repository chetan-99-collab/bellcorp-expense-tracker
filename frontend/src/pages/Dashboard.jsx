import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { logout } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const fetchTransactions = async () => {
    const res = await api.get("/transactions");
    setTransactions(res.data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();

    await api.post("/transactions", {
      title,
      amount,
      category,
      date
    });

    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");

    fetchTransactions();
  };

  const handleDelete = async (id) => {
    await api.delete(`/transactions/${id}`);
    fetchTransactions();
  };

  const total = transactions.reduce(
    (sum, t) => sum + Number(t.amount),
    0
  );

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={logout}>Logout</button>

      <h3>Total Expenses: ₹{total}</h3>

      <form onSubmit={handleAdd}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button>Add</button>
      </form>

      <hr />

      <h3>Transactions</h3>

      {transactions.length === 0 && <p>No transactions yet</p>}

      {transactions.map((t) => (
        <div key={t._id} style={{ marginBottom: "10px" }}>
          <strong>{t.title}</strong> — ₹{t.amount} — {t.category} —{" "}
          {new Date(t.date).toLocaleDateString()}

          <button
            style={{ marginLeft: "10px" }}
            onClick={() => handleDelete(t._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
