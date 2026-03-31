const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "⬡" },
  { id: "transactions", label: "Transactions", icon: "⇄" },
  { id: "add", label: "Add Entry", icon: "✦" },
  { id: "reports", label: "Reports", icon: "◈" },
];

export default function Sidebar({ activePage, setActivePage, balance, sidebarOpen, setSidebarOpen }) {
  return (
    <>
      {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-icon">◈</span>
          <span className="brand-name">FinTrack</span>
        </div>

        <div className="sidebar-balance-card">
          <div className="balance-label">Net Balance</div>
          <div className={`balance-amount ${balance >= 0 ? "positive" : "negative"}`}>
            ₹{Math.abs(balance).toLocaleString("en-IN")}
          </div>
          <div className="balance-tag">{balance >= 0 ? "Surplus" : "Deficit"}</div>
        </div>

        <nav className="sidebar-nav">
          {NAV.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => setActivePage(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {activePage === item.id && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="footer-text">FinTrack v1.0</div>
          <div className="footer-sub">Local · Secure · Fast</div>
        </div>
      </aside>
    </>
  );
}