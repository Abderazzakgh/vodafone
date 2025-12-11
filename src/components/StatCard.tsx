import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  gradient?: boolean;
}

const StatCard = ({ title, value, subtitle, icon: Icon, gradient }: StatCardProps) => {
  return (
    <Card
      className={`p-6 shadow-card border-border/50 transition-all duration-300 hover:shadow-elevated ${
        gradient ? "gradient-primary text-white border-0" : ""
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            gradient ? "bg-white/20" : "bg-primary/10"
          }`}
        >
          <Icon className={`w-6 h-6 ${gradient ? "text-white" : "text-primary"}`} />
        </div>
      </div>
      <h3 className={`text-sm font-medium mb-2 ${gradient ? "text-white/90" : "text-muted-foreground"}`}>
        {title}
      </h3>
      <p className={`text-3xl font-bold mb-1 ${gradient ? "text-white" : "text-foreground"}`}>
        {value}
      </p>
      {subtitle && (
        <p className={`text-sm ${gradient ? "text-white/80" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </Card>
  );
};

export default StatCard;
