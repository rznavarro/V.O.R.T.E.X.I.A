import { Card } from "@/components/ui/card";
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
    <Card className={cn(
      "border border-border bg-card",
      "hover:bg-card-hover transition-all duration-200",
      compact ? "p-3" : "p-4",
      className
    )}>
      {loading ? (
        <div className="space-y-1 text-center">
          <div className="h-3 bg-muted animate-pulse rounded w-16 mx-auto" />
          <div className="h-6 bg-muted animate-pulse rounded w-12 mx-auto" />
        </div>
      ) : (
        <div className="space-y-0.5 text-center">
          <p className={cn(
            "font-medium text-muted-foreground uppercase tracking-wide",
            compact ? "text-[10px]" : "text-xs"
          )}>
            {title}
          </p>
          <p className={cn(
            "font-bold text-foreground",
            compact ? "text-lg" : (typeof value === "string" && value.length > 20 ? "text-sm" : "text-xl")
          )}>
            {value}
          </p>
        </div>
      )}
    </Card>
  );
}