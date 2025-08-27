# CSS Styling Instructions - RBMI Charity Donation Platform

## Design System & Visual Identity

### Color Palette
```css
/* Primary Colors */
--primary-50: #eff6ff;
--primary-100: #dbeafe;
--primary-500: #3b82f6;
--primary-600: #2563eb;
--primary-700: #1d4ed8;
--primary-800: #1e40af;

/* Secondary Colors */
--secondary-50: #f0fdf4;
--secondary-100: #dcfce7;
--secondary-500: #22c55e;
--secondary-600: #16a34a;
--secondary-700: #15803d;

/* Accent Colors */
--accent-red: #ef4444;    /* Heart/Charity theme */
--accent-orange: #f97316; /* Warmth/Community */
--accent-pink: #ec4899;   /* Compassion */

/* Neutral Colors */
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-500: #6b7280;
--gray-700: #374151;
--gray-800: #1f2937;
--gray-900: #111827;

/* Status Colors */
--success: #10b981;
--warning: #f59e0b;
--error: #ef4444;
--info: #3b82f6;
```

### Typography Scale
```css
/* Font Families */
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-heading: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: 'Fira Code', Consolas, Monaco, monospace;

/* Font Sizes */
--text-xs: 0.75rem;     /* 12px */
--text-sm: 0.875rem;    /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg: 1.125rem;    /* 18px */
--text-xl: 1.25rem;     /* 20px */
--text-2xl: 1.5rem;     /* 24px */
--text-3xl: 1.875rem;   /* 30px */
--text-4xl: 2.25rem;    /* 36px */
--text-5xl: 3rem;       /* 48px */

/* Font Weights */
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;
```

### Spacing & Sizing
```css
/* Spacing Scale */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */

/* Border Radius */
--radius-sm: 0.25rem;   /* 4px */
--radius-md: 0.375rem;  /* 6px */
--radius-lg: 0.5rem;    /* 8px */
--radius-xl: 0.75rem;   /* 12px */
--radius-2xl: 1rem;     /* 16px */
--radius-full: 9999px;

/* Shadows */
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
--shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
```

## Component-Specific Styling Guidelines

### 1. Header & Navigation
```css
/* Modern glassmorphism header */
.header {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

/* Navigation with hover effects */
.nav-link {
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-link::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -4px;
  left: 50%;
  background: linear-gradient(90deg, var(--primary-500), var(--secondary-500));
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-link:hover::after {
  width: 100%;
}
```

### 2. Buttons & Interactive Elements
```css
/* Primary Button */
.btn-primary {
  background: linear-gradient(135deg, var(--primary-600), var(--primary-700));
  color: white;
  padding: 12px 24px;
  border-radius: var(--radius-lg);
  font-weight: var(--font-semibold);
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
  border: none;
  position: relative;
  overflow: hidden;
}

.btn-primary::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.btn-primary:hover::before {
  left: 100%;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-xl);
}

/* Secondary Button */
.btn-secondary {
  background: rgba(var(--primary-500), 0.1);
  color: var(--primary-600);
  border: 2px solid var(--primary-500);
  backdrop-filter: blur(10px);
}

/* Donation Type Buttons */
.donation-type-btn {
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
  border: 2px solid transparent;
  border-radius: var(--radius-xl);
  padding: 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.donation-type-btn:hover {
  background: linear-gradient(135deg, var(--primary-50), var(--secondary-50));
  border-color: var(--primary-300);
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.donation-type-btn.active {
  background: linear-gradient(135deg, var(--primary-500), var(--secondary-500));
  color: white;
  border-color: var(--primary-600);
}
```

### 3. Forms & Inputs
```css
/* Modern Input Fields */
.input-group {
  position: relative;
  margin-bottom: 24px;
}

.input-field {
  width: 100%;
  padding: 16px 20px;
  border: 2px solid var(--gray-200);
  border-radius: var(--radius-lg);
  font-size: var(--text-base);
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
}

.input-field:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 4px rgba(var(--primary-500), 0.1);
  background: white;
}

.input-label {
  position: absolute;
  left: 20px;
  top: 16px;
  background: white;
  padding: 0 8px;
  color: var(--gray-500);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  transition: all 0.3s ease;
  pointer-events: none;
}

.input-field:focus + .input-label,
.input-field:not(:placeholder-shown) + .input-label {
  top: -8px;
  font-size: var(--text-xs);
  color: var(--primary-600);
}

/* Floating Labels Animation */
.floating-label {
  transform-origin: top left;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### 4. Cards & Containers
```css
/* Modern Card Design */
.card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-2xl);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: var(--shadow-lg);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary-500), var(--secondary-500), var(--accent-pink));
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-2xl);
}

/* Donation Card */
.donation-card {
  background: linear-gradient(135deg, #ffffff, #f8fafc);
  border-left: 4px solid var(--primary-500);
  position: relative;
}

.donation-card::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, var(--primary-100), transparent);
  border-radius: 50%;
  transform: translate(30px, -30px);
}

/* Stats Card */
.stats-card {
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.stats-card::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  animation: pulse 4s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.5; }
  50% { transform: scale(1.1) rotate(180deg); opacity: 0.8; }
}
```

### 5. Layout & Grid Systems
```css
/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, 
    var(--primary-600) 0%, 
    var(--secondary-600) 50%, 
    var(--accent-pink) 100%);
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><polygon fill="rgba(255,255,255,0.05)" points="0,1000 1000,0 1000,1000"/></svg>');
  background-size: cover;
}

/* Container System */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.container-sm { max-width: 640px; }
.container-md { max-width: 768px; }
.container-lg { max-width: 1024px; }
.container-xl { max-width: 1280px; }

/* Grid System */
.grid {
  display: grid;
  gap: var(--space-6);
}

.grid-cols-1 { grid-template-columns: repeat(1, 1fr); }
.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
.grid-cols-4 { grid-template-columns: repeat(4, 1fr); }

/* Responsive Grid */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-6);
}
```

### 6. Animations & Transitions
```css
/* Fade In Animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in-up {
  animation: fadeInUp 0.8s ease-out;
}

/* Slide In Animation */
@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.slide-in-right {
  animation: slideInRight 0.6s ease-out;
}

/* Scale In Animation */
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.scale-in {
  animation: scaleIn 0.5s ease-out;
}

/* Floating Animation */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.floating {
  animation: float 3s ease-in-out infinite;
}

/* Loading Spinner */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spinner {
  animation: spin 1s linear infinite;
}
```

### 7. Responsive Design Patterns
```css
/* Mobile First Breakpoints */
.responsive {
  /* Mobile styles (default) */
  padding: var(--space-4);
}

/* Tablet */
@media (min-width: 768px) {
  .responsive {
    padding: var(--space-6);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .responsive {
    padding: var(--space-8);
  }
}

/* Large Desktop */
@media (min-width: 1280px) {
  .responsive {
    padding: var(--space-12);
  }
}

/* Mobile Navigation */
@media (max-width: 767px) {
  .mobile-nav {
    position: fixed;
    top: 0;
    left: -100%;
    width: 80%;
    height: 100vh;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    transition: left 0.3s ease;
    z-index: 1000;
  }
  
  .mobile-nav.open {
    left: 0;
  }
}
```

### 8. Dark Mode Support
```css
/* Dark Mode Variables */
[data-theme="dark"] {
  --bg-primary: var(--gray-900);
  --bg-secondary: var(--gray-800);
  --text-primary: var(--gray-100);
  --text-secondary: var(--gray-300);
  --border-color: var(--gray-700);
}

/* Dark Mode Card */
[data-theme="dark"] .card {
  background: rgba(31, 41, 55, 0.9);
  border-color: var(--gray-700);
}

[data-theme="dark"] .input-field {
  background: var(--gray-800);
  border-color: var(--gray-600);
  color: var(--gray-100);
}
```

### 9. Accessibility Enhancements
```css
/* Focus States */
.focus-ring:focus {
  outline: none;
  ring: 4px;
  ring-color: rgba(var(--primary-500), 0.5);
  ring-offset: 2px;
}

/* Skip Link */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: white;
  padding: 8px;
  text-decoration: none;
  z-index: 1000;
  border-radius: var(--radius-md);
}

.skip-link:focus {
  top: 6px;
}

/* High Contrast Mode */
@media (prefers-contrast: high) {
  .card {
    border: 2px solid var(--gray-900);
  }
  
  .btn-primary {
    border: 2px solid var(--gray-900);
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 10. Custom Utilities
```css
/* Glassmorphism Utility */
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Gradient Text */
.gradient-text {
  background: linear-gradient(135deg, var(--primary-600), var(--secondary-600));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Clip Path Utilities */
.clip-diagonal {
  clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
}

.clip-wave {
  clip-path: polygon(0 0, 100% 0, 100% 85%, 0 95%);
}

/* Scroll Behavior */
.smooth-scroll {
  scroll-behavior: smooth;
}

/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: var(--gray-100);
  border-radius: var(--radius-full);
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: var(--primary-500);
  border-radius: var(--radius-full);
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: var(--primary-600);
}
```

## Tailwind CSS Classes to Prioritize

### Layout & Spacing
- `container mx-auto px-4`
- `flex justify-center items-center`
- `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- `space-y-6` for vertical spacing
- `p-6 m-4` for padding and margins

### Colors & Backgrounds
- `bg-gradient-to-br from-blue-50 to-indigo-100`
- `text-gray-700 hover:text-blue-600`
- `bg-white shadow-lg rounded-xl`

### Interactive Elements
- `hover:transform hover:scale-105 transition-all duration-300`
- `focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50`
- `active:scale-95`

### Typography
- `text-3xl font-bold text-gray-800`
- `text-sm text-gray-500`
- `font-medium leading-relaxed`

## Implementation Priority

1. **Core Layout** - Header, navigation, footer
2. **Authentication Forms** - Login/register with beautiful styling
3. **Donation Interface** - Multi-step forms with visual feedback
4. **Dashboard Cards** - Stats and donation history
5. **Responsive Design** - Mobile-first approach
6. **Animations** - Subtle hover effects and transitions
7. **Dark Mode** - Toggle and persistence
8. **Accessibility** - Focus states and screen reader support

Remember to maintain consistency across all components and prioritize user experience over flashy animations. The design should inspire trust and encourage charitable giving.