import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  loading?: boolean;
  className?: string;
}

export function DashboardCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  loading = false,
  className
}: DashboardCardProps) {
  const getChangeColor = () => {
    switch (changeType) {
      case "positive":
        return "text-primary";
      case "negative":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card className={cn(
      "relative overflow-hidden border border-card-border bg-gradient-card backdrop-blur-sm",
      "hover:shadow-card-hover hover:bg-card-hover transition-all duration-300 ease-smooth",
      "group cursor-pointer",
      className
    )}>
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
      
      <div className="relative p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Icon className="h-5 w-5 text-primary group-hover:text-primary-glow transition-colors duration-300" />
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent flex-1 ml-4" />
        </div>
        
        <div className="space-y-2">
          <p className="text-sm font-sans font-medium text-muted-foreground uppercase tracking-wider">
            {title}
          </p>
          
          {loading ? (
            <div className="space-y-2">
              <div className="h-8 bg-muted animate-pulse rounded" />
              <div className="h-4 bg-muted animate-pulse rounded w-16" />
            </div>
          ) : (
            <>
              <p className={cn(
                "font-bold text-foreground group-hover:text-primary-glow transition-colors duration-300",
                typeof value === "string" && value.length > 20 ? "text-lg" : "text-3xl"
              )}>
                {value}
              </p>
              
              {change && (
                <p className={cn("text-sm font-medium", getChangeColor())}>
                  {change}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </Card>
  );
}