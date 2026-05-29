import React, { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

const App = () => {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    const updatedExpenses = expenses.filter((expense) => expense.id !== id);

    setExpenses(updatedExpenses);
  };

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );
  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="max-w-xl mx-auto bg-white p-5 rounded-xl shadow">
        <h1 className="text-3xl font-bold text-center mb-5">Expense Tracker</h1>
        <ExpenseForm addExpense={addExpense} />
        <div className="mt-5 text-xl font-semibold">Total : ₹ {total}</div>
        <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
      </div>
    </div>
  );
};

export default App;
