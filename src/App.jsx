import React, { useEffect, useState } from 'react';
import { getExpenses, createExpense, updateExpense, deleteExpense } from './api/expenses';
import ExpenseList from './components/ExpenseList';
import ExpenseForm from './components/ExpenseForm';


export default function App(){
const [expenses, setExpenses] = useState([]);
const [editing, setEditing] = useState(null);


const load = async (params) => { const data = await getExpenses(params); setExpenses(data); };
useEffect(() => { load(); }, []);


const onCreate = async (payload) => { const saved = await createExpense(payload); setExpenses(prev => [saved, ...prev]); };
const onUpdate = async (id, payload) => { const updated = await updateExpense(id, payload); setExpenses(prev => prev.map(e => e._id === id ? updated : e)); setEditing(null); };
const onDelete = async (id) => { await deleteExpense(id); setExpenses(prev => prev.filter(e => e._id !== id)); };


return (
<div className="container">
<h1>Expense Tracker</h1>
<ExpenseForm onCreate={onCreate} onUpdate={onUpdate} editing={editing} setEditing={setEditing} />
<ExpenseList expenses={expenses} onEdit={setEditing} onDelete={onDelete} />
</div>
);
}