import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import StatCard from "@/components/StatCard";
import TransactionsTable from "@/components/TransactionsTable";
import SubscriptionCard from "@/components/SubscriptionCard";
import QuickActions from "@/components/QuickActions";
import AppNavigation from "@/components/AppNavigation";
import { Wallet, TrendingUp, TrendingDown, Activity } from "lucide-react";
import { toast } from "sonner";

const Index = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [subscription, setSubscription] = useState<any>(null);
  const [stats, setStats] = useState({
    totalTransfers: 0,
    totalReceived: 0,
    transactionCount: 0,
    currentBalance: 0,
  });

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      navigate("/auth");
      return;
    }

    await loadDashboardData(session.user.id);
    
    // Real-time updates
    const channel = supabase
      .channel("transactions_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "transactions",
          filter: `user_id=eq.${session.user.id}`,
        },
        () => {
          loadDashboardData(session.user.id);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const loadDashboardData = async (userId: string) => {
    try {
      // Load transactions
      const { data: transactionsData, error: transactionsError } = await supabase
        .from("transactions")
        .select("*")
        .eq("user_id", userId)
        .order("transaction_date", { ascending: false })
        .limit(10);

      if (transactionsError) throw transactionsError;

      // Load subscription
      const { data: subscriptionData, error: subscriptionError } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", userId)
        .eq("status", "active")
        .single();

      if (subscriptionError && subscriptionError.code !== "PGRST116") {
        throw subscriptionError;
      }

      // Calculate stats
      const transfers = transactionsData?.filter((t) => t.transaction_type === "تحويل") || [];
      const received = transactionsData?.filter((t) => t.transaction_type === "استلام") || [];
      const totalTransfers = transfers.reduce((sum, t) => sum + Number(t.amount), 0);
      const totalReceived = received.reduce((sum, t) => sum + Number(t.amount), 0);
      const latestBalance =
        transactionsData && transactionsData.length > 0
          ? transactionsData[0].current_balance || 0
          : 0;

      setTransactions(transactionsData || []);
      setSubscription(subscriptionData);
      setStats({
        totalTransfers,
        totalReceived,
        transactionCount: transactionsData?.length || 0,
        currentBalance: latestBalance,
      });
    } catch (error: any) {
      console.error("Error loading dashboard:", error);
      toast.error("حدث خطأ في تحميل البيانات");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-secondary">
      <AppNavigation />

      <main className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <StatCard
            title="الرصيد الحالي"
            value={`${stats.currentBalance.toFixed(2)} جنيه`}
            icon={Wallet}
            gradient
          />
          <StatCard
            title="إجمالي المستلم"
            value={`${stats.totalReceived.toFixed(2)} جنيه`}
            subtitle="العمليات الواردة"
            icon={TrendingUp}
          />
          <StatCard
            title="إجمالي المحول"
            value={`${stats.totalTransfers.toFixed(2)} جنيه`}
            subtitle="العمليات الصادرة"
            icon={TrendingDown}
          />
          <StatCard
            title="عدد العمليات"
            value={stats.transactionCount}
            subtitle="إجمالي المعاملات"
            icon={Activity}
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <TransactionsTable transactions={transactions} />
          </div>
          <div className="space-y-6">
            <SubscriptionCard subscription={subscription} />
            <QuickActions />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
