# Bill Bliss - Bill & Subscription Management Web App

## Overview
Bill Bliss is a modern, intelligent bill and subscription management web application that helps users track, analyze, and automate their recurring payments with a beautiful dark-themed purple gradient UI.

**Tagline:** "Peace of mind, one bill at a time."

## Core Features (MVP)

### Authentication
- Replit Auth integration supporting Google, GitHub, X, Apple, and email/password
- Secure session management with PostgreSQL storage
- Protected routes with automatic token refresh

### Bill Management
- Create, read, update, and delete bills
- Support for one-time and recurring bills (weekly, biweekly, monthly, quarterly, yearly)
- AI-powered category auto-detection using OpenAI GPT-5
- Mark bills as paid with automatic next occurrence generation for recurring bills
- Custom reminder intervals (default: 3 days, 1 day, and day of due date)
- Search and filter by name, category, or status
- Export bills as JSON

### Dashboard & Insights
- **Statistics Overview**: Total bills, paid, overdue, and upcoming counts with amounts
- **Bill Bliss Score**: Gamified circular progress indicator showing payment completion rate with motivational messages
- **Category Chart**: Pie chart visualization of spending by category
- Status indicators: Overdue (red), Due Soon (yellow), Paid (green), Upcoming (blue)
- Confetti celebration when all bills are paid

### Design System
- **Theme**: Dark mode default with purple gradient (#A56CF5 to #C877FF)
- **Colors**:
  - Primary: 265 85% 67% (Purple - buttons, highlights)
  - Secondary: 280 100% 73% (Lighter purple - gradients, hover)
  - Background: 240 17% 15% (Dark background)
  - Card: 238 16% 20% (Card surfaces)
- **Typography**: Inter font (modern, clean)
- **Components**: Card-based layout, smooth animations, glow effects
- **Interactions**: Subtle hover elevations, 200-300ms transitions

## Technology Stack

### Frontend
- React with TypeScript
- Wouter for routing
- TanStack Query for data fetching and state management
- Tailwind CSS + shadcn/ui components
- Recharts for data visualization
- Lucide React for icons
- date-fns for date manipulation

### Backend
- Express.js server
- PostgreSQL database (Neon)
- Drizzle ORM for database operations
- Replit Auth (OpenID Connect) for authentication
- OpenAI GPT-5 for AI category detection

### Database Schema
- **users**: User profiles from Replit Auth
- **sessions**: Session storage for authentication
- **bills**: Bill and subscription records with recurring support
- **payment_history**: Historical record of payments made

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── bill-card.tsx       # Bill display card
│   │   │   ├── bill-dialog.tsx     # Add/edit bill form
│   │   │   ├── statistics-overview.tsx
│   │   │   ├── bliss-score.tsx
│   │   │   └── category-chart.tsx
│   │   ├── pages/
│   │   │   ├── landing.tsx         # Landing page for logged-out users
│   │   │   ├── home.tsx            # Main dashboard for logged-in users
│   │   │   └── not-found.tsx
│   │   ├── lib/
│   │   │   ├── categories.ts       # Category definitions and helpers
│   │   │   ├── dateUtils.ts        # Date formatting and calculations
│   │   │   ├── authUtils.ts        # Auth error handling
│   │   │   └── queryClient.ts      # TanStack Query setup
│   │   ├── hooks/
│   │   │   └── useAuth.ts          # Authentication hook
│   │   ├── App.tsx
│   │   ├── index.css               # Global styles with design tokens
│   │   └── main.tsx
│   └── index.html
├── server/
│   ├── db.ts                       # Database connection
│   ├── storage.ts                  # Data access layer
│   ├── routes.ts                   # API endpoints
│   ├── replitAuth.ts               # Authentication middleware
│   ├── openai.ts                   # AI category detection
│   └── index.ts
├── shared/
│   └── schema.ts                   # Shared database schema and types
└── design_guidelines.md            # Complete design specification

```

## API Endpoints

### Authentication
- `GET /api/login` - Initiate login flow
- `GET /api/logout` - Logout and clear session
- `GET /api/callback` - OAuth callback handler
- `GET /api/auth/user` - Get current user info

### Bills
- `GET /api/bills` - Get all bills for current user
- `POST /api/bills` - Create new bill
- `PATCH /api/bills/:id` - Update bill
- `DELETE /api/bills/:id` - Delete bill
- `POST /api/bills/:id/toggle-paid` - Mark bill as paid/unpaid (handles recurring)
- `POST /api/bills/detect-category` - AI category detection

### Payment History
- `GET /api/payment-history` - Get payment history for current user

## Key Features Implementation

### Recurring Bills
When marking a recurring bill as paid:
1. Payment is recorded in payment_history
2. Next due date is automatically calculated based on frequency
3. Bill status is reset to unpaid with new due date

### AI Category Detection
Uses OpenAI GPT-5 to automatically categorize bills based on their title (e.g., "Netflix" → Entertainment, "Electric Bill" → Utilities)

### Bill Bliss Score
Calculates completion percentage: (Paid Bills ÷ Total Bills) × 100
- 100%: Perfect! You're 100% blissful!
- 90%+: Excellent! You're crushing it!
- 75%+: Great work! Keep it up!
- 50%+: Good progress! You're getting there!
- 25%+: Keep going! You've got this!
- <25%: Let's get started on those bills!

### Status Indicators
- **Overdue**: Due date passed and not paid (red)
- **Due Soon**: Due within 3 days (yellow)
- **Upcoming**: More than 3 days away (blue)
- **Paid**: Payment confirmed (green)

## Development

### Running Locally
```bash
npm run dev
```
Server runs on port 5000 with both frontend and backend.

### Database Migrations
```bash
npm run db:push
```
Pushes schema changes to PostgreSQL database.

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string (auto-provided by Replit)
- `OPENAI_API_KEY` - OpenAI API key for category detection
- `SESSION_SECRET` - Session encryption secret (auto-provided by Replit)
- `REPLIT_DOMAINS` - Domains for OAuth callbacks (auto-provided by Replit)
- `REPL_ID` - Replit project ID (auto-provided by Replit)

## Future Enhancements (Post-MVP)
- Browser notifications for bill reminders
- Budget goals with spending limit alerts
- Monthly trend charts (6-month history)
- Expense prediction using historical data
- Cashflow calendar view
- Drag-and-drop widget arrangement
- Multiple theme options
- Import bills from JSON/CSV
- Email integration for automatic bill detection
- Mobile PWA support

## Design Philosophy
- **Emotion**: Calm, focused, modern - making financial management stress-free
- **UX**: 3-click rule (Add → Save → Done)
- **Visual**: Dark theme with purple gradient accents, glow effects, smooth animations
- **Accessibility**: Full keyboard navigation, proper ARIA labels, WCAG contrast standards
