import React from 'react';
export default function ExpenseItem({ expense, onEdit, onDelete }){
return (
<li>
<div>{expense.title} — ₹{expense.amount} — {new Date(expense.date).toLocaleDateString()}</div>
<div>{expense.category}</div>
<button onClick={()=>onEdit(expense)}>Edit</button>
<button onClick={()=>onDelete(expense._id)}>Delete</button>
</li>
);
}