import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  value: string | number;
  loading?: boolean;
  className?: string;
  compact?: boolean;
}

export function DashboardCard({
  title,
  value,
  loading = false,
  className,
  compact = false
}: DashboardCardProps) {
  return (
    <div className={cn(
      "text-center",
      compact ? "py-2" : "py-3",
      className
    )}>
      {loading ? (
        <div className="space-y-1">
          <div className="h-3 bg-muted animate-pulse rounded w-16" />
          <div className="h-6 bg-muted animate-pulse rounded w-12" />
        </div>
      ) : (
        <div className="space-y-1">
          <p className={cn(
            "font-medium text-muted-foreground uppercase tracking-widest",
            compact ? "text-[9px]" : "text-[10px]"
          )}>
            {title}
          </p>
          <p className={cn(
            "font-serif font-semibold text-primary tracking-tight",
            compact ? "text-2xl" : (typeof value === "string" && value.length > 20 ? "text-base" : "text-3xl")
          )}>
            {value}
          </p>
        </div>
      )}
    </div>
  );
}