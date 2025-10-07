import { CheckCircle2, TrendingUp, Bell, BarChart3, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <CheckCircle2 className="h-8 w-8 text-primary" style={{ 
                filter: "drop-shadow(0 0 8px hsl(var(--primary) / 0.4))" 
              }} />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-[#C877FF] bg-clip-text text-transparent">
              Bill Bliss
            </h1>
          </div>
          <Button 
            onClick={() => window.location.href = "/api/login"}
            className="shadow-lg shadow-primary/20"
            data-testid="button-login"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">AI-Powered Bill Management</span>
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            Peace of mind,
            <br />
            <span className="bg-gradient-to-r from-primary to-[#C877FF] bg-clip-text text-transparent">
              one bill at a time
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Simplify your finances with Bill Bliss. Track, analyze, and automate recurring payments 
            in one elegant dashboard with smart reminders and AI insights.
          </p>
          
          <div className="flex items-center justify-center gap-4 pt-4">
            <Button 
              size="lg" 
              onClick={() => window.location.href = "/api/login"}
              className="shadow-xl shadow-primary/30 hover:shadow-primary/40 transition-shadow text-base"
              data-testid="button-get-started"
            >
              Get Started Free
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 hover-elevate border-card-border" data-testid="card-feature-tracking">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Smart Tracking</h3>
            <p className="text-muted-foreground text-sm">
              Never miss a payment with intelligent reminders and recurring bill automation.
            </p>
          </Card>

          <Card className="p-6 hover-elevate border-card-border" data-testid="card-feature-insights">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Financial Insights</h3>
            <p className="text-muted-foreground text-sm">
              Visualize spending patterns with beautiful charts and your Bill Bliss Score.
            </p>
          </Card>

          <Card className="p-6 hover-elevate border-card-border" data-testid="card-feature-ai">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">AI Categories</h3>
            <p className="text-muted-foreground text-sm">
              Automatically categorize bills with AI - just type the name and let us handle it.
            </p>
          </Card>

          <Card className="p-6 hover-elevate border-card-border" data-testid="card-feature-reminders">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Bell className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Custom Reminders</h3>
            <p className="text-muted-foreground text-sm">
              Set personalized notification schedules so you're always ahead of due dates.
            </p>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Card className="p-12 text-center border-card-border">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-[#C877FF] bg-clip-text text-transparent mb-2">
                100%
              </div>
              <div className="text-muted-foreground">Free to Start</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-[#C877FF] bg-clip-text text-transparent mb-2">
                3-Click
              </div>
              <div className="text-muted-foreground">Rule: Add → Save → Done</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-[#C877FF] bg-clip-text text-transparent mb-2">
                AI-Powered
              </div>
              <div className="text-muted-foreground">Smart Categorization</div>
            </div>
          </div>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Card className="p-12 text-center bg-gradient-to-br from-primary/10 to-[#C877FF]/10 border-primary/20">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to achieve bill bliss?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of users who have taken control of their finances with our elegant dashboard.
          </p>
          <Button 
            size="lg" 
            onClick={() => window.location.href = "/api/login"}
            className="shadow-xl shadow-primary/30 hover:shadow-primary/40 transition-shadow"
            data-testid="button-cta-login"
          >
            Start Managing Bills
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground text-sm">
            <p>© 2025 Bill Bliss. Peace of mind, one bill at a time.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
