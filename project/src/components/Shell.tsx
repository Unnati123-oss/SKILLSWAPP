import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useOutletContext } from 'react-router-dom';
import { Bell, BookOpen, ChevronDown, Compass, LogOut, Menu, MessageCircle, Moon, PanelLeft, Search, Settings, Sparkles, Sun, Users, Video, X } from 'lucide-react';
import { Avatar, LogoMark } from '@/components/Visuals';
import { currentUser } from '@/data/mockData';

export type ShellContext = { theme: 'light' | 'dark'; toggleTheme: () => void };

const primaryNav = [
  { to: '/discover', label: 'Discover', icon: Compass },
  { to: '/matches', label: 'Matches', icon: Sparkles, badge: '3' },
  { to: '/communities', label: 'Communities', icon: Users },
  { to: '/messages', label: 'Messages', icon: MessageCircle, badge: '2' },
];

const workspaceNav = [
  { to: '/live-room', label: 'Live rooms', icon: Video },
  { to: '/whiteboard', label: 'Whiteboard', icon: PanelLeft },
];

export function useShell(): ShellContext {
  return useOutletContext<ShellContext>();
}

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="nav-section-label">Explore</div>
      <nav className="nav-list">
        {primaryNav.map(({ to, label, icon: Icon, badge }) => (
          <NavLink key={to} to={to} onClick={onNavigate} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Icon size={19} strokeWidth={1.8} /><span>{label}</span>{badge && <b>{badge}</b>}
          </NavLink>
        ))}
      </nav>
      <div className="nav-section-label nav-section-spaced">Create & learn</div>
      <nav className="nav-list">
        {workspaceNav.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} onClick={onNavigate} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Icon size={19} strokeWidth={1.8} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export function AppShell({ theme, toggleTheme }: ShellContext) {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(`/discover${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
    setMobileOpen(false);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-top">
          <Link to="/discover" className="logo-link" onClick={() => setMobileOpen(false)}><LogoMark /></Link>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>
        <div className="profile-mini">
          <Avatar user={currentUser} size="sm" online />
          <div><strong>{currentUser.name}</strong><span>Learning in public</span></div>
          <ChevronDown size={15} />
        </div>
        <Navigation onNavigate={() => setMobileOpen(false)} />
        <div className="sidebar-bottom">
          <div className="sidebar-tip"><BookOpen size={17} /><div><strong>Keep your streak</strong><span>3 days of swapping</span></div></div>
          <NavLink to="/settings" onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><Settings size={19} /><span>Settings</span></NavLink>
          <Link to="/" className="nav-item"><LogOut size={19} /><span>Exit demo</span></Link>
        </div>
      </aside>
      {mobileOpen && <button className="sidebar-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
      <div className="shell-main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
          <form className="searchbar" onSubmit={handleSearch}>
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people, skills, communities..." aria-label="Search" />
            <kbd>⌘ K</kbd>
          </form>
          <div className="topbar-actions">
            <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}</button>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
            <Link to="/profile" className="topbar-avatar"><Avatar user={currentUser} size="sm" /></Link>
          </div>
        </header>
        <main className="page-content"><Outlet /></main>
        <nav className="mobile-nav">
          {primaryNav.slice(0, 4).map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'active' : ''}><Icon size={19} /><span>{label === 'Communities' ? 'Groups' : label}</span></NavLink>)}
        </nav>
      </div>
    </div>
  );
}
