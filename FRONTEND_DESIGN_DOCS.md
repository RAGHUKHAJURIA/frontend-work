# Nayanta Frontend Design Documentation

**Version:** 1.0.0  
**Last Updated:** 2026-05-20  
**Framework:** Next.js 16.2.6 | React 19.2.4 | Tailwind CSS 4 | Framer Motion 12.38.0

---

## Table of Contents

1. [Design System Overview](#design-system-overview)
2. [Color Palette](#color-palette)
3. [Typography System](#typography-system)
4. [Spacing & Layout](#spacing--layout)
5. [Component Library](#component-library)
6. [Animation System](#animation-system)
7. [State & Interactions](#state--interactions)
8. [Page Layouts](#page-layouts)
9. [Accessibility](#accessibility)
10. [Performance Considerations](#performance-considerations)

---

## Design System Overview

### Core Philosophy

Nayanta's design system is built for **clarity, trust, and accessibility** across rural and urban India. The design emphasizes:

- **Clear Visual Hierarchy**: Bold typography, high contrast
- **Minimalist Approach**: Generous whitespace, no visual clutter
- **Accessibility First**: WCAG compliance, multilingual support
- **Performance Optimized**: Smooth animations, fast load times
- **Dark Mode Ready**: Support for both light and dark interfaces

### Design Tokens

```
Border Radius: 
  - Small: 8px (buttons, inputs)
  - Medium: 16px (cards, modals)
  - Large: 24px (major sections)
  - XL: 32px (hero sections, large containers)

Shadow System:
  - sm: 0 1px 2px rgba(0,0,0,0.05)
  - md: 0 4px 12px rgba(0,0,0,0.1)
  - lg: 0 8px 32px rgba(0,0,0,0.14)
  - xl: 0 20px 50px rgba(0,0,0,0.2)
```

---

## Color Palette

### Primary Colors

| Color | Hex | Usage | Context |
|-------|-----|-------|---------|
| **Saffron (Primary)** | `#F97316` | CTAs, Active states, Highlights | Brand identity |
| **Amber (Secondary)** | `#fb923c` | Gradients, Hover states | Warm accent |
| **Charcoal (Dark)** | `#1A1A1A` | Text, Backgrounds, Components | Main text color |
| **White** | `#FFFFFF` | Backgrounds, Cards, Text | Neutral |
| **Off-White** | `#FAFAF8` | Page backgrounds | Warm white |

### Semantic Colors

| Color | Usage | Examples |
|-------|-------|----------|
| **Green** `#16A34A` | Success, Completed, Valid | ✓ Verified documents, checkmarks |
| **Red** `#DC2626` | Error, Danger, Critical | ✗ Validation errors, rejected |
| **Yellow** `#EAB308` | Warning, Caution, Pending | ⚠ Pending states, warnings |
| **Blue** `#3B82F6` | Info, Links, Secondary actions | ℹ Information, tooltips |
| **Orange** `#EA580C` | Emphasis, Alerts | Special highlights |

### Gray Scale (Warm Gray)

```
warmGray-50:  #F9F8F5
warmGray-100: #F5F3EF
warmGray-200: #E8E4DD
warmGray-300: #D1CCC2
warmGray-400: #8B857A
warmGray-500: #6B6560
warmGray-600: #4A4440
warmGray-700: #3F3A35
warmGray-800: #2A2520
warmGray-900: #1E1A15
```

---

## Typography System

### Font Family Configuration

```typescript
// app/layout.tsx - Font imports
import { Fraunces, DM_Sans } from 'next/font/google';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '700'],
  style: ['normal', 'italic']
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});
```

### Font Usage

| Font | Purpose | Weight | Line Height |
|------|---------|--------|-------------|
| **Fraunces** (Serif) | Headlines, Display text | 700, 400 italic | 1.2 |
| **DM Sans** (Sans-serif) | Body, UI, Navigation | 400-700 | 1.5-1.6 |

### Typography Scale

```
Display (XL):  72px - 96px | font-serif | font-bold
H1:            48px - 64px | font-sans | font-bold
H2:            36px - 48px | font-sans | font-bold
H3:            24px - 32px | font-sans | font-bold
H4:            18px - 20px | font-sans | font-bold
Body Large:    18px - 20px | font-sans | font-medium
Body:          14px - 16px | font-sans | font-normal
Body Small:    12px - 14px | font-sans | font-medium
Label:         10px - 12px | font-sans | font-bold uppercase tracking-widest
```

### Example Usage

```jsx
// Display headline with serif
<h1 className="text-7xl lg:text-8xl font-serif italic font-normal">
  Scholarship Journey
</h1>

// Bold sans-serif heading
<h2 className="text-4xl md:text-5xl font-sans font-bold">
  How It Works
</h2>

// Small label
<span className="text-[10px] font-bold uppercase tracking-widest text-warmGray-400">
  Processing
</span>
```

---

## Spacing & Layout

### Spacing Scale

```
0:    0
1:    4px
2:    8px
3:    12px
4:    16px
6:    24px
8:    32px
12:   48px
16:   64px
24:   96px
32:   128px
```

### Layout Containers

```
Mobile (default):  Full width, px-6 (24px padding)
Tablet (md):       72rem (1152px max)
Desktop (lg):      80rem (1280px max)
Extra Wide (xl):   96rem (1536px max)
```

### Grid Systems

```jsx
// Two Column Layout
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {/* Items */}
</div>

// Three Column Layout  
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  {/* Items */}
</div>

// Responsive Sidebar Layout
<div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
  <div className="lg:col-span-2">{/* Main */}</div>
  <div className="lg:col-span-1">{/* Sidebar */}</div>
</div>
```

---

## Component Library

### 1. Buttons

#### Primary Button

```jsx
<button className="px-8 py-3.5 rounded-full font-sans font-bold
  text-white text-sm relative overflow-hidden group
  bg-gradient-to-r from-orange-500 to-amber-500 
  hover:from-orange-600 hover:to-amber-600
  shadow-md hover:shadow-lg
  hover:scale-[1.03] active:scale-[0.98]
  transition-all duration-300 flex items-center gap-2">
  Start Your Journey
  <ArrowRight className="w-4 h-4" />
</button>
```

**Features:**
- Orange-to-amber gradient
- Scale animation on hover (1.03x)
- Press feedback (scale down to 0.98x)
- 300ms transition duration
- Flexible gap for icon+text

#### Secondary Button

```jsx
<button className="flex items-center gap-2 px-6 py-3 
  bg-white border border-warmGray-200 rounded-2xl 
  font-bold text-charcoal hover:bg-warmGray-50 
  transition-all shadow-sm">
  <Icon className="w-5 h-5" />
  Action
</button>
```

#### Tertiary Button

```jsx
<button className="p-3 bg-white border border-warmGray-200 
  rounded-2xl hover:bg-warmGray-50 transition-all">
  <Icon className="w-5 h-5 text-charcoal/60" />
</button>
```

### 2. Input Fields

#### Text Input

```jsx
<input 
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="Enter your email address"
  className="px-6 py-3.5 rounded-full bg-white border border-gray-200
    text-charcoal placeholder:text-gray-400 text-sm font-sans font-medium w-72
    focus:outline-none focus:ring-2 focus:ring-orange-500/20 
    focus:border-orange-500
    transition-all shadow-sm" 
/>
```

**Features:**
- 2px orange focus ring with 20% opacity
- 3.5px padding (vertical and horizontal balance)
- Smooth border color transition
- Rounded-full for modern look

#### Dark Input (Dark Backgrounds)

```jsx
<input 
  type="text"
  placeholder="Enter value" 
  className="bg-white/10 border border-white/20 text-white 
    rounded-xl px-5 py-4 
    focus:outline-none focus:border-[#E8693C] focus:ring-1 
    focus:ring-[#E8693C] transition-colors 
    placeholder:text-gray-500 font-sans" 
/>
```

### 3. Cards

#### Standard Card

```jsx
<div className="bg-white rounded-3xl border border-warmGray-200 
  p-6 shadow-sm hover:shadow-md transition-all 
  card-hover">
  {/* Content */}
</div>
```

**Hover Effect (card-hover class):**
```css
.card-hover {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.14);
}
```

#### Dark Card (Hero/Admin Sections)

```jsx
<div className="bg-[#151518] rounded-[32px] p-8 lg:p-10 
  shadow-2xl border border-white/[0.08] 
  relative overflow-hidden group">
  
  {/* Subtle top glare */}
  <div className="absolute inset-x-0 top-0 h-px 
    bg-gradient-to-r from-transparent via-white/20 to-transparent 
    opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  
  {/* Elegant left accent */}
  <div className="absolute left-0 top-1/2 -translate-y-1/2 
    w-1.5 h-12 bg-gradient-to-b from-[#E8693C] to-amber-500 
    rounded-r-full shadow-[0_0_15px_rgba(232,105,60,0.5)]" />
  
  <p className="text-white/90 text-xl lg:text-2xl font-sans 
    font-medium leading-relaxed pl-4">
    {content}
  </p>
</div>
```

#### Scholarship Card

```jsx
<div className="bg-white rounded-[1.75rem] p-6 shadow-sm 
  border border-warmGray-100 hover:shadow-md 
  transition-all group cursor-pointer">
  
  {/* Badge */}
  <div className="inline-flex items-center gap-2 px-3 py-1 
    rounded-full bg-success/10 text-success text-[10px] 
    font-bold mb-4">
    <Check className="w-3 h-3" /> Eligible
  </div>
  
  {/* Amount */}
  <div className="flex items-baseline gap-1 mb-3">
    <span className="text-3xl font-display font-black 
      text-charcoal">₹{amount}</span>
    <span className="text-xs text-warmGray-400">/year</span>
  </div>
  
  {/* Title */}
  <h4 className="font-bold text-charcoal mb-2 line-clamp-2">
    {title}
  </h4>
  
  {/* Description */}
  <p className="text-xs text-warmGray-500 line-clamp-2 mb-4">
    {description}
  </p>
  
  {/* Match Score */}
  <div className="flex items-center gap-2">
    <div className="flex-1 h-1.5 bg-warmGray-100 rounded-full">
      <div className="bg-saffron-500 h-1.5 rounded-full" 
        style={{width: `${matchPercentage}%`}} />
    </div>
    <span className="text-[10px] font-bold text-saffron-600">
      {matchPercentage}%
    </span>
  </div>
</div>
```

### 4. Modal Components

#### Consent Modal

```jsx
<div className="fixed inset-0 bg-black/30 backdrop-blur-sm 
  flex items-center justify-center z-50 p-6">
  <div className="bg-white rounded-3xl max-w-md w-full 
    shadow-2xl p-8 md:p-10 relative overflow-hidden">
    
    {/* Top decoration */}
    <div className="absolute top-0 right-0 w-20 h-20 
      bg-orange-100 rounded-bl-[60px]" />
    
    <h2 className="text-2xl font-bold mb-4 relative z-10">
      Title
    </h2>
    <p className="text-charcoal/60 mb-6 relative z-10">
      Description
    </p>
    
    <div className="flex gap-3 relative z-10">
      <button className="flex-1 py-3 rounded-2xl 
        border border-warmGray-200 font-bold 
        hover:bg-warmGray-50 transition-all">
        Decline
      </button>
      <button className="flex-1 py-3 rounded-2xl 
        bg-saffron-500 text-white font-bold 
        hover:bg-saffron-600 transition-all">
        Accept
      </button>
    </div>
  </div>
</div>
```

### 5. Status Indicators

#### Badge

```jsx
<div className="inline-flex items-center gap-2 px-4 py-1.5 
  rounded-full border border-orange-200 bg-orange-50 
  text-orange-700 text-xs font-sans font-medium 
  tracking-wide mb-8 animate-fade-up shadow-sm">
  <span className="w-1.5 h-1.5 rounded-full 
    bg-orange-500 animate-pulse" />
  Unlocking ₹3,500 Cr+ in unclaimed scholarships
</div>
```

#### Status Dot

```jsx
<div className={`flex items-center gap-1.5 px-2 py-1 
  rounded-full ${
    agent.status === 'healthy' 
      ? 'bg-success/10 text-success' 
      : 'bg-danger/10 text-danger'
  }`}>
  <div className={`w-1.5 h-1.5 rounded-full ${
    agent.status === 'healthy' 
      ? 'bg-success' 
      : 'bg-danger animate-pulse'
  }`} />
  <span className="text-[10px] font-bold uppercase 
    tracking-tight">{agent.status}</span>
</div>
```

---

## Animation System

### 1. Keyframe Animations (globals.css)

#### Fade Up Animation

```css
@keyframes fadeUp {
  from { 
    opacity: 0; 
    transform: translateY(12px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}

.layer-row {
  opacity: 0;
  animation: fadeUp 0.5s ease-out forwards;
}
```

**Usage:** Content appearing from below with fade

**Duration:** 0.5s  
**Timing:** ease-out

---

#### Agent Pulse Animation

```css
@keyframes agentPulse {
  0%, 100% { 
    box-shadow: 0 0 0 0 rgba(249, 115, 22, 0.5); 
  }
  50% { 
    box-shadow: 0 0 0 16px rgba(249, 115, 22, 0); 
  }
}

.agent-active {
  animation: agentPulse 1.5s ease-in-out infinite;
}

.timeline-dot-pulse {
  animation: agentPulse 1.5s ease-in-out infinite;
}
```

**Usage:** Active states, processing indicators  
**Duration:** 1.5s  
**Repeat:** infinite  
**Effect:** Expanding orange glow

---

#### Score Ring Fill

```css
@keyframes ringFill {
  from { 
    stroke-dashoffset: 283; 
  }
  to { 
    stroke-dashoffset: var(--ring-offset); 
  }
}

.score-ring-fill {
  animation: ringFill 1.2s ease-out forwards;
}
```

**Usage:** Health score circular progress indicators  
**Duration:** 1.2s  
**Timing:** ease-out

---

#### Connector Line Animation

```css
@keyframes connectLine {
  from { 
    width: 0; 
  }
  to { 
    width: 100%; 
  }
}

.connect-animate {
  animation: connectLine 0.8s ease-out forwards;
}
```

**Usage:** Connection lines between nodes  
**Duration:** 0.8s

---

#### Marquee (Infinite Scroll)

```css
@keyframes marquee {
  0% { 
    transform: translateX(0); 
  }
  100% { 
    transform: translateX(-50%); 
  }
}

.marquee {
  animation: marquee 30s linear infinite;
}
```

**Usage:** Scrolling language tags, testimonials  
**Duration:** 30s  
**Timing:** linear

---

### 2. Tailwind Animation Classes

#### Animation Delays

```css
.animate-delay-100 { animation-delay: 100ms; }
.animate-delay-200 { animation-delay: 200ms; }
.animate-delay-300 { animation-delay: 300ms; }
/* ... up to 800ms */
```

**Usage:** Staggered animations for lists

```jsx
{items.map((item, i) => (
  <div 
    className="animate-fade-up" 
    style={{animationDelay: `${i * 100}ms`}}
  >
    {item}
  </div>
))}
```

---

#### Fade In Animation

```css
@supports (animation: fade-in 0.5s ease-out forwards) {
  .animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
  }
}
```

**Usage:** General fade-in effects  
**Duration:** 0.5s

---

#### Pulse Animation (Utility)

```css
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

**Usage:** Loading states, emphasis  
**Duration:** 2s  
**Repeat:** infinite

---

### 3. Framer Motion Animations

#### Page Entry Animation

```jsx
import { motion } from 'framer-motion';

<motion.div 
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.6 }}
>
  {content}
</motion.div>
```

**Configuration:**
- Initial state: transparent, 30px down
- Final state: fully visible, at normal position
- Trigger: When 100px into viewport
- Duration: 0.6s

---

#### Scroll-Triggered Counter Animation

```jsx
function Counter({ from, to, prefix = '', suffix = '' }) {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView && nodeRef.current) {
      animate(from, to, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          nodeRef.current.textContent = 
            `${prefix}${Math.round(value).toLocaleString()}${suffix}`;
        }
      });
    }
  }, [inView, from, to]);

  return <span ref={nodeRef}>{prefix}{from}{suffix}</span>;
}
```

**Features:**
- Triggers when scrolled into view
- Animate number from 0 to final value
- Add commas for thousands
- Duration: 2 seconds

---

#### Stacked Card Animation (Features Section)

```jsx
const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ["start start", "end end"]
});

// Create plateaued scroll progress
const pIndexRaw = useTransform(
  scrollYProgress, 
  [0, 0.05, 0.15, 0.25, ...],
  [0,    0,    1,    1,    ...]
);

// Apply spring physics
const pIndex = useSpring(pIndexRaw, { 
  stiffness: 150, 
  damping: 25, 
  restDelta: 0.001 
});

// Card transforms based on scroll
const scale = useTransform(distance, [0, 1], [1, 0.9]);
const opacity = useTransform(distance, [0, 1], [1, 0.4]);
const height = useTransform(distance, [0, 1], ["420px", "88px"]);
```

**Effect:** Cards expand/collapse based on scroll position

---

#### Scroll Reveal Text (Left-to-Right)

```jsx
function ScrollRevealText({ text, sectionRef }) {
  const textRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const progress = (window.scrollY - scrollStart) / (scrollEnd - scrollStart);
      
      textEl.style.backgroundPosition = `${100 - progress * 100}% 0`;
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <h2 style={{
      background: 'linear-gradient(to right, #1E1E2E 50%, #d1d5db 50%)',
      backgroundSize: '200% 100%',
      backgroundPosition: '100% 0',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent'
    }}>
      {text}
    </h2>
  );
}
```

**Effect:** Text color reveals left-to-right as you scroll

---

### 4. Interaction Animations

#### Hover Scale Effects

```jsx
// Button hover scale up
className="hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"

// Card hover lift
className="hover:-translate-y-1 transition-transform"
```

#### Transition Utilities

```
transition-all duration-300    // All properties, 300ms
transition-colors duration-200 // Color changes only, 200ms
transition-opacity duration-500 // Opacity changes, 500ms
```

---

### 5. Animation Performance Tips

1. **Use `will-change` for GPU acceleration**
   ```jsx
   className="will-change-transform hover:scale-105"
   ```

2. **Prefer `transform` over positional changes**
   ```jsx
   // Good: GPU accelerated
   transform: translateY(-4px)
   
   // Avoid: Causes reflows
   top: -4px
   ```

3. **Use `opacity` instead of visibility**
   ```jsx
   // Good: Animate opacity
   opacity: 0 → 1
   
   // Avoid: Visibility toggle
   visibility: hidden/visible
   ```

4. **Batch animations with stagger**
   ```jsx
   {items.map((item, i) => (
     <motion.div
       initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       transition={{ delay: i * 0.1 }}
     />
   ))}
   ```

---

## State & Interactions

### 1. Active States

#### Agent Node Active State

```jsx
<div 
  className={`transition-all duration-500 border-2 ${
    isActive 
      ? 'bg-saffron-500 border-saffron-500 text-white animate-pulse-glow' 
      : isComplete 
      ? 'bg-success border-success text-white' 
      : 'bg-white border-warmGray-200 text-warmGray-400'
  }`}
>
  {isActive ? (
    <Loader2 className="w-8 h-8 animate-spin-slow" />
  ) : (
    <Icon className="w-8 h-8" />
  )}
</div>
```

**States:**
- Active: Orange background, spinning loader, pulse glow
- Completed: Green background, checkmark
- Pending: White background, disabled icon

---

#### Timeline Item Current State

```jsx
<div className={`transition-all ${
  isCurrent 
    ? 'bg-saffron-50 p-4 rounded-2xl border border-saffron-100' 
    : ''
}`}>
  <div className={`absolute left-0 top-0 w-6 h-6 
    rounded-full border-2 flex items-center justify-center z-10 
    transition-all ${
      isCurrent 
        ? 'bg-saffron-500 border-saffron-500 shadow-saffron scale-125' 
        : 'bg-success border-success text-white'
    }`}
  >
    {isCurrent ? (
      <Loader2 className="w-3 h-3 text-white animate-spin" />
    ) : (
      <Check className="w-3 h-3" strokeWidth={4} />
    )}
  </div>
</div>
```

---

### 2. Validation States

#### Input Validation

```jsx
<div className={`flex items-center gap-4 p-4 rounded-2xl 
  border transition-all duration-500 ${
    result?.passed 
      ? 'bg-success/5 border-success/20' 
      : result?.passed === false
      ? 'bg-danger/5 border-danger/20'
      : isCurrent
      ? 'bg-saffron-50 border-saffron-200 shadow-sm scale-[1.02]'
      : 'bg-warmGray-50 border-warmGray-100 opacity-60'
  }`}
>
  {/* Content */}
</div>
```

**States:**
- Passed: Green tinted background
- Failed: Red tinted background
- Processing: Orange highlight with scale-up
- Pending: Gray background, reduced opacity

---

### 3. Loading States

#### Skeleton Loading

```jsx
<div className="space-y-4">
  {Array(3).fill(0).map((_, i) => (
    <div key={i} className="bg-white/5 rounded-xl p-4 
      border border-white/10 flex items-center gap-4 animate-pulse">
      <div className="w-12 h-12 bg-white/10 rounded-lg" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-32 bg-white/20 rounded-full" />
        <div className="h-2 w-24 bg-white/10 rounded-full" />
      </div>
    </div>
  ))}
</div>
```

#### Spinner Loading

```jsx
<div className="flex items-center justify-center py-20">
  <div className="w-12 h-12 bg-charcoal rounded-xl 
    flex items-center justify-center animate-spin">
    <Activity className="w-6 h-6 text-saffron-500" />
  </div>
</div>
```

---

## Page Layouts

### 1. Hero Section Layout

**Structure:**
```
├── Fixed Navigation Bar
├── Background Effects
│   ├── Gradient overlay
│   ├── Cloud blobs
│   └── Dot grid
├── Hero Content
│   ├── Badge (animated)
│   ├── Headline (staggered fade-up)
│   ├── Subtext (staggered fade-up)
│   └── CTA (staggered fade-up)
└── Bottom gradient fade
```

**Animation Pattern:**
```
Badge: 0ms delay
Headline: 150ms delay
Subtext: 300ms delay
CTA: 450ms delay
```

---

### 2. Dashboard Layout

**Structure:**
```
├── Sidebar (Optional)
├── Main Content
│   ├── Header
│   │   ├── Title
│   │   └── Actions
│   └── Content Grid
│       ├── Primary cards (col-span-2)
│       └── Sidebar cards (col-span-1)
└── Sticky elements (sticky top-6)
```

---

### 3. Modal Layout

**Structure:**
```
Fixed overlay
├── Backdrop (blur + semi-transparent)
└── Modal card
    ├── Decoration element
    ├── Content (relative z-10)
    └── Actions
```

---

## Accessibility

### 1. Color Contrast

All text meets WCAG AAA standards:
- Large text (18px+): 4.5:1 contrast ratio minimum
- Normal text: 7:1 contrast ratio

---

### 2. Focus Management

```css
*:focus-visible {
  outline: 2px solid #F97316;
  outline-offset: 2px;
  border-radius: 4px;
}
```

---

### 3. Semantic HTML

```jsx
// ✓ Good
<nav className="...">Navigation</nav>
<main className="...">Main Content</main>
<article className="...">Article</article>

// ✗ Avoid
<div className="nav">Navigation</div>
<div className="main">Main Content</div>
```

---

### 4. ARIA Labels

```jsx
<button aria-label="Record name field">
  <Mic className="w-5 h-5" />
</button>

<div aria-hidden="true" className="decorative-element" />

<span className="sr-only">Current step: 2 of 5</span>
```

---

### 5. Keyboard Navigation

All interactive elements are keyboard accessible:
- Buttons: Enter/Space to activate
- Inputs: Tab to focus
- Modals: Esc to close
- Dropdowns: Arrow keys to navigate

---

## Performance Considerations

### 1. Image Optimization

```jsx
// Use Next.js Image component
import Image from 'next/image';

<Image
  src="/image.png"
  alt="Description"
  width={1200}
  height={600}
  priority={false}
  loading="lazy"
/>
```

---

### 2. Code Splitting

```jsx
// Dynamic imports for large components
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Skeleton />,
});
```

---

### 3. Animation Performance

**Do's:**
- Use `transform` and `opacity` for animations
- Leverage GPU acceleration with `will-change`
- Use `requestAnimationFrame` for smooth updates
- Batch DOM updates

**Don'ts:**
- Animate layout properties (width, height, left, top)
- Use too many simultaneous animations
- Animate shadow or border changes
- Animate colors excessively

---

### 4. Bundle Size

**Current Dependencies:**
- framer-motion: 12.38.0 (tree-shakeable)
- lucide-react: 1.14.0 (icon library)
- tailwindcss: 4 (optimized with purging)

---

### 5. Font Loading Strategy

```jsx
// Fonts are loaded asynchronously
// Serif (Fraunces): Used only for display text
// Sans (DM Sans): Used for body and UI

// Prevents font-flash with font-display: swap
```

---

## Component Examples

### Complete Hero Component

```jsx
'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { HeroCTA } from '@/components/HeroCTA';

export function HeroSection() {
  return (
    <div className="relative bg-[#FAFAF8] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 
        bg-gradient-to-b from-white via-white to-sky-100/60 
        pointer-events-none" aria-hidden />
      
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 
        w-[800px] h-[600px] bg-orange-100/60 rounded-full 
        blur-[120px] pointer-events-none" aria-hidden />

      {/* Navigation */}
      <Navbar />

      {/* Hero Content */}
      <div className="relative z-10 pt-32 pb-28 px-6 
        flex flex-col items-center text-center">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 
            rounded-full border border-orange-200 bg-orange-50 
            text-orange-700 text-xs font-sans font-medium 
            tracking-wide mb-8 shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full 
            bg-orange-500 animate-pulse" />
          Unlocking ₹3,500 Cr+ in scholarships
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-center font-sans font-bold text-charcoal 
            leading-tight text-4xl sm:text-5xl lg:text-7xl 
            xl:text-8xl max-w-5xl mx-auto tracking-tight"
        >
          Your Autonomous{' '}
          <span className="font-serif italic font-normal 
            bg-gradient-to-r from-orange-500 to-amber-500 
            bg-clip-text text-transparent">
            Scholarship Journey
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-600 text-center text-lg sm:text-xl 
            font-sans font-medium max-w-2xl mx-auto mt-6 
            leading-relaxed"
        >
          Nayanta is an end-to-end AI platform that discovers, 
          validates documents, drafts applications, and tracks 
          your funding.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <HeroCTA />
        </motion.div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 
        bg-gradient-to-b from-transparent to-[#F5F7FA] 
        pointer-events-none z-10" aria-hidden />
    </div>
  );
}
```

---

## Design Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-05-20 | Initial design system documentation |

---

## Contact & Support

For design system updates, component requests, or clarifications:
- **Design Team**: design@nayanta.ai
- **Repository**: github.com/nayanta/frontend
- **Issues**: GitHub Issues

---

**Last Updated:** May 20, 2026  
**Maintained By:** Nayanta Design Team  
**Status:** Active & Evolving
