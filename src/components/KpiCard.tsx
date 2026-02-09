interface KpiCardProps {
  label: string;
  value: string;
  subValue?: string;
  isError?: boolean;
}

export function KpiCard({
  label,
  value,
  subValue,
  isError = false,
}: KpiCardProps) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-white p-4 shadow-sm transition-all hover:shadow-md overflow-hidden sm:p-6">
      <p className="text-sm font-medium text-secondary truncate">{label}</p>
      <p
        className={`mt-2 text-2xl font-bold sm:mt-3 sm:text-3xl ${isError ? "text-error" : "text-primary"} break-words`}
      >
        {value}
      </p>
      {subValue && (
        <p className="mt-1 text-sm text-secondary sm:mt-2 truncate">
          {subValue}
        </p>
      )}
    </div>
  );
}
