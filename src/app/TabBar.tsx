import { NavLink } from 'react-router-dom';
import { Icon, type IconName } from '../ui/Icon';

const tabs: { to: string; label: string; icon: IconName; end?: boolean }[] = [
  { to: '/', label: 'หน้าแรก', icon: 'home', end: true },
  { to: '/studio', label: 'สตูดิโอ', icon: 'studio' },
  { to: '/insight', label: 'Insight', icon: 'insight' },
  { to: '/profile', label: 'โปรไฟล์', icon: 'profile' },
];

/** Floating bottom tab bar: หน้าแรก · สตูดิโอ · Insight · โปรไฟล์. */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="แท็บหลัก">
      {tabs.map((tab) => (
        <NavLink key={tab.to} to={tab.to} end={tab.end} className="tabbar__tab">
          <span className="tabbar__icon">
            <Icon name={tab.icon} />
          </span>
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}
