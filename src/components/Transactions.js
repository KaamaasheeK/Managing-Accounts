import { useState } from "react";

const CATEGORY_ICONS = {
  Salary: "💼", Freelance: "💻", Investment: "📈", Bonus: "🏅",
  Rent: "🏠", Food: "🍛", Transport: "🚗", Utilities: "⚡",
  Health: "💊", Shopping: "🛍️", Entertainment: "🎬", Other: "📦",
};

export default function Transactions({ transactions, deleteTransaction, handleEdit }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = transactions
    .filter((t) => {
      if (filter === "income") return t.type === "income";
      if (filter === "expense") return t.type === "expense";
      return true;
    })
    .filter((t) =>
      t.note.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "date-desc") return new Date(b.date) - new Date(a.date);
      if (sortBy === "date-asc") return new Date(a.date) - new Date(b.date);
      if (sortBy === "amount-desc") return b.amount - a.amount;
      if (sortBy === "amount-asc") return a.amount - b.amount;
      return 0;
    });

  const handleDelete = (id) => {
    if (deleteConfirm === id) {
      deleteTransaction(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  return (
    <div className="transactions-page">
      {/* Controls */}
      <div className="tx-controls">
        <div className="search-box">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-tabs">
          {["all", "income", "expense"].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? "active" : ""} ${f}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>

      {/* Count */}
      <div className="tx-count">{filtered.length} transaction{filtered.length !== 1 ? "s" : ""}</div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="empty-transactions">
          <div className="empty-icon">◎</div>
          <p>No transactions found</p>
        </div>
      ) : (
        <div className="tx-table-wrapper">
          <table className="tx-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Note</th>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} className={`tx-row ${tx.type}`}>
                  <td>
                    <div className="cat-cell">
                      <span className="cat-emoji">{CATEGORY_ICONS[tx.category] || "📦"}</span>
                      <span>{tx.category}</span>
                    </div>
                  </td>
                  <td className="note-cell">{tx.note}</td>
                  <td className="date-cell">{new Date(tx.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                  <td>
                    <span className={`type-badge ${tx.type}`}>{tx.type}</span>
                  </td>
                  <td className={`amount-cell ${tx.type}`}>
                    <span className="amount-sign">{tx.type === "income" ? "+" : "−"}</span>
                    ₹{tx.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="action-cell">
                    <button className="action-btn edit-btn" onClick={() => handleEdit(tx)} title="Edit">✎</button>
                    <button
                      className={`action-btn delete-btn ${deleteConfirm === tx.id ? "confirm" : ""}`}
                      onClick={() => handleDelete(tx.id)}
                      title={deleteConfirm === tx.id ? "Click again to confirm" : "Delete"}
                    >
                      {deleteConfirm === tx.id ? "!" : "✕"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}