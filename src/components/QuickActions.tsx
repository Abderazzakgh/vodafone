import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Settings, FileCode, Download, TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const QuickActions = () => {
  const navigate = useNavigate();
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data: transactions, error } = await supabase
        .from("transactions")
        .select("*")
        .eq("user_id", user.id)
        .order("transaction_date", { ascending: false });

      if (error) throw error;

      if (!transactions || transactions.length === 0) {
        toast.error("لا توجد بيانات لتصديرها");
        return;
      }

      // Create CSV content
      const headers = ["التاريخ", "نوع العملية", "المبلغ", "الرصيد الحالي", "رقم العملية"];
      const rows = transactions.map((t) => [
        new Date(t.transaction_date).toLocaleString("ar-EG"),
        t.transaction_type,
        t.amount,
        t.current_balance || "-",
        t.transaction_number || "-",
      ]);

      const csvContent =
        "\uFEFF" + // UTF-8 BOM for Excel
        [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `transactions_${new Date().toISOString().split("T")[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("تم تصدير البيانات بنجاح");
    } catch (error: any) {
      console.error("Export error:", error);
      toast.error("حدث خطأ أثناء تصدير البيانات");
    } finally {
      setExporting(false);
    }
  };

  return (
    <Card className="p-6 shadow-card border-border/50">
      <h2 className="text-xl font-bold mb-4">إجراءات سريعة</h2>
      <div className="grid grid-cols-1 gap-3">
        <Button
          variant="outline"
          className="justify-start h-auto py-4"
          onClick={() => navigate("/settings")}
        >
          <Settings className="w-5 h-5 ml-3" />
          <div className="text-right flex-1">
            <p className="font-medium">الإعدادات</p>
            <p className="text-xs text-muted-foreground">إدارة الحساب والاشتراك</p>
          </div>
        </Button>

        <Button
          variant="outline"
          className="justify-start h-auto py-4"
          onClick={() => navigate("/api-docs")}
        >
          <FileCode className="w-5 h-5 ml-3" />
          <div className="text-right flex-1">
            <p className="font-medium">وثائق API</p>
            <p className="text-xs text-muted-foreground">دليل التكامل</p>
          </div>
        </Button>

        <Button
          variant="outline"
          className="justify-start h-auto py-4"
          onClick={handleExport}
          disabled={exporting}
        >
          <Download className="w-5 h-5 ml-3" />
          <div className="text-right flex-1">
            <p className="font-medium">
              {exporting ? "جاري التصدير..." : "تصدير البيانات"}
            </p>
            <p className="text-xs text-muted-foreground">تحميل CSV</p>
          </div>
        </Button>

        <Button
          variant="outline"
          className="justify-start h-auto py-4 border-primary/20 hover:bg-primary/5 opacity-60 cursor-not-allowed"
          disabled
        >
          <TrendingUp className="w-5 h-5 ml-3 text-primary" />
          <div className="text-right flex-1">
            <p className="font-medium text-primary">إحصائيات متقدمة</p>
            <p className="text-xs text-muted-foreground">قريباً</p>
          </div>
        </Button>
      </div>
    </Card>
  );
};

export default QuickActions;
