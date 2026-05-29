import React from "react";
import ExpenseItem from "../components/ExpenseItem";

const ExpenseList = ({ expenses, deleteExpense }) => {
  return (
    <div className="mt-5">
      {expenses.length === 0 ? (
        <p>No Expenses Found</p>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            deleteExpense={deleteExpense}
          />
        ))
      )}
    </div>
  );
};

export default ExpenseList;
