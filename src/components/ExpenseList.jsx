import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, onDelete }) {
  if (!expenses.length) return <p className="text-gray-500">No expenses yet.</p>;

  return (
    <ul className="divide-y bg-white shadow rounded">
      {expenses.map(e => <ExpenseItem key={e._id} expense={e} onDelete={onDelete} />)}
    </ul>
  );
}
