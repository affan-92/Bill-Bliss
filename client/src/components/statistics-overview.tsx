import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/dateUtils";
import { TrendingUp, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import type { Bill } from "@shared/schema";

interface StatisticsOverviewProps {
  bills: Bill[];
}

export function StatisticsOverview({ bills }: StatisticsOverviewProps) {
  const totalBills = bills.length;
  const paidBills = bills.filter(b => b.isPaid).length;
  const overdueBills = bills.filter(b => {
    if (b.isPaid) return false;
    return new Date(b.dueDate) < new Date();
  }).length;
  const upcomingBills = totalBills - paidBills - overdueBills;
  
  const totalAmount = bills.reduce((sum, bill) => sum + parseFloat(bill.amount), 0);
  const paidAmount = bills.filter(b => b.isPaid).reduce((sum, bill) => sum + parseFloat(bill.amount), 0);
  const remainingAmount = totalAmount - paidAmount;
  
  const blissScore = totalBills > 0 ? Math.round((paidBills / totalBills) * 100) : 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="p-6 border-card-border" data-testid="card-stat-total">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Bills</p>
            <p className="text-2xl font-bold mt-2" data-testid="text-total-bills">{totalBills}</p>
            <p className="text-xs text-muted-foreground mt-1">{formatCurrency(totalAmount)}</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-primary" />
          </div>
        </div>
      </Card>

      <Card className="p-6 border-card-border" data-testid="card-stat-paid">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Paid</p>
            <p className="text-2xl font-bold mt-2 text-green-500" data-testid="text-paid-bills">{paidBills}</p>
            <p className="text-xs text-muted-foreground mt-1">{formatCurrency(paidAmount)}</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
          </div>
        </div>
      </Card>

      <Card className="p-6 border-card-border" data-testid="card-stat-overdue">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Overdue</p>
            <p className="text-2xl font-bold mt-2 text-red-500" data-testid="text-overdue-bills">{overdueBills}</p>
            <p className="text-xs text-muted-foreground mt-1">Needs attention</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-red-500/10 flex items-center justify-center">
            <AlertCircle className="h-6 w-6 text-red-500" />
          </div>
        </div>
      </Card>

      <Card className="p-6 border-card-border" data-testid="card-stat-upcoming">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Upcoming</p>
            <p className="text-2xl font-bold mt-2 text-blue-500" data-testid="text-upcoming-bills">{upcomingBills}</p>
            <p className="text-xs text-muted-foreground mt-1">{formatCurrency(remainingAmount)} remaining</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
            <Clock className="h-6 w-6 text-blue-500" />
          </div>
        </div>
      </Card>
    </div>
  );
}
