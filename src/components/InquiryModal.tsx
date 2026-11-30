import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { InquiryForm } from './InquiryForm';
import type { ServiceName } from '../data/siteData';

interface InquiryModalProps {
  open: boolean;
  service: ServiceName;
  subTopic?: string;
  onClose: () => void;
}

export function InquiryModal({ open, service, subTopic, onClose }: InquiryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F46]/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#EAF3FF] p-5 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#258BEE]">
                  SHIVA GROUP · {service}
                </p>
                <h2 id="inquiry-modal-title" className="mt-1 font-display text-2xl font-bold text-[#0B1F46]">
                  Tell us what you are looking for.
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#164A9C]/15 bg-white text-[#0B1F46] transition-colors hover:bg-[#EAF3FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <InquiryForm
              defaultService={service}
              defaultSubTopic={subTopic}
              compact
              submitLabel="Send Your Inquiry"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
