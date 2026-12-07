import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types/servicePlan';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onStartNewPlan: () => void;
}

export function Header({ currentRoute, onNavigate, onStartNewPlan }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const handlePlanClick = () => {
    setMobileMenuOpen(false);
    onStartNewPlan();
  };

  const navLinks: Array<{ route: PageRoute; label: string }> = [
    { route: 'home', label: 'Home' },
    { route: 'how-it-works', label: 'How This Works' },
    { route: 'about-safety', label: 'About / Safety & Privacy' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E6DDD0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#13423C] whitespace-nowrap shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13423C] rounded-sm cursor-pointer"
        >
          Home Service Companion
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navLinks.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13423C] rounded-t-sm ${
                  isActive
                    ? 'border-[#C2462E] text-[#13423C] font-semibold'
                    : 'border-transparent text-[#58615D] hover:text-[#13423C] hover:border-[#D5C9B8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePlanClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C2462E]"
          >
            Plan a Service
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#13423C] hover:bg-[#F4EFE6] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13423C]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6DDD0] bg-[#FBF9F5] px-4 py-4 space-y-2">
          {navLinks.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F4EFE6] text-[#13423C] font-semibold'
                    : 'text-[#58615D] hover:bg-[#F4EFE6] hover:text-[#13423C]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#E6DDD0]">
            <button
              type="button"
              onClick={handlePlanClick}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer"
            >
              Plan a Service
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
