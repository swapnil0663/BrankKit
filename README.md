<div align="center">

# 🚀 UptoSkills Brand Kit

### Official Brand Asset Repository

![Brand Version](https://img.shields.io/badge/version-1.0.0-FF7342?style=flat-square)
![Last Updated](https://img.shields.io/badge/updated-February%202026-00BFA5?style=flat-square)
![License](https://img.shields.io/badge/license-Internal%20Use-2D3436?style=flat-square)

---

</div>

## 🌟 Overview

Welcome to the **UptoSkills Brand Kit**! This repository contains all essential brand assets, guidelines, and resources needed to maintain a consistent and professional visual identity across all platforms and materials.

> ⚠️ **Important:** This documentation is designed to maintain logo integrity across different digital environments. Please follow these guidelines carefully to ensure brand consistency.

---

## 🖼️ Primary Logo

![UptoSkills Logo](logos/uptoskills.png)

### Available Logo Files
- `uptoskills.png` - Full color primary logo (PNG)
- `US.png` - Icon version with "U" graduation cap
- `Mascot.jpeg` - Brand mascot
- `monochrome/` - White/monochrome versions for dark backgrounds

---

## 🎨 Brand Colors

<table>
<tr>
<td align="center" width="33%">
<img src="https://via.placeholder.com/140x90/FF7342/FFFFFF?text=Primary" alt="Upto Orange"/>
<br/>
<strong>Upto Orange</strong><br/>
<code>#FF7342</code><br/>
RGB: 255, 115, 66<br/>
<em>Primary Accents / Action Buttons</em>
</td>
<td align="center" width="33%">
<img src="https://via.placeholder.com/140x90/00BFA5/FFFFFF?text=Primary" alt="Skills Teal"/>
<br/>
<strong>Skills Teal</strong><br/>
<code>#00BFA5</code><br/>
RGB: 0, 191, 165<br/>
<em>Primary Brand Color / Headers</em>
</td>
<td align="center" width="33%">
<img src="https://via.placeholder.com/140x90/2D3436/FFFFFF?text=Typography" alt="Dark Slate"/>
<br/>
<strong>Dark Slate</strong><br/>
<code>#2D3436</code><br/>
RGB: 45, 52, 54<br/>
<em>Primary Typography</em>
</td>
</tr>
</table>

> 💡 **For Developers:** Full color palette in [`colors/palette.json`](colors/palette.json) • Theme config in [`BrandTheme.js`](BrandTheme.js)

---

## 🎨 Logo Usage Guidelines

### 1️⃣ Standard Logo Versions

| Version | File | Usage |
|---------|------|-------|
| **Full Color** | `uptoskills.png` | Use on white or very light grey backgrounds |
| **Icon Only** | `US.png` | Small spaces (profile pictures, favicons) |
| **Monochrome/White** | `monochrome/*` | Dark images or over brand teal/orange colors |
| **Mascot** | `Mascot.jpeg` | Marketing materials, social media |

### 2️⃣ Sizing & Proportions

<table>
<tr>
<td width="50%">

#### 📐 Minimum Sizes
- **Web (Minimum):** 120px wide
- **Mobile Header:** 120px - 150px wide
- **Desktop Header:** 180px - 240px wide
- **Print:** Minimum 1.5 inches wide
- **Favicon/Icon:** 16x16px or 32x32px (use icon version)

</td>
<td width="50%">

#### 🛡️ Safe Zone (Clear Space)
**Minimum clear space** around the logo equals the height of the letter **"S"** in "SKILLS."

⚠️ No text or graphic elements should enter this space.

✅ Maintains logo visibility and impact

</td>
</tr>
</table>

---

## 📁 Repository Structure

```
Brand Kit/
│
├── 🖼️  logos/
│   ├── uptoskills.png            # Full color primary logo
│   ├── US.png                    # Icon version (U with graduation cap)
│   ├── Mascot.jpeg               # Brand mascot
│   └── monochrome/               # White/monochrome variations
│
├── 🎨 colors/
│   └── palette.json              # Complete color palette (Dev-ready)
│
├── ✍️  fonts/
│   └── font-links.md             # Typography guidelines & download links
│
├── 📋 guidelines/
│   └── usage-rules.md            # Brand usage rules & best practices
│
├── 💻 BrandTheme.js               # React/React Native theme config
│
└── 📖 README.md                  # This file
```

---

## 🚀 Quick Start Guide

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

- ✓ Use the **SVG version** for web scaling to prevent pixelation
- ✓ Maintain the **original aspect ratio** (never stretch the logo)
- ✓ Use exact brand colors from [`BrandTheme.js`](BrandTheme.js)
- ✓ Ensure minimum size requirements (120px web minimum)
- ✓ Maintain proper **safe zone** clearance
- ✓ Use full-color logo on white/light backgrounds
- ✓ Use monochrome version on dark backgrounds
- ✓ Keep logo proportions intact
- ✓ Export logos at **@2x** and **@3x** for retina displays

</td>
<td width="50%" valign="top">

### ❌ **DON'T**

- ✗ **DON'T** place full-color logo on vibrant orange or teal backgrounds
- ✗ **DON'T** remove the graduation cap or growth arrow from logo
- ✗ **DON'T** distort, rotate, or skew the logo
- ✗ **DON'T** change brand colors or create new variations
- ✗ **DON'T** add drop shadows, gradients, or effects
- ✗ **DON'T** use low-resolution assets in production
- ✗ **DON'T** place logo on busy background images
- ✗ **DON'T** render logo smaller than 120px wide
- ✗ **DON'T** violate the safe zone clearance

</td>
</tr>
</table>

> 📖 **Full Guidelines:** [`guidelines/usage-rules.md`](guidelines/usage-rules.md)

---

## 💼 Usage Examples

### 🔗 Technical Reference (React/React Native)

```javascript
// Import the UptoSkills theme
import { UptoSkillsTheme, hexToRgba } from './BrandTheme';

// Use in your components
const styles = {
  primaryButton: {
    backgroundColor: UptoSkillsTheme.colors.orange, // #FF7342
    padding: UptoSkillsTheme.spacing.md,
  },
  secondaryButton: {
    backgroundColor: UptoSkillsTheme.colors.teal, // #00BFA5
    padding: UptoSkillsTheme.spacing.md,
  },
  heading: {
    color: UptoSkillsTheme.colors.text, // #2D3436
    fontSize: UptoSkillsTheme.typography.fontSize.h1,
  },
};
```

### Web Development (CSS)
```css
/* UptoSkills Brand Colors */
:root {
  --upto-orange: #FF7342;
  --skills-teal: #00BFA5;
  --dark-slate: #2D3436;
}

/* Primary Action Button */
.btn-primary {
  background-color: var(--upto-orange);
  color: white;
  padding: 16px 24px;
  border-radius: 8px;
}

/* Secondary Button */
.btn-secondary {
  background-color: var(--skills-teal);
  color: white;
}
```

### HTML Logo Implementation
```html
<!-- Full Color Logo (for light backgrounds) -->
<img src="logos/uptoskills.png" 
     alt="UptoSkills" 
     width="200"
     style="min-width: 120px;">

<!-- Icon Only (for small spaces) -->
<img src="logos/US.png" 
     alt="UptoSkills" 
     width="32" 
     height="32">
```

### 📏 Sizing Guide Reference

```javascript
// From BrandTheme.js
logoSizes: {
  small: 120,    // Mobile Header / Minimum Web Size
  medium: 200,   // Desktop Navigation  
  large: 400,    // Hero Sections
  favicon: 32,   // Favicon / Small Icons
}
```

---

## 📞 Need Help?

<table>
<tr>
<td align="center" width="50%">

### 💬 **Questions about Brand Assets?**
Contact the Marketing Team

</td>
<td align="center" width="50%">

### 🔒 **Need Usage Permission?**
Review Guidelines First

</td>
</tr>
</table>

---

## 📊 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Feb 2026 | Initial brand kit setup with Uptoskills UI identity |

---

<div align="center">

### � Empowering Learning, Elevating Skills

**UptoSkills** | Building Better Learning Experiences

---

📧 **Questions?** Contact the Marketing Team | 🔒 **Need Permission?** Review Guidelines First

*Last Updated: February 2026*

</div>
