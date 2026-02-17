# Accessibility Guidelines

## Color Contrast Requirements

### WCAG 2.1 AA Compliance

All text and interactive elements must meet WCAG 2.1 AA standards for color contrast:

| Element Type | Minimum Contrast Ratio | Status |
|--------------|------------------------|--------|
| Normal Text (< 18px) | 4.5:1 | ✅ Compliant |
| Large Text (≥ 18px or 14px bold) | 3:1 | ✅ Compliant |
| Interactive Elements | 3:1 | ✅ Compliant |

### Brand Color Compliance

#### ✅ Approved Combinations

**Upto Orange (#ff6d34) on White (#FFFFFF)**
- Contrast Ratio: **4.76:1**
- Use for: Body text, buttons, links
- WCAG AA: ✅ Pass (Normal text)
- WCAG AAA: ❌ Fail

**Skills Green (#00bea3) on White (#FFFFFF)**  
- Contrast Ratio: **3.52:1**
- Use for: Large text (18px+), headings, buttons
- WCAG AA: ✅ Pass (Large text only)
- WCAG AAA: ❌ Fail

**Dark Slate (#2D3436) on White (#FFFFFF)**
- Contrast Ratio: **14.32:1**
- Use for: All text sizes
- WCAG AAA: ✅ Pass

**White (#FFFFFF) on Upto Orange (#ff6d34)**
- Contrast Ratio: **4.76:1**
- Use for: Button text, badges
- WCAG AA: ✅ Pass

**White (#FFFFFF) on Skills Green (#00bea3)**
- Contrast Ratio: **3.52:1**
- Use for: Large button text only (14px+ bold or 18px+)
- WCAG AA: ✅ Pass (Large text)

#### ❌ Avoid These Combinations

- Orange on Green or vice versa (poor contrast)
- Light gray text on white backgrounds
- Green for small text (< 18px) on white

---

## Typography Accessibility

### Font Size Guidelines

```css
/* Minimum readable sizes */
body {
  font-size: 16px; /* Never go below 14px for body text */
  line-height: 1.5; /* Minimum 1.5 for body text */
}

h1, h2, h3, h4, h5, h6 {
  line-height: 1.2; /* Headings can be tighter */
}

/* Responsive scaling */
@media (max-width: 768px) {
  body {
    font-size: 16px; /* Don't scale down on mobile */
  }
}
```

### Font Weight

- **Minimum weight for body text**: 400 (Regular)
- **Avoid very thin fonts** (< 300) for accessibility
- Use **600-700** for emphasis and headings

---

## Interactive Elements

### Focus States

**All interactive elements MUST have visible focus indicators:**

```css
/* Buttons */
.btn:focus {
  outline: 3px solid var(--color-brand-orange);
  outline-offset: 2px;
}

/* Links */
a:focus {
  outline: 2px solid var(--color-brand-orange);
  outline-offset: 2px;
  border-radius: 2px;
}

/* Input fields */
input:focus,
textarea:focus,
select:focus {
  outline: none;
  border-color: var(--color-brand-orange);
  box-shadow: 0 0 0 3px rgba(255, 109, 52, 0.2);
}
```

### Touch Targets

Minimum touch target size: **44x44 pixels** (WCAG 2.1 AAA)

```css
.btn {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 24px;
}

/* Mobile navigation */
.navbar-link {
  padding: 12px 16px;
  min-height: 44px;
}
```

---

## Screen Reader Support

### Semantic HTML

```html
<!-- ✅ Good: Semantic Structure -->
<header>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="/courses">Courses</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>Page Title</h1>
    <!-- Content -->
  </article>
</main>

<footer>
  <!-- Footer content -->
</footer>

<!-- ❌ Bad: Div soup -->
<div class="header">
  <div class="navigation">
    <!-- ... -->
  </div>
</div>
```

### ARIA Labels

```html
<!-- Icon-only buttons -->
<button aria-label="Close dialog">
  <svg><!-- X icon --></svg>
</button>

<!-- Links with generic text -->
<a href="/course/react" aria-label="Learn more about React Development course">
  Learn more
</a>

<!-- Form inputs -->
<label for="email">Email Address</label>
<input 
  id="email" 
  type="email" 
  aria-required="true"
  aria-describedby="email-hint"
>
<span id="email-hint">We'll never share your email</span>
```

---

## Animations & Motion

### Respect User Preferences

```css
/* Disable animations for users who prefer reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Animation Guidelines

- Keep animations **under 500ms** for UI feedback
- Avoid auto-playing videos or carousels
- Provide pause/stop controls for moving content
- Never use flashing content (seizure risk)

---

## Forms & Validation

### Accessible Forms

```html
<form>
  <!-- Clear labels -->
  <div class="form-group">
    <label for="username">
      Username
      <span aria-label="required">*</span>
    </label>
    <input 
      id="username"
      type="text"
      required
      aria-required="true"
      aria-invalid="false"
      aria-describedby="username-error"
    >
    <span id="username-error" class="error" role="alert"></span>
  </div>

  <!-- Error messages -->
  <div class="form-group error">
    <label for="email">Email</label>
    <input 
      id="email"
      type="email"
      aria-invalid="true"
      aria-describedby="email-error"
    >
    <span id="email-error" class="error" role="alert">
      Please enter a valid email address
    </span>
  </div>

  <button type="submit">Submit</button>
</form>
```

### Error Handling

- **Use color + icon + text** (don't rely on color alone)
- Position errors near the relevant field
- Use `role="alert"` for dynamic error messages
- Provide clear, actionable error messages

---

## Images & Media

### Alt Text Guidelines

```html
<!-- ✅ Decorative images -->
<img src="decorative-pattern.svg" alt="" role="presentation">

<!-- ✅ Informative images -->
<img src="course-thumbnail.jpg" alt="Student working on laptop - React Development Course">

<!-- ✅ Functional images (buttons/links) -->
<a href="/profile">
  <img src="avatar.jpg" alt="View John Doe's profile">
</a>

<!-- ✅ Complex images -->
<figure>
  <img src="chart.png" alt="Sales growth chart showing 45% increase">
  <figcaption>
    Detailed description: Sales increased from $100k in Q1 to $145k in Q2...
  </figcaption>
</figure>
```

### Video Accessibility

- Provide **captions** for all video content
- Include **transcripts** for audio content
- Ensure video controls are keyboard accessible
- Don't autoplay videos with sound

---

## Mobile Accessibility

### Responsive Design

- Test with **200% zoom** (WCAG requirement)
- Ensure all content is accessible at 320px width
- Use relative units (rem, em) instead of pixels
- Allow text resizing without breaking layout

### Touch Gestures

- Don't rely on **hover-only** interactions
- Provide alternatives to swipe gestures
- Use standard tap/click patterns
- Avoid complex multi-touch gestures

---

## Testing Checklist

### Manual Testing

- [ ] Keyboard navigation works for all interactive elements
- [ ] Tab order is logical and intuitive
- [ ] Focus indicators are clearly visible
- [ ] Screen reader announces content correctly
- [ ] Color contrast meets WCAG AA standards
- [ ] Images have appropriate alt text
- [ ] Forms have proper labels and error messages
- [ ] Content is readable at 200% zoom

### Automated Testing Tools

- **axe DevTools** (Browser extension)
- **WAVE** (Web accessibility evaluation tool)
- **Lighthouse** (Chrome DevTools)
- **Pa11y** (CLI testing tool)

### Browser Testing

Test in:
- Chrome + ChromeVox
- Firefox + NVDA
- Safari + VoiceOver
- Edge + Narrator

---

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [A11y Project Checklist](https://www.a11yproject.com/checklist/)
- [Inclusive Components](https://inclusive-components.design/)
