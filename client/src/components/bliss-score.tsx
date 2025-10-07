import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Sparkles } from "lucide-react";
import type { Bill } from "@shared/schema";

interface BlissScoreProps {
  bills: Bill[];
}

export function BlissScore({ bills }: BlissScoreProps) {
  const totalBills = bills.length;
  const paidBills = bills.filter(b => b.isPaid).length;
  const blissScore = totalBills > 0 ? Math.round((paidBills / totalBills) * 100) : 0;

  const getMessage = (score: number) => {
    if (score === 100) return "Perfect! You're 100% blissful! 🎉";
    if (score >= 90) return "Excellent! You're crushing it! 💪";
    if (score >= 75) return "Great work! Keep it up! ⭐";
    if (score >= 50) return "Good progress! You're getting there! 👍";
    if (score >= 25) return "Keep going! You've got this! 💪";
    return "Let's get started on those bills! 🚀";
  };

  const getColor = (score: number) => {
    if (score >= 90) return "text-green-500";
    if (score >= 75) return "text-blue-500";
    if (score >= 50) return "text-yellow-500";
    return "text-orange-500";
  };

  return (
    <Card className="p-6 border-card-border" data-testid="card-bliss-score">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Bill Bliss Score</h3>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-center">
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-card-border"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - blissScore / 100)}`}
                className="text-primary transition-all duration-1000 ease-out"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-3xl font-bold ${getColor(blissScore)}`} data-testid="text-bliss-score">
                {blissScore}%
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">
            {paidBills} of {totalBills} bills paid
          </p>
          <p className="text-base font-medium" data-testid="text-bliss-message">
            {getMessage(blissScore)}
          </p>
        </div>
        
        <Progress value={blissScore} className="h-2" />
      </div>
    </Card>
  );
}
