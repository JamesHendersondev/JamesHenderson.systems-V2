const SiteLoader = () => (
  <div
    aria-hidden="true"
    className="site-loader pointer-events-none fixed inset-0 z-70 flex items-center justify-center overflow-hidden bg-canvas"
  >
    <div className="flex items-center gap-3">
      <span className="loader-dot site-loader-side h-2.5 w-2.5 rounded-full bg-ink/40" />
      <span
        className="loader-dot site-loader-core h-3 w-3 rounded-full border border-signal bg-signal"
        style={{ animationDelay: "150ms" }}
      />
      <span
        className="loader-dot site-loader-side h-2.5 w-2.5 rounded-full bg-ink/40"
        style={{ animationDelay: "300ms" }}
      />
    </div>
  </div>
);

export { SiteLoader };
