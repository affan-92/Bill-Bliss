import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { getCategoryById } from "@/lib/categories";
import { formatCurrency } from "@/lib/dateUtils";
import type { Bill } from "@shared/schema";

interface CategoryChartProps {
  bills: Bill[];
}

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export function CategoryChart({ bills }: CategoryChartProps) {
  const categoryData = bills.reduce((acc, bill) => {
    const existing = acc.find(item => item.category === bill.category);
    const amount = parseFloat(bill.amount);
    
    if (existing) {
      existing.value += amount;
    } else {
      const cat = getCategoryById(bill.category);
      acc.push({
        category: bill.category,
        name: cat?.label || bill.category,
        value: amount,
      });
    }
    return acc;
  }, [] as Array<{ category: string; name: string; value: number }>);

  if (categoryData.length === 0) {
    return (
      <Card className="p-6 border-card-border" data-testid="card-category-chart">
        <h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
        <div className="h-64 flex items-center justify-center text-muted-foreground">
          No bills to display
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 border-card-border" data-testid="card-category-chart">
      <h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={categoryData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          >
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--card-border))",
              borderRadius: "8px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
