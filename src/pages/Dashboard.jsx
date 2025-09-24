import React, { useEffect, useState } from "react";
import { getExpenses, deleteExpense } from "../api/expenses";
import ExpenseList from "../components/ExpenseList";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  const load = async () => setExpenses(await getExpenses());
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    await deleteExpense(id);
    load();
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <p className="mb-4 text-gray-700">Total: <span className="font-semibold">₹{total}</span></p>
      <ExpenseList expenses={expenses} onDelete={handleDelete} />
      <Link to="/add" className="mt-6 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Add Expense
      </Link>
    </div>
  );
}
