import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, TrendingUp, CheckCircle2, XCircle } from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useNavigate } from "react-router-dom";

interface Subscription {
  id: string;
  subscription_type: string;
  status: string;
  start_date: string;
  end_date: string | null;
  monthly_limit: number | null;
}

interface SubscriptionCardProps {
  subscription: Subscription | null;
}

const SubscriptionCard = ({ subscription }: SubscriptionCardProps) => {
  const navigate = useNavigate();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/20">
            <CheckCircle2 className="w-3 h-3 ml-1" />
            نشط
          </Badge>
        );
      case "expired":
        return (
          <Badge variant="destructive">
            <XCircle className="w-3 h-3 ml-1" />
            منتهي
          </Badge>
        );
      case "cancelled":
        return (
          <Badge variant="secondary">
            <XCircle className="w-3 h-3 ml-1" />
            ملغي
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (!subscription) {
    return (
      <Card className="p-6 shadow-card border-border/50">
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-2xl bg-muted mx-auto mb-4 flex items-center justify-center">
            <Calendar className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-bold mb-2">لا يوجد اشتراك نشط</h3>
          <p className="text-sm text-muted-foreground mb-4">
            قم بتفعيل اشتراك لبدء استخدام النظام
          </p>
          <Button 
            className="gradient-primary"
            onClick={() => navigate("/settings")}
          >
            تفعيل اشتراك جديد
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 shadow-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">حالة الاشتراك</h2>
        {getStatusBadge(subscription.status)}
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
          <Calendar className="w-5 h-5 text-primary" />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">تاريخ البداية</p>
            <p className="font-medium">
              {format(new Date(subscription.start_date), "dd MMMM yyyy", { locale: ar })}
            </p>
          </div>
        </div>

        {subscription.end_date && (
          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
            <Calendar className="w-5 h-5 text-secondary" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">تاريخ الانتهاء</p>
              <p className="font-medium">
                {format(new Date(subscription.end_date), "dd MMMM yyyy", { locale: ar })}
              </p>
            </div>
          </div>
        )}

        {subscription.monthly_limit && (
          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
            <TrendingUp className="w-5 h-5 text-accent" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">الحد الشهري</p>
              <p className="font-medium">{subscription.monthly_limit.toLocaleString()} جنيه</p>
            </div>
          </div>
        )}

        <Button 
          variant="outline" 
          className="w-full mt-4"
          onClick={() => navigate("/settings")}
        >
          إدارة الاشتراك
        </Button>
      </div>
    </Card>
  );
};

export default SubscriptionCard;
