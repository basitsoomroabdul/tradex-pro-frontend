 "use client";

import { useState } from "react";
import {
  Activity, ArrowDownLeft, ArrowUpRight, Bell, ChevronDown, CircleHelp,
  Command, Eye, EyeOff, Home, LayoutDashboard, Menu, MoreHorizontal,
  Plus, Search, Settings, ShieldCheck, Wallet, X, ArrowLeftRight,
  Users, CandlestickChart, Copy, Check, TrendingUp, Clock3
} from "lucide-react";

const markets = [
  { pair: "BTC / USDT", name: "Bitcoin", price: "67,842.50", change: "+2.84%", up: true, icon: "₿", color: "orange" },
  { pair: "ETH / USDT", name: "Ethereum", price: "3,524.18", change: "+1.62%", up: true, icon: "◆", color: "purple" },
  { pair: "BNB / USDT", name: "BNB", price: "598.42", change: "-0.48%", up: false, icon: "◆", color: "yellow" },
  { pair: "SOL / USDT", name: "Solana", price: "182.76", change: "+5.21%", up: true, icon: "◎", color: "mint" },
];

const initialActivity = [
  { id: "TX-804921", type: "Deposit", detail: "USDT · TRC20", amount: "+ 250.00 USDT", date: "Today, 10:42 AM", status: "Completed", positive: true },
  { id: "TX-804917", type: "Buy", detail: "BTC / USDT", amount: "− 120.00 USDT", date: "Today, 09:18 AM", status: "Completed", positive: false },
  { id: "TX-804903", type: "Withdrawal", detail: "USDT · BEP20", amount: "− 75.00 USDT", date: "Yesterday", status: "Pending", positive: false },
];

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [hideBalance, setHideBalance] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [tab, setTab] = useState("All");
  const [copied, setCopied] = useState(false);

  const showDemo = (name: string) => {
    setNotice(`${name} is a demo screen. Connect your secure backend to enable live transactions.`);
    window.setTimeout(() => setNotice(""), 4200);
  };

  const nav = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Markets", icon: CandlestickChart },
    { label: "Wallet", icon: Wallet },
    { label: "Buy / Sell", icon: ArrowLeftRight },
    { label: "My Team", icon: Users },
  ];

  const activity = initialActivity.filter((item) => tab === "All" || item.type === tab);

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Activity size={22}/></div>
          <div><b>TradeX <span>Pro</span></b><small>TRADING PLATFORM</small></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={19}/></button>
        </div>
        <div className="workspace"><div className="workspace-icon">T</div><div><b>Personal account</b><small>UID: 8024 6190</small></div><ChevronDown size={15}/></div>
        <p className="nav-caption">MENU</p>
        <nav>{nav.map(({label, icon: Icon}) => (
          <button key={label} className={`nav-link ${active === label ? "selected" : ""}`} onClick={() => {setActive(label); setMobileOpen(false); if(label !== "Overview") showDemo(label);}}>
            <Icon size={18}/><span>{label}</span>{label === "Wallet" && <span className="nav-dot"/>}
          </button>
        ))}</nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><ShieldCheck size={18}/></div><b>Your account is protected</b><p>Keep your security settings up to date.</p><button onClick={() => showDemo("Security settings")}>Security center <ArrowUpRight size={14}/></button></div>
          <button className="nav-link" onClick={() => showDemo("Settings")}><Settings size={18}/>Settings</button>
          <button className="nav-link" onClick={() => showDemo("Help center")}><CircleHelp size={18}/>Help center</button>
          <div className="profile"><div className="avatar">AB</div><div><b>Abdul Basit</b><small>Verified account</small></div><MoreHorizontal size={20}/></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="top-left"><button className="menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu/></button><div className="crumb">Pages <span>/</span> <b>{active}</b></div></div>
          <div className="top-actions"><div className="searchbox"><Search size={16}/><span>Search markets, assets...</span><kbd>⌘ K</kbd></div><button className="icon-button" onClick={() => showDemo("Notifications")} aria-label="Notifications"><Bell size={18}/><i/></button><button className="support-button" onClick={() => showDemo("Support")}> <CircleHelp size={16}/> Support</button></div>
        </header>

        <div className="content">
          <div className="welcome-row"><div><p className="eyebrow">SUNDAY, DECEMBER 13, 2026</p><h1>Good afternoon, Abdul <span>✦</span></h1><p className="subheading">Here’s what’s happening with your portfolio today.</p></div><button className="outline-button" onClick={() => showDemo("Account statement")}><Clock3 size={16}/> Account statement</button></div>

          <section className="balance-card">
            <div className="balance-main">
              <div className="balance-label">Total estimated balance <button onClick={() => setHideBalance(!hideBalance)} aria-label="Toggle balance">{hideBalance ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div>
              <div className="balance-value">{hideBalance ? "••••••••" : "12,480.50"} <span>USDT</span></div>
              <div className="balance-note"><span className="green-pill"><TrendingUp size={13}/> +4.28%</span><span>vs. last 30 days</span></div>
              <div className="balance-actions"><button className="primary-button" onClick={() => showDemo("Deposit") }><ArrowDownLeft size={16}/> Deposit</button><button className="light-button" onClick={() => showDemo("Withdraw")}><ArrowUpRight size={16}/> Withdraw</button><button className="light-button" onClick={() => showDemo("Transfer")}><ArrowLeftRight size={16}/> Transfer</button></div>
            </div>
            <div className="balance-side"><div className="side-top"><span>Portfolio performance</span><span className="period">30 days <ChevronDown size={13}/></span></div><div className="chart-value">+$512.80 <span>+4.28%</span></div><svg className="chart" viewBox="0 0 440 112" preserveAspectRatio="none" aria-label="Illustrative portfolio performance chart"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#32d6a0" stopOpacity=".25"/><stop offset="100%" stopColor="#32d6a0" stopOpacity="0"/></linearGradient></defs><path d="M0 87 C20 80 28 88 44 72 S72 75 89 60 S112 69 132 52 S159 65 178 45 S204 55 223 38 S246 47 267 32 S289 42 309 26 S336 39 352 19 S377 32 394 13 S422 22 440 5 L440 112 L0 112Z" fill="url(#fill)"/><path d="M0 87 C20 80 28 88 44 72 S72 75 89 60 S112 69 132 52 S159 65 178 45 S204 55 223 38 S246 47 267 32 S289 42 309 26 S336 39 352 19 S377 32 394 13 S422 22 440 5" fill="none" stroke="#32d6a0" strokeWidth="2.5" strokeLinecap="round"/></svg><div className="chart-labels"><span>Nov 14</span><span>Nov 21</span><span>Nov 28</span><span>Dec 05</span><span>Dec 13</span></div></div>
          </section>

          <div className="section-heading"><div><h2>Quick actions</h2><p>Manage your assets in a few clicks.</p></div></div>
          <div className="quick-grid">
            <button className="quick-card" onClick={() => showDemo("Buy crypto")}><div className="quick-icon buy"><ArrowDownLeft size={19}/></div><span><b>Buy crypto</b><small>Purchase digital assets</small></span><ArrowUpRight className="quick-arrow" size={16}/></button>
            <button className="quick-card" onClick={() => showDemo("Sell crypto")}><div className="quick-icon sell"><ArrowUpRight size={19}/></div><span><b>Sell crypto</b><small>Convert assets to USDT</small></span><ArrowUpRight className="quick-arrow" size={16}/></button>
            <button className="quick-card" onClick={() => showDemo("Invite friends")}><div className="quick-icon invite"><Users size={19}/></div><span><b>Invite friends</b><small>Grow your referral team</small></span><ArrowUpRight className="quick-arrow" size={16}/></button>
            <button className="quick-card" onClick={() => showDemo("Rewards")}><div className="quick-icon rewards"><Plus size={19}/></div><span><b>Rewards hub</b><small>Explore available rewards</small></span><ArrowUpRight className="quick-arrow" size={16}/></button>
          </div>

          <div className="two-columns">
            <section className="panel market-panel">
              <div className="panel-heading"><div><h2>Market overview</h2><p>Popular trading pairs</p></div><button className="text-button" onClick={() => showDemo("All markets")}>View markets <ArrowUpRight size={14}/></button></div>
              <div className="market-head"><span>ASSET</span><span>LAST PRICE</span><span>24H CHANGE</span></div>
              {markets.map((m) => <div className="market-row" key={m.pair}><div className="asset"><div className={`coin ${m.color}`}>{m.icon}</div><div><b>{m.pair}</b><small>{m.name}</small></div></div><b className="price">{m.price}</b><span className={`change ${m.up ? "positive" : "negative"}`}>{m.change}</span></div>)}
            </section>

            <section className="panel activity-panel">
              <div className="panel-heading"><div><h2>Recent activity</h2><p>Your latest transactions</p></div><button className="more-button" onClick={() => showDemo("Transaction history")}><MoreHorizontal/></button></div>
              <div className="activity-tabs">{["All","Deposit","Buy","Withdrawal"].map(t=><button key={t} className={tab===t?"tab-active":""} onClick={()=>setTab(t)}>{t}</button>)}</div>
              <div className="activity-list">{activity.length ? activity.map((item)=><div className="activity-row" key={item.id}><div className={`activity-icon ${item.positive?"in":"out"}`}>{item.positive?<ArrowDownLeft size={16}/>:<ArrowUpRight size={16}/>}</div><div className="activity-detail"><b>{item.type}</b><small>{item.detail} · {item.date}</small></div><div className="activity-amount"><b className={item.positive?"positive":""}>{item.amount}</b><small className={item.status==="Pending"?"pending":"completed"}>{item.status}</small></div></div>):<div className="empty">No {tab.toLowerCase()} transactions to show.</div>}</div>
              <button className="history-link" onClick={() => showDemo("Full transaction history")}>View all transactions <ArrowUpRight size={14}/></button>
            </section>
          </div>
          <footer><span>© 2026 TradeX Pro. All rights reserved.</span><span><ShieldCheck size={13}/> Secure demo environment</span></footer>
        </div>
      </section>
      {notice && <div className="toast"><div className="toast-check"><Check size={16}/></div><span>{notice}</span><button onClick={()=>setNotice("")}><X size={16}/></button></div>}
      <nav className="mobile-nav"><button className="active" onClick={()=>setActive("Overview")}><Home size={18}/>Home</button><button onClick={()=>showDemo("Buy")}><ArrowDownLeft size={18}/>Buy</button><button onClick={()=>showDemo("Team")}><Users size={18}/>Team</button><button onClick={()=>showDemo("Sell")}><ArrowUpRight size={18}/>Sell</button><button onClick={()=>showDemo("Wallet")}><Wallet size={18}/>Wallet</button></nav>
    </main>
  );
}