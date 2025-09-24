import React from "react";
import { createExpense } from "../api/expenses";
import { useNavigate } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm";

export default function AddExpense() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await createExpense(data);
    navigate("/");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Add Expense</h2>
      <ExpenseForm onSubmit={handleSubmit} />
    </div>
  );
}
