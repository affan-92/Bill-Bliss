import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories } from "@/lib/categories";
import { Loader2, Sparkles } from "lucide-react";
import { format } from "date-fns";
import type { Bill } from "@shared/schema";

interface BillDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: any) => void;
  bill?: Bill | null;
  isLoading?: boolean;
  onDetectCategory?: (title: string) => Promise<string>;
}

export function BillDialog({ open, onOpenChange, onSubmit, bill, isLoading, onDetectCategory }: BillDialogProps) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    dueDate: "",
    category: "other",
    isRecurring: false,
    recurringFrequency: "monthly",
    notes: "",
    reminderDays: "3,1,0",
  });
  
  const [detectingCategory, setDetectingCategory] = useState(false);

  useEffect(() => {
    if (bill) {
      setFormData({
        title: bill.title,
        amount: bill.amount,
        dueDate: format(new Date(bill.dueDate), "yyyy-MM-dd"),
        category: bill.category,
        isRecurring: bill.isRecurring,
        recurringFrequency: bill.recurringFrequency || "monthly",
        notes: bill.notes || "",
        reminderDays: bill.reminderDays || "3,1,0",
      });
    } else {
      setFormData({
        title: "",
        amount: "",
        dueDate: "",
        category: "other",
        isRecurring: false,
        recurringFrequency: "monthly",
        notes: "",
        reminderDays: "3,1,0",
      });
    }
  }, [bill, open]);

  const handleDetectCategory = async () => {
    if (!formData.title.trim() || !onDetectCategory) return;
    
    setDetectingCategory(true);
    try {
      const detectedCategory = await onDetectCategory(formData.title);
      setFormData(prev => ({ ...prev, category: detectedCategory }));
    } catch (error) {
      console.error("Failed to detect category:", error);
    } finally {
      setDetectingCategory(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]" data-testid="dialog-bill-form">
        <DialogHeader>
          <DialogTitle data-testid="text-dialog-title">
            {bill ? "Edit Bill" : "Add New Bill"}
          </DialogTitle>
          <DialogDescription>
            {bill ? "Update your bill details below" : "Enter your bill information below"}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Bill Name *</Label>
            <div className="flex gap-2">
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Netflix, Electric Bill"
                required
                data-testid="input-title"
              />
              {onDetectCategory && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleDetectCategory}
                  disabled={!formData.title.trim() || detectingCategory}
                  title="Auto-detect category with AI"
                  data-testid="button-detect-category"
                >
                  {detectingCategory ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount *</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
                required
                data-testid="input-amount"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date *</Label>
              <Input
                id="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                required
                data-testid="input-due-date"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select 
              value={formData.category} 
              onValueChange={(value) => setFormData({ ...formData, category: value })}
            >
              <SelectTrigger id="category" data-testid="select-category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <SelectItem key={cat.id} value={cat.id} data-testid={`option-category-${cat.id}`}>
                      <div className="flex items-center gap-2">
                        <Icon className={`h-4 w-4 ${cat.color}`} />
                        {cat.label}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg border border-card-border">
            <div className="space-y-0.5">
              <Label htmlFor="recurring" className="text-sm font-medium">
                Recurring Bill
              </Label>
              <p className="text-xs text-muted-foreground">
                Automatically generate next cycle
              </p>
            </div>
            <Switch
              id="recurring"
              checked={formData.isRecurring}
              onCheckedChange={(checked) => setFormData({ ...formData, isRecurring: checked })}
              data-testid="switch-recurring"
            />
          </div>

          {formData.isRecurring && (
            <div className="space-y-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Select 
                value={formData.recurringFrequency} 
                onValueChange={(value) => setFormData({ ...formData, recurringFrequency: value })}
              >
                <SelectTrigger id="frequency" data-testid="select-frequency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="biweekly">Bi-weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Add any additional notes..."
              rows={3}
              data-testid="textarea-notes"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isLoading}
              data-testid="button-submit"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                bill ? "Update Bill" : "Add Bill"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
