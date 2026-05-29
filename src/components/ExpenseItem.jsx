import React from "react";

const ExpenseItem = ({ expense, deleteExpense }) => {
  return (
    <div className="flex justify-between items-center bg-gray-100 p-3 rounded mb-3">
      <div>
        <h2 className="font-semibold">{expense.title}</h2>
        <p>₹ {expense.amount}</p>
      </div>
      <button
        onClick={() => deleteExpense(expense.id)}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
};

export default ExpenseItem;
