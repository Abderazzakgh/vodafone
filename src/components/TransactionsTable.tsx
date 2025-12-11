import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

interface Transaction {
  id: string;
  transaction_type: string;
  amount: number;
  current_balance: number | null;
  cumulative_total: number | null;
  transaction_number: string | null;
  transaction_date: string;
}

interface TransactionsTableProps {
  transactions: Transaction[];
}

const TransactionsTable = ({ transactions }: TransactionsTableProps) => {
  const getTypeBadgeVariant = (type: string) => {
    switch (type) {
      case "استلام":
        return "default";
      case "تحويل":
        return "secondary";
      case "استعلام":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <Card className="shadow-card border-border/50">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-2xl font-bold">آخر العمليات</h2>
        <p className="text-sm text-muted-foreground mt-1">سجل المعاملات الأخيرة</p>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="text-right font-bold">الوقت</TableHead>
              <TableHead className="text-right font-bold">نوع العملية</TableHead>
              <TableHead className="text-right font-bold">المبلغ</TableHead>
              <TableHead className="text-right font-bold">رقم الموقف</TableHead>
              <TableHead className="text-right font-bold">الرصيد الحالي</TableHead>
              <TableHead className="text-right font-bold">الإجمالي التراكمي</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  لا توجد عمليات بعد
                </TableCell>
              </TableRow>
            ) : (
              transactions.map((transaction) => (
                <TableRow key={transaction.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="text-right">
                    {format(new Date(transaction.transaction_date), "dd/MM/yyyy HH:mm", {
                      locale: ar,
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={getTypeBadgeVariant(transaction.transaction_type)}>
                      {transaction.transaction_type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-bold text-primary">
                    {transaction.amount.toFixed(2)} جنيه
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {transaction.transaction_number || "-"}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {transaction.current_balance
                      ? `${transaction.current_balance.toFixed(2)} جنيه`
                      : "-"}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {transaction.cumulative_total
                      ? `${transaction.cumulative_total.toFixed(2)} جنيه`
                      : "-"}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
};

export default TransactionsTable;
