import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { ArchivePlate } from '../data/plates';

interface CatalogModalProps {
  isOpen: boolean;
  plates: ArchivePlate[];
  initialPlateId: string;
  onClose: () => void;
}

export function CatalogModal({
  isOpen,
  plates,
  initialPlateId,
  onClose,
}: CatalogModalProps) {
  const [selectedPlateId, setSelectedPlateId] = useState(initialPlateId);
  const [inquiryType, setInquiryType] = useState<'print' | 'licensing'>('print');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedPlateId(initialPlateId);
      setSubmitted(false);
    }
  }, [isOpen, initialPlateId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedPlate =
    plates.find((p) => p.id === selectedPlateId) ?? plates[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-[4px] p-6 md:p-8 flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-widest text-light-on-surface-variant">
              Solstice Archive Studio
            </span>
            <h2
              id="catalog-modal-title"
              className="font-headline text-[24px] leading-[30px] tracking-[-0.25px] font-medium text-light-on-surface"
            >
              Request Print Catalog
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close catalog request dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col gap-4 py-4">
            <div className="flex items-center gap-3 text-light-primary">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container border border-light-outline-variant">
                <Check className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-title text-[16px] font-semibold text-light-on-surface">
                Catalog request logged
              </span>
            </div>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
              Thank you, {name || 'collector'}. A PDF edition sheet with archival
              specifications for{' '}
              <span className="font-medium text-light-on-surface">
                {selectedPlate.title}
              </span>{' '}
              has been queued for {email}.
            </p>
            <div className="flex items-center justify-between gap-4 pt-2 border-t border-light-outline-variant">
              <a
                href={`mailto:studio@solsticearchive.org?subject=${encodeURIComponent(
                  `Catalog Request: ${selectedPlate.title}`
                )}`}
                className="font-label text-[13px] text-light-primary underline underline-offset-4"
              >
                Email studio directly
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-light-primary text-light-on-primary rounded-[4px] font-label text-[14px] font-medium hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="catalog-plate"
                className="font-label text-[13px] font-medium text-light-on-surface"
              >
                Plate Selection
              </label>
              <select
                id="catalog-plate"
                value={selectedPlateId}
                onChange={(e) => setSelectedPlateId(e.target.value)}
                className="w-full px-3 py-2 bg-light-surface border border-light-outline-variant rounded-[4px] font-body text-[14px] text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
              >
                {plates.map((plate) => (
                  <option key={plate.id} value={plate.id}>
                    {plate.number} · {plate.title} ({plate.editionSize})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-medium text-light-on-surface">
                Inquiry Type
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setInquiryType('print')}
                  className={`px-3 py-2 rounded-[4px] border text-left font-label text-[13px] transition-colors duration-150 cursor-pointer ${
                    inquiryType === 'print'
                      ? 'border-accent bg-light-surface-container-low text-light-on-surface font-medium'
                      : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                  }`}
                >
                  Exhibition Print
                </button>
                <button
                  type="button"
                  onClick={() => setInquiryType('licensing')}
                  className={`px-3 py-2 rounded-[4px] border text-left font-label text-[13px] transition-colors duration-150 cursor-pointer ${
                    inquiryType === 'licensing'
                      ? 'border-accent bg-light-surface-container-low text-light-on-surface font-medium'
                      : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                  }`}
                >
                  Curatorial Licensing
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="catalog-name"
                  className="font-label text-[13px] font-medium text-light-on-surface"
                >
                  Name
                </label>
                <input
                  id="catalog-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full px-3 py-2 bg-light-surface border border-light-outline-variant rounded-[4px] font-body text-[14px] text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="catalog-email"
                  className="font-label text-[13px] font-medium text-light-on-surface"
                >
                  Email
                </label>
                <input
                  id="catalog-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="curator@gallery.org"
                  className="w-full px-3 py-2 bg-light-surface border border-light-outline-variant rounded-[4px] font-body text-[14px] text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="catalog-notes"
                className="font-label text-[13px] font-medium text-light-on-surface"
              >
                Notes (optional)
              </label>
              <textarea
                id="catalog-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Framing preference, exhibition dates, or edition number inquiry"
                className="w-full px-3 py-2 bg-light-surface border border-light-outline-variant rounded-[4px] font-body text-[14px] text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-[4px] border border-light-outline-variant font-label text-[14px] text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-light-primary text-light-on-primary rounded-[4px] font-label text-[14px] font-medium hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
              >
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
