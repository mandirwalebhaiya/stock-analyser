# Your Stock Analyser - Complete UI/UX Design System

A production-ready, modern SaaS web application for analyzing Indian stocks and requesting expert consultation. Built with **Next.js 16** + **Tailwind CSS** with a professional finance-grade design system.

---

## 🎯 Project Overview

**Your Stock Analyser** empowers Indian retail investors to make smarter stock decisions through:
- Data-driven technical & fundamental analysis
- Expert stock consultation from SEBI-registered managers
- Beginner-friendly interface with advanced analytics
- NSE & BSE market support

---

## 🏗️ Project Architecture

### Directory Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with Header & Footer
│   ├── page.tsx             # Landing page (home)
│   ├── globals.css          # Design system & tailwind config
│   ├── analyze/
│   │   └── page.tsx         # Stock analysis page
│   └── consult/
│       └── page.tsx         # Consultation form page
│
├── components/              # Reusable UI components
│   ├── Button.tsx           # Primary button component
│   ├── Card.tsx             # Card container with variants
│   ├── Input.tsx            # Text input with validation
│   ├── Select.tsx           # Select dropdown
│   ├── Textarea.tsx         # Multi-line text input
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Footer with links
│   ├── FeatureCard.tsx      # Feature showcase card
│   ├── HeroImage.tsx        # Interactive hero dashboard
│   ├── Section.tsx          # Page section wrapper
│   ├── StepCard.tsx         # Process step indicator
│   ├── BadgeRow.tsx         # Icon + text badge
│   └── index.ts             # Component exports
│
├── postcss.config.mjs       # PostCSS configuration
├── tailwind.config.ts       # Tailwind design tokens
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
```

---

## 🎨 Design System

### Color Palette

**Primary (Finance Blue)**
- 50: `#f0f7ff` (Background)
- 100: `#e0f0fe` 
- 200: `#bae6fd`
- 600: `#0369a1`
- 700: `#0c63e4` (Main CTA)
- 900: `#082f49` (Dark)

**Accent (Teal)**
- 50: `#f0fdfa`
- 400: `#2dd4bf`
- 500: `#14b8a6` (Secondary CTA)
- 600: `#0d9488` (Hover)

**Neutrals**
- Gray 50-900: Complete neutral scale for hierarchy

**Status**
- Success (Green): `#10b981`
- Warning (Amber): `#f59e0b`
- Error (Red): `#ef4444`
- Info (Blue): `#3b82f6`

### Typography

**Font Family**: Inter / System UI (fallback)

**Hierarchy**
- `h1`: 4xl (mobile) → 5xl (desktop), bold
- `h2`: 3xl (mobile) → 4xl (desktop), bold
- `h3`: xl (mobile) → 2xl (desktop), semibold
- `h4`: lg, semibold
- Body: base, regular
- Small: sm, regular

### Spacing Scale

- `section`: 5rem (80px) - Major sections
- Standard Tailwind scale: 4px, 8px, 12px, 16px, 24px, 32px...

### Shadow & Elevation

- `.shadow-card`: Subtle, 1px elevation
- `.shadow-card-hover`: Enhanced, 2px elevation (on hover)
- `.shadow-glow`: Brand-colored glow (primary)

### Border Radius

- Default: `0.875rem` (14px)
- Consistent across cards, buttons, inputs

---

## 📄 Page Design Specifications

### 1️⃣ HOME PAGE (Landing Page)

**File**: `src/app/page.tsx`

#### Hero Section
- **Layout**: Two-column (left text, right image)
- **Left Content**:
  - Eyebrow text: "🎯 For Indian Retail Investors"
  - Headline (value-driven): "Make Smarter Stock Decisions"
  - Subheadline: "Data-driven analysis meets expert consultation. Understand technical signals, fundamental ratios, and risk metrics in plain English."
  - Social proof: "50K+ Monthly Analyses" & "4.9★ Investor Rating"
  - **CTA Buttons**:
    - Primary: "Analyze Your Stock" → `/analyze`
    - Secondary (Outline): "Request Expert Consultation" → `/consult`
  - Trust indicators: "✓ No credit card • ✓ 5-minute analysis • ✓ NSE & BSE data"

- **Right Content**:
  - Interactive dashboard mock-up (`HeroImage.tsx`)
  - Candlestick chart simulation
  - Real-time metrics (price, volume, indicators)
  - Responsive badges showing RSI & MACD signals

#### Key Features Section
6 feature cards in 3-column grid:
1. 📈 **Technical Analysis** - 20+ indicators, trends, reversals
2. 💼 **Fundamental Insights** - P/E, ROE, Debt analysis
3. ⚠️ **Risk Assessment** - Volatility, correlation, drawdown
4. 📅 **Short-term vs Long-term** - Strategy-specific analysis
5. 🎯 **Personalized Analysis** - 3-question customization
6. 💬 **Expert Review** - SEBI-registered consultants

#### How It Works Section
3-step process:
1. Enter Stock Details (30 seconds)
2. Choose Analysis Preference (Investment type & risk)
3. Get Insights / Expert Review (Instant results)

#### Trust & Credibility Section
- **Left**: Trust badges with icons
  - ✅ NSE & BSE official APIs
  - 📊 Analysis engine by IIT & ex-Goldman engineers
  - 👨‍💼 SEBI-registered experts
  - 🇮🇳 Beginner-friendly Hindi & English
  - 🔒 Zero ads, zero spam

- **Right**: Testimonial cards (2 quotes with 5-star ratings)

#### Final CTA Section
- Gradient background (primary → accent)
- Rounded corners, centered text
- Headline: "Start Analyzing Stocks Today"
- Button: "Start Stock Analysis →"

---

### 2️⃣ STOCK ANALYSIS PAGE

**File**: `src/app/analyze/page.tsx`

#### Left Sidebar
- **Sticky Search Card**:
  - Input: "Stock Name / Symbol" (placeholder: "RELIANCE, INFY")
  - Select: Market (NSE / BSE)
  - Button: "Analyze Stock" (with loading state)
  - Popular stocks quick-select: RELIANCE, TCS, INFY, IBN, HDFCBANK

#### Right Content Area

**Stock Header Card**
- Stock name (e.g., "Reliance Industries")
- NSE/BSE symbol
- Current price (large, bold)
- Daily change percentage (green/red)
- Quick stats grid: Market Cap, 52W High/Low, Volume, P/E Ratio

**Tab Navigation** (5 tabs)
1. 📊 **Overview** - Company description, industry, sector
2. 📈 **Technical Analysis** - RSI, MACD, Bollinger Bands, MA indicators
3. 💼 **Fundamental** - P/E, P/B, ROE, D/E, Dividend Yield, EPS Growth
4. ⚠️ **Risk Level** - Risk meter, factors, strengths
5. 📝 **Analyst Notes** - Recommendations, short/long-term outlook

**Indicator Cards** (Technical Tab)
- Color-coded status boxes (Green/Blue/Orange/Teal)
- Large indicator value
- Signal interpretation below

**Risk Tab Features**
- Visual risk meter (Low / Medium / High)
- Risk factors list with icons
- Strengths & concerns

**Empty State**
- When no stock selected: "👈 Enter a stock symbol to begin analysis"
- Suggestion text

#### Bottom CTA Banner
- "Want Expert Opinion?" headline
- "Request Expert Consultation" button → `/consult`

---

### 3️⃣ CONSULTING FORM PAGE

**File**: `src/app/consult/page.tsx`

#### Section A: Personal Details
4 fields in 2-column grid:
- `fullName` - Text input (required)
- `email` - Email input (required)
- `mobile` - Tel input (required)
- `experienceLevel` - Select: Beginner / Intermediate / Advanced (required)

#### Section B: Stock & Investment Details
4 fields in 2-column grid:
- `stockName` - Text input (e.g., "Reliance Industries")
- `stockSymbol` - Text input (e.g., "RELIANCE")
- `market` - Select: NSE / BSE (required)
- `investmentAmount` - Select range:
  - ₹10,000 - ₹50,000
  - ₹50,000 - ₹1,00,000
  - ₹1,00,000 - ₹5,00,000
  - ₹5,00,000 - ₹10,00,000
  - ₹10,00,000+

#### Section C: Analysis Preference

**Investment Type** (Radio buttons, 3 options)
- Short-term (< 6 months)
- Swing Trading (1-4 weeks)
- Long-term (3+ years)

**Analysis Type** (Checkboxes, multiple select)
- 📈 Technical
- 💼 Fundamental
- 🎯 Both

**Risk Appetite** (Radio buttons, 3 options)
- Low Risk (Stable, dividend-focused)
- Medium Risk (Balanced portfolio)
- High Risk (Growth-focused)

#### Optional Message Section
- `message` - Textarea (5 rows)
- Helper text: "Share details that will help our experts..."

#### Submit Section
- Blue info banner: "✓ Next Steps: 24-48 hours response"
- Primary button: "Request Stock Analysis"
- Helper text: "We'll get back within 24–48 hours via email"

#### Success Screen
- ✓ Success icon (large)
- Headline: "Consultation Request Submitted!"
- Message: "Our SEBI-registered experts will review..."
- Button: "Back to Home" → `/`

#### FAQ Section
5 common Q&As:
- How long does consultation take?
- Do I need to pay upfront?
- Are the experts SEBI-registered?
- Can I ask follow-up questions?
- Is my data confidential?

---

## 🧩 Component Library

### Button Component

```tsx
<Button variant="primary" size="lg">Analyze Stock</Button>
```

**Props**:
- `variant`: primary | secondary | outline | ghost
- `size`: sm | md | lg
- `isLoading`: boolean
- `disabled`: boolean

**Features**:
- Gradient animations
- Loading spinner
- Disabled state
- Hover/active scale effects

### Card Component

```tsx
<Card variant="elevated" padding="lg">Content</Card>
```

**Props**:
- `variant`: default | elevated | outline
- `padding`: sm | md | lg

### Input Component

```tsx
<Input label="Name" error="Required" helperText="Full name" />
```

**Props**:
- `label`: string
- `error`: string
- `helperText`: string
- All HTML input attributes

### Form Controls

- `Select` - Dropdown with options
- `Textarea` - Multi-line input

---

## 🚀 Running the Application

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

---

## 📱 Responsive Design

**Breakpoints** (Tailwind v4):
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

**Mobile-first approach**:
- All layouts start mobile
- Enhanced at `md` and above
- Hero section stacks vertically on mobile
- 2-column forms become single column

---

## ♿ Accessibility Features

- Semantic HTML (`<section>`, `<nav>`, `<form>`)
- Proper label associations
- ARIA attributes where needed
- Color contrast ratios meet WCAG AA
- Keyboard navigation support
- Focus indicators on interactive elements

---

## 🎯 Microcopy Strategy

### CTA Buttons

- Primary: "Analyze Your Stock" (action-oriented)
- Secondary: "Request Expert Consultation" (benefit-driven)
- Form: "Request Stock Analysis" (clear action)
- Success: "Back to Home" (clarifies navigation)

### Helper Text

- "Data from NSE & BSE official APIs — Always up-to-date"
- "We'll get back within 24–48 hours via email"
- "5-minute analysis • No sign-up • No fees"

### Form Labels

- Clear, benefit-driven
- Use symbols for visual clarity (🎯, 📊, etc.)

---

## 🔧 Customization

### Adjust Colors

Edit [tailwind.config.ts](tailwind.config.ts):

```ts
colors: {
  primary: { 700: '#YOUR_COLOR' }
}
```

### Add New Pages

1. Create directory: `src/app/your-page/`
2. Add `page.tsx`
3. Import components from `@/components`

### Extend Components

All components are in `src/components/` and fully customizable.

---

## 📚 Features Summary

✅ Production-ready UI/UX design  
✅ High-trust finance-grade aesthetics  
✅ Mobile-first responsive design  
✅ Accessible form components  
✅ Smooth interactions & animations  
✅ Indian market focus (NSE/BSE)  
✅ Beginner-friendly copy  
✅ SEBI compliance messaging  
✅ Expert consultation workflow  
✅ Real-time indicator simulation  

---

## 📄 License & Usage

This is a complete product design ready for implementation. No backend logic included—focus is 100% on UI/UX for web.

---

**Built with**: Next.js 16 • TypeScript • Tailwind CSS v4  
**Design Target**: Indian retail investors, age 22-45  
**Status**: Production-ready ✅
