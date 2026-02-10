# KAARWASH24 - COMPLETE PROJECT BLUEPRINT

## PROJECT OVERVIEW

**Project Name**: Kaarwash24 (Car Detailing & Car Wash Studio)
**Type**: Frontend-Only SPA (Single Page Application)
**Technology Stack**: React 18 + TypeScript + Vite + TailwindCSS 3
**Purpose**: Premium automotive detailing service booking platform
**Status**: Production-Ready (No Backend)

---

## TABLE OF CONTENTS

1. [Project Structure](#project-structure)
2. [Technology Stack & Dependencies](#technology-stack--dependencies)
3. [Pages & Routes](#pages--routes)
4. [Components Architecture](#components-architecture)
5. [UI Component Library](#ui-component-library)
6. [Custom Hooks](#custom-hooks)
7. [Styling System](#styling-system)
8. [Key Features](#key-features)
9. [Development Workflow](#development-workflow)
10. [Configuration Files](#configuration-files)
11. [Deployment](#deployment)

---

## 1. PROJECT STRUCTURE

```
kaarwash24-studio/
│
├── client/                          # Frontend React SPA
│   ├── pages/                       # Route components (each file = one page)
│   │   ├── Index.tsx               # Home page - hero, services, about, locations
│   │   ├── Services.tsx            # Services page - gallery, service details, pricing
│   │   ├── Franchise.tsx           # Franchise opportunity page - investment details
│   │   ├── Contact.tsx             # Contact page - forms, contact info, booking modal
│   │   └── NotFound.tsx            # 404 page
│   │
│   ├── components/                 # Reusable React components
│   │   ├── Header.tsx              # Fixed navigation header with logo & menu
│   │   ├── FloatingCTA.tsx         # Floating WhatsApp CTA button
│   │   ├── CustomCursor.tsx        # Custom mouse cursor effect
│   │   ├── WordFlickAnimation.tsx  # Animated text reveal component
│   │   ├── LineRevealText.tsx      # Line by line text animation
│   │   ├── AnimatedTextLine.tsx    # Alternative text animation
│   │   ├── animated.tsx            # Collection of reusable motion components
│   │   │   ├── AnimatedCard
│   │   │   ├── AnimatedButton
│   │   │   ├── AnimatedTextReveal
│   │   │   ├── AnimatedIconHover
│   │   │   └── AnimatedSlideIn
│   │   │
│   │   └── ui/                     # Pre-built Radix UI component library
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── textarea.tsx
│   │       ├── select.tsx
│   │       ├── form.tsx
│   │       ├── accordion.tsx
│   │       ├── carousel.tsx
│   │       ├── dialog.tsx
│   │       ├── sheet.tsx
│   │       ├── tooltip.tsx
│   │       ├── toast.tsx
│   │       ├── toaster.tsx
│   │       ├── sonner.tsx           # Toast notification library
│   │       ├── alert.tsx
│   │       ├── badge.tsx
│   │       ├── tabs.tsx
│   │       ├── display-cards.tsx    # Custom display card component
│   │       ├── feature-section.tsx  # Feature showcase component
│   │       └── [40+ more UI components]
│   │
│   ├── hooks/                       # Custom React hooks
│   │   ├── use-in-view.tsx          # Detect when element scrolls into view
│   │   ├── use-mobile.tsx           # Detect mobile device
│   │   ├── use-toast.ts             # Toast notification hook
│   │   ├── use-tilt-effect.ts       # 3D tilt mouse tracking effect
│   │   └── use-carousel-tilt.ts     # Carousel card tilt effect
│   │
│   ├── lib/                         # Utility functions & helpers
│   │   └── utils.ts                 # cn() - clsx + tailwind-merge utility
│   │
│   ├── global.css                   # Global styles, CSS variables, animations
│   ├── index.html                   # HTML entry point
│   ├── vite-env.d.ts               # Vite + TypeScript environment types
│   └── App.tsx                      # Main app component - routing setup
│
├── shared/                          # Shared code between client & server
│   └── api.ts                       # Shared TypeScript types (DemoResponse)
│
├── public/                          # Static assets
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
│
├── car logo/                        # Brand logo assets (SVG/JPG)
├── ourgallery/                      # Gallery images
│
├── Configuration Files:
│   ├── vite.config.ts              # Vite bundler configuration
│   ├── tailwind.config.ts          # TailwindCSS color & theme setup
│   ├── postcss.config.js           # PostCSS configuration
│   ├── tsconfig.json               # TypeScript compiler options
│   ├── package.json                # Project metadata & dependencies
│   ├── package-lock.json           # NPM lock file
│   ├── pnpm-lock.yaml              # PNPM lock file
│   ├── vercel.json                 # Vercel deployment configuration
│   ├── netlify.toml                # Netlify deployment configuration
│   └── .env                        # Environment variables (not in repo)
│
└── dist/                           # Build output (created by `npm run build`)
    └── spa/                        # Static SPA files
```

---

## 2. TECHNOLOGY STACK & DEPENDENCIES

### **Core Framework**
| Library | Version | Purpose | Where Used |
|---------|---------|---------|-----------|
| React | 18.3.1 | UI library | All components |
| React Router DOM | 6.30.1 | SPA routing (5 routes) | App.tsx routing |
| TypeScript | 5.9.2 | Type safety | All .ts/.tsx files |
| Vite | 7.1.2 | Build tool & dev server | npm run dev |

### **Styling & UI**
| Library | Version | Purpose | Where Used |
|---------|---------|---------|-----------|
| TailwindCSS | 3.4.17 | Utility-first CSS | All component styling |
| PostCSS | 8.5.6 | CSS processor | tailwind compilation |
| Tailwind Animate | 1.0.7 | Pre-built animations | Accordion, animations |
| Radix UI | 1.x | Headless UI components | 45+ UI primitives |
| Lucide React | 0.539.0 | Icon library | Header, sections, icons |

### **Animation & Motion**
| Library | Version | Purpose | Where Used |
|---------|---------|---------|-----------|
| Framer Motion | 12.23.12 | Advanced animations | Scroll animations, card effects |
| GSAP | 3.14.2 | Animation toolkit | Timeline animations |
| @react-three/fiber | 8.18.0 | 3D WebGL | 3D effects (if used) |
| @react-three/drei | 9.122.0 | 3D helpers | 3D utilities |
| Three.js | 0.176.0 | 3D library | 3D graphics |
| @splinetool/react-spline | 4.1.0 | Spline 3D models | Interactive 3D content |

### **Forms & State**
| Library | Version | Purpose | Where Used |
|---------|---------|---------|-----------|
| React Hook Form | 7.62.0 | Form state management | Contact, Booking forms |
| @hookform/resolvers | 5.2.1 | Form validation resolvers | Form validation |
| Zod | 3.25.76 | Schema validation | Input validation |
| @tanstack/react-query | 5.84.2 | Server state management | API calls (future) |

### **UI Components**
| Library | Version | Purpose | Where Used |
|---------|---------|---------|-----------|
| Embla Carousel | 8.6.0 | Carousel/slider | Services gallery carousel |
| React Day Picker | 9.8.1 | Date picker | Date selection (if used) |
| Sonner | 1.7.4 | Toast notifications | User feedback notifications |

### **Utilities**
| Library | Version | Purpose | Where Used |
|---------|---------|---------|-----------|
| Clsx | 2.1.1 | Conditional classes | className combining |
| Tailwind Merge | 2.6.0 | Merge Tailwind classes | cn() utility function |
| Date-FNS | 4.1.0 | Date manipulation | Date formatting |
| Class Variance Authority | 0.7.1 | Component variants | UI component props |

### **Build & Development**
| Library | Version | Purpose | Where Used |
|---------|---------|---------|---------|
| @vitejs/plugin-react-swc | 4.0.0 | SWC React compiler | Fast build/HMR |
| Vitest | 3.2.4 | Unit testing | npm run test |
| Prettier | 3.6.2 | Code formatting | npm run format.fix |

---

## 3. PAGES & ROUTES

### **Route Structure** (defined in `client/App.tsx`)

```typescript
<Routes>
  <Route path="/" element={<Index />} />              // Home page
  <Route path="/services" element={<Services />} />   // Services showcase
  <Route path="/franchise" element={<Franchise />} /> // Franchise info
  <Route path="/contact" element={<Contact />} />     // Contact & booking
  <Route path="*" element={<NotFound />} />           // 404 page
</Routes>
```

### **Page Details**

#### **1. Index.tsx** (Home Page) - `client/pages/Index.tsx`
**URL**: `/`
**Components Used**:
- Header
- Hero section with video background
- Services carousel (3 services: Ceramic Coating, Interior Detailing, Deep Cleaning)
- About section with video
- Why Choose Us section (4 benefits)
- Locations display (6 locations: Gota, Prahlad Nagar, SG Highway, Bodakdev, Thaltej, Navrangpura)
- How It Works section (step-by-step)
- Logo carousel of partners
- SEO tips section
- Footer with social links

**Key Features**:
- Intersection observer for video autoplay
- Animated sections with scroll triggers
- Service carousel with index state management
- Ref-based scroll animations (useInView hook)

**Key Hooks Used**:
- `useState` - activeServiceIndex, form states
- `useRef` - videoRef, aboutSectionRef
- `useInView` - headings with scroll animations
- `useEffect` - video observer

---

#### **2. Services.tsx** - `client/pages/Services.tsx`
**URL**: `/services`
**Components Used**:
- Header
- Service gallery carousel (5 images from builder.io CDN)
- Service categories with icons
- Pricing & benefits section
- FAQ accordion
- Stats counter
- Footer

**Key Features**:
- 3D carousel gallery with hover spread effect
- Gallery items spread on hover (280px, 140px, 0px, -140px, -280px positions)
- Image rotation on selection
- Modal preview for selected images
- Professional team showcase

**Gallery Images** (from builder.io CDN):
1. Storefront View
2. Premium Studio Interior
3. Professional Team
4. Vehicle Service
5. Expert Technician

---

#### **3. Franchise.tsx** - `client/pages/Franchise.tsx`
**URL**: `/franchise`
**Components Used**:
- Header
- Franchise opportunity section
- Investment breakdown (4 categories)
- Features & benefits (3 main points)
- ROI projections
- Franchise inquiry form
- Footer

**Key Features**:
- Form submission to WhatsApp (franchise-specific number: +917480033800)
- Investment breakdown display
- ROI statistics visualization
- Partner testimonials (if any)

**Form Fields**:
- Name
- Phone
- City
- Budget

---

#### **4. Contact.tsx** - `client/pages/Contact.tsx`
**URL**: `/contact`
**Components Used**:
- Header
- Contact information section (phone, email, address, hours)
- Contact form
- Service booking modal
- Location showcase
- FAQ section
- Footer

**Key Features**:
- Contact form with WhatsApp integration (main number: +917480011800)
- Service booking modal with date/time selection
- Multiple contact methods (phone, email, WhatsApp)
- Location information display
- Operating hours display

**Forms**:
1. **Contact Form**:
   - Name
   - Email
   - Phone
   - Message

2. **Booking Form**:
   - Name
   - Phone
   - Service Type (dropdown)
   - Preferred Date

**WhatsApp Integration**:
- Both forms send messages via WhatsApp Web API
- Messages are pre-formatted with form data
- Opens WhatsApp in new tab when submitted

---

#### **5. NotFound.tsx** - `client/pages/NotFound.tsx`
**URL**: `/*` (all unmatched routes)
**Components Used**:
- Header
- 404 error message
- Navigation back to home
- Footer

---

## 4. COMPONENTS ARCHITECTURE

### **Global Providers** (in `App.tsx`)

```typescript
<QueryClientProvider>           // React Query for server state
  <TooltipProvider>            // Radix UI tooltips
    <Toaster />                // toast notifications
    <Sonner />                 // sonner toast notifications
    <BrowserRouter>            // React Router
      <Routes>...</Routes>
      <FloatingCTA />          // Always visible CTA
    </BrowserRouter>
  </TooltipProvider>
</QueryClientProvider>
```

### **Custom Components**

#### **1. Header.tsx** - `client/components/Header.tsx`
**Purpose**: Fixed navigation bar at top
**Features**:
- Logo link to home
- Desktop navigation (hidden on mobile, visible on md+)
- Mobile hamburger menu (hidden on desktop, visible on mobile)
- WhatsApp "Book Now" button
- Smooth scroll to top when clicking same page link

**Navigation Links**:
- Home (/)
- Services (/services)
- Franchise (/franchise)
- Contact (/contact)

**Styling**: 
- `fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm`
- Height: `h-20`

---

#### **2. FloatingCTA.tsx** - `client/components/FloatingCTA.tsx`
**Purpose**: Always visible call-to-action button
**Features**:
- Sticky positioned WhatsApp button
- Follows user while scrolling
- Quick booking link

---

#### **3. CustomCursor.tsx** - `client/components/CustomCursor.tsx`
**Purpose**: Custom mouse cursor effect
**Features**:
- Tracks mouse position
- Custom pointer design

---

#### **4. WordFlickAnimation.tsx** - `client/components/WordFlickAnimation.tsx`
**Purpose**: Animated word reveal with flick effect
**Features**:
- Word-by-word animation
- Staggered animation timing
- Used in hero sections for premium feel

---

#### **5. LineRevealText.tsx** - `client/components/LineRevealText.tsx`
**Purpose**: Line-by-line text reveal animation
**Features**:
- Text reveals line by line on scroll
- Smooth entrance animation
- Typography showcase

---

#### **6. AnimatedTextLine.tsx** - `client/components/AnimatedTextLine.tsx`
**Purpose**: Character or line animation
**Features**:
- Fine-grained text animation control

---

### **Animated Motion Components** (`client/components/animated.tsx`)

```typescript
export const AnimatedCard      // Card that animates on scroll/hover
export const AnimatedButton    // Button with scale animation
export const AnimatedTextReveal // Text that reveals word by word
export const AnimatedIconHover // Icon with hover effect
export const AnimatedSlideIn   // Element slides in from side
```

**Animation Details**:
- **AnimatedCard**: `opacity: 0 → 1, y: 20 → 0`, hover: `y: -8`
- **AnimatedButton**: `scale: 1 → 1.05` on hover, `0.98` on tap
- **AnimatedTextReveal**: Staggered word reveal with 0.1s delay between words
- **AnimatedIconHover**: Icon scales and rotates on hover

---

### **UI Component Library** (`client/components/ui/`)

**50+ pre-built components**:

**Forms**:
- button.tsx - Button variants
- input.tsx - Text input field
- textarea.tsx - Multi-line text area
- select.tsx - Dropdown selection
- checkbox.tsx - Checkbox input
- radio-group.tsx - Radio button group
- toggle.tsx - Toggle button
- toggle-group.tsx - Multiple toggles
- form.tsx - React Hook Form wrapper

**Containers**:
- card.tsx - Card container
- accordion.tsx - Expandable accordion
- tabs.tsx - Tab navigation
- sheet.tsx - Slide-out drawer
- dialog.tsx - Modal dialog
- collapsible.tsx - Collapsible section
- popover.tsx - Popover tooltip

**Display**:
- badge.tsx - Badge/label
- alert.tsx - Alert message
- alert-dialog.tsx - Alert dialog
- carousel.tsx - Carousel/slider
- display-cards.tsx - Custom card display
- feature-section.tsx - Feature showcase
- table.tsx - Data table
- pagination.tsx - Page navigation

**UI Utilities**:
- tooltip.tsx - Hover tooltip
- toast.tsx - Toast notification
- toaster.tsx - Toast container
- sonner.tsx - Alternative toast library
- dropdown-menu.tsx - Dropdown menu
- command.tsx - Command palette
- scroll-area.tsx - Scrollable area

---

## 5. CUSTOM HOOKS

### **1. `use-in-view.tsx`** - `client/hooks/use-in-view.tsx`
**Purpose**: Detect when element enters viewport
**Usage**:
```typescript
const ref = useInView();
<div ref={ref.ref}>
  {ref.isInView && <h2>Animate this on scroll</h2>}
</div>
```
**Where Used**:
- Index.tsx - Section headings
- Scroll-triggered animations

---

### **2. `use-mobile.tsx`** - `client/hooks/use-mobile.tsx`
**Purpose**: Detect if device is mobile
**Usage**:
```typescript
const isMobile = useMobile();
{isMobile && <MobileMenu />}
{!isMobile && <DesktopMenu />}
```
**Where Used**:
- Responsive components
- Mobile menu toggle

---

### **3. `use-toast.ts`** - `client/hooks/use-toast.ts`
**Purpose**: Trigger toast notifications
**Usage**:
```typescript
const { toast } = useToast();
toast({
  title: "Success",
  description: "Message sent!",
  variant: "default"
})
```
**Where Used**:
- Form submissions
- Success/error feedback

---

### **4. `use-tilt-effect.ts`** - `client/hooks/use-tilt-effect.ts`
**Purpose**: 3D tilt effect on mouse movement
**Usage**:
```typescript
const { x, y, ref } = useTiltEffect();
<div ref={ref} style={{ transform: `rotateX(${y}deg) rotateY(${x}deg)` }}>
```
**Where Used**:
- Card hover effects
- Premium UI interactions

---

### **5. `use-carousel-tilt.ts`** - `client/hooks/use-carousel-tilt.ts`
**Purpose**: Tilt effect specific to carousel cards
**Usage**:
```typescript
const tiltRef = useCarouselTilt();
<div ref={tiltRef}>Card</div>
```
**Where Used**:
- Services.tsx - Gallery carousel
- Interactive card effects

---

## 6. STYLING SYSTEM

### **Global Styles** (`client/global.css`)

#### **CSS Variables (Design Tokens)**

```css
:root {
  /* Backgrounds & Text */
  --background: 0 0% 100%;           /* Pure white */
  --foreground: 210 12% 16%;         /* Dark gray */

  /* Primary Color (Dark Gray) */
  --primary: 210 12% 16%;
  --primary-foreground: 0 0% 100%;

  /* Secondary Color (Light Gray) */
  --secondary: 210 10% 90%;
  --secondary-foreground: 210 12% 16%;

  /* Accent Color (Bright Green - Premium) */
  --accent: 173 100% 33%;            /* Teal/Green */
  --accent-foreground: 0 0% 100%;

  /* Destructive (Red for errors) */
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 0 0% 100%;

  /* Muted (Subtle gray) */
  --muted: 210 10% 80%;
  --muted-foreground: 210 5% 50%;

  /* Borders & Inputs */
  --border: 210 10% 85%;
  --input: 210 10% 95%;
  --ring: 145 65% 42%;               /* Focus ring color */
  --radius: 0.5rem;                  /* 8px border radius */
}
```

**Color Palette Summary**:
- **Primary**: Dark Gray (#1A1F2E) - Text, headers, primary buttons
- **Accent**: Bright Teal/Green (#0A8B7A) - Call-to-action, highlights
- **Secondary**: Light Gray (#E8E8E8) - Backgrounds, cards
- **Background**: White (#FFFFFF) - Main background
- **Foreground**: Dark Gray (#1A1F2E) - Text color

---

### **TailwindCSS Configuration** (`tailwind.config.ts`)

```typescript
{
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx,css}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"]  // Google Fonts
      },
      colors: {
        border, input, ring, background, foreground,
        primary, secondary, accent, destructive, muted,
        popover, card
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)"
      },
      keyframes: {
        "accordion-down": { /* 0.2s */ },
        "accordion-up": { /* 0.2s */ }
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
}
```

---

### **Custom CSS Classes** (`client/global.css`)

```css
/* Button styles */
.btn-primary      /* Dark bg, white text, hover opacity */
.btn-secondary    /* Light bg, dark text, border */
.btn-accent       /* Teal bg, white text, hover opacity */

/* Layout */
.section-container    /* max-w-6xl, centered padding */
.section-padding      /* Vertical padding (py-16/24/32) */
.section-full-width   /* Full viewport width with offset */
.content-max-width    /* max-w-7xl, responsive padding */

/* Animations */
.animate-stagger-in       /* Staggered fade up */
.animate-slide-in-left    /* Slide from left */
.animate-slide-in-left-hero /* Hero version */

/* Typography */
h1 { font-size: 3rem; }
h2 { font-size: 2.25rem; }
h3 { font-size: 1.5rem; }
body { font-family: "Inter", sans-serif; line-height: 1.6; }
```

---

### **Font**

**Primary Font**: Inter (from Google Fonts)
- Weights: 400, 500, 600, 700, 800, 900
- Used for all text across the site
- Modern, professional appearance

---

## 7. KEY FEATURES

### **Feature 1: Multi-Page SPA Routing**
- React Router 6 with 5 main routes
- Smooth page transitions
- No page reloads
- Client-side navigation

### **Feature 2: Scroll-Triggered Animations**
- Elements animate when scrolling into view
- Uses Framer Motion `whileInView`
- Intersection Observer API
- Staggered animations for multiple elements

### **Feature 3: WhatsApp Integration**
- Direct WhatsApp links from buttons
- Form data pre-formatted into messages
- Opens WhatsApp Web in new tab
- Main number: +917480011800
- Franchise number: +917480033800

### **Feature 4: Service Booking System**
- Contact page with booking modal
- Date/time selection
- Service type selection
- WhatsApp confirmation

### **Feature 5: Gallery Carousel**
- Embla Carousel for Services page
- 5-image gallery with hover spread effect
- Individual image modal preview
- Smooth transitions and animations

### **Feature 6: Responsive Design**
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- Mobile hamburger menu
- Touch-friendly interactions

### **Feature 7: Premium Animations**
- Custom cursor effect
- Card hover effects (lift + shadow)
- Button scale animations
- Text reveal animations
- 3D tilt effects (optional)

### **Feature 8: Toast Notifications**
- Dual toast system (Radix UI + Sonner)
- Success/error/warning/info variants
- Customizable positioning and duration

### **Feature 9: Floating CTA**
- Always-visible WhatsApp button
- Sticky positioning
- Quick booking access

### **Feature 10: SEO Optimized**
- Semantic HTML
- Meta tags in index.html
- Social sharing support
- Robots.txt for crawlers

---

## 8. DEVELOPMENT WORKFLOW

### **Installation**

```bash
# Install dependencies
pnpm install

# Or with npm
npm install

# Or with yarn
yarn install
```

### **Development Server**

```bash
npm run dev
# Starts Vite dev server on http://localhost:8080
# Hot Module Replacement (HMR) enabled for instant updates
# Open preview in Browser
```

### **Build for Production**

```bash
npm run build
# Outputs static files to: dist/spa/
# Optimized bundle with code splitting
# Ready to deploy to Vercel, Netlify, etc.
```

### **Run Tests**

```bash
npm run test
# Runs Vitest test suite
# Watch mode available
```

### **Type Check**

```bash
npm run typecheck
# Validates TypeScript without compilation
# Catches type errors before build
```

### **Format Code**

```bash
npm run format.fix
# Formats all files with Prettier
# Standardizes code style
```

### **File Aliases** (in TypeScript)

```typescript
import Component from "@/components/Component"    // client/components/
import { api } from "@shared/api"                // shared/api.ts
```

---

## 9. CONFIGURATION FILES

### **vite.config.ts** - Build & Dev Server Configuration

```typescript
{
  root: "./client",                          // Client source directory
  server: {
    host: "::",                              // Listen on all IPs
    port: 8080                               // Dev server port
  },
  build: {
    outDir: "../dist/spa"                    // Build output directory
  },
  plugins: [react-swc],                      // Fast React compiler
  resolve: {
    alias: {
      "@": "./client",                       // @ = client directory
      "@shared": "./shared"                  // @shared = shared directory
    }
  }
}
```

### **tailwind.config.ts** - TailwindCSS Setup

- Custom color system via CSS variables
- Inter font family
- Animation utilities
- Responsive breakpoints
- Container centering

### **postcss.config.js** - PostCSS Setup

- TailwindCSS processor
- Autoprefixer for browser compatibility

### **tsconfig.json** - TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2020",                      // Modern JavaScript
    "lib": ["ES2020", "DOM", "DOM.Iterable"], // Browser APIs
    "module": "ESNext",                      // ES modules
    "jsx": "react-jsx",                      // React 18 JSX transform
    "moduleResolution": "bundler",           // Vite bundler resolution
    "strict": false,                         // Loose type checking
    "paths": {
      "@/*": ["./client/*"],                 // Path aliases
      "@shared/*": ["./shared/*"]
    }
  }
}
```

### **package.json** - Project Metadata

```json
{
  "name": "kaarwash24",
  "type": "module",                          // ES modules
  "engines": {
    "node": ">=20.0.0",                      // Node version
    "pnpm": ">=10.0.0"                       // Package manager
  },
  "scripts": {
    "dev": "vite",                           // Start dev server
    "build": "vite build",                   // Build for production
    "test": "vitest --run",                  // Run tests
    "format.fix": "prettier --write .",      // Format code
    "typecheck": "tsc"                       // Check types
  }
}
```

### **vercel.json** - Vercel Deployment Configuration

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist/spa",
  "framework": "vite",
  "installCommand": "pnpm install",
  "rewrites": [
    { "source": "/:path*", "destination": "/index.html" }  // SPA routing
  ]
}
```

This configuration ensures the SPA route `/contact` doesn't return 404, but instead serves index.html which React Router handles.

### **netlify.toml** - Netlify Deployment Configuration

Similar to Vercel, handles SPA routing and deployment settings.

### **.env** - Environment Variables (Not in Repository)

Currently no environment variables are used. Future additions could include:
- VITE_API_BASE_URL (for future API calls)
- VITE_ANALYTICS_ID (for analytics)

---

## 10. DEPLOYMENT

### **Deployment Options**

#### **Option 1: Vercel** (Recommended)
```bash
1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Deploy automatically on push
```

**Configuration**: `vercel.json` included

#### **Option 2: Netlify** (Recommended)
```bash
1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Deploy automatically on push
```

**Configuration**: `netlify.toml` included

#### **Option 3: Static Hosting**
```bash
# Build static files
npm run build

# Files ready in dist/spa/
# Upload to any static host:
# - GitHub Pages
# - AWS S3 + CloudFront
# - Azure Static Web Apps
# - Firebase Hosting
```

### **Pre-Deployment Checklist**

- [ ] Run `npm run build` locally - ensure no errors
- [ ] Run `npm run test` - all tests pass
- [ ] Run `npm run typecheck` - no TypeScript errors
- [ ] Test responsive design on mobile/tablet
- [ ] Test WhatsApp links work
- [ ] Verify all routes work (/, /services, /franchise, /contact)
- [ ] Test form submissions
- [ ] Check performance metrics
- [ ] Verify analytics tracking (if added)

---

## SUMMARY TABLE: WHAT USES WHAT

| What | Where | Why |
|------|-------|-----|
| React | App.tsx, all pages | UI framework |
| React Router | App.tsx | Page routing |
| Framer Motion | AnimatedCard, all pages | Scroll animations |
| TailwindCSS | global.css, all components | Styling |
| Radix UI | components/ui/ | Accessible components |
| Lucide Icons | Header, Index, pages | Icon library |
| React Hook Form | Contact.tsx, Franchise.tsx | Form state |
| Embla Carousel | Services.tsx | Image gallery |
| Sonner | Form submissions | Toast notifications |
| GSAP | Animations (optional) | Timeline animations |
| Three.js | Optional 3D effects | 3D graphics |
| TypeScript | All .ts/.tsx files | Type safety |
| Vite | npm run dev/build | Build tool |
| Vitest | npm run test | Unit testing |

---

## GETTING STARTED AS A DEVELOPER

1. **Clone and install**:
   ```bash
   git clone <repo>
   cd kaarwash24-studio
   pnpm install
   ```

2. **Start development**:
   ```bash
   npm run dev
   # Visit http://localhost:8080
   ```

3. **Create a new component**:
   ```bash
   # Create file: client/components/MyComponent.tsx
   # Import in parent component
   # Style with TailwindCSS classes
   ```

4. **Add a new page**:
   ```bash
   # Create file: client/pages/MyPage.tsx
   # Add route in App.tsx:
   # <Route path="/my-page" element={<MyPage />} />
   ```

5. **Style consistently**:
   - Use TailwindCSS utility classes
   - Use CSS variables for colors: `text-primary`, `bg-secondary`
   - Use custom classes from global.css: `btn-primary`, `section-container`

6. **Deploy**:
   ```bash
   npm run build
   # Push to GitHub
   # Vercel/Netlify auto-deploys
   ```

---

## END OF BLUEPRINT

This document covers every aspect of the Kaarwash24 project. Use it as a reference when making changes or onboarding new developers.

**Last Updated**: February 2025
**Status**: Production Ready - Frontend Only
**No Backend/Express**: All functionality is client-side
