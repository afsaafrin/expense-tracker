import { useState } from 'react'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState([])
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('food')
  const [filter, setFilter] = useState('all')

  const categories = ['food', 'transport', 'entertainment', 'bills', 'shopping', 'health', 'other']

  const addExpense = (e) => {
    e.preventDefault()
    if (!description || !amount) return

    const newExpense = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString()
    }

    setExpenses([newExpense, ...expenses])
    setDescription('')
    setAmount('')
    setCategory('food')
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id))
  }

  const filteredExpenses = filter === 'all' 
    ? expenses 
    : expenses.filter(expense => expense.category === filter)

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const categoryTotals = categories.reduce((acc, cat) => {
    acc[cat] = expenses
      .filter(e => e.category === cat)
      .reduce((sum, e) => sum + e.amount, 0)
    return acc
  }, {})

  return (
    <div className="app">
      <div className="header">
        <h1>💰 Expense Tracker</h1>
        <p>Track your daily expenses with ease</p>
      </div>

      <div className="summary-cards">
        <div className="summary-card total">
          <h3>Total Expenses</h3>
          <p className="amount">${totalExpenses.toFixed(2)}</p>
        </div>
        <div className="summary-card count">
          <h3>Total Transactions</h3>
          <p className="amount">{expenses.length}</p>
        </div>
      </div>

      <div className="main-content">
        <div className="form-section">
          <h2>Add New Expense</h2>
          <form onSubmit={addExpense}>
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., Coffee at Starbucks"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="amount">Amount</label>
                <input
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="btn-add">
              Add Expense
            </button>
          </form>

          <div className="category-summary">
            <h3>Expenses by Category</h3>
            <div className="category-grid">
              {categories.map(cat => (
                <div key={cat} className="category-item">
                  <span className="category-name">{cat}</span>
                  <span className="category-amount">${categoryTotals[cat].toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="expenses-section">
          <div className="expenses-header">
            <h2>Recent Expenses</h2>
            <div className="filter-buttons">
              <button 
                className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  className={filter === cat ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setFilter(cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="expenses-list">
            {filteredExpenses.length === 0 ? (
              <div className="empty-state">
                <p>No expenses yet. Add your first expense above!</p>
              </div>
            ) : (
              filteredExpenses.map(expense => (
                <div key={expense.id} className="expense-item">
                  <div className="expense-info">
                    <div className="expense-category">
                      <span className={`category-badge ${expense.category}`}>
                        {expense.category}
                      </span>
                    </div>
                    <div className="expense-details">
                      <h4>{expense.description}</h4>
                      <span className="expense-date">{expense.date}</span>
                    </div>
                  </div>
                  <div className="expense-actions">
                    <span className="expense-amount">${expense.amount.toFixed(2)}</span>
                    <button 
                      className="btn-delete"
                      onClick={() => deleteExpense(expense.id)}
                      title="Delete expense"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
