import { DashboardContentSkeleton, Skeleton, SkeletonText } from "./Skeleton";

/*
 * Unified skeleton loader matching the exact layout of each route group.
 * - Uses GPU-composited CSS shimmer & top indeterminate progress bar.
 * - Supports:
 *   - `variant="dashboard"`: matches DashboardLayout (sticky topbar + centered max-w-7xl content)
 *   - `variant="public"`: marketing/public page skeleton (navbar + hero + feature cards)
 *   - `variant="auth"`: inline centered authentication card skeleton (keeps Navbar & Footer visible)
 */

function Loader({ label = "Loading", variant = "dashboard" }) {
  if (variant === "auth") {
    return (
      <main
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="relative isolate flex min-h-[calc(100dvh-4rem)] items-center justify-center overflow-hidden bg-[var(--background)] px-5 py-10 sm:px-8 sm:py-14"
      >
        <span className="sr-only">{label}</span>

        <div
          aria-hidden="true"
          className="w-full max-w-[30rem] space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
        >
          <div className="flex flex-col items-center space-y-3 text-center">
            <Skeleton className="h-12 w-12 rounded-xl" />
            <Skeleton className="h-7 w-44" />
            <Skeleton className="h-4 w-64 max-w-full" />
          </div>

          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-20" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </div>
      </main>
    );
  }

  if (variant === "public") {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="fixed inset-0 z-[100] flex min-h-[100dvh] flex-col overflow-hidden bg-[var(--background)]"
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
      className="flex h-dvh min-h-0 flex-col overflow-hidden bg-[var(--surface-muted)]"
    >
      <span className="sr-only">{label}</span>

      {/* Top indeterminate progress bar */}
      <div className="tf-progress-track h-0.5 w-full shrink-0" aria-hidden="true">
        <div className="tf-progress-bar" />
      </div>

      {/* Top bar matching AppTopbar */}
      <header
        aria-hidden="true"
        className="flex min-h-16 shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-3 sm:gap-4">
          <Skeleton className="size-10 rounded-xl" />
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-24 rounded" />
            <Skeleton className="h-4 w-28 rounded" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="size-10 rounded-xl" />
          <Skeleton className="h-10 w-28 rounded-xl" />
        </div>
      </header>

      {/* Main content matching DashboardLayout */}
      <main aria-hidden="true" className="min-h-0 flex-1 overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <DashboardContentSkeleton />
        </div>
      </main>
    </div>
  );
}

export default Loader;
