const LocaleLoading = () => (
  <div className="flex min-h-[52vh] items-center justify-center px-5 py-20">
    <output aria-label="Loading page" className="inline-flex items-center gap-3">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="animate-spin text-ink motion-reduce:animate-none"
      >
        <circle cx="14" cy="14" r="11" stroke="currentColor" strokeOpacity="0.16" strokeWidth="2" />
        <path
          d="M14 3 A11 11 0 0 1 25 14"
          stroke="var(--color-signal)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </output>
  </div>
);

export default LocaleLoading;
