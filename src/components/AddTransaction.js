import { useState, useEffect } from "react";

const CATEGORIES = {
  income: ["Salary", "Freelance", "Investment", "Bonus", "Other"],
  expense: ["Rent", "Food", "Transport", "Utilities", "Health", "Shopping", "Entertainment", "Other"],
};

const empty = { type: "income", category: "Salary", amount: "", note: "", date: new Date().toISOString().split("T")[0] };

export default function AddTransaction({ addTransaction, updateTransaction, editItem, setEditItem }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (editItem) setForm(editItem);
    else setForm(empty);
  }, [editItem]);

  const validate = () => {
    const e = {};
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = "Enter a valid amount";
    if (!form.note.trim()) e.note = "Note is required";
    if (!form.date) e.date = "Date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "type" ? { category: CATEGORIES[value][0] } : {}),
    }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const tx = { ...form, amount: Number(form.amount) };
    if (editItem) {
      updateTransaction(tx);
    } else {
      addTransaction(tx);
      setForm(empty);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    }
  };

  const handleCancel = () => {
    setEditItem(null);
    setForm(empty);
    setErrors({});
  };

  return (
    <div className="add-page">
      <div className="add-card">
        <div className="add-card-header">
          <h2>{editItem ? "Edit Transaction" : "New Transaction"}</h2>
          <p>{editItem ? "Update the details below" : "Record your income or expense"}</p>
        </div>

        {/* Type Toggle */}
        <div className="type-toggle">
          <button
            className={`type-btn income-btn ${form.type === "income" ? "active" : ""}`}
            onClick={() => handleChange("type", "income")}
          >
            <span>↑</span> Income
          </button>
          <button
            className={`type-btn expense-btn ${form.type === "expense" ? "active" : ""}`}
            onClick={() => handleChange("type", "expense")}
          >
            <span>↓</span> Expense
          </button>
        </div>

        {/* Form Fields */}
        <div className="form-grid">
          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={(e) => handleChange("category", e.target.value)}>
              {CATEGORIES[form.type].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className={`form-group ${errors.amount ? "error" : ""}`}>
            <label>Amount (₹)</label>
            <div className="input-prefix-wrapper">
              <span className="input-prefix">₹</span>
              <input
                type="number"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => handleChange("amount", e.target.value)}
                min="0"
              />
            </div>
            {errors.amount && <span className="error-msg">{errors.amount}</span>}
          </div>

          <div className={`form-group ${errors.date ? "error" : ""}`}>
            <label>Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => handleChange("date", e.target.value)}
            />
            {errors.date && <span className="error-msg">{errors.date}</span>}
          </div>

          <div className={`form-group full-width ${errors.note ? "error" : ""}`}>
            <label>Note</label>
            <input
              type="text"
              placeholder="Brief description..."
              value={form.note}
              onChange={(e) => handleChange("note", e.target.value)}
            />
            {errors.note && <span className="error-msg">{errors.note}</span>}
          </div>
        </div>

        {/* Preview */}
        {form.amount > 0 && (
          <div className={`tx-preview ${form.type}`}>
            <span className="preview-label">Preview:</span>
            <span className="preview-type">{form.type}</span>
            <span className="preview-cat">{form.category}</span>
            <span className="preview-amt">
              {form.type === "income" ? "+" : "−"}₹{Number(form.amount).toLocaleString("en-IN")}
            </span>
          </div>
        )}

        {/* Actions */}
        <div className="form-actions">
          {editItem && (
            <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
          )}
          <button className={`submit-btn ${form.type}`} onClick={handleSubmit}>
            {editItem ? "Update Transaction" : "Add Transaction"}
          </button>
        </div>

        {/* Success */}
        {success && (
          <div className="success-toast">
            ✓ Transaction added successfully!
          </div>
        )}
      </div>
    </div>
  );
}