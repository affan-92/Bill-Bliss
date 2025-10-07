import { format, parseISO, differenceInDays, addMonths, addWeeks, addYears, isAfter, isBefore, startOfDay } from "date-fns";

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "MMM dd, yyyy");
}

export function formatCurrency(amount: number | string): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(num);
}

export function getDaysUntilDue(dueDate: Date | string): number {
  const due = typeof dueDate === "string" ? parseISO(dueDate) : dueDate;
  return differenceInDays(startOfDay(due), startOfDay(new Date()));
}

export function getBillStatus(dueDate: Date | string, isPaid: boolean): "paid" | "overdue" | "due-soon" | "upcoming" {
  if (isPaid) return "paid";
  
  const daysUntil = getDaysUntilDue(dueDate);
  
  if (daysUntil < 0) return "overdue";
  if (daysUntil <= 3) return "due-soon";
  return "upcoming";
}

export function getNextDueDate(currentDueDate: Date | string, frequency: string): Date {
  const current = typeof currentDueDate === "string" ? parseISO(currentDueDate) : currentDueDate;
  
  switch (frequency) {
    case "weekly":
      return addWeeks(current, 1);
    case "biweekly":
      return addWeeks(current, 2);
    case "monthly":
      return addMonths(current, 1);
    case "quarterly":
      return addMonths(current, 3);
    case "yearly":
      return addYears(current, 1);
    default:
      return addMonths(current, 1);
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "paid":
      return "bg-green-500/10 text-green-500 border-green-500/20";
    case "overdue":
      return "bg-red-500/10 text-red-500 border-red-500/20";
    case "due-soon":
      return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
    case "upcoming":
      return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    default:
      return "bg-muted text-muted-foreground";
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case "paid":
      return "Paid";
    case "overdue":
      return "Overdue";
    case "due-soon":
      return "Due Soon";
    case "upcoming":
      return "Upcoming";
    default:
      return "Unknown";
  }
}
