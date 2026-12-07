import { PageRoute } from '../types/servicePlan';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onStartNewPlan: () => void;
}

export function Footer({ onNavigate, onStartNewPlan }: FooterProps) {
  return (
    <footer className="border-t border-[#E6DDD0] bg-[#F4EFE6]/60 mt-20 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-display text-base font-semibold text-[#13423C]">
            Home Service Companion
          </p>
          <p className="text-xs text-[#58615D] max-w-md leading-relaxed">
            Private household planning workspace. Your service plans stay in your browser&apos;s local storage with no account required.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#58615D]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#13423C] transition-colors cursor-pointer whitespace-nowrap"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('how-it-works')}
            className="hover:text-[#13423C] transition-colors cursor-pointer whitespace-nowrap"
          >
            How This Works
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about-safety')}
            className="hover:text-[#13423C] transition-colors cursor-pointer whitespace-nowrap"
          >
            About / Safety &amp; Privacy
          </button>
          <button
            type="button"
            onClick={onStartNewPlan}
            className="font-medium text-[#C2462E] hover:text-[#A83A25] transition-colors cursor-pointer whitespace-nowrap"
          >
            Plan a Service
          </button>
        </nav>
      </div>
    </footer>
  );
}
