import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // Load saved transactions when the app first starts
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");

    return savedTransactions
      ? JSON.parse(savedTransactions)
      : [];
  });

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [errorMessage, setErrorMessage] = useState("");

  // Save transactions whenever the transactions array changes
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Add a new transaction
  function handleSubmit(event) {
    event.preventDefault();

    const numericAmount = Number(amount);

    // Form validation
    if (
      description.trim() === "" ||
      amount === "" ||
      date === ""
    ) {
      setErrorMessage("Please complete all required fields.");
      return;
    }

    if (numericAmount <= 0) {
      setErrorMessage("The amount must be greater than zero.");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      description: description.trim(),
      amount: numericAmount,
      type,
      category,
      date,
    };

    setTransactions((previousTransactions) => [
      newTransaction,
      ...previousTransactions,
    ]);

    // Reset the form
    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("Food");
    setDate("");
    setErrorMessage("");
  }

  // Delete a transaction
  function deleteTransaction(id) {
    const updatedTransactions = transactions.filter(
      (transaction) => transaction.id !== id
    );

    setTransactions(updatedTransactions);
  }

  // Calculate total income
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => {
      return total + transaction.amount;
    }, 0);

  // Calculate total expenses
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => {
      return total + transaction.amount;
    }, 0);

  // Calculate current balance
  const currentBalance = totalIncome - totalExpenses;

  // Filter transactions by category
  const filteredTransactions =
    selectedCategory === "All"
      ? transactions
      : transactions.filter(
          (transaction) =>
            transaction.category === selectedCategory
        );

  // Format numbers as US currency
  function formatCurrency(number) {
    return number.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Personal Budget Tracker</h1>
        <p>Track your income and expenses in one place.</p>
      </header>

      <main>
        {/* Balance summary */}
        <section className="summary-section">
          <div className="balance-card">
            <h2>Current Balance</h2>

            <p
              className={
                currentBalance < 0
                  ? "negative-balance"
                  : "positive-balance"
              }
            >
              {formatCurrency(currentBalance)}
            </p>
          </div>

          <div className="summary-cards">
            <div className="income-card">
              <h3>Total Income</h3>
              <p>{formatCurrency(totalIncome)}</p>
            </div>

            <div className="expense-card">
              <h3>Total Expenses</h3>
              <p>{formatCurrency(totalExpenses)}</p>
            </div>
          </div>
        </section>

        {/* Transaction form */}
        <section className="form-section">
          <h2>Add a Transaction</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="description">
                Description
              </label>

              <input
                id="description"
                type="text"
                placeholder="Example: Grocery shopping"
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="amount">Amount</label>

              <input
                id="amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(event) =>
                  setAmount(event.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="type">
                Transaction Type
              </label>

              <select
                id="type"
                value={type}
                onChange={(event) => {
                  const selectedType = event.target.value;

                  setType(selectedType);

                  if (selectedType === "income") {
                    setCategory("Income");
                  } else if (category === "Income") {
                    setCategory("Food");
                  }
                }}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>

              <select
                id="category"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value)
                }
              >
                {type === "income" ? (
                  <>
                    <option value="Income">Income</option>
                    <option value="Paycheck">Paycheck</option>
                    <option value="Bonus">Bonus</option>
                    <option value="Other Income">
                      Other Income
                    </option>
                  </>
                ) : (
                  <>
                    <option value="Food">Food</option>
                    <option value="Transportation">
                      Transportation
                    </option>
                    <option value="Bills">Bills</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Entertainment">
                      Entertainment
                    </option>
                    <option value="Health">Health</option>
                    <option value="Other">Other</option>
                  </>
                )}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">Date</label>

              <input
                id="date"
                type="date"
                value={date}
                onChange={(event) =>
                  setDate(event.target.value)
                }
              />
            </div>

            {errorMessage && (
              <p className="error-message">
                {errorMessage}
              </p>
            )}

            <button type="submit" className="add-button">
              Add Transaction
            </button>
          </form>
        </section>

        {/* Transaction history */}
        <section className="transactions-section">
          <div className="transactions-header">
            <h2>Transaction History</h2>

            <div className="filter-group">
              <label htmlFor="filter">Filter:</label>

              <select
                id="filter"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(event.target.value)
                }
              >
                <option value="All">All Categories</option>
                <option value="Income">Income</option>
                <option value="Paycheck">Paycheck</option>
                <option value="Bonus">Bonus</option>
                <option value="Other Income">
                  Other Income
                </option>
                <option value="Food">Food</option>
                <option value="Transportation">
                  Transportation
                </option>
                <option value="Bills">Bills</option>
                <option value="Shopping">Shopping</option>
                <option value="Entertainment">
                  Entertainment
                </option>
                <option value="Health">Health</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {filteredTransactions.length === 0 ? (
            <p className="empty-message">
              No transactions found.
            </p>
          ) : (
            <div className="transaction-list">
              {filteredTransactions.map((transaction) => (
                <article
                  className={`transaction-item ${transaction.type}`}
                  key={transaction.id}
                >
                  <div className="transaction-information">
                    <h3>{transaction.description}</h3>

                    <p>
                      {transaction.category} •{" "}
                      {transaction.date}
                    </p>
                  </div>

                  <div className="transaction-actions">
                    <span
                      className={
                        transaction.type === "income"
                          ? "income-amount"
                          : "expense-amount"
                      }
                    >
                      {transaction.type === "income"
                        ? "+"
                        : "-"}
                      {formatCurrency(transaction.amount)}
                    </span>

                    <button
                      type="button"
                      className="delete-button"
                      onClick={() =>
                        deleteTransaction(transaction.id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Personal Budget Tracker | React Final Project</p>
      </footer>
    </div>
  );
}

export default App;