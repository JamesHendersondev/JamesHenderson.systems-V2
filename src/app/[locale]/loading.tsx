const LocaleLoading = () => (
  <div className="flex min-h-[55vh] items-center justify-center px-5 py-20">
    <output aria-label="Loading" className="inline-flex items-center gap-2.5">
      <span className="loader-dot h-2.5 w-2.5 rounded-full bg-signal" />
      <span
        className="loader-dot h-2.5 w-2.5 rounded-full bg-signal"
        style={{ animationDelay: "220ms" }}
      />
      <span
        className="loader-dot h-2.5 w-2.5 rounded-full bg-signal"
        style={{ animationDelay: "440ms" }}
      />
    </output>
  </div>
);

export default LocaleLoading;
