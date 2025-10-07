import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatCurrency, getDaysUntilDue, getBillStatus, getStatusColor, getStatusLabel } from "@/lib/dateUtils";
import { getCategoryIcon, getCategoryColor } from "@/lib/categories";
import { CheckCircle2, Clock, Edit, Repeat } from "lucide-react";
import type { Bill } from "@shared/schema";

interface BillCardProps {
  bill: Bill;
  onEdit: (bill: Bill) => void;
  onTogglePaid: (bill: Bill) => void;
}

export function BillCard({ bill, onEdit, onTogglePaid }: BillCardProps) {
  const status = getBillStatus(bill.dueDate, bill.isPaid);
  const daysUntil = getDaysUntilDue(bill.dueDate);
  const CategoryIcon = getCategoryIcon(bill.category);
  const categoryColor = getCategoryColor(bill.category);

  return (
    <Card 
      className="p-4 hover-elevate border-card-border transition-all duration-200"
      data-testid={`card-bill-${bill.id}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className={`h-10 w-10 rounded-lg bg-card flex items-center justify-center flex-shrink-0 border border-card-border ${categoryColor}`}>
            <CategoryIcon className="h-5 w-5" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 mb-1">
              <h3 className="font-semibold text-base truncate flex-1" data-testid={`text-bill-title-${bill.id}`}>
                {bill.title}
              </h3>
              {bill.isRecurring && (
                <Badge variant="outline" className="flex-shrink-0 text-xs">
                  <Repeat className="h-3 w-3 mr-1" />
                  Recurring
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Clock className="h-3.5 w-3.5" />
              <span data-testid={`text-bill-due-${bill.id}`}>
                {formatDate(bill.dueDate)}
              </span>
              {!bill.isPaid && daysUntil >= 0 && (
                <span className="text-xs">
                  ({daysUntil === 0 ? "Today" : daysUntil === 1 ? "Tomorrow" : `in ${daysUntil} days`})
                </span>
              )}
              {!bill.isPaid && daysUntil < 0 && (
                <span className="text-xs text-red-500">
                  ({Math.abs(daysUntil)} {Math.abs(daysUntil) === 1 ? "day" : "days"} overdue)
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className={`${getStatusColor(status)} text-xs`} data-testid={`badge-status-${bill.id}`}>
                {getStatusLabel(status)}
              </Badge>
              
              <span className="text-lg font-bold text-primary" data-testid={`text-amount-${bill.id}`}>
                {formatCurrency(bill.amount)}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onEdit(bill)}
            data-testid={`button-edit-${bill.id}`}
          >
            <Edit className="h-4 w-4" />
          </Button>
          
          <Button
            size="sm"
            variant={bill.isPaid ? "secondary" : "default"}
            onClick={() => onTogglePaid(bill)}
            className="gap-2"
            data-testid={`button-toggle-paid-${bill.id}`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {bill.isPaid ? "Paid" : "Mark Paid"}
          </Button>
        </div>
      </div>
      
      {bill.notes && (
        <div className="mt-3 pt-3 border-t border-card-border">
          <p className="text-sm text-muted-foreground" data-testid={`text-notes-${bill.id}`}>
            {bill.notes}
          </p>
        </div>
      )}
    </Card>
  );
}
