import { Activity, LayoutDashboard, MapPin, Settings, Wallet } from 'lucide-react';

const items = [
  { id: 'home', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pocket', label: 'Pocket', icon: Wallet },
  { id: 'station', label: 'Station', icon: MapPin },
  { id: 'history', label: 'Activity', icon: Activity },
  { id: 'settings', label: 'Settings', icon: Settings }
];

export default function BottomNav({ page, onChange }) {
  const activePage = page === 'profile' || page === 'about' ? 'settings' : page;

  return (
    <nav className="bottom-nav" aria-label="Navigasi utama">
      {items.map(({ id, label, icon: Icon }) => (
        <button
          type="button"
          className={`nav-item ${activePage === id ? 'active' : ''}`}
          key={id}
          onClick={() => onChange(id)}
          aria-current={activePage === id ? 'page' : undefined}
        >
          <Icon size={19} strokeWidth={activePage === id ? 2.4 : 1.8} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
