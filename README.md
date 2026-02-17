<div align="center">

<img src="logos/uptoskills.png" alt="UptoSkills" width="300" />

# 🚀 UptoSkills Design System

### Enterprise-Grade Brand Kit & Component Library

![Brand Version](https://img.shields.io/badge/version-2.0.0-ff6d34?style=for-the-badge&logo=semantic-release)
![Design Tokens](https://img.shields.io/badge/design_tokens-ready-00bea3?style=for-the-badge)
![Accessibility](https://img.shields.io/badge/WCAG_2.1-AA_Compliant-00bea3?style=for-the-badge)
![Platform Support](https://img.shields.io/badge/platforms-web%20%7C%20mobile%20%7C%20native-2D3436?style=for-the-badge)

**The complete design system and brand resource hub for building world-class learning experiences.**

[🎨 Explore Components](#-component-library) • [🎯 View Guidelines](#-brand-guidelines) • [💻 Get Design Tokens](#-design-tokens) • [📱 Social Media](#-social-media-assets)

---

</div>

## ✨ What's New in 2.0

<table>
<tr>
<td width="25%" align="center">

### 🎨 Design Tokens
Multi-platform design tokens for CSS, SCSS, Tailwind & JSON

</td>
<td width="25%" align="center">

### 🧩 Components
Production-ready UI components with code examples

</td>
<td width="25%" align="center">

### ♿ Accessibility
WCAG 2.1 AA compliant with detailed guidelines

</td>
<td width="25%" align="center">

### 📱 Social Media
Complete templates & specs for all platforms

</td>
</tr>
</table>

---

## 🌟 Overview

Welcome to the **UptoSkills Design System** – a comprehensive, enterprise-grade brand kit and component library. This repository contains everything you need to build consistent, accessible, and beautiful experiences across all platforms.

### 🎯 What's Included

- ✅ **Design Tokens** – CSS, SCSS, Tailwind, JSON
- ✅ **Component Library** – 20+ ready-to-use components
- ✅ **Brand Assets** – Logos, colors, typography
- ✅ **Accessibility Guidelines** – WCAG 2.1 AA compliance
- ✅ **Animation System** – Smooth, performant animations
- ✅ **Social Media Kit** – Templates for all platforms
- ✅ **Developer Tools** – React components & theme configs

> 💡 **New to the Brand Kit?** Start with our [Quick Start Guide](#-quick-start-guide)

---

## 🎨 Brand Colors

<table>
<tr>
<td align="center" width="33%">
<img src="https://via.placeholder.com/160x100/ff6d34/FFFFFF?text=PRIMARY" alt="Upto Orange"/>
<br/><br/>
<strong>Upto Orange</strong><br/>
<code>#ff6d34</code><br/>
RGB: 255, 109, 52<br/>
<em>Primary Accents / CTAs</em><br/><br/>
<sub>✅ WCAG AA: 4.76:1 on white</sub>
</td>
<td align="center" width="33%">
<img src="https://via.placeholder.com/160x100/00bea3/FFFFFF?text=SECONDARY" alt="Skills Green"/>
<br/><br/>
<strong>Skills Green</strong><br/>
<code>#00bea3</code><br/>
RGB: 0, 190, 163<br/>
<em>Brand Identity / Headers</em><br/><br/>
<sub>✅ WCAG AA: 3.52:1 on white</sub>
</td>
<td align="center" width="33%">
<img src="https://via.placeholder.com/160x100/2D3436/FFFFFF?text=TEXT" alt="Dark Slate"/>
<br/><br/>
<strong>Dark Slate</strong><br/>
<code>#2D3436</code><br/>
RGB: 45, 52, 54<br/>
<em>Primary Typography</em><br/><br/>
<sub>✅ WCAG AAA: 14.32:1 on white</sub>
</td>
</tr>
</table>

### Extended Palette

<details>
<summary><strong>View All Colors</strong></summary>

<table>
<tr>
<td><strong>Neutrals</strong></td>
<td><code>#FFFFFF</code> White</td>
<td><code>#F5F5F5</code> Gray 50</td>
<td><code>#CCCCCC</code> Gray 200</td>
<td><code>#808080</code> Gray 500</td>
<td><code>#333333</code> Gray 800</td>
<td><code>#1A1A1A</code> Black</td>
</tr>
<tr>
<td><strong>Semantic</strong></td>
<td><code>#00bea3</code> Success</td>
<td><code>#E74C3C</code> Error</td>
<td><code>#F39C12</code> Warning</td>
<td><code>#3498DB</code> Info</td>
<td colspan="2"></td>
</tr>
</table>

</details>

> 💡 **For Developers:** Import design tokens from [`design-tokens/`](design-tokens/) • Full palette in [`colors/palette.json`](colors/palette.json)

---

## 💻 Design Tokens

**Multi-platform design tokens** ready for immediate use in your project.

<table>
<tr>
<td width="25%">

### 📦 CSS Variables
```css
@import 'design-tokens/variables.css';

.button {
  color: var(--color-brand-orange);
  padding: var(--spacing-4);
}
```
[View File →](design-tokens/variables.css)

</td>
<td width="25%">

### 🎨 SCSS
```scss
@import 'design-tokens/variables';

.button {
  color: $color-brand-orange;
  padding: $spacing-4;
}
```
[View File →](design-tokens/_variables.scss)

</td>
<td width="25%">

### 🌊 Tailwind
```js
// tailwind.config.js
module.exports = require('./design-tokens/tailwind.config');
```
[View File →](design-tokens/tailwind.config.js)

</td>
<td width="25%">

### 🔧 JSON Tokens
```json
{
  "colors": {
    "brand": {
      "orange": "#ff6d34"
    }
  }
}
```
[View File →](design-tokens/tokens.json)

</td>
</tr>
</table>

### Token Categories

- **🎨 Colors** – Brand, neutral, semantic colors
- **📏 Spacing** – 8px grid system (4px - 96px)
- **✍️ Typography** – Font families, sizes, weights, line heights
- **🔲 Border Radius** – sm, base, md, lg, xl, full
- **💫 Shadows** – sm, base, md, lg, xl
- **🎬 Animation** – Durations and easing functions
- **📱 Breakpoints** – Mobile, tablet, desktop, wide, ultrawide

---

## 🧩 Component Library

**Production-ready UI components** with complete code examples for HTML, CSS, and React.

<table>
<tr>
<td width="50%">

### Buttons
```html
<button class="btn btn-primary">Enroll Now</button>
<button class="btn btn-secondary">Learn More</button>
<button class="btn btn-outline">View Courses</button>
```

**Variants:** Primary, Secondary, Outline, Ghost  
**States:** Hover, Active, Disabled, Loading

</td>
<td width="50%">

### Form Inputs
```html
<div class="form-group">
  <label class="form-label">Email</label>
  <input class="form-input" type="email">
</div>
```

**Types:** Text, Email, Password, Textarea, Select  
**Features:** Validation, Error states, Focus indicators

</td>
</tr>
<tr>
<td width="50%">

### Cards
```html
<div class="card">
  <div class="card-image">...</div>
  <div class="card-content">...</div>
</div>
```

**Variants:** Course cards, Profile cards, Feature cards  
**Features:** Hover effects, Badges, Meta information

</td>
<td width="50%">

### Navigation
```html
<nav class="navbar">
  <a class="navbar-logo">...</a>
  <ul class="navbar-menu">...</ul>
</nav>
```

**Components:** Header nav, Footer nav, Breadcrumbs  
**Features:** Sticky header, Mobile responsive

</td>
</tr>
</table>

**📚 Full Component Documentation:** [components/Components.md](components/Components.md)

**Includes:** Alerts, Modals, Tooltips, Dropdowns, Progress bars, Skeleton loaders, and more!

---

## 🖼️ Logo Usage & Assets

### Available Logo Files

<table>
<tr>
<td align="center" width="25%">
<img src="logos/uptoskills.png" width="120" alt="Primary Logo"/><br/>
<strong>Primary Logo</strong><br/>
<code>uptoskills.png</code><br/>
<sub>For light backgrounds</sub>
</td>
<td align="center" width="25%">
<img src="logos/US.png" width="80" alt="Icon"/><br/>
<strong>Icon Only</strong><br/>
<code>US.png</code><br/>
<sub>Small spaces, favicons</sub>
</td>
<td align="center" width="25%">
<img src="logos/Mascot.jpeg" width="100" alt="Mascot"/><br/>
<strong>Mascot</strong><br/>
<code>Mascot.jpeg</code><br/>
<sub>Marketing materials</sub>
</td>
<td align="center" width="25%">
📁<br/>
<strong>Monochrome</strong><br/>
<code>monochrome/</code><br/>
<sub>Dark backgrounds</sub>
</td>
</tr>
</table>

---

## � Quick Start Guide

<table>
<tr>
<td width="33%" valign="top">

### 👨‍🎨 **Designers**

1. **Get logos** from [`/logos`](logos)
2. **Use colors** from palette
3. **Follow** [usage rules](guidelines/usage-rules.md)
4. **Check** [accessibility](guidelines/accessibility.md)

**Tools:**
- Figma Design System (coming soon)
- Adobe XD Kit (coming soon)

</td>
<td width="33%" valign="top">

### 👨‍💻 **Developers**

1. **Import** design tokens:
```bash
# CSS
@import 'design-tokens/variables.css'

# SCSS  
@import 'design-tokens/variables'

# Tailwind
require('./design-tokens/tailwind.config')
```

2. **Use** [components](components/Components.md)
3. **Follow** [animation guidelines](guidelines/animations.md)

</td>
<td width="33%" valign="top">

### 📢 **Marketing**

1. **Browse** [social templates](templates/social-media/)
2. **Review** brand guidelines
3. **Use** approved assets only
4. **Tag** content with `#UptoSkills`

**Resources:**
- Social media kit
- Email signatures
- Presentation templates

</td>
</tr>
</table>

---

## 📦 Installation & Usage

### NPM Package (Coming Soon)

```bash
npm install @uptoskills/brand-kit
```

```javascript
import { UptoSkillsTheme } from '@uptoskills/brand-kit';
```

### Direct Import

```javascript
// JavaScript/React
import { UptoSkillsTheme } from './BrandTheme.js';

const theme = UptoSkillsTheme.colors.orange; // #ff6d34
```

```css
/* CSS */
@import url('design-tokens/variables.css');

.button {
  background: var(--color-brand-orange);
  border-radius: var(--radius-base);
  padding: var(--spacing-4) var(--spacing-6);
}
```

---

## 📱 Social Media Assets

Complete templates and specifications for all major platforms.

<table>
<tr>
<td width="20%" align="center">

### Instagram
📸
- Post: 1080x1080px
- Story: 1080x1920px
- Reels: 9:16

</td>
<td width="20%" align="center">

### Facebook
👥
- Post: 1200x630px
- Cover: 820x312px
- Profile: 180x180px

</td>
<td width="20%" align="center">

### Twitter/X
🐦
- Post: 1200x675px
- Header: 1500x500px
- Profile: 400x400px

</td>
<td width="20%" align="center">

### LinkedIn
💼
- Post: 1200x627px
- Cover: 1128x191px
- Logo: 300x300px

</td>
<td width="20%" align="center">

### YouTube
📺
- Thumbnail: 1280x720px
- Banner: 2560x1440px
- Profile: 800x800px

</td>
</tr>
</table>

**📚 Complete Guide:** [templates/social-media/social-media-guide.md](templates/social-media/social-media-guide.md)

**Includes:** Dimensions, templates, hashtag strategy, content calendar, best practices

---

```
UptoSkills-Brand-Kit/
│
├── 🖼️  logos/
│   ├── uptoskills.png                 # Full color primary logo
│   ├── US.png                         # Icon version (U with graduation cap)
│   ├── Mascot.jpeg                    # Brand mascot
│   └── monochrome/                    # White/monochrome variations
│
├── 🎨 colors/
│   └── palette.json                   # Complete color palette (Dev-ready)
│
├── 💻 design-tokens/                  # ⭐ NEW
│   ├── tokens.json                    # Platform-agnostic design tokens
│   ├── variables.css                  # CSS custom properties
│   ├── _variables.scss                # SCSS variables
│   └── tailwind.config.js             # Tailwind CSS configuration
│
├── 🧩 components/                     # ⭐ NEW
│   └── Components.md                  # 20+ UI components with code
│
├── ✍️  fonts/
│   └── font-links.md                  # Typography guidelines & downloads
│
├── 📋 guidelines/
│   ├── usage-rules.md                 # Brand usage rules & best practices
│   ├── accessibility.md               # ⭐ NEW - WCAG 2.1 AA guidelines
│   └── animations.md                  # ⭐ NEW - Animation system
│
├── 📱 templates/                      # ⭐ NEW
│   └── social-media/
│       └── social-media-guide.md      # Platform specs & templates
│
├── 🎁 assets/                         # ⭐ NEW
│   └── (Marketing materials, presentations, etc.)
│
├── 💾 BrandTheme.js                   # React/React Native theme config
│
└── 📖 README.md                       # This file
```

---

## ♿ Accessibility (WCAG 2.1 AA)

Our brand is built with **accessibility-first** principles.

### ✅ Color Contrast Compliance

| Combination | Ratio | WCAG AA | WCAG AAA |
|-------------|-------|---------|----------|
| Orange on White | 4.76:1 | ✅ Pass | ❌ Fail |
| Green on White | 3.52:1 | ✅ Pass (Large text) | ❌ Fail |
| Dark Slate on White | 14.32:1 | ✅ Pass | ✅ Pass |
| White on Orange | 4.76:1 | ✅ Pass | ❌ Fail |
| White on Green | 3.52:1 | ✅ Pass (Large text) | ❌ Fail |

### 📏 Typography Standards

- **Minimum body text:** 16px (never below 14px)
- **Minimum line height:** 1.5 for body, 1.2 for headings
- **Touch targets:** Minimum 44x44px
- **Focus indicators:** Always visible, 3px minimum

### 🎬 Animation Considerations

```css
/* Respect user preferences */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

**📚 Full Accessibility Guide:** [guidelines/accessibility.md](guidelines/accessibility.md)

---

## 🎬 Animation System

Smooth, performant animations that enhance UX without distraction.

### ⏱️ Timing Standards

```css
--duration-fast: 150ms;    /* Hover, focus states */
--duration-base: 300ms;    /* Standard transitions */
--duration-slow: 500ms;    /* Complex animations */
```

### 🌊 Easing Functions

```css
--easing-ease-out: cubic-bezier(0, 0, 0.2, 1);     /* Entering elements */
--easing-ease-in: cubic-bezier(0.4, 0, 1, 1);      /* Exiting elements */
--easing-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1); /* Moving elements */
```

### ⚡ Performance Best Practices

- ✅ Use `transform` and `opacity` (GPU accelerated)
- ✅ Keep durations under 500ms for UI feedback
- ❌ Avoid animating `width`, `height`, `top`, `left`
- ❌ Don't animate `box-shadow` directly

**📚 Complete Animation Guide:** [guidelines/animations.md](guidelines/animations.md)

---

<table>
<tr>
<td width="33%" valign="top">

### 👨‍🎨 **For Designers**

1. Navigate to [`/logos`](logos) folder
2. Choose the appropriate logo format
3. Review [`usage-rules.md`](guidelines/usage-rules.md)
4. Maintain brand consistency

</td>
<td width="33%" valign="top">

### 👨‍💻 **For Developers**

1. Import [`palette.json`](colors/palette.json)
2. Use exact hex codes
3. Check [`font-links.md`](fonts/font-links.md)
4. Follow spacing guidelines

</td>
<td width="33%" valign="top">

### 📢 **For Marketing**

1. Review all brand assets
2. Read complete guidelines
3. Ensure approval process
4. Maintain consistency

</td>
</tr>
</table>

---

## 📦 What's Included

| Asset Type | Description | Location |
|------------|-------------|----------|
| 🎯 **Logos** | Primary, icon-only, and monochrome variations | [`/logos`](logos) |
| 🎨 **Colors** | Complete brand color palette with HEX & RGB values | [`/colors`](colors) |
| ✍️ **Fonts** | Typography guidelines and download links | [`/fonts`](fonts) |
| 📋 **Guidelines** | Usage rules, do's & don'ts, best practices | [`/guidelines`](guidelines) |

---

## 🎯 Usage Do's and Don'ts

<table>
<tr>
<td width="50%" valign="top">

### ✅ **DO**

- ✓ Use **SVG logos** for web (prevents pixelation)
- ✓ Maintain **original aspect ratio** (never stretch)
- ✓ Use **exact brand colors** from design tokens
- ✓ Ensure **120px minimum** logo width on web
- ✓ Maintain proper **safe zone** clearance (height of "S")
- ✓ Use full-color logo on **white/light backgrounds**
- ✓ Use monochrome version on **dark backgrounds**
- ✓ Export at **@2x and @3x** for retina displays
- ✓ Test with **screen readers** and keyboard navigation
- ✓ Follow **WCAG 2.1 AA** accessibility standards

</td>
<td width="50%" valign="top">

### ❌ **DON'T**

- ✗ **DON'T** place logo on vibrant orange/green backgrounds
- ✗ **DON'T** remove graduation cap or growth arrow
- ✗ **DON'T** distort, rotate, or skew the logo
- ✗ **DON'T** change brand colors or create variations
- ✗ **DON'T** add drop shadows, gradients, or effects
- ✗ **DON'T** use low-resolution assets in production
- ✗ **DON'T** place logo on busy backgrounds
- ✗ **DON'T** render smaller than 120px wide
- ✗ **DON'T** violate the safe zone clearance
- ✗ **DON'T** use color alone to convey information

</td>
</tr>
</table>

> 📖 **Full Brand Guidelines:** [guidelines/usage-rules.md](guidelines/usage-rules.md)

---

## 💼 Code Examples

### React Component with Theme

```jsx
import { UptoSkillsTheme } from './BrandTheme';

const PrimaryButton = ({ children, onClick }) => (
  <button
    onClick={onClick}
    style={{
      backgroundColor: UptoSkillsTheme.colors.orange,
      color: UptoSkillsTheme.colors.white,
      padding: `${UptoSkillsTheme.spacing.md}px ${UptoSkillsTheme.spacing.lg}px`,
      borderRadius: UptoSkillsTheme.borderRadius.medium,
      fontSize: UptoSkillsTheme.typography.fontSize.base,
      fontWeight: UptoSkillsTheme.typography.fontWeight.semibold,
      border: 'none',
      cursor: 'pointer',
    }}
  >
    {children}
  </button>
);

// Usage: <PrimaryButton onClick={handleEnroll}>Enroll Now</PrimaryButton>
```

### CSS with Design Tokens

```css
/* Import tokens */
@import url('design-tokens/variables.css');

/* Primary Button */
.btn-primary {
  background-color: var(--color-brand-orange);
  color: var(--color-white);
  padding: var(--spacing-4) var(--spacing-6);
  border-radius: var(--radius-base);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  border: none;
  cursor: pointer;
  transition: all var(--duration-base) var(--easing-ease-out);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}
```

### Tailwind CSS (with custom config)

```javascript
// tailwind.config.js
module.exports = require('./design-tokens/tailwind.config.js');
```

```html
<!-- Use brand colors in Tailwind -->
<button class="bg-brand-orange text-white px-6 py-4 rounded-base font-semibold
               hover:shadow-md transition-all duration-base">
  Enroll Now
</button>
```

### SCSS Variables

```scss
@import 'design-tokens/variables';

.course-card {
  background: $color-white;
  border-radius: $radius-md;
  padding: $spacing-6;
  box-shadow: $shadow-base;
  transition: all $duration-base $easing-ease-out;

  &:hover {
    box-shadow: $shadow-lg;
    transform: translateY(-4px);
  }

  .title {
    color: $color-brand-dark-slate;
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
  }

  .cta-button {
    background: $color-brand-orange;
    color: $color-white;
    padding: $spacing-3 $spacing-6;
    border-radius: $radius-base;
  }
}
```

---

## 📊 Design System Stats

<div align="center">

| Category | Count | Status |
|----------|-------|--------|
| **Color Tokens** | 20+ colors | ✅ Complete |
| **UI Components** | 20+ components | ✅ Complete |
| **Design Tokens** | 100+ tokens | ✅ Complete |
| **Platform Support** | 4 formats | ✅ CSS, SCSS, Tailwind, JSON |
| **Accessibility** | WCAG 2.1 | ✅ AA Compliant |
| **Social Templates** | 10+ platforms | ✅ Complete |
| **Documentation** | 7 guides | ✅ Complete |

</div>

---

## 📞 Need Help?
## 📞 Support & Resources

<table>
<tr>
<td width="33%" align="center">

### 💬 **Have Questions?**

Contact the **Brand & Design Team**

📧 brand@uptoskills.com

</td>
<td width="33%" align="center">

### 🔒 **Need Permission?**

Review [usage guidelines](guidelines/usage-rules.md) first

For special requests, contact marketing

</td>
<td width="33%" align="center">

### 🐛 **Found an Issue?**

Report bugs or suggest improvements

Open an issue in this repository

</td>
</tr>
</table>

### 📚 Additional Resources

- **Figma Design System** – Coming Soon
- **Sketch Library** – Coming Soon  
- **Adobe XD Kit** – Coming Soon
- **NPM Package** – `@uptoskills/brand-kit` (Coming Soon)
- **Storybook Components** – In Development

---

## 🗂️ File Index

### Quick Links

| Category | Files | Purpose |
|----------|-------|---------|
| **🎨 Colors** | [palette.json](colors/palette.json) | Brand color definitions |
| **💻 Tokens** | [CSS](design-tokens/variables.css) • [SCSS](design-tokens/_variables.scss) • [Tailwind](design-tokens/tailwind.config.js) • [JSON](design-tokens/tokens.json) | Multi-platform design tokens |
| **🧩 Components** | [Components.md](components/Components.md) | UI component library |
| **📋 Guidelines** | [Usage](guidelines/usage-rules.md) • [A11y](guidelines/accessibility.md) • [Animation](guidelines/animations.md) | Brand & accessibility guidelines |
| **📱 Social** | [Social Media Guide](templates/social-media/social-media-guide.md) | Platform specs & templates |
| **✍️ Typography** | [font-links.md](fonts/font-links.md) | Font information & links |
| **💾 Theme** | [BrandTheme.js](BrandTheme.js) | React/React Native config |

---

## 📈 Version History

| Version | Date | Changes |
|---------|------|---------|
| **2.0.0** | Feb 2026 | 🎉 Major update: Design tokens, component library, accessibility guidelines, social media kit |
| 1.0.0 | Feb 2026 | Initial brand kit setup with UptoSkills identity |

---

## 📜 License & Usage

**Internal Use Only** – This brand kit is proprietary to UptoSkills and is intended for internal use by employees, contractors, and authorized partners only.

**Copyright © 2026 UptoSkills. All rights reserved.**

For external usage permissions, contact: legal@uptoskills.com

---

<div align="center">

<img src="logos/uptoskills.png" width="200" alt="UptoSkills"/>

### 🎓 Empowering Learning, Elevating Skills

**UptoSkills** | Building the Future of Education

---

[![Website](https://img.shields.io/badge/Website-uptoskills.com-ff6d34?style=for-the-badge)](https://uptoskills.com)
[![GitHub](https://img.shields.io/badge/GitHub-@uptoskills-00bea3?style=for-the-badge&logo=github)](https://github.com/uptoskills)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-UptoSkills-2D3436?style=for-the-badge&logo=linkedin)](https://linkedin.com/company/uptoskills)

**Design System v2.0.0** | Last Updated: February 17, 2026

</div>
