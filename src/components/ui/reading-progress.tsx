const ReadingProgress = () => (
  <div
    aria-hidden="true"
    data-print-hide="true"
    className="pointer-events-none fixed top-14 inset-x-0 z-30 h-[2px] bg-transparent"
  >
    <div className="reading-progress h-full w-full bg-signal" />
  </div>
);

export { ReadingProgress };
