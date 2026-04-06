import { useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, CartesianGrid, Legend
} from "recharts";
import { Search, User, Wallet, TrendingUp, TrendingDown } from "lucide-react";

function App() {
  const [role, setRole] = useState("viewer");
  const [showForm, setShowForm] = useState(false);

  const [transactions, setTransactions] = useState([
    { id: 1, date: "01 Apr", category: "Food", amount: -500, type: "expense" },
    { id: 2, date: "02 Apr", category: "Salary", amount: 50000, type: "income" },
    { id: 3, date: "03 Apr", category: "Shopping", amount: -2000, type: "expense" },
  ]);

  const [newTransaction, setNewTransaction] = useState({
    date: "",
    category: "",
    amount: "",
    type: "expense",
  });

  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi! I can help you understand your spending 💡" }
  ]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!newTransaction.date || !newTransaction.category || !newTransaction.amount) return;

    const newEntry = {
      ...newTransaction,
      id: Date.now(),
      amount:
        newTransaction.type === "expense"
          ? -Math.abs(newTransaction.amount)
          : Math.abs(newTransaction.amount),
    };

    setTransactions([newEntry, ...transactions]);
    setShowForm(false);
    setNewTransaction({ date: "", category: "", amount: "", type: "expense" });
  };

  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((s, t) => s + Math.abs(t.amount), 0);

  const handleAsk = () => {
    if (!input) return;

    let response = "Try asking about income, expenses or savings.";

    if (input.toLowerCase().includes("expense"))
      response = `Your total expense is ₹${totalExpense}`;

    if (input.toLowerCase().includes("income"))
      response = `Your total income is ₹${totalIncome}`;

    if (input.toLowerCase().includes("save"))
      response = `You saved ₹${totalIncome - totalExpense}`;

    setMessages([...messages, { role: "user", text: input }, { role: "ai", text: response }]);
    setInput("");
  };

  const lineData = [
    { name: "Jan", balance: 20000 },
    { name: "Feb", balance: 30000 },
    { name: "Mar", balance: 25000 },
    { name: "Apr", balance: 50000 },
  ];

  const pieData = [
    { name: "Food", value: 400 },
    { name: "Transport", value: 300 },
    { name: "Shopping", value: 300 },
    { name: "Bills", value: 200 },
  ];

  const colors = ["#6366F1", "#22C55E", "#F59E0B", "#EF4444"];

  return (
    <div className="flex min-h-screen bg-[#020617] text-white">

      {/* Sidebar */}
      <aside className="w-64 bg-[#020617] border-r border-slate-800 p-6 hidden md:flex flex-col">
        <h2 className="text-xl font-semibold mb-10 text-indigo-400">💼 Cashora</h2>
        <nav className="space-y-3">
          {["Dashboard", "Transactions", "Insights"].map((item) => (
            <p key={item} className="px-3 py-2 rounded-lg text-gray-400 hover:bg-indigo-500/20 hover:text-indigo-400 cursor-pointer transition">
              {item}
            </p>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 p-6 space-y-6">

        {/* Navbar */}
        <div className="flex justify-between items-center bg-[#0F172A] p-4 rounded-xl border border-slate-800">
          <div className="flex items-center bg-slate-800 px-3 py-2 rounded-lg w-1/3">
            <Search size={16} />
            <input placeholder="Search..." className="bg-transparent outline-none ml-2 w-full" />
          </div>

          <div className="flex items-center gap-4">
            <select value={role} onChange={(e) => setRole(e.target.value)} className="bg-slate-800 px-3 py-2 rounded-lg">
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
            <User />
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card title="Balance" value="₹50,000" icon={<Wallet />} />
          <Card title="Income" value={`₹${totalIncome}`} icon={<TrendingUp />} color="text-emerald-400" />
          <Card title="Expenses" value={`₹${totalExpense}`} icon={<TrendingDown />} color="text-rose-400" />
          <Card title="Savings" value={`₹${totalIncome - totalExpense}`} />
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-3 gap-4">

          <div className="md:col-span-2 bg-[#0F172A] p-5 rounded-xl border border-slate-800">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Line dataKey="balance" stroke="#6366F1" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#0F172A] p-5 rounded-xl border border-slate-800 
                hover:border-indigo-500 transition-all duration-300">

  <div className="flex justify-between mb-4">
    <h3 className="text-sm text-gray-400">Spending Breakdown</h3>
    <span className="text-xs text-gray-500">Categories</span>
  </div>

  <ResponsiveContainer width="100%" height={250}>
    <PieChart>

      <Tooltip
        contentStyle={{
          backgroundColor: "#020617",
          border: "1px solid #334155",
          borderRadius: "8px",
        }}
      />

      <Legend />

      <Pie
        data={pieData}
        dataKey="value"
        outerRadius={80}
        innerRadius={40}   // 🔥 makes donut chart
        paddingAngle={4}
      >
        {pieData.map((_, i) => (
          <Cell key={i} fill={colors[i]} />
        ))}
      </Pie>

    </PieChart>
  </ResponsiveContainer>

</div>

        </div>

        {/* Insights */}
        <div className="bg-indigo-500/10 p-5 rounded-xl border border-slate-800">
          You spent ₹{totalExpense} this month.
        </div>

        {/* Transactions + AI */}
        <div className="grid md:grid-cols-3 gap-4">

          {/* Transactions */}
          <div className="md:col-span-2 bg-[#0F172A] p-5 rounded-xl border border-slate-800">

            <div className="flex justify-between mb-4">
              <h2 className="font-semibold">Transactions</h2>

              {role === "admin" && (
                <button onClick={() => setShowForm(true)} className="bg-indigo-500 px-4 py-2 rounded-lg">
                  + Add
                </button>
              )}
            </div>

            {showForm && (
              <div className="bg-slate-800 p-4 rounded mb-4 space-y-2">
                <input className="w-full p-2 bg-slate-900" placeholder="Date"
                  onChange={(e) => setNewTransaction({...newTransaction, date: e.target.value})} />
                <input className="w-full p-2 bg-slate-900" placeholder="Category"
                  onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})} />
                <input type="number" className="w-full p-2 bg-slate-900" placeholder="Amount"
                  onChange={(e) => setNewTransaction({...newTransaction, amount: Number(e.target.value)})} />

                <button onClick={handleAdd} className="bg-green-500 px-3 py-1 rounded">Save</button>
              </div>
            )}

            <table className="w-full text-sm">
              <tbody>
                {transactions.map(t => (
                  <tr key={t.id} className="border-b border-slate-800 hover:bg-slate-800 transition">
                    <td className="py-3">{t.date}</td>
                    <td>{t.category}</td>
                    <td className={t.amount < 0 ? "text-rose-400" : "text-emerald-400"}>
                      ₹{Math.abs(t.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>

          {/* AI Assistant */}
          <div className="bg-[#0F172A] p-5 rounded-xl border border-slate-800 flex flex-col">
            <h2 className="mb-2">🤖 AI Assistant</h2>

            <div className="flex-1 overflow-y-auto space-y-2 text-sm mb-3">
              {messages.map((msg, i) => (
                <div key={i} className={msg.role === "ai" ? "text-indigo-400" : "text-gray-300"}>
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-slate-800 px-3 py-2 rounded" />
              <button onClick={handleAsk} className="bg-indigo-500 px-3 py-2 rounded">
                Ask
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

const Card = ({ title, value, icon, color }) => (
  <motion.div whileHover={{ scale: 1.05 }} className="bg-[#0F172A] p-5 rounded-xl border border-slate-800">
    <div className="flex justify-between mb-2">{icon}</div>
    <p className="text-gray-400 text-sm">{title}</p>
    <h2 className={color}>{value}</h2>
  </motion.div>
);

export default App;