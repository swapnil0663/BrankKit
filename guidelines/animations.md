# Animation Guidelines

## Animation Principles

### Purpose-Driven Animation

Every animation should serve a purpose:
- **Feedback**: Confirm user actions
- **Guidance**: Direct attention to important elements
- **Context**: Show relationships between elements
- **Delight**: Enhance user experience without distraction

---

## Timing & Duration

### Standard Durations

```javascript
const duration = {
  instant: '0ms',      // State changes without animation
  fast: '150ms',       // Micro-interactions (hover, focus)
  base: '300ms',       // Standard transitions (modals, dropdowns)
  slow: '500ms',       // Complex animations (page transitions)
  verySlow: '800ms'    // Decorative animations only
};
```

### Easing Functions

```css
/* Default easing */
--easing-ease-out: cubic-bezier(0, 0, 0.2, 1);  /* Most UI elements */
--easing-ease-in: cubic-bezier(0.4, 0, 1, 1);   /* Exiting elements */
--easing-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);  /* Bidirectional */

/* Specialized */
--easing-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
--easing-sharp: cubic-bezier(0.4, 0, 0.6, 1);
```

**Best Practices:**
- Use `ease-out` for **entering elements** (starts fast, ends slow)
- Use `ease-in` for **exiting elements** (starts slow, ends fast)
- Use `ease-in-out` for **moving elements** (smooth start and end)

---

## Button Animations

### Hover States

```css
.btn {
  transition: all 150ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateY(0);
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn:active {
  transform: translateY(0);
  transition-duration: 50ms;
}
```

### Loading States

```css
.btn-loading {
  position: relative;
  color: transparent;
  pointer-events: none;
}

.btn-loading::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  top: 50%;
  left: 50%;
  margin-left: -8px;
  margin-top: -8px;
  border: 2px solid #ffffff;
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 600ms linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

---

## Page Transitions

### Fade In

```css
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.fade-in {
  animation: fadeIn 300ms cubic-bezier(0, 0, 0.2, 1);
}
```

### Slide Up

```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.slide-up {
  animation: slideUp 400ms cubic-bezier(0, 0, 0.2, 1);
}
```

### Scale In

```css
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.scale-in {
  animation: scaleIn 300ms cubic-bezier(0, 0, 0.2, 1);
}
```

---

## Modal & Dialog Animations

### Modal Open

```css
/* Backdrop */
.modal-backdrop {
  animation: fadeIn 200ms ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Modal content */
.modal-content {
  animation: modalSlideUp 300ms cubic-bezier(0, 0, 0.2, 1);
}

@keyframes modalSlideUp {
  from {
    opacity: 0;
    transform: translateY(40px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
```

---

## Card Animations

### Hover Effect

```css
.card {
  transition: all 300ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateY(0);
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
}
```

### Stagger Animation (List of Cards)

```css
.card-grid .card {
  animation: slideUp 400ms cubic-bezier(0, 0, 0.2, 1) backwards;
}

.card-grid .card:nth-child(1) { animation-delay: 0ms; }
.card-grid .card:nth-child(2) { animation-delay: 50ms; }
.card-grid .card:nth-child(3) { animation-delay: 100ms; }
.card-grid .card:nth-child(4) { animation-delay: 150ms; }
.card-grid .card:nth-child(5) { animation-delay: 200ms; }
.card-grid .card:nth-child(6) { animation-delay: 250ms; }
```

---

## Loading Animations

### Spinner

```css
.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-gray-200);
  border-top-color: var(--color-brand-orange);
  border-radius: 50%;
  animation: spin 800ms linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

### Skeleton Loader

```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-gray-100) 0%,
    var(--color-gray-50) 50%,
    var(--color-gray-100) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1500ms ease-in-out infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### Progress Bar

```css
.progress-bar {
  width: 100%;
  height: 4px;
  background: var(--color-gray-100);
  overflow: hidden;
}

.progress-bar::after {
  content: '';
  display: block;
  height: 100%;
  background: var(--color-brand-orange);
  animation: progress 1500ms cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

@keyframes progress {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
}
```

---

## Notification Animations

### Toast Notification

```css
.toast {
  animation: toastSlideIn 300ms cubic-bezier(0, 0, 0.2, 1);
}

.toast.exiting {
  animation: toastSlideOut 200ms cubic-bezier(0.4, 0, 1, 1);
}

@keyframes toastSlideIn {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes toastSlideOut {
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(100%);
  }
}
```

---

## Micro-interactions

### Input Focus

```css
.form-input {
  transition: all 150ms ease-out;
  border: 2px solid var(--color-gray-200);
}

.form-input:focus {
  border-color: var(--color-brand-orange);
  box-shadow: 0 0 0 3px rgba(255, 109, 52, 0.1);
}
```

### Checkbox/Toggle

```css
.checkbox {
  transition: all 200ms cubic-bezier(0, 0, 0.2, 1);
}

.checkbox:checked {
  background-color: var(--color-brand-green);
  transform: scale(1.05);
}
```

---

## React Animation Examples

### Using Framer Motion

```jsx
import { motion } from 'framer-motion';

// Fade in on mount
export const FadeIn = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

// Stagger children
export const StaggerContainer = ({ children }) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={{
      visible: {
        transition: {
          staggerChildren: 0.1
        }
      }
    }}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    }}
  >
    {children}
  </motion.div>
);
```

---

## Performance Guidelines

### Do's ✅

- Use `transform` and `opacity` for animations (GPU accelerated)
- Use `will-change` sparingly for complex animations
- Prefer CSS transitions over JavaScript animations when possible
- Test on low-end devices

### Don'ts ❌

- Avoid animating `width`, `height`, `top`, `left` (causes reflow)
- Don't use animations on page load excessively
- Never animate `box-shadow` directly (use pseudo-elements or transforms)
- Avoid too many simultaneous animations

### Optimization

```css
/* Good: GPU accelerated */
.element {
  transform: translateY(-4px);
  opacity: 0.8;
}

/* Bad: Causes reflow */
.element {
  top: -4px;
  margin-top: -4px;
}

/* For complex animations */
.complex-animation {
  will-change: transform;
}

.complex-animation.animating {
  will-change: auto; /* Remove after animation */
}
```

---

## Accessibility

### Respect User Preferences

```css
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

---

## Animation Checklist

- [ ] Animation serves a clear purpose
- [ ] Duration is appropriate (< 500ms for UI)
- [ ] Easing feels natural
- [ ] Respects `prefers-reduced-motion`
- [ ] Tested on low-end devices
- [ ] Doesn't block user interaction
- [ ] Uses GPU-accelerated properties
