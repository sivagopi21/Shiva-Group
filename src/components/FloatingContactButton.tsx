import { MessageSquare } from 'lucide-react';
import type { ServiceName } from '../data/siteData';

interface FloatingContactButtonProps {
  onClick: (service?: ServiceName) => void;
}

export function FloatingContactButton({ onClick }: FloatingContactButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onClick()}
      aria-label="Open SHIVA GROUP inquiry form"
      className="shiva-gradient-btn fixed bottom-5 right-5 z-30 inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white shadow-lg shadow-[#0B1F46]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16B9ED] focus-visible:ring-offset-2"
    >
      <MessageSquare className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">Quick Inquiry</span>
    </button>
  );
}
