const ReadingProgress = () => (
  <div
    aria-hidden="true"
    data-print-hide="true"
    className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent"
  >
    <div className="reading-progress h-full w-full bg-signal" />
  </div>
);

export { ReadingProgress };
