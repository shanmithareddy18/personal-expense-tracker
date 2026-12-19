import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Wallet,
  TrendingUp,
  PiggyBank,
  Utensils,
  Car,
  ShoppingBag,
  Receipt,
  Film,
  MoreHorizontal,
  LayoutDashboard,
  ArrowUpRight,
  CalendarDays,
  RefreshCw,
  FileDown,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  getDashboard,
  getExpenses,
  deleteExpense,
  getBudgets,
  addBudget,
  updateBudget,
} from "../services/api";
import "./Dashboard.css";

const COLORS = [
  "#6366f1",
  "#0ea5e9",
  "#f59e0b",
  "#ec4899",
  "#10b981",
  "#8b5cf6",
];

const categoryIcons = {
  Food: Utensils,
  Travel: Car,
  Shopping: ShoppingBag,
  Bills: Receipt,
  Entertainment: Film,
  Others: MoreHorizontal,
};

function formatCurrency(value) {
  return Number(value || 0).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });
}

function Dashboard({ darkMode, setDarkMode }) {
    const handleSaveBudget = async () => {
  const enteredAmount = window.prompt(
    "Enter your monthly budget amount:"
  );

  if (enteredAmount === null) return;

  const amount = Number(enteredAmount);

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Please enter a valid budget amount greater than zero.");
    return;
  }

  try {
    const response = await getBudgets();
    const budgets = response.data.results || response.data;

    const selectedMonth = `${month.substring(0, 7)}-01`;

    const existingBudget = budgets.find(
      (budget) => budget.month.substring(0, 7) === month.substring(0, 7)
    );

    const budgetData = {
      month: selectedMonth,
      amount: amount.toFixed(2),
    };

    if (existingBudget) {
      await updateBudget(existingBudget.id, budgetData);
    } else {
      await addBudget(budgetData);
    }

    alert("Monthly budget saved successfully!");
    await loadDashboard();
  } catch (error) {
    console.error("Budget save error:", error);
    alert("Unable to save budget. Please try again.");
  }
};
  const navigate = useNavigate();
  const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this expense?")) {
    return;
  }

  try {
    await deleteExpense(id);
    alert("Expense deleted successfully!");
    window.location.reload();
  } catch (error) {
    console.error("Delete error:", error);
    alert("Unable to delete expense.");
  }
};

  const [month, setMonth] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-01`;
  });

  const [summary, setSummary] = useState(null);
const [expenses, setExpenses] = useState([]);
const [selectedCategory, setSelectedCategory] = useState("All");
const [sortOrder, setSortOrder] = useState("newest");
const [searchTerm, setSearchTerm] = useState("");
const [startDate, setStartDate] = useState("");
const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [dashboardResponse, expensesResponse] = await Promise.all([
        getDashboard(month),
        getExpenses(),
      ]);

      setSummary(dashboardResponse.data);

      const allExpenses = Array.isArray(expensesResponse.data)
        ? expensesResponse.data
        : expensesResponse.data.results || [];

      // Show only expenses from the selected month.
      const selectedMonthExpenses = allExpenses.filter((expense) =>
        expense.expense_date.startsWith(month.substring(0, 7))
      );

      setExpenses(selectedMonthExpenses);
    } catch (err) {
      console.error("Dashboard loading error:", err);
      setError(
        "Unable to load dashboard data. Please check that Django is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, [month]);

  const categoryData = (summary?.category_totals || []).map((item) => ({
    name: item.category,
    value: Number(item.total),
  }));

  const budget = Number(summary?.monthly_budget || 0);
  const spent = Number(summary?.total_spent || 0);
  const remaining = Number(summary?.remaining_budget || 0);

  const budgetPercentage =
    budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;

  const displayMonth = new Date(`${month.substring(0, 7)}-02`)
    .toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
    });
    const filteredExpenses = expenses.filter((expense) => {
  const matchesCategory =
    selectedCategory === "All" ||
    expense.category === selectedCategory;

  const matchesSearch = expense.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesStartDate =
    !startDate || expense.expense_date >= startDate;

  const matchesEndDate =
    !endDate || expense.expense_date <= endDate;

  return (
    matchesCategory &&
    matchesSearch &&
    matchesStartDate &&
    matchesEndDate
  );
});
const sortedExpenses = [...filteredExpenses].sort((a, b) => {
  if (sortOrder === "amount-low-high") {
    return Number(a.amount) - Number(b.amount);
  }

  if (sortOrder === "amount-high-low") {
    return Number(b.amount) - Number(a.amount);
  }

  return 0;
});
const handleExportCSV = () => {
  const headers = [
    "Expense",
    "Category",
    "Date",
    "Amount",
    "Description",
  ];

  const escapeCSV = (value) => {
    let text = String(value ?? "");

    // Prevent spreadsheet formula execution
    if (/^[\t\r=+\-@]/.test(text)) {
      text = `'${text}`;
    }

    return `"${text.replace(/"/g, '""')}"`;
  };

  const rows = sortedExpenses.map((expense) => [
    expense.title,
    expense.category,
    expense.expense_date,
    expense.amount,
    expense.description || "",
  ]);

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\n");

  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `expenses-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Wallet size={23} />
          </div>
          <span>SpendWise</span>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          <a className="nav-link active" href="#dashboard">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </a>

          <a className="nav-link" href="#expenses">
            <Receipt size={19} />
            <span>Expenses</span>
          </a>

          <a className="nav-link" href="#budget">
            <PiggyBank size={19} />
            <span>Monthly Budget</span>
          </a>
        </nav>

        
<div className="appearance-section">
  <div className="appearance-heading">
    <span>Appearance</span>
    <span>☼</span>
  </div>

  <button
    className="sidebar-theme-toggle"
    onClick={() => setDarkMode((previous) => !previous)}
  >
    <span>
      {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
    </span>

    <span className={`theme-switch ${darkMode ? "active" : ""}`}>
      <span className="theme-switch-circle"></span>
    </span>
  </button>
</div>

<div className="sidebar-bottom">
  <div className="profile-avatar">S</div>
  <div>
    <strong>My Account</strong>
    <small>Personal Finance</small>
  </div>
</div>

      </aside>

      <main className="dashboard-main" id="dashboard">
        <header className="topbar">
          <div>
            
<div className="dashboard-heading">
  <div>
    <h1>Dashboard</h1>
    <p>Welcome back! Here's your spending overview.</p>
  </div>

  <button
    className="add-expense-button"
    onClick={() => window.location.href = "/add-expense"}
  >
    + Add Expense
  </button>
</div>

          </div>

          <div className="month-selector">
            <CalendarDays size={18} />
            <input
              type="month"
              value={month.substring(0, 7)}
              onChange={(event) =>
                setMonth(`${event.target.value}-01`)
              }
              aria-label="Select dashboard month"
            />
          </div>
        </header>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-message">
            <RefreshCw className="loading-icon" size={22} />
            Loading your dashboard...
          </div>
        ) : (
          <>
            <section className="summary-grid">
              <div className="summary-card">
                <div className="card-heading">
                  <span>Total Spent</span>
                  <div className="card-icon purple">
                    <Wallet size={21} />
                  </div>
                </div>
                <h2>{formatCurrency(spent)}</h2>
                <p className="card-subtitle">
                  <TrendingUp size={15} />
                  {summary?.total_expenses || 0} transactions this month
                </p>
              </div>

              <div className="summary-card">
  <div className="card-heading">
    <span>Monthly Budget</span>
    <div className="card-icon blue">
      <PiggyBank size={21} />
    </div>
  </div>

  <h2>{formatCurrency(budget)}</h2>

  <p className="card-subtitle">
    Budget for {displayMonth}
  </p>

  <button
    className="set-budget-button"
    onClick={handleSaveBudget}
  >
    {budget > 0 ? "Edit Budget" : "Set Budget"}
  </button>
</div>

              <div className="summary-card">
                <div className="card-heading">
                  <span>Remaining Balance</span>
                  <div className="card-icon green">
                    <ArrowUpRight size={21} />
                  </div>
                </div>
                <h2 className={remaining < 0 ? "negative" : ""}>
                  {formatCurrency(remaining)}
                </h2>
                <p className="card-subtitle">
                  {summary?.budget_exceeded
                    ? "You have exceeded your budget"
                    : "Available to spend"}
                </p>
              </div>

              <div className="summary-card">
                <div className="card-heading">
                  <span>Top Category</span>
                  <div className="card-icon orange">
                    <TrendingUp size={21} />
                  </div>
                </div>
                <h2 className="category-heading">
                  {summary?.highest_spending_category || "No expenses"}
                </h2>
                <p className="card-subtitle">Highest spending category</p>
              </div>
            </section>

            <section className="dashboard-content-grid">
              <div className="panel budget-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Budget Overview</h3>
                    <p>Your monthly spending progress</p>
                  </div>
                  <PiggyBank size={22} className="panel-icon" />
                </div>

                <div className="budget-amounts">
                  <div>
                    <small>Spent</small>
                    <strong>{formatCurrency(spent)}</strong>
                  </div>
                  <div className="budget-total">
                    <small>Budget</small>
                    <strong>{formatCurrency(budget)}</strong>
                  </div>
                </div>

                <div className="progress-track">
                  <div
                    className={`progress-fill ${
                      summary?.budget_exceeded ? "over-budget" : ""
                    }`}
                    style={{ width: `${budgetPercentage}%` }}
                  />
                </div>

                <div className="budget-footer">
                  <span>{budget > 0 ? `${((spent / budget) * 100).toFixed(1)}% used` : "No budget set"}</span>
                  <span>
                    {summary?.budget_exceeded
                      ? `Exceeded by ${formatCurrency(
                          summary.exceeded_amount
                        )}`
                      : `${formatCurrency(remaining)} remaining`}
                  </span>
                </div>
              </div>

              <div className="panel chart-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Spending by Category</h3>
                    <p>Where your money goes</p>
                  </div>
                </div>

                {categoryData.length > 0 ? (
                  <div className="chart-area">
                    <ResponsiveContainer width="100%" height={220}>
                      <PieChart>
                        <Pie
                          data={categoryData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={85}
                          paddingAngle={3}
                        >
                          {categoryData.map((entry, index) => (
                            <Cell
                              key={entry.name}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value) => formatCurrency(value)}
                        />
                      </PieChart>
                    </ResponsiveContainer>

                    <div className="chart-legend">
                      {categoryData.map((item, index) => (
                        <div className="legend-item" key={item.name}>
                          <span
                            className="legend-dot"
                            style={{
                              backgroundColor:
                                COLORS[index % COLORS.length],
                            }}
                          />
                          <span>{item.name}</span>
                          <strong>{formatCurrency(item.value)}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="empty-state">
                    No category spending available.
                  </div>
                )}
              </div>
            </section>

            

<section className="panel transactions-panel">
 <div className="panel-heading">
  <div>
    <h3>Recent Transactions</h3>
    <p>Your latest expenses for {displayMonth}</p>
  </div>

  <div className="transaction-actions">
    <span className="transaction-count">
      {filteredExpenses.length} expenses
    </span>

    <button
      className="export-button"
      onClick={handleExportCSV}
      disabled={filteredExpenses.length === 0}
    >
      <FileDown size={16} />
      Export CSV
    </button>
  </div>
</div>

 
<div className="transaction-filters">
  <input
    type="text"
    placeholder="Search expenses..."
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
    className="expense-search"
  />

  {/* Category Filter */}
  <select
    value={selectedCategory}
    onChange={(event) => setSelectedCategory(event.target.value)}
    className="category-filter"
  >
    <option value="All">All Categories</option>
    <option value="Food">Food</option>
    <option value="Travel">Travel</option>
    <option value="Shopping">Shopping</option>
    <option value="Bills">Bills</option>
    <option value="Entertainment">Entertainment</option>
    <option value="Others">Others</option>
  </select>

  {/* Sorting Filter */}
  <select
    value={sortOrder}
    onChange={(event) => setSortOrder(event.target.value)}
    className="sort-filter"
  >
    <option value="newest">Newest First</option>
    <option value="amount-low-high">Amount: Low to High</option>
    <option value="amount-high-low">Amount: High to Low</option>
  </select>

  <button
    className="clear-filters"
    onClick={() => {
      setSearchTerm("");
      setSelectedCategory("All");
      setStartDate("");
      setEndDate("");
      setSortOrder("newest");
    }}
  >
    Clear Filters
  </button>
</div>


  {filteredExpenses.length > 0 ? (
    <div className="table-wrapper">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Expense</th>
            <th>Category</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {sortedExpenses.slice(0, 8).map((expense) => {
            const Icon =
              categoryIcons[expense.category] || MoreHorizontal;

            return (
              <tr key={expense.id}>
                <td>
                  <div className="expense-name">
                    <span className="expense-icon">
                      <Icon size={17} />
                    </span>
                    <strong>{expense.title}</strong>
                  </div>
                </td>

                <td>
                  <span className="category-pill">
                    {expense.category}
                  </span>
                </td>

                <td>
                  {new Date(
                    `${expense.expense_date}T00:00:00`
                  ).toLocaleDateString("en-IN")}
                </td>

                <td className="expense-amount">
                  {formatCurrency(expense.amount)}
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="edit-button"
                      onClick={() =>
                        navigate(`/edit-expense/${expense.id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(expense.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  ) : (
    <div className="empty-state">
      No matching expenses found.
    </div>
  )}
</section>


          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
