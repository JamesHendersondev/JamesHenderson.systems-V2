"use client";

interface RouteErrorProps {
  readonly error: Error & { readonly digest?: string };
  readonly reset: () => void;
}

const RouteError = ({ error, reset }: RouteErrorProps) => (
  <main className="flex min-h-[60vh] items-center justify-center px-5 py-20">
    <div className="w-full max-w-lg rounded-sm border border-rule bg-surface p-8 text-center">
      <p className="font-mono text-xs text-ink-muted tabular-nums">500</p>
      <h1 className="mt-2 text-xl font-semibold text-ink">Something went wrong on this page.</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-body">
        The request could not be completed. Try again or return to the homepage.
      </p>
      {error.digest !== undefined ? (
        <p className="mt-4 font-mono text-xs text-ink-muted tabular-nums">
          Reference: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={reset}
        className="mt-6 inline-flex min-h-10 items-center rounded-sm border border-ink bg-ink px-4 text-sm font-medium text-canvas"
      >
        Try again
      </button>
    </div>
  </main>
);

export default RouteError;
