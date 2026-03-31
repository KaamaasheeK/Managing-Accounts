const CATEGORY_ICONS = {
  Salary: "💼", Freelance: "💻", Investment: "📈", Bonus: "🏅",
  Rent: "🏠", Food: "🍛", Transport: "🚗", Utilities: "⚡",
  Health: "💊", Shopping: "🛍️", Entertainment: "🎬", Other: "📦",
};

export default function Dashboard({ transactions, totalIncome, totalExpense, balance, setActivePage }) {
  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0;

  const expenseByCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc; }, {});

  const topCategories = Object.entries(expenseByCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const maxExpense = topCategories[0]?.[1] || 1;

  return (
    <div className="dashboard">
      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card income-card">
          <div className="kpi-icon">↑</div>
          <div className="kpi-body">
            <div className="kpi-label">Total Income</div>
            <div className="kpi-value">₹{totalIncome.toLocaleString("en-IN")}</div>
          </div>
          <div className="kpi-glow income-glow" />
        </div>
        <div className="kpi-card expense-card">
          <div className="kpi-icon">↓</div>
          <div className="kpi-body">
            <div className="kpi-label">Total Expense</div>
            <div className="kpi-value">₹{totalExpense.toLocaleString("en-IN")}</div>
          </div>
          <div className="kpi-glow expense-glow" />
        </div>
        <div className={`kpi-card balance-card ${balance >= 0 ? "pos" : "neg"}`}>
          <div className="kpi-icon">◎</div>
          <div className="kpi-body">
            <div className="kpi-label">Net Balance</div>
            <div className="kpi-value">₹{Math.abs(balance).toLocaleString("en-IN")}</div>
          </div>
          <div className="kpi-glow balance-glow" />
        </div>
        <div className="kpi-card savings-card">
          <div className="kpi-icon">◑</div>
          <div className="kpi-body">
            <div className="kpi-label">Savings Rate</div>
            <div className="kpi-value">{savingsRate}%</div>
          </div>
          <div className="kpi-glow savings-glow" />
        </div>
      </div>

      <div className="dashboard-row">
        {/* Spending Breakdown */}
        <div className="dash-card spending-card">
          <div className="card-header">
            <h3>Top Spending</h3>
            <span className="card-badge">by category</span>
          </div>
          <div className="category-bars">
            {topCategories.map(([cat, amt]) => (
              <div key={cat} className="cat-bar-row">
                <div className="cat-meta">
                  <span className="cat-icon">{CATEGORY_ICONS[cat] || "📦"}</span>
                  <span className="cat-name">{cat}</span>
                </div>
                <div className="cat-bar-track">
                  <div
                    className="cat-bar-fill"
                    style={{ width: `${(amt / maxExpense) * 100}%` }}
                  />
                </div>
                <span className="cat-amt">₹{amt.toLocaleString("en-IN")}</span>
              </div>
            ))}
            {topCategories.length === 0 && <p className="empty-state">No expense data</p>}
          </div>
        </div>

        {/* Income vs Expense ratio */}
        <div className="dash-card ratio-card">
          <div className="card-header">
            <h3>Flow Ratio</h3>
            <span className="card-badge">income vs expense</span>
          </div>
          <div className="donut-wrapper">
            <svg viewBox="0 0 120 120" className="donut-svg">
              <circle cx="60" cy="60" r="48" fill="none" stroke="var(--surface-2)" strokeWidth="14" />
              {totalIncome > 0 && (
                <circle
                  cx="60" cy="60" r="48"
                  fill="none"
                  stroke="var(--accent-green)"
                  strokeWidth="14"
                  strokeDasharray={`${(totalIncome / (totalIncome + totalExpense)) * 301.6} 301.6`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                />
              )}
            </svg>
            <div className="donut-center">
              <div className="donut-pct">{totalIncome > 0 ? Math.round((totalIncome / (totalIncome + totalExpense)) * 100) : 0}%</div>
              <div className="donut-lbl">income</div>
            </div>
          </div>
          <div className="donut-legend">
            <div className="legend-item"><span className="dot green" />Income</div>
            <div className="legend-item"><span className="dot red" />Expense</div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="dash-card recent-card">
        <div className="card-header">
          <h3>Recent Activity</h3>
          <button className="view-all-btn" onClick={() => setActivePage("transactions")}>View All →</button>
        </div>
        <div className="recent-list">
          {recent.map((tx) => (
            <div key={tx.id} className="recent-item">
              <div className="recent-icon">{CATEGORY_ICONS[tx.category] || "📦"}</div>
              <div className="recent-info">
                <span className="recent-note">{tx.note}</span>
                <span className="recent-cat">{tx.category} · {tx.date}</span>
              </div>
              <div className={`recent-amt ${tx.type}`}>
                {tx.type === "income" ? "+" : "-"}₹{tx.amount.toLocaleString("en-IN")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}