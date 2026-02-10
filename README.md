# Your Stock Analyser - Web Application

A modern, production-ready SaaS web application for analyzing Indian stocks and consulting with SEBI-registered experts. Built with **Next.js 16** + **TypeScript** + **Tailwind CSS**.

## 🎯 What's Included

### Pages
- **Home** (`/`) - Landing page with hero, features, social proof
- **Analyze** (`/analyze`) - Stock analysis with charts & indicators
- **Consult** (`/consult`) - Expert consultation form

### Components
- Fully typed TypeScript components
- Button, Card, Input, Select, Textarea
- Header & Footer navigation
- Feature cards, step indicators, hero images

### Design System
- Professional finance-grade color palette (Blue, Teal, Gray)
- Complete typography hierarchy
- Responsive grid system
- Mobile-first design
- Accessibility features

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles & design tokens
│   ├── analyze/page.tsx   # Stock analysis page
│   └── consult/page.tsx   # Consultation form
└── components/            # Reusable components
    ├── Button.tsx
    ├── Card.tsx
    ├── Input.tsx
    ├── Select.tsx
    ├── Textarea.tsx
    ├── Header.tsx
    ├── Footer.tsx
    └── ...more components
```

## 🎨 Design Features

- **Hero Section**: Two-column layout with interactive dashboard mock-up
- **Feature Cards**: 6 key features in responsive grid
- **Tabs & Navigation**: Multi-tab stock analysis interface
- **Form Sections**: Professional multi-step consultation form
- **Social Proof**: Testimonials and trust indicators
- **CTAs**: Clear conversion paths throughout

## 📱 Responsive

- Mobile-first design
- Tablet optimized (768px+)
- Desktop ready (1024px+)
- All breakpoints tested

## ♿ Accessibility

- Semantic HTML
- Proper labels & ARIA attributes
- Keyboard navigation support
- WCAG AA color contrast
- Focus indicators

## 🔧 Customization

All colors, typography, and spacing are defined in the design system:
- Colors: `src/app/globals.css` (CSS custom properties)
- Typography: Tailwind config with Inter/Poppins fonts
- Spacing: Tailwind scale (4px base unit)
- Components: Fully typed and modular

## 📖 Full Documentation

See [DESIGN_DOCUMENTATION.md](DESIGN_DOCUMENTATION.md) for:
- Complete design specifications
- Component API documentation
- Page-by-page layouts
- Microcopy guidelines
- Accessibility details

## 💡 Key Features

✅ Production-ready code  
✅ TypeScript throughout  
✅ Mobile responsive  
✅ Tailwind CSS v4  
✅ Form validation ready  
✅ High performance (Turbopack)  
✅ SEO optimized  
✅ Dark mode ready (extendable)  

## 📄 Pages Overview

### Home (`/`)
- Hero with headline + CTA buttons
- Features section (6 cards)
- How it works (3-step process)
- Trust & credibility section
- Testimonials
- Final CTA banner

### Analyze (`/analyze`)
- Search sidebar with stock symbols
- Stock header with live metrics
- 5-tab interface (Overview, Technical, Fundamental, Risk, Notes)
- Interactive indicators
- Expert consultation CTA

### Consult (`/consult`)
- Personal details form
- Stock & investment details
- Analysis preferences (investment type, analysis, risk)
- Optional message textarea
- Success screen with next steps
- FAQ section

## 🎯 Target Audience

Indian retail stock investors (Age 22-45)
- Beginners to intermediate experience
- NSE & BSE focused
- Mobile and desktop users
- Seeking trustworthy, educational analysis

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1.6
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Compiler**: Turbopack (faster builds)
- **Fonts**: Inter, Poppins (system fallback)

## 📦 Dependencies

- React 19.2.3
- React DOM 19.2.3
- ESLint 9 (config included)
- PostCSS 4 (Tailwind integration)

## 🚀 Ready to Deploy

This project is ready for deployment to:
- Vercel (recommended)
- Netlify
- AWS
- Azure
- Any Node.js host

No backend configuration needed—focus is 100% on frontend UI/UX.

---

**Note**: This is a complete UI/UX implementation. Backend integration points are documented in components but not implemented. Ready for your API integration!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
