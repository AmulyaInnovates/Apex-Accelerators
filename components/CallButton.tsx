type Props = {
  phone: string;
};

export function CallButton({ phone }: Props) {
  const digits = phone.replace(/\s+/g, "");

  return (
    <a
      href={`tel:${digits}`}
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-lane/40 bg-carbon/90 px-3 py-2.5 text-sm font-bold text-lane shadow-[0_10px_30px_-14px_#06100A] backdrop-blur-sm transition-transform duration-300 hover:scale-[1.03] sm:bottom-5 sm:right-5 sm:px-4 sm:py-3"
      aria-label="Call Apex Accelerator"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom, 1rem))' }}
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-depth text-lane">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.8 3.6H8.9L10.4 7.5L8.7 9.3C9.6 11.2 10.9 12.6 12.9 13.6L14.6 11.8L18.5 13.3V16.4C18.5 17 18 17.5 17.4 17.5C10.8 17.3 5 11.5 4.7 4.9C4.7 4.3 5.2 3.8 5.8 3.6Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="hidden sm:inline">Call Team</span>
    </a>
  );
}

