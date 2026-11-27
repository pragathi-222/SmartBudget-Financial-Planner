import React from 'react';
import {
  BookOpen,
  Compass,
  Landmark,
  LayoutDashboard,
  LogOut,
  PiggyBank,
  UserCircle,
  Wallet,
  X,
} from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { Language, NavSection, UserProfile } from '../types/budget';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  language: Language;
  profile: UserProfile;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: NavSection; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'budget', icon: Wallet },
  { id: 'savings', icon: PiggyBank },
  { id: 'schemes', icon: Landmark },
  { id: 'literacy', icon: BookOpen },
  { id: 'planning', icon: Compass },
  { id: 'profile', icon: UserCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  language,
  profile,
  mobileOpen,
  onCloseMobile,
  onLogout,
}) => {
  const t = UI_TEXT[language];

  const handleNav = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E4E0D5]">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#EFECE2]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#14532D] text-white font-display font-bold text-base">
              ₹
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-base font-bold tracking-tight text-[#14532D]">
                {t.appName}
              </div>
              <div className="truncate text-[11px] text-[#5A6B60]">
                {language === 'kn' ? 'ಕುಟುಂಬ ಆರ್ಥಿಕ ಯೋಜಕ' : 'Household Planner'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-2 text-[#5A6B60] hover:bg-[#FAF8F3] lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1 px-3 py-4" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#394A40] hover:bg-[#F3EFE4] hover:text-[#14532D]'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-[#5A6B60]'}`} />
                <span className="truncate">{t.nav[item.id]}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Household Profile Footer */}
      <div className="border-t border-[#EFECE2] p-3">
        <button
          type="button"
          onClick={() => handleNav('profile')}
          className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-[#FAF8F3]"
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#DCFCE7] text-[#14532D] flex items-center justify-center text-xs font-bold border border-[#BBF7D0]">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-[#17231C]">
              {profile.name}
            </div>
            <div className="truncate text-xs text-[#5A6B60]">
              {profile.city} · {profile.familySize}{' '}
              {language === 'kn' ? 'ಸದಸ್ಯರು' : 'members'}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onLogout();
          }}
          className="mt-1 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-[#47584E] hover:bg-[#FEF2F2] hover:text-[#B91C1C] transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>{t.nav.logout}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
