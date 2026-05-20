type DemoEmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
};

export function DemoEmptyState({
  title,
  description,
  actionLabel,
}: DemoEmptyStateProps) {
  return (
    <section
      aria-label={title}
      className="rounded-lg border border-dashed border-slate-300 bg-white px-6 py-10 text-center shadow-sm"
      role="status"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cyan-50 text-cyan-700">
        <span aria-hidden="true" className="text-lg font-semibold">
          0
        </span>
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-950">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>
      {actionLabel ? (
        <p className="mt-4 text-sm font-medium text-cyan-700">
          {actionLabel}
        </p>
      ) : null}
    </section>
  );
}
