export default function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="flex justify-between items-center p-3 border-b">
      <div>
        <p className="font-semibold">{expense.title}</p>
        <p className="text-sm text-gray-500">
          ₹{expense.amount} — {new Date(expense.date).toLocaleDateString()} — {expense.category}
        </p>
        {expense.notes && <p className="text-xs text-gray-400">{expense.notes}</p>}
      </div>
      <button onClick={() => onDelete(expense._id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
        Delete
      </button>
    </li>
  );
}
