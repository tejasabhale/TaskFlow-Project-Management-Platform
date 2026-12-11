/**
 * GPU-composited skeleton primitives and layout-matched page skeletons.
 * Uses CSS `.tf-skeleton` shimmer defined in index.css (auto-respects reduced motion).
 */

export function Skeleton({ className = "", ...props }) {
  return (
    <div
      aria-hidden="true"
      className={`tf-skeleton rounded-lg ${className}`}
      {...props}
    />
  );
}

export function SkeletonText({ lines = 3, className = "" }) {
  const widths = ["w-full", "w-11/12", "w-4/5", "w-3/4", "w-2/3"];

  return (
    <div aria-hidden="true" className={`space-y-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, idx) => (
        <Skeleton
          key={idx}
          className={`h-3.5 ${widths[idx % widths.length]}`}
        />
      ))}
    </div>
  );
}

export function TableRowsSkeleton({
  rows = 5,
  columns = 5,
  asTableRows = true,
}) {
  const colWidths = ["w-44", "w-24", "w-20", "w-28", "w-24", "w-16"];

  if (!asTableRows) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading items"
        className="divide-y divide-[var(--border)]"
      >
        <span className="sr-only">Loading...</span>
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-56 max-w-full" />
              <Skeleton className="h-3 w-36 max-w-full" />
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="hidden h-6 w-16 rounded-full sm:block" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r} aria-hidden="true" className="border-b border-[var(--border)] last:border-b-0">
          {Array.from({ length: columns }).map((__, c) => (
            <td key={c} className="px-4 py-3.5">
              <Skeleton
                className={`h-4 ${colWidths[(c + r) % colWidths.length]} max-w-full ${
                  c === 1 || c === 2 ? "rounded-full" : ""
                }`}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export function ProjectsGridSkeleton({ count = 6 }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading projects"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <span className="sr-only">Loading projects...</span>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <SkeletonText lines={2} />
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-3.5 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function MembersSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading members"
      className="space-y-5"
    >
      <span className="sr-only">Loading members...</span>

      {/* Header */}
      <div aria-hidden="true" className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-9 w-24 rounded-lg" />
          <Skeleton className="h-9 w-32 rounded-lg" />
        </div>
      </div>

      {/* Stats / Filter bar */}
      <div
        aria-hidden="true"
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
      >
        <Skeleton className="h-9 w-64 max-w-full rounded-lg" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-20 rounded-lg" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
      </div>

      {/* Member rows */}
      <div
        aria-hidden="true"
        className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]"
      >
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <Skeleton className="size-10 shrink-0 rounded-full" />
              <div className="min-w-0 space-y-2">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-48 max-w-full" />
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <Skeleton className="h-6 w-16 rounded-full" />
              <Skeleton className="h-8 w-8 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DetailsSkeleton({ layout = "two-column", label = "Loading details..." }) {
  if (layout === "member") {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={label}
        className="mx-auto max-w-4xl space-y-5 px-1 py-2 sm:px-2 sm:py-4"
      >
        <span className="sr-only">{label}</span>
        <Skeleton className="h-4 w-28" />

        <div
          aria-hidden="true"
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Skeleton className="size-16 shrink-0 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-44" />
                <Skeleton className="h-3.5 w-52 max-w-full" />
              </div>
            </div>
            <Skeleton className="h-7 w-20 rounded-full" />
          </div>
        </div>

        <div aria-hidden="true" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2"
            >
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-6 w-14" />
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4"
        >
          <Skeleton className="h-5 w-36" />
          <TableRowsSkeleton rows={3} asTableRows={false} />
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="mx-auto max-w-5xl space-y-5 px-1 py-2 sm:px-2 sm:py-4"
    >
      <span className="sr-only">{label}</span>

      {/* Back link + actions */}
      <div aria-hidden="true" className="flex items-center justify-between gap-4">
        <Skeleton className="h-4 w-28" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-24 rounded-lg" />
          <Skeleton className="h-9 w-9 rounded-lg" />
        </div>
      </div>

      {/* Main 2-col layout */}
      <div aria-hidden="true" className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <Skeleton className="h-7 w-3/4" />
            <SkeletonText lines={4} />
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-16 w-full rounded-xl" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
            <Skeleton className="h-5 w-28" />
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="space-y-1.5">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardContentSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="space-y-6"
    >
      <span className="sr-only">Loading page...</span>

      <div aria-hidden="true" className="flex items-center justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-7 w-44" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>
        <Skeleton className="h-10 w-28 rounded-xl" />
      </div>

      <div aria-hidden="true" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-3"
          >
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-8 w-14" />
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
      >
        <TableRowsSkeleton rows={5} asTableRows={false} />
      </div>
    </div>
  );
}
