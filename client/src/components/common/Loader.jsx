import { Skeleton, SkeletonText } from "./Skeleton";

/*
 * Production-grade full-screen route & auth skeleton loader.
 * - Uses GPU-composited CSS shimmer & top indeterminate progress bar.
 * - Supports:
 *   - `variant="dashboard"`: app shell skeleton (topbar + sidebar + content)
 *   - `variant="public"`: marketing/public page skeleton (navbar + hero + feature cards)
 *   - `variant="auth"`: centered authentication card skeleton
 */

function Loader({ label = "Loading", variant = "dashboard" }) {
  if (variant === "auth") {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="tf-loader-enter fixed inset-0 z-[100] flex min-h-[100dvh] flex-col bg-[var(--background)]"
      >
        <span className="sr-only">{label}</span>

        <div className="tf-progress-track h-0.5 w-full shrink-0" aria-hidden="true">
          <div className="tf-progress-bar" />
        </div>

        <div
          aria-hidden="true"
          className="flex flex-1 items-center justify-center px-4 py-10"
        >
          <div className="w-full max-w-md space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] sm:p-8">
            <div className="space-y-2.5">
              <Skeleton className="h-9 w-9 rounded-xl" />
              <Skeleton className="h-6 w-44" />
              <Skeleton className="h-3.5 w-64 max-w-full" />
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Skeleton className="h-3.5 w-20" />
                <Skeleton className="h-11 w-full rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-11 w-full rounded-xl" />
              </div>
              <Skeleton className="h-11 w-full rounded-xl" />
            </div>

            <div className="flex justify-center pt-1">
              <Skeleton className="h-3.5 w-44" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "public") {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="tf-loader-enter fixed inset-0 z-[100] flex min-h-[100dvh] flex-col overflow-hidden bg-[var(--background)]"
      >
        <span className="sr-only">{label}</span>

        <div className="tf-progress-track h-0.5 w-full shrink-0" aria-hidden="true">
          <div className="tf-progress-bar" />
        </div>

        <div aria-hidden="true" className="flex min-h-0 flex-1 flex-col">
          {/* Public navbar skeleton */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 sm:px-8">
            <div className="flex items-center gap-2.5">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="hidden items-center gap-5 md:flex">
              <Skeleton className="h-3.5 w-14" />
              <Skeleton className="h-3.5 w-14" />
              <Skeleton className="h-3.5 w-14" />
              <Skeleton className="h-3.5 w-14" />
            </div>
            <div className="flex items-center gap-2.5">
              <Skeleton className="h-9 w-20 rounded-lg" />
              <Skeleton className="hidden h-9 w-24 rounded-lg sm:block" />
            </div>
          </div>

          {/* Public page hero & cards skeleton */}
          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-12 sm:px-8 sm:py-16">
            <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 text-center">
              <Skeleton className="h-6 w-36 rounded-full" />
              <Skeleton className="h-10 w-full max-w-lg" />
              <Skeleton className="h-10 w-4/5 max-w-md" />
              <SkeletonText lines={2} className="w-full max-w-md pt-1" />
              <div className="flex items-center gap-3 pt-2">
                <Skeleton className="h-11 w-32 rounded-xl" />
                <Skeleton className="h-11 w-28 rounded-xl" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <Skeleton className="h-44 rounded-2xl" />
              <Skeleton className="h-44 rounded-2xl" />
              <Skeleton className="hidden h-44 rounded-2xl sm:block" />
            </div>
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
