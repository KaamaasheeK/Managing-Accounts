import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import AddTransaction from "./components/AddTransaction";
import Reports from "./components/Reports";
import "./styles/App.css";
import "./styles/Sidebar.css";
import "./styles/Dashboard.css";
import "./styles/Transactions.css";
import "./styles/AddTransaction.css";
import "./styles/Reports.css";

const STORAGE_KEY = "fintrack_transactions";

const seedData = [
  { id: 1, type: "income", category: "Salary", amount: 85000, note: "Monthly salary", date: "2026-03-01" },
  { id: 2, type: "expense", category: "Rent", amount: 18000, note: "House rent", date: "2026-03-02" },
  { id: 3, type: "expense", category: "Food", amount: 4200, note: "Groceries & dining", date: "2026-03-05" },
  { id: 4, type: "income", category: "Freelance", amount: 12000, note: "Design project", date: "2026-03-10" },
  { id: 5, type: "expense", category: "Transport", amount: 2800, note: "Fuel & Uber", date: "2026-03-12" },
  { id: 6, type: "expense", category: "Utilities", amount: 3500, note: "Electricity & internet", date: "2026-03-15" },
  { id: 7, type: "income", category: "Investment", amount: 6500, note: "Dividend payout", date: "2026-03-18" },
  { id: 8, type: "expense", category: "Health", amount: 1800, note: "Pharmacy & checkup", date: "2026-03-20" },
  { id: 9, type: "expense", category: "Shopping", amount: 5600, note: "Clothes & accessories", date: "2026-03-22" },
  { id: 10, type: "income", category: "Bonus", amount: 10000, note: "Performance bonus", date: "2026-03-25" },
];

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [transactions, setTransactions] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : seedData;
  });
  const [editItem, setEditItem] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx) => {
    setTransactions((prev) => [...prev, { ...tx, id: Date.now() }]);
    setActivePage("transactions");
  };

  const updateTransaction = (updated) => {
    setTransactions((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    setEditItem(null);
    setActivePage("transactions");
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleEdit = (tx) => {
    setEditItem(tx);
    setActivePage("add");
  };

  const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const pages = { dashboard: Dashboard, transactions: Transactions, add: AddTransaction, reports: Reports };
  const PageComponent = pages[activePage];

  return (
    <div className={`app-shell ${sidebarOpen ? "sidebar-expanded" : ""}`}>
      <Sidebar
        activePage={activePage}
        setActivePage={(p) => { setActivePage(p); setSidebarOpen(false); }}
        balance={balance}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <main className="main-content">
        <div className="topbar">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <span /><span /><span />
          </button>
          <div className="topbar-title">
            {activePage === "dashboard" && "Overview"}
            {activePage === "transactions" && "Transactions"}
            {activePage === "add" && (editItem ? "Edit Transaction" : "Add Transaction")}
            {activePage === "reports" && "Reports & Analytics"}
          </div>
          <div className="topbar-date">{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
        </div>
        <div className="page-body">
          <PageComponent
            transactions={transactions}
            addTransaction={addTransaction}
            updateTransaction={updateTransaction}
            deleteTransaction={deleteTransaction}
            handleEdit={handleEdit}
            editItem={editItem}
            setEditItem={setEditItem}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            balance={balance}
            setActivePage={setActivePage}
          />
        </div>
      </main>
    </div>
  );
}