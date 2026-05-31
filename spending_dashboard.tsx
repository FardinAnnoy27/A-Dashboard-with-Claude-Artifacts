import { useMemo, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

const raw = [
  { date: "2026-01-04", category: "Food",          amount: 42.80 },
  { date: "2026-01-07", category: "Transport",     amount: 18.50 },
  { date: "2026-01-09", category: "Subscriptions", amount:  9.99 },
  { date: "2026-01-12", category: "Entertainment", amount: 24.00 },
  { date: "2026-01-15", category: "Utilities",     amount: 78.40 },
  { date: "2026-01-18", category: "Food",          amount: 31.20 },
  { date: "2026-01-22", category: "Transport",     amount: 12.75 },
  { date: "2026-01-26", category: "Food",          amount: 58.10 },
  { date: "2026-01-29", category: "Subscriptions", amount: 14.99 },
  { date: "2026-02-02", category: "Utilities",     amount: 64.20 },
  { date: "2026-02-05", category: "Food",          amount: 46.30 },
  { date: "2026-02-08", category: "Entertainment", amount: 32.00 },
  { date: "2026-02-11", category: "Transport",     amount: 22.40 },
  { date: "2026-02-14", category: "Food",          amount: 72.00 },
  { date: "2026-02-17", category: "Subscriptions", amount:  9.99 },
  { date: "2026-02-20", category: "Food",          amount: 38.90 },
  { date: "2026-02-23", category: "Utilities",     amount: 55.80 },
  { date: "2026-02-26", category: "Entertainment", amount: 18.50 },
  { date: "2026-03-01", category: "Transport",     amount: 18.50 },
  { date: "2026-03-04", category: "Food",          amount: 44.60 },
  { date: "2026-03-07", category: "Subscriptions", amount: 14.99 },
  { date: "2026-03-10", category: "Entertainment", amount: 28.00 },
  { date: "2026-03-13", category: "Food",          amount: 33.10 },
  { date: "2026-03-16", category: "Utilities",     amount: 81.20 },
  { date: "2026-03-19", category: "Transport",     amount: 15.00 },
  { date: "2026-03-22", category: "Food",          amount: 52.40 },
  { date: "2026-03-25", category: "Entertainment", amount: 40.00 },
  { date: "2026-03-28", category: "Food",          amount: 36.20 },
  { date: "2026-03-30", category: "Subscriptions", amount:  9.99 },
];

const MONTH_LABELS = { "2026-01": "Jan", "2026-02": "Feb", "2026-03": "Mar" };
const CAT_COLORS = {
  Food: "#c0392b", Utilities: "#e67e22",
  Entertainment: "#d4a017", Transport: "#8b5e3c", Subscriptions: "#c1440e",
};
const CATEGORIES = ["All", ...Object.keys(CAT_COLORS)];
const fmt = v => `$${v.toFixed(2)}`;

const THEMES = {
  light: {
    bg: "#fdf6ee", cardBg: "#fff", chartCardBg: "#fff8f0",
    titleText: "#3b1f0e", subText: "#8b5e3c", mutedText: "#a0714f",
    border: "#d4a87a", grid: "#f0e0d0", cursor: "#fdebd0",
    barFill: "#e67e22", tooltipBorder: "#e5d5c5",
    selectBg: "#fff8f0", selectText: "#3b1f0e",
    toggleBg: "#3b1f0e", toggleText: "#fdf6ee",
    shadow: "rgba(100,40,0,0.08)",
    tickColor: "#3b1f0e",
  },
  dark: {
    bg: "#181210", cardBg: "#231a14", chartCardBg: "#2a1f17",
    titleText: "#f5e6d3", subText: "#c4956a", mutedText: "#9a7560",
    border: "#5a3a22", grid: "#3a2518", cursor: "#3a2518",
    barFill: "#e67e22", tooltipBorder: "#5a3a22",
    selectBg: "#2a1f17", selectText: "#f5e6d3",
    toggleBg: "#f5e6d3", toggleText: "#231a14",
    shadow: "rgba(0,0,0,0.35)",
    tickColor: "#c4956a",
  },
};

export default function Dashboard() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [mode, setMode] = useState("light");
  const t = THEMES[mode];

  const filtered = useMemo(() =>
    selectedCat === "All" ? raw : raw.filter(r => r.category === selectedCat),
    [selectedCat]);

  const total = useMemo(() => filtered.reduce((s, r) => s + r.amount, 0), [filtered]);
  const txCount = filtered.length;

  const topCat = useMemo(() => {
    if (selectedCat !== "All") return selectedCat;
    const m = {};
    filtered.forEach(r => { m[r.category] = (m[r.category] || 0) + r.amount; });
    return Object.entries(m).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  }, [filtered, selectedCat]);

  const byMonth = useMemo(() => {
    const m = {};
    filtered.forEach(r => { const k = r.date.slice(0, 7); m[k] = (m[k] || 0) + r.amount; });
    return Object.entries(m).sort().map(([k, v]) => ({ month: MONTH_LABELS[k], total: +v.toFixed(2) }));
  }, [filtered]);

  const byCat = useMemo(() => {
    const m = {};
    filtered.forEach(r => { m[r.category] = (m[r.category] || 0) + r.amount; });
    return Object.entries(m).map(([name, value]) => ({ name, value: +value.toFixed(2) }));
  }, [filtered]);

  const BarTip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: t.cardBg, border: `1px solid ${t.tooltipBorder}`, borderRadius: 8, padding: "10px 14px", fontSize: 13 }}>
        <p style={{ fontWeight: 600, marginBottom: 4, color: t.titleText }}>{label}</p>
        <p style={{ color: "#e67e22" }}>Total: <b>{fmt(payload[0].value)}</b></p>
      </div>
    );
  };

  const PieTip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const { name, value } = payload[0];
    return (
      <div style={{ background: t.cardBg, border: `1px solid ${t.tooltipBorder}`, borderRadius: 8, padding: "10px 14px", fontSize: 13 }}>
        <p style={{ fontWeight: 600, color: CAT_COLORS[name] }}>{name}</p>
        <p style={{ color: t.titleText }}>{fmt(value)}</p>
      </div>
    );
  };

  const tile = (label, value, sub, color) => (
    <div style={{
      background: t.cardBg, borderRadius: 14, padding: "20px 24px", flex: 1, minWidth: 160,
      borderTop: `4px solid ${color}`, boxShadow: `0 2px 12px ${t.shadow}`
    }}>
      <p style={{ fontSize: 12, color: t.mutedText, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{label}</p>
      <p style={{ fontSize: 26, fontWeight: 700, color: t.titleText }}>{value}</p>
      {sub && <p style={{ fontSize: 12, color: t.subText, marginTop: 4 }}>{sub}</p>}
    </div>
  );

  return (
    <div style={{ background: t.bg, minHeight: "100vh", padding: "28px 20px", fontFamily: "system-ui, sans-serif", transition: "background 0.25s" }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.titleText, marginBottom: 4 }}>Spending Dashboard</h1>
          <p style={{ fontSize: 13, color: t.subText }}>Jan – Mar 2026</p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {/* Category dropdown */}
          <label style={{ fontSize: 13, fontWeight: 600, color: t.titleText }}>Category:</label>
          <select
            value={selectedCat}
            onChange={e => setSelectedCat(e.target.value)}
            style={{
              padding: "8px 36px 8px 14px", borderRadius: 8, border: `1.5px solid ${t.border}`,
              background: t.selectBg, color: t.selectText, fontSize: 14, fontWeight: 500,
              cursor: "pointer", appearance: "none",
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%238b5e3c' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
              boxShadow: `0 1px 4px ${t.shadow}`
            }}
          >
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          {/* Dark/Light toggle */}
          <button
            onClick={() => setMode(m => m === "light" ? "dark" : "light")}
            style={{
              padding: "8px 16px", borderRadius: 8, border: "none",
              background: t.toggleBg, color: t.toggleText,
              fontSize: 13, fontWeight: 600, cursor: "pointer",
              boxShadow: `0 1px 4px ${t.shadow}`, transition: "background 0.25s, color 0.25s",
              display: "flex", alignItems: "center", gap: 6
            }}
          >
            {mode === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </div>

      {/* Tiles */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
        {tile("Total Spending", fmt(total), "Across filtered data", "#e67e22")}
        {tile("Transactions", txCount, "Recorded entries", "#8b5e3c")}
        {tile("Top Category", topCat, "Highest spend", "#c0392b")}
      </div>

      {/* Charts */}
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <div style={{ background: t.chartCardBg, borderRadius: 14, padding: "20px 16px 12px", flex: "2 1 340px", boxShadow: `0 2px 12px ${t.shadow}` }}>
          <p style={{ fontSize: 14, fontWeight: 600, color: t.titleText, marginBottom: 16 }}>Monthly Spending</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byMonth} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={t.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 13, fill: t.tickColor }} />
              <YAxis tickFormatter={v => `$${v}`} tick={{ fontSize: 12, fill: t.tickColor }} width={56} />
              <Tooltip content={<BarTip />} cursor={{ fill: t.cursor }} />
              <Bar dataKey="total" fill={t.barFill} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: t.chartCardBg, borderRadius: 14, padding: "20px 16px 12px", flex: "1 1 280px", boxShadow: `0 2px 12px ${t.shadow}` }}>
          <p style={{ fontSize: 14, fontWeight: 600, color: t.titleText, marginBottom: 16 }}>Spending by Category</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={byCat} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                {byCat.map(entry => <Cell key={entry.name} fill={CAT_COLORS[entry.name] || "#cbd5e1"} />)}
              </Pie>
              <Tooltip content={<PieTip />} />
              <Legend iconType="circle" iconSize={10} formatter={v => <span style={{ fontSize: 12, color: t.titleText }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
