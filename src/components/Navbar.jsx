import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between">
      <h1 className="font-bold text-xl">Expense Tracker</h1>
      <div className="space-x-6">
        <Link to="/" className="hover:underline">Dashboard</Link>
        <Link to="/add" className="hover:underline">Add Expense</Link>
        <Link to="/reports" className="hover:underline">Reports</Link>
      </div>
    </nav>
  );
}
