 "use client";

import { useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Command, Compass, CreditCard, FileImage,
  Film, LayoutDashboard, LifeBuoy, Link2, Menu, MoreHorizontal,
  Plus, Search, Settings, Sparkles, Users, WandSparkles, X, Instagram,
  Facebook, Youtube, Eye, Heart, MessageCircle, Share2, CalendarDays
} from "lucide-react";

type NavItem = { label: string; icon: React.ElementType; group: string };

const navItems: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, group: "WORKSPACE" },
  { label: "Generated Feed", icon: FileImage, group: "CREATE" },
  { label: "Generated Reels", icon: Film, group: "CREATE" },
  { label: "Content Library", icon: Compass, group: "MANAGE" },
  { label: "Social Accounts", icon: Link2, group: "MANAGE" },
];

const metrics = [
  { label: "Total Followers", value: "24,890", change: "+12.8%", positive: true, note: "vs. previous 30 days", icon: Users },
  { label: "Total Reach", value: "186.4K", change: "+8.4%", positive: true, note: "vs. previous 30 days", icon: Eye },
  { label: "Engagement Rate", value: "4.82%", change: "+0.6%", positive: true, note: "vs. previous 30 days", icon: Heart },
  { label: "Content Published", value: "38", change: "-2.1%", positive: false, note: "vs. previous 30 days", icon: FileImage },
];

const chartData = [34, 42, 38, 52, 47, 61, 55, 68, 59, 76, 70, 86, 78, 94, 82, 100, 89, 108, 98, 116, 105, 126, 113, 136, 121, 146, 132, 154, 142, 166];

function Sidebar({ active, setActive, mobileOpen, setMobileOpen }: {
  active: string; setActive: (v: string) => void; mobileOpen: boolean; setMobileOpen: (v: boolean) => void;
}) {
  return <>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <div className="brand-lockup">
        <div className="brand-symbol"><span>V</span><i>✦</i></div>
        <div><strong>Vennn <b>Studio</b></strong><small>AI SOCIAL STUDIO</small></div>
        <button className="icon-btn collapse-btn" aria-label="Collapse sidebar"><ChevronLeft size={16}/></button>
      </div>

      <button className="workspace-switch">
        <div className="workspace-avatar">V</div>
        <div className="workspace-copy"><strong>Vennn Workspace</strong><small>Free workspace</small></div>
        <ChevronDown size={15}/>
      </button>

      <div className="sidebar-scroll">
        {["WORKSPACE", "CREATE", "MANAGE"].map(group => (
          <div className="nav-group" key={group}>
            <p className="nav-heading">{group}</p>
            {navItems.filter(item => item.group === group).map(item => {
              const Icon = item.icon;
              return <button key={item.label} onClick={() => { setActive(item.label); setMobileOpen(false); }}
                className={`nav-item ${active === item.label ? "active" : ""}`}>
                <Icon size={18}/><span>{item.label}</span>
                {item.label === "Generated Feed" && <span className="new-pill">NEW</span>}
              </button>;
            })}
          </div>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="credits-card">
          <div className="credits-top"><span><Sparkles size={14}/> AI Credits</span><strong>120 / 200</strong></div>
          <div className="progress"><span /></div>
          <small>Your monthly credits</small>
          <button className="upgrade-btn">Upgrade plan <ArrowUpRight size={14}/></button>
        </div>
        <button className="nav-item"><Settings size={18}/>Settings</button>
        <button className="nav-item"><CircleHelp size={18}/>Help center</button>
        <div className="user-profile">
          <div className="user-avatar">TS</div>
          <div className="user-copy"><strong>Studio Admin</strong><small>admin@vennn.studio</small></div>
          <MoreHorizontal size={18}/>
        </div>
      </div>
    </aside>
  </>;
}

function EngagementChart() {
  return <div className="chart-wrap">
    <div className="chart-y-labels"><span>20K</span><span>15K</span><span>10K</span><span>5K</span><span>0</span></div>
    <div className="chart-main">
      <div className="chart-grid">{[0,1,2,3,4].map(x => <span key={x}/>)}</div>
      <svg viewBox="0 0 720 190" preserveAspectRatio="none" className="line-chart" role="img" aria-label="Reach trend chart">
        <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8B5CF6" stopOpacity=".22"/><stop offset="100%" stopColor="#8B5CF6" stopOpacity="0"/></linearGradient></defs>
        <path d={`M 0 160 ${chartData.map((v,i)=>`L ${(i/(chartData.length-1))*720} ${170-v}`).join(" ")} L 720 190 L 0 190 Z`} fill="url(#chartFill)"/>
        <polyline points={chartData.map((v,i)=>`${(i/(chartData.length-1))*720},${170-v}`).join(" ")} fill="none" stroke="#8657E8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <div className="chart-x-labels"><span>Nov 08</span><span>Nov 13</span><span>Nov 18</span><span>Nov 23</span><span>Nov 28</span><span>Dec 07</span></div>
    </div>
  </div>;
}

function PlatformIcon({ platform }: { platform: string }) {
  if (platform === "Instagram") return <span className="platform-icon instagram"><Instagram size={15}/></span>;
  if (platform === "Facebook") return <span className="platform-icon facebook"><Facebook size={15}/></span>;
  return <span className="platform-icon youtube"><Youtube size={15}/></span>;
}

export default function Dashboard() {
  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [period, setPeriod] = useState("Last 30 days");
  const [showNotifications, setShowNotifications] = useState(false);

  return <div className="app-shell">
    <Sidebar active={active} setActive={setActive} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/>
    <main className="main-area">
      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>{active}</strong></div>
        </div>
        <div className="topbar-actions">
          <button className="search-trigger"><Search size={16}/><span>Search anything...</span><kbd>⌘ K</kbd></button>
          <button className="icon-btn notification-btn" onClick={() => setShowNotifications(!showNotifications)} aria-label="Notifications"><Bell size={18}/><i/></button>
          {showNotifications && <div className="notification-popover"><strong>Notifications</strong><p>You’re all caught up.</p></div>}
          <div className="top-avatar">TS</div>
        </div>
      </header>

      <div className="page-content">
        <section className="welcome-row">
          <div>
            <div className="eyebrow"><span className="live-dot"/> YOUR CREATIVE COMMAND CENTER</div>
            <h1>Good morning, <span>Studio Admin</span> <span className="wave">✦</span></h1>
            <p>Here’s what’s happening with your social media today.</p>
          </div>
          <button className="primary-btn" onClick={() => setActive("Generated Feed")}><Plus size={17}/> Create content</button>
        </section>

        <section className="filter-row">
          <div className="brand-filter"><div className="brand-mini">V</div><span>All brands</span><ChevronDown size={15}/></div>
          <div className="filter-right"><span className="updated-label"><span className="live-dot"/> Updated just now</span>
            <button className="date-filter" onClick={() => setPeriod(period === "Last 30 days" ? "Last 7 days" : period === "Last 7 days" ? "Last 90 days" : "Last 30 days")}><CalendarDays size={15}/>{period}<ChevronDown size={14}/></button>
          </div>
        </section>

        <section className="metric-grid">
          {metrics.map((metric) => { const Icon = metric.icon; return <article className="metric-card" key={metric.label}>
            <div className="metric-top"><span>{metric.label}</span><span className="metric-icon"><Icon size={17}/></span></div>
            <div className="metric-value">{metric.value}</div>
            <div className="metric-foot"><span className={metric.positive ? "change positive" : "change negative"}>{metric.positive ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {metric.change}</span><span>{metric.note}</span></div>
          </article>; })}
        </section>

        <section className="dashboard-grid">
          <article className="panel performance-panel">
            <div className="panel-header"><div><h2>Performance overview</h2><p>Track your audience reach over time</p></div><button className="more-btn"><MoreHorizontal size={19}/></button></div>
            <div className="chart-legend"><span><i className="legend-purple"/> Reach</span><span><i className="legend-grey"/> Impressions</span></div>
            <EngagementChart/>
          </article>

          <article className="panel audience-panel">
            <div className="panel-header"><div><h2>Audience overview</h2><p>Your community at a glance</p></div><button className="more-btn"><MoreHorizontal size={19}/></button></div>
            <div className="audience-total"><strong>24,890</strong><span className="change positive"><ArrowUpRight size={14}/> 12.8%</span></div>
            <p className="audience-caption">Total followers across platforms</p>
            <div className="audience-bars">
              <div><div className="bar-label"><span><PlatformIcon platform="Instagram"/> Instagram</span><strong>15,420</strong></div><div className="bar-track"><i style={{width:"62%"}}/></div></div>
              <div><div className="bar-label"><span><PlatformIcon platform="Facebook"/> Facebook</span><strong>7,230</strong></div><div className="bar-track"><i style={{width:"29%"}}/></div></div>
              <div><div className="bar-label"><span><PlatformIcon platform="YouTube"/> YouTube</span><strong>2,240</strong></div><div className="bar-track"><i style={{width:"9%"}}/></div></div>
            </div>
            <button className="text-link" onClick={() => setActive("Social Accounts")}>View connected accounts <ArrowUpRight size={14}/></button>
          </article>
        </section>

        <section className="lower-grid">
          <article className="panel content-panel">
            <div className="panel-header"><div><h2>Top performing content</h2><p>Your best content in the selected period</p></div><button className="view-all" onClick={() => setActive("Content Library")}>View all <ArrowUpRight size={14}/></button></div>
            <div className="content-table">
              <div className="table-head"><span>CONTENT</span><span>PLATFORM</span><span>REACH</span><span>ENGAGEMENT</span></div>
              {[
                {title:"5 Tips to grow your brand",type:"Carousel · Dec 04",platform:"Instagram",reach:"18.2K",eng:"8.4%"},
                {title:"Behind the scenes — Studio",type:"Reel · Dec 02",platform:"Instagram",reach:"12.8K",eng:"7.2%"},
                {title:"Your weekly inspiration",type:"Post · Nov 29",platform:"Facebook",reach:"9.6K",eng:"5.8%"}
              ].map((item,i)=><div className="table-row" key={item.title}>
                <div className="content-title"><div className={`content-thumb thumb-${i+1}`}>{i===1?<Film size={18}/>:<FileImage size={18}/>}</div><div><strong>{item.title}</strong><small>{item.type}</small></div></div>
                <div className="platform-cell"><PlatformIcon platform={item.platform}/><span>{item.platform}</span></div>
                <strong className="table-number">{item.reach}</strong><strong className="table-number">{item.eng}</strong>
              </div>)}
            </div>
          </article>

          <article className="panel insight-panel">
            <div className="insight-heading"><div className="ai-spark"><WandSparkles size={17}/></div><div><h2>AI insights</h2><p>Ideas powered by your performance</p></div><span className="beta-tag">BETA</span></div>
            <div className="insight-item"><span className="insight-number">01</span><div><strong>Carousels are your strength</strong><p>Your carousel posts get 32% more saves. Try publishing 2 more this week.</p></div></div>
            <div className="insight-item"><span className="insight-number">02</span><div><strong>Best time to publish</strong><p>Your audience is most active around 7–9 PM on weekdays.</p></div></div>
            <button className="insight-action" onClick={() => setActive("Generated Feed")}><Sparkles size={15}/> Generate content from insights <ArrowUpRight size={14}/></button>
          </article>
        </section>

        <footer className="page-footer"><span>© 2026 Vennn Studio</span><span>Made for creators, by creators <span className="footer-heart">✦</span></span></footer>
      </div>
    </main>
  </div>;
}
