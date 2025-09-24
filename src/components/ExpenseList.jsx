import React from 'react';
import ExpenseItem from './ExpenseItem';
export default function ExpenseList({ expenses, onEdit, onDelete }){
const total = expenses.reduce((s,e)=>s + (Number(e.amount)||0), 0);
return (
<div>
<h3>Total: {total}</h3>
{expenses.length === 0 && <p>No expenses</p>}
<ul>
{expenses.map(exp => <ExpenseItem key={exp._id} expense={exp} onEdit={onEdit} onDelete={onDelete} />)}
</ul>
</div>
);
}