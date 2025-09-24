import React, { useState } from "react";

export default function ExpenseForm({ onSubmit }) {
  const [form, setForm] = useState({ title: "", amount: "", date: "", category: "", notes: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, amount: Number(form.amount) });
    setForm({ title: "", amount: "", date: "", category: "", notes: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white shadow p-6 rounded">
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required
             className="w-full border rounded p-2" />
      <input type="number" name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} required
             className="w-full border rounded p-2" />
      <input type="date" name="date" value={form.date} onChange={handleChange} required
             className="w-full border rounded p-2" />
      <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required
             className="w-full border rounded p-2" />
      <input name="notes" placeholder="Notes" value={form.notes} onChange={handleChange}
             className="w-full border rounded p-2" />
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Save</button>
    </form>
  );
}
