import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { screenPath } from '../screens/paths';
import './TabBar.css';

export type TabId = 'home' | 'studio' | 'insight' | 'profile';

interface TabBarProps {
  /** The tab for the current screen; none when the screen sits outside the tabs. */
  active?: TabId;
  /** Screen the Home tab opens (Home changes before an account is linked). */
  homeScreen?: string;
  /** Dim the Insight tab while no account is linked. */
  insightLocked?: boolean;
  /** Ring a tab to point the user at it (first-run coach mark). */
  highlight?: TabId;
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const tabs: { id: TabId; label: string; screen: string; icon: (active: boolean) => ReactNode }[] = [
  {
    id: 'home',
    label: 'หน้าแรก',
    screen: 'HomeMain',
    icon: (a) => (
      <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={a ? 2 : 1.8}>
        <path d="M4 11l8-7 8 7v9H4z" />
      </svg>
    ),
  },
  {
    id: 'studio',
    label: 'สตูดิโอ',
    screen: 'IdeaHome',
    icon: (a) => (
      <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={a ? 2 : 1.8}>
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
      </svg>
    ),
  },
  {
    id: 'insight',
    label: 'Insight',
    screen: 'InsightHub',
    icon: (a) => (
      <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={a ? 2 : 1.8}>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'โปรไฟล์',
    screen: 'HiProfile',
    icon: (a) => (
      <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={a ? 2 : 1.8}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
      </svg>
    ),
  },
];

/** Floating bottom tab bar: หน้าแรก · สตูดิโอ · Insight · โปรไฟล์. */
export function TabBar({ active, homeScreen, insightLocked, highlight }: TabBarProps) {
  return (
    <nav className="tab-bar" aria-label="แท็บหลัก">
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        const screen = tab.id === 'home' && homeScreen ? homeScreen : tab.screen;
        const classes = [
          'tab-bar__tab',
          isActive && 'tab-bar__tab--active',
          tab.id === 'insight' && insightLocked && 'tab-bar__tab--locked',
          tab.id === highlight && 'tab-bar__tab--highlight',
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <Link
            key={tab.id}
            to={screenPath(screen)}
            className={classes}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="tab-bar__icon">{tab.icon(isActive)}</span>
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
