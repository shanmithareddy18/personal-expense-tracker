
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getExpenses, updateExpense } from "../services/api";
import { ArrowLeft, Save, Pencil } from "lucide-react";
import "./EditExpense.css";

function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "Food",
    expense_date: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const response = await getExpenses();
        const expenses = response.data.results || response.data;
        const expense = expenses.find(
          (item) => String(item.id) === String(id)
        );

        if (!expense) {
          setError("Expense not found.");
          return;
        }

        setFormData({
          title: expense.title,
          amount: expense.amount,
          category: expense.category,
          expense_date: expense.expense_date,
          description: expense.description || "",
        });
      } catch (err) {
        console.error(err);
        setError("Unable to load expense details.");
      } finally {
        setLoading(false);
      }
    };

    fetchExpense();
  }, [id]);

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
      setError("Amount must be greater than zero.");
      return;
    }

    if (!formData.expense_date) {
      setError("Please select an expense date.");
      return;
    }

    if (formData.expense_date > new Date().toISOString().split("T")[0]) {
      setError("Expense date cannot be in the future.");
      return;
    }

    try {
      setSaving(true);

      await updateExpense(id, {
        ...formData,
        title: formData.title.trim(),
        amount: Number(formData.amount).toFixed(2),
      });

      alert("Expense updated successfully!");
      navigate("/");
    } catch (err) {
      console.error("Update expense error:", err.response?.data || err);
      setError(
        err.response?.data?.detail ||
        "Unable to update expense. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="edit-expense-page">Loading expense...</div>;
  }

  return (
    <div className="edit-expense-page">
      <div className="edit-form-container">

        <button
          className="edit-back-button"
          onClick={() => navigate("/")}
          type="button"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <div className="edit-heading">
          <div className="edit-icon">
            <Pencil size={27} />
          </div>

          <h1>Edit Expense</h1>
          <p>Update your expense details below.</p>
        </div>

        <form onSubmit={handleSubmit} className="edit-expense-form">

          <div className="edit-form-group">
            <label htmlFor="title">Expense Title *</label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="edit-form-group">
            <label htmlFor="amount">Amount (₹) *</label>
            <input
              id="amount"
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="edit-form-row">
            <div className="edit-form-group">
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

            <div className="edit-form-group">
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

          <div className="edit-form-group">
            <label htmlFor="description">Description (Optional)</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {error && <div className="edit-form-error">{error}</div>}

          <div className="edit-form-actions">
            <button
              type="button"
              className="edit-cancel-button"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="edit-save-button"
              disabled={saving}
            >
              <Save size={18} />
              {saving ? "Updating..." : "Update Expense"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default EditExpense;
