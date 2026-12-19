
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addExpense } from "../services/api";
import { ArrowLeft, Save, Wallet } from "lucide-react";
import "./AddExpense.css";

function AddExpense() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "Food",
    expense_date: new Date().toISOString().split("T")[0],
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Please enter an expense title.");
      return;
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      setError("Please enter an amount greater than zero.");
      return;
    }

    if (formData.expense_date > new Date().toISOString().split("T")[0]) {
      setError("Expense date cannot be in the future.");
      return;
    }

    try {
      setLoading(true);

      await addExpense({
        ...formData,
        title: formData.title.trim(),
        amount: Number(formData.amount).toFixed(2),
      });

      alert("Expense added successfully!");
      navigate("/");
    } catch (err) {
      console.error("Add expense error:", err.response?.data || err);
      setError(
        err.response?.data?.detail ||
        "Unable to add expense. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-expense-page">
      <div className="expense-form-container">

        <button
          className="back-button"
          onClick={() => navigate("/")}
          type="button"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <div className="form-heading">
          <div className="form-icon">
            <Wallet size={28} />
          </div>

          <h1>Add New Expense</h1>
          <p>Record your spending and keep track of your money.</p>
        </div>

        <form onSubmit={handleSubmit} className="expense-form">

          <div className="form-group">
            <label htmlFor="title">Expense Title *</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Lunch, Groceries, Bus Pass"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount (₹) *</label>
            <input
              id="amount"
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Enter amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="expense_date">Date *</label>
              <input
                id="expense_date"
                name="expense_date"
                type="date"
                max={new Date().toISOString().split("T")[0]}
                value={formData.expense_date}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description (Optional)</label>
            <textarea
              id="description"
              name="description"
              placeholder="Add additional details..."
              rows="4"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {error && <div className="form-error">{error}</div>}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-button"
              disabled={loading}
            >
              <Save size={18} />
              {loading ? "Saving..." : "Save Expense"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddExpense;
