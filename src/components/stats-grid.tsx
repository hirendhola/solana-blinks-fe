import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { CheckCircle, DollarSign, Eye, Link2, type LucideIcon } from "lucide-react";
import { formatSolAmount } from "@/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  subtitle?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, subtitle }) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardDescription>{title}</CardDescription>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </CardContent>
    </Card>
  );
};

interface StatsGridProps {
  stats: {
    total: number;
    active: number;
    totalValue: number;
    totalViews: number;
  };
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      <StatCard
        title="Total Links"
        value={stats.total}
        icon={Link2}
      />
      <StatCard
        title="Active Links"
        value={stats.active}
        icon={CheckCircle}
      />
      <StatCard
        title="Total Value"
        value={formatSolAmount(stats.totalValue)}
        icon={DollarSign}
        subtitle="SOL"
      />
      <StatCard
        title="Total Views"
        value={stats.totalViews}
        icon={Eye}
      />
    </div>
  );
};