# Implementation Guide - Your Stock Analyser

## 📋 Quick Reference

This guide shows you how to extend and customize this UI/UX design.

---

## 🎯 Project Status

✅ **Frontend UI/UX**: 100% Complete
- All 3 pages designed and built
- Full component library
- Design system implemented
- Responsive & accessible
- Production-ready code

⚪ **Backend Integration**: Ready for API integration
- Identify API endpoints needed
- Hook into form submissions
- Connect to stock data sources

---

## 🔌 API Integration Points

### 1. Stock Analysis Page (`/analyze`)

**What needs API**:
- Fetch stock data on search
- Get technical indicators
- Get fundamental metrics
- Fetch risk assessment data

**Form data to send**:
```tsx
{
  stockSymbol: string;     // e.g., "RELIANCE"
  market: "nse" | "bse";   // Market selection
}
```

**Example integration**:
```tsx
// In /analyze/page.tsx, replace the mock data
const handleAnalyze = async (e) => {
  setIsAnalyzing(true);
  try {
    const res = await fetch('/api/stock-analysis', {
      method: 'POST',
      body: JSON.stringify({ stockSymbol, market })
    });
    const data = await res.json();
    // Update state with real data
  } finally {
    setIsAnalyzing(false);
  }
};
```

### 2. Consultation Form (`/consult`)

**What needs API**:
- Submit consultation request
- Send to expert review queue
- Trigger email confirmation

**Form data to send**:
```tsx
{
  fullName: string;
  email: string;
  mobile: string;
  experienceLevel: "beginner" | "intermediate" | "advanced";
  stockName: string;
  stockSymbol: string;
  market: "nse" | "bse";
  investmentAmount: string;
  investmentType: "short-term" | "swing" | "long-term";
  analysisType: string[];  // ["technical", "fundamental", or "both"]
  riskAppetite: "low" | "medium" | "high";
  message?: string;
}
```

**Example integration**:
```tsx
// In /consult/page.tsx, handleSubmit function
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  try {
    const res = await fetch('/api/consultation-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      setSubmitted(true);
      // Success - show confirmation
    }
  } finally {
    setIsSubmitting(false);
  }
};
```

---

## 🛠️ Customization Examples

### Change Primary Color

**File**: `tailwind.config.ts`

```ts
colors: {
  primary: {
    50: '#YOUR_LIGHT_COLOR',
    700: '#YOUR_MAIN_COLOR',
    900: '#YOUR_DARK_COLOR',
  }
}
```

And in `src/app/globals.css`:
```css
--color-primary-700: #YOUR_MAIN_COLOR;
```

### Add a New Page

1. Create folder: `src/app/your-page/`
2. Create `page.tsx`:
```tsx
import Section from '@/components/Section';
import Card from '@/components/Card';
import Button from '@/components/Button';

export default function YourPage() {
  return (
    <>
      <Section className="bg-blue-50">
        <h1>Your Page</h1>
        <Card>Content here</Card>
      </Section>
    </>
  );
}
```

### Modify Button Styles

**File**: `src/components/Button.tsx`

```tsx
const variantStyles = {
  primary: 'YOUR_CUSTOM_CLASSES_HERE',
  // ...
};
```

### Add Form Validation

**File**: `src/components/Input.tsx` - Already supports `error` prop

```tsx
<Input 
  label="Email"
  error={emailError ? "Invalid email" : undefined}
  helperText="We'll never spam you"
/>
```

---

## 📊 Data Flow Diagram

```
User Input
   ↓
Form Component (Input, Select, etc.)
   ↓
Page State (useState)
   ↓
HandleSubmit Function
   ↓
API Call (fetch /api/...)
   ↓
Backend Processing
   ↓
Success/Error Feedback to User
```

---

## 🔄 State Management Pattern

This project uses React's `useState` for local form state. For complex applications, consider:

- **Redux** - For centralized state
- **Zustand** - For lightweight state management
- **TanStack Query** - For server state & caching

### Current pattern:
```tsx
const [formData, setFormData] = useState({
  fullName: '',
  email: '',
  // ...
});

const handleInputChange = (e) => {
  setFormData(prev => ({
    ...prev,
    [e.target.name]: e.target.value
  }));
};
```

---

## 🧪 Testing Approach

### Component Testing (Jest + React Testing Library)

```tsx
import { render, screen } from '@testing-library/react';
import Button from '@/components/Button';

test('renders button with correct text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
```

### E2E Testing (Cypress or Playwright)

```tsx
// Test user flow
cy.visit('http://localhost:3000');
cy.contains('Analyze Your Stock').click();
cy.get('[placeholder*="RELIANCE"]').type('RELIANCE');
cy.contains('Analyze Stock').click();
```

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker Deployment

**Dockerfile**:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Variables

**.env.local**:
```
NEXT_PUBLIC_API_URL=https://api.yoursite.com
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

---

## 📈 Performance Optimization

### Image Optimization
```tsx
import Image from 'next/image';

<Image 
  src="/hero.png" 
  width={800} 
  height={600} 
  priority 
/>
```

### Code Splitting (Automatic in Next.js)
- Each page is code-split
- Components lazy-loadable with `dynamic`

```tsx
const HeroImage = dynamic(() => import('@/components/HeroImage'), {
  loading: () => <p>Loading...</p>
});
```

### CSS Optimization
- Tailwind only includes used styles
- Built-in tree-shaking
- ~50KB CSS gzip-compressed

---

## 🔒 Security Considerations

### Form Validation
- Client-side (current)
- Add server-side validation
- Sanitize inputs before submission

### API Security
```tsx
// Always use HTTPS for production
const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Include auth tokens
const res = await fetch(`${API_URL}/endpoint`, {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

### CSRF Protection
- Use SameSite cookies
- Validate referrer headers
- Implement CSRF tokens for form submissions

---

## 📱 Mobile Optimization Checklist

- ✅ Viewport meta tag (in layout.tsx)
- ✅ Touch-friendly buttons (48px minimum)
- ✅ Mobile-first CSS (in globals.css)
- ✅ Responsive images
- ✅ Fast load time (Turbopack)
- ✅ No horizontal scroll
- ✅ Readable font sizes
- ✅ Accessible tap targets

---

## 🎯 Next Steps

1. **Set up backend API**
   - Create `/api/stock-analysis` endpoint
   - Create `/api/consultation-request` endpoint
   - Integrate with stock data provider (e.g., Finnhub, Alpha Vantage)

2. **Add Database**
   - Store consultation requests
   - Cache stock data
   - User history/preferences

3. **Authentication**
   - Sign up / Login page
   - User dashboard
   - Saved analysis history

4. **Email Integration**
   - Send confirmation emails
   - Expert review notifications
   - Regular market updates

5. **Analytics**
   - Track user flows
   - Monitor conversion rates
   - A/B test CTAs

6. **SEO Optimization**
   - Meta tags
   - Structured data
   - Sitemap

---

## 📚 Useful Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Docs](https://react.dev)
- [MDN Web Docs](https://developer.mozilla.org)

---

## ❓ FAQ

**Q: Can I use this with a different CSS framework?**  
A: Yes, the component logic is framework-agnostic. Rewrite styles for your CSS framework.

**Q: How do I add dark mode?**  
A: Extend `globals.css` with `@media (prefers-color-scheme: dark)` rules.

**Q: Can this run on older browsers?**  
A: Add a build polyfill or use Next.js's `targets` config. Currently targets modern browsers.

**Q: How do I add internationalization (i18n)?**  
A: Use `next-intl` or similar. Wrap text in translation function: `t('home.hero.headline')`

---

**Last Updated**: February 10, 2026  
**Project**: Your Stock Analyser v1.0
