interface FooterProps {
  onOpenCatalog: () => void;
}

export function Footer({ onOpenCatalog }: FooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-light-outline-variant bg-light-surface-container-low py-8"
    >
      <div className="max-w-[1360px] mx-auto px-4 md:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface">
            Solstice Archive Studio
          </span>
          <span className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            Print inquiries &amp; curatorial licensing:{' '}
            <a
              href="mailto:studio@solsticearchive.org"
              className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary transition-colors duration-150"
            >
              studio@solsticearchive.org
            </a>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onOpenCatalog}
            className="inline-flex items-center justify-center px-6 py-2 bg-light-primary text-light-on-primary rounded-[4px] border border-light-primary hover:bg-light-primary-container transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary font-label text-[14px] leading-[20px] tracking-[0.1px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Catalog
          </button>
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] text-light-on-surface-variant">
            © 2026 Solstice Archive
          </span>
        </div>
      </div>
    </footer>
  );
}
