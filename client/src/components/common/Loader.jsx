import { Skeleton } from "./Skeleton";
import Spinner from "./Spinner";

/*
 * Production-grade full-screen route & auth loader.
 * - Uses GPU-composited CSS shimmer & top indeterminate progress bar (no per-bone JS loops).
 * - Supports `variant="dashboard"` (app shell skeleton) and `variant="minimal"` (centered mark for public/auth routes).
 */

function Loader({ label = "Loading", variant = "dashboard" }) {
  if (variant === "minimal") {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="tf-loader-enter fixed inset-0 z-[100] flex min-h-[100dvh] flex-col bg-[var(--background)]"
      >
        <div className="tf-progress-track h-0.5 w-full" aria-hidden="true">
          <div className="tf-progress-bar" />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4">
          <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 shadow-[var(--shadow-sm)]">
            <Spinner size={18} className="text-[var(--primary)]" />
            <span className="text-sm font-semibold tracking-tight text-[var(--text)]">
              {label}...
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="tf-loader-enter fixed inset-0 z-[100] flex min-h-[100dvh] flex-col overflow-hidden bg-[var(--background)]"
    >
      <span className="sr-only">{label}</span>

      {/* Top indeterminate progress bar */}
      <div className="tf-progress-track h-0.5 w-full shrink-0" aria-hidden="true">
        <div className="tf-progress-bar" />
      </div>

      <div aria-hidden="true" className="flex min-h-0 flex-1 flex-col">
        {/* Top bar */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-4 w-28" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="hidden h-4 w-20 sm:block" />
            <Skeleton className="h-9 w-9 rounded-full" />
          </div>
        </div>

        <div className="flex min-h-0 flex-1">
          {/* Sidebar (hidden on small screens) */}
          <div className="hidden w-60 shrink-0 space-y-2.5 border-r border-[var(--border)] bg-[var(--surface)] p-4 md:block">
            <Skeleton className="mb-4 h-11 w-full rounded-xl" />
            <Skeleton className="h-9 w-full rounded-xl" />
            <Skeleton className="h-9 w-full rounded-xl" />
            <Skeleton className="h-9 w-full rounded-xl" />
            <Skeleton className="h-9 w-full rounded-xl" />
            <Skeleton className="h-9 w-3/4 rounded-xl" />
          </div>

          {/* Main content */}
          <div className="flex min-w-0 flex-1 flex-col gap-6 p-4 sm:p-6">
            {/* Page title + action */}
            <div className="flex items-center justify-between gap-4">
              <div className="w-1/2 space-y-2.5">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-3.5 w-1/2" />
              </div>
              <Skeleton className="h-10 w-28 rounded-xl" />
            </div>

            {/* Stat blocks */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Skeleton className="h-24 rounded-2xl" />
              <Skeleton className="h-24 rounded-2xl" />
              <Skeleton className="hidden h-24 rounded-2xl sm:block" />
            </div>

            {/* List rows */}
            <div className="flex-1 space-y-3">
              <Skeleton className="h-14 w-full rounded-xl" />
              <Skeleton className="h-14 w-full rounded-xl" />
              <Skeleton className="h-14 w-full rounded-xl" />
              <Skeleton className="h-14 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Loader;
