# Bill Bliss - Design Guidelines

## Design Approach
**Selected Approach:** User-Specified Design System
The user has provided comprehensive design specifications that prioritize a calm, focused, modern aesthetic for financial management. This is a utility-focused application with carefully crafted visual identity to make bill tracking feel "blissful."

## Core Design Principles
- **Emotion:** Calm, focused, modern - making financial management stress-free
- **Visual Style:** Dark-themed dashboard with purple gradient accents
- **UX Philosophy:** 3-click rule (Add → Save → Done)
- **Interaction:** Subtle hover transitions and smooth entry animations

## Color Palette

### Dark Mode (Default)
- **Primary:** 265 85% 67% (Buttons, highlights, active states)
- **Secondary:** 280 100% 73% (Gradients, hover effects)
- **Background:** 240 17% 15% (Main application background)
- **Card Background:** 238 16% 20% (Dashboard cards, elevated surfaces)
- **Text Primary:** White/Light gray
- **Text Secondary:** 240 6% 65% (Muted text, descriptions)
- **Glow Effect:** Primary color at 40% opacity for button shadows

### Gradient Applications
- Logo: Linear gradient from Primary to Secondary
- Buttons: Subtle gradient backgrounds
- Accent elements: Glow effects using primary color

## Typography
- **Primary Font:** Inter (Modern, clean, excellent readability)
- **Alternative Options:** Poppins, Urbanist
- **Hierarchy:** Clear distinction between headings, body text, and metadata
- **Weight Distribution:** Use medium/semibold for emphasis, regular for body

## Layout System
- **Spacing Units:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, h-8, gap-6, etc.)
- **Container:** Centered layout with max-width constraints
- **Card Design:** Rounded corners (border-radius: 16-20px)
- **Grid System:** Responsive card-based layout for bills display

## Component Library

### Navigation
- Clean, minimal header with app logo (gradient wordmark + glowing checkmark icon)
- Dashboard navigation with clear section indicators
- Sticky header on scroll

### Cards & Surfaces
- **Bill Cards:** Card background color, rounded corners, subtle shadow
- **Status Indicators:** Color-coded badges (Overdue: Red, Due Soon: Yellow, Paid: Green)
- **Hover States:** Subtle elevation increase, glow effect on borders

### Forms & Inputs
- Dark card backgrounds with lighter borders
- Inline validation feedback
- Toggle switches for recurring bills
- Category dropdowns with icon prefixes

### Data Visualization
- **Charts:** Recharts or Chart.js with purple color scheme
- **Progress Bars:** Gradient fills showing completion
- **Bill Bliss Score:** Circular progress indicator with motivational text

### Buttons
- **Primary:** Solid background with glow shadow effect
- **Secondary:** Outline style with hover fill
- **Icon Buttons:** Minimal with hover background
- **Style:** Soft rounded corners, smooth transitions

### Icons
- **Library:** Lucide or Feather icons (outline style)
- **Usage:** Bill categories, status indicators, navigation, actions
- **Size:** Consistent sizing (20-24px for most contexts)

### Modals & Overlays
- Dark backdrop with blur effect
- Centered cards with elevated shadow
- Smooth slide-in animations

## Animations & Interactions
- **Entry Animations:** Smooth fade-in and slide-up for cards
- **Hover Effects:** Subtle scale transforms, glow shadows
- **Success States:** Confetti animation when all bills are paid
- **Transitions:** 200-300ms duration for smooth feel
- **Micro-interactions:** Button press feedback, checkbox animations

## Dashboard Layout
- **Summary Cards:** Total bills, Paid, Overdue, Remaining at top
- **Main View:** Bill list sorted by due date with filters
- **Sidebar/Secondary:** Statistics, calendar view, insights
- **Responsive:** Stack cards on mobile, multi-column on desktop

## Branding Elements
- **Logo:** Gradient wordmark "Bill Bliss" with glowing checkmark icon
- **Tagline:** "Peace of mind, one bill at a time."
- **Visual Identity:** Soft shadows, glow effects, minimal aesthetic
- **Mood:** Trustworthy, calming, organized

## Accessibility
- **Contrast:** Ensure text meets WCAA standards against dark backgrounds
- **Keyboard Navigation:** Full keyboard support for all interactions
- **Focus States:** Clear visual indicators with purple glow
- **Screen Readers:** Proper ARIA labels for all interactive elements

## Special Features
- **Onboarding:** 3-step walkthrough with gradient progress indicator
- **Gamification:** Bill Bliss Score with circular progress and motivational messages
- **Notifications:** Toast-style alerts for reminders and confirmations
- **Empty States:** Friendly illustrations and helpful CTAs

## Images
This is a utility dashboard application - no hero images needed. Focus on iconography, data visualization, and clean UI components.