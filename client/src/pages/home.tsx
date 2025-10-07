import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BillCard } from "@/components/bill-card";
import { BillDialog } from "@/components/bill-dialog";
import { StatisticsOverview } from "@/components/statistics-overview";
import { BlissScore } from "@/components/bliss-score";
import { CategoryChart } from "@/components/category-chart";
import { CheckCircle2, Plus, Search, Download, Upload, LogOut, Loader2, Sparkles } from "lucide-react";
import { categories } from "@/lib/categories";
import type { Bill } from "@shared/schema";

export default function Home() {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBill, setEditingBill] = useState<Bill | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [user, authLoading, toast]);

  // Fetch bills
  const { data: bills = [], isLoading: billsLoading } = useQuery<Bill[]>({
    queryKey: ["/api/bills"],
    enabled: !!user,
  });

  // Create/Update bill mutation
  const billMutation = useMutation({
    mutationFn: async (data: any) => {
      if (editingBill) {
        return apiRequest("PATCH", `/api/bills/${editingBill.id}`, data);
      }
      return apiRequest("POST", "/api/bills", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bills"] });
      setDialogOpen(false);
      setEditingBill(null);
      toast({
        title: "Success",
        description: editingBill ? "Bill updated successfully" : "Bill added successfully",
      });
      
      // Check if all bills are paid for confetti
      checkAllBillsPaid();
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to save bill",
        variant: "destructive",
      });
    },
  });

  // Toggle paid mutation
  const togglePaidMutation = useMutation({
    mutationFn: async (bill: Bill) => {
      return apiRequest("POST", `/api/bills/${bill.id}/toggle-paid`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bills"] });
      toast({
        title: "Success",
        description: "Bill status updated",
      });
      checkAllBillsPaid();
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update bill status",
        variant: "destructive",
      });
    },
  });

  // AI Category detection
  const detectCategoryMutation = useMutation({
    mutationFn: async (title: string) => {
      const response = await apiRequest("POST", "/api/bills/detect-category", { title });
      return response.category;
    },
  });

  // Export bills
  const exportBills = () => {
    const dataStr = JSON.stringify(bills, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bill-bliss-export-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Success",
      description: "Bills exported successfully",
    });
  };

  // Check if all unpaid bills are now paid to show confetti
  const checkAllBillsPaid = () => {
    setTimeout(() => {
      const currentBills = queryClient.getQueryData<Bill[]>(["/api/bills"]) || [];
      const unpaidBills = currentBills.filter(b => !b.isPaid);
      if (currentBills.length > 0 && unpaidBills.length === 0) {
        showConfetti();
      }
    }, 500);
  };

  const showConfetti = () => {
    toast({
      title: "🎉 Amazing!",
      description: "All bills are paid! You've achieved complete Bill Bliss!",
    });
  };

  // Filter bills
  const filteredBills = bills.filter(bill => {
    const matchesSearch = bill.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || bill.category === categoryFilter;
    const matchesStatus = 
      statusFilter === "all" ||
      (statusFilter === "paid" && bill.isPaid) ||
      (statusFilter === "unpaid" && !bill.isPaid) ||
      (statusFilter === "overdue" && !bill.isPaid && new Date(bill.dueDate) < new Date());
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Sort bills by due date
  const sortedBills = [...filteredBills].sort((a, b) => {
    if (a.isPaid && !b.isPaid) return 1;
    if (!a.isPaid && b.isPaid) return -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <CheckCircle2 className="h-8 w-8 text-primary" style={{ 
                filter: "drop-shadow(0 0 8px hsl(var(--primary) / 0.4))" 
              }} />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-[#C877FF] bg-clip-text text-transparent">
                Bill Bliss
              </h1>
              <p className="text-xs text-muted-foreground">Welcome back, {user.firstName || user.email}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={exportBills}
              disabled={bills.length === 0}
              className="gap-2"
              data-testid="button-export"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.href = "/api/logout"}
              className="gap-2"
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Overview */}
        <div className="mb-8">
          <StatisticsOverview bills={bills} />
        </div>

        <Tabs defaultValue="bills" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2" data-testid="tabs-navigation">
            <TabsTrigger value="bills" data-testid="tab-bills">Bills</TabsTrigger>
            <TabsTrigger value="insights" data-testid="tab-insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="bills" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search bills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  data-testid="input-search"
                />
              </div>
              
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-[180px]" data-testid="select-filter-category">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px]" data-testid="select-filter-status">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="unpaid">Unpaid</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>

              <Button 
                onClick={() => {
                  setEditingBill(null);
                  setDialogOpen(true);
                }}
                className="gap-2 shadow-lg shadow-primary/20"
                data-testid="button-add-bill"
              >
                <Plus className="h-4 w-4" />
                Add Bill
              </Button>
            </div>

            {/* Bills List */}
            <div className="space-y-4">
              {billsLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : sortedBills.length === 0 ? (
                <div className="text-center py-12">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No bills found</h3>
                  <p className="text-muted-foreground mb-6">
                    {searchQuery || categoryFilter !== "all" || statusFilter !== "all"
                      ? "Try adjusting your filters"
                      : "Get started by adding your first bill"}
                  </p>
                  {!searchQuery && categoryFilter === "all" && statusFilter === "all" && (
                    <Button 
                      onClick={() => {
                        setEditingBill(null);
                        setDialogOpen(true);
                      }}
                      className="gap-2"
                      data-testid="button-add-first-bill"
                    >
                      <Plus className="h-4 w-4" />
                      Add Your First Bill
                    </Button>
                  )}
                </div>
              ) : (
                sortedBills.map(bill => (
                  <BillCard
                    key={bill.id}
                    bill={bill}
                    onEdit={(bill) => {
                      setEditingBill(bill);
                      setDialogOpen(true);
                    }}
                    onTogglePaid={togglePaidMutation.mutate}
                  />
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <BlissScore bills={bills} />
              <CategoryChart bills={bills} />
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Bill Dialog */}
      <BillDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={billMutation.mutate}
        bill={editingBill}
        isLoading={billMutation.isPending}
        onDetectCategory={detectCategoryMutation.mutateAsync}
      />
    </div>
  );
}
