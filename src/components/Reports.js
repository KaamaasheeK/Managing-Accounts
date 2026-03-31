const CATEGORY_ICONS = {
  Salary: "💼", Freelance: "💻", Investment: "📈", Bonus: "🏅",
  Rent: "🏠", Food: "🍛", Transport: "🚗", Utilities: "⚡",
  Health: "💊", Shopping: "🛍️", Entertainment: "🎬", Other: "📦",
};

const COLORS = ["#6ee7b7", "#34d399", "#10b981", "#059669", "#047857"];
const EXP_COLORS = ["#fca5a5", "#f87171", "#ef4444", "#dc2626", "#b91c1c"];

export default function Reports({ transactions, totalIncome, totalExpense, balance }) {
  // Monthly trend
  const monthlyData = transactions.reduce((acc, t) => {
    const month = t.date.slice(0, 7);
    if (!acc[month]) acc[month] = { income: 0, expense: 0 };
    acc[month][t.type] += t.amount;
    return acc;
  }, {});

  const months = Object.keys(monthlyData).sort();
  const maxMonthly = Math.max(...months.map((m) => Math.max(monthlyData[m].income, monthlyData[m].expense)), 1);

  // Category breakdown
  const incomeByCategory = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc; }, {});

  const expenseByCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc; }, {});

  const topIncome = Object.entries(incomeByCategory).sort((a, b) => b[1] - a[1]);
  const topExpense = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1]);

  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0;
  const expenseRatio = totalIncome > 0 ? ((totalExpense / totalIncome) * 100).toFixed(1) : 0;
  const txCount = transactions.length;
  const avgTx = txCount > 0 ? Math.round((totalIncome + totalExpense) / txCount) : 0;

  return (
    <div className="reports-page">
      {/* Summary Stats */}
      <div className="report-stats-row">
        <div className="stat-tile">
          <div className="stat-num">{txCount}</div>
          <div className="stat-lbl">Total Transactions</div>
        </div>
        <div className="stat-tile">
          <div className="stat-num">₹{avgTx.toLocaleString("en-IN")}</div>
          <div className="stat-lbl">Avg. Per Transaction</div>
        </div>
        <div className="stat-tile">
          <div className={`stat-num ${savingsRate >= 0 ? "green" : "red"}`}>{savingsRate}%</div>
          <div className="stat-lbl">Savings Rate</div>
        </div>
        <div className="stat-tile">
          <div className="stat-num">{expenseRatio}%</div>
          <div className="stat-lbl">Expense Ratio</div>
        </div>
      </div>

      {/* Monthly Trend Bar Chart */}
      <div className="report-card">
        <div className="card-header">
          <h3>Monthly Trend</h3>
          <div className="legend-inline">
            <span className="dot green" /> Income
            <span className="dot red" /> Expense
          </div>
        </div>
        {months.length === 0 ? (
          <p className="empty-state">No data available</p>
        ) : (
          <div className="bar-chart">
            {months.map((m) => {
              const d = monthlyData[m];
              return (
                <div key={m} className="bar-group">
                  <div className="bar-pair">
                    <div className="bar-col">
                      <div className="bar income-bar" style={{ height: `${(d.income / maxMonthly) * 160}px` }}>
                        <span className="bar-tooltip">₹{d.income.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                    <div className="bar-col">
                      <div className="bar expense-bar" style={{ height: `${(d.expense / maxMonthly) * 160}px` }}>
                        <span className="bar-tooltip">₹{d.expense.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bar-label">{new Date(m + "-01").toLocaleDateString("en-IN", { month: "short", year: "2-digit" })}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="report-row-2">
        {/* Income Breakdown */}
        <div className="report-card">
          <div className="card-header"><h3>Income Sources</h3></div>
          <div className="breakdown-list">
            {topIncome.map(([cat, amt], i) => (
              <div key={cat} className="breakdown-item">
                <div className="breakdown-left">
                  <span className="breakdown-icon">{CATEGORY_ICONS[cat] || "📦"}</span>
                  <span className="breakdown-name">{cat}</span>
                </div>
                <div className="breakdown-right">
                  <div className="breakdown-bar-track">
                    <div
                      className="breakdown-bar-fill"
                      style={{ width: `${(amt / totalIncome) * 100}%`, background: COLORS[i % COLORS.length] }}
                    />
                  </div>
                  <span className="breakdown-pct">{((amt / totalIncome) * 100).toFixed(0)}%</span>
                  <span className="breakdown-amt">₹{amt.toLocaleString("en-IN")}</span>
                </div>
              </div>
            ))}
            {topIncome.length === 0 && <p className="empty-state">No income recorded</p>}
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="report-card">
          <div className="card-header"><h3>Expense Breakdown</h3></div>
          <div className="breakdown-list">
            {topExpense.map(([cat, amt], i) => (
              <div key={cat} className="breakdown-item">
                <div className="breakdown-left">
                  <span className="breakdown-icon">{CATEGORY_ICONS[cat] || "📦"}</span>
                  <span className="breakdown-name">{cat}</span>
                </div>
                <div className="breakdown-right">
                  <div className="breakdown-bar-track">
                    <div
                      className="breakdown-bar-fill"
                      style={{ width: `${(amt / totalExpense) * 100}%`, background: EXP_COLORS[i % EXP_COLORS.length] }}
                    />
                  </div>
                  <span className="breakdown-pct">{((amt / totalExpense) * 100).toFixed(0)}%</span>
                  <span className="breakdown-amt">₹{amt.toLocaleString("en-IN")}</span>
                </div>
              </div>
            ))}
            {topExpense.length === 0 && <p className="empty-state">No expenses recorded</p>}
          </div>
        </div>
      </div>
    </div>
  );
}