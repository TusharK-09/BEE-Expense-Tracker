import React, { useEffect, useState } from 'react';


export default function ExpenseForm({ onCreate, onUpdate, editing, setEditing }){
const [form, setForm] = useState({ title: '', amount: '', date: '', category: '', notes: '' });
useEffect(() => { if(editing) setForm({ title: editing.title, amount: editing.amount, date: new Date(editing.date).toISOString().slice(0,10), category: editing.category, notes: editing.notes || '' }); }, [editing]);


const submit = (e) => { e.preventDefault(); const payload = { ...form, amount: Number(form.amount), date: new Date(form.date) }; if(editing) onUpdate(editing._id, payload); else onCreate(payload); setForm({ title: '', amount: '', date: '', category: '', notes: '' }); };


return (
<form onSubmit={submit}>
<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" />
<input required value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} placeholder="Amount" type="number" />
<input required value={form.date} onChange={e=>setForm({...form,date:e.target.value})} type="date" />
<input required value={form.category} onChange={e=>setForm({...form,category:e.target.value})} placeholder="Category" />
<input value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Notes" />
<button type="submit">{editing ? 'Update' : 'Add'}</button>
{editing && <button type="button" onClick={()=>{ setEditing(null); setForm({ title: '', amount: '', date: '', category: '', notes: '' }); }}>Cancel</button>}
</form>
);
}