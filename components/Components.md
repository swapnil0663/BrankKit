# UptoSkills Component Library

## Buttons

### Primary Button
```html
<button class="btn btn-primary">
  Enroll Now
</button>
```

```css
.btn-primary {
  background-color: var(--color-brand-orange);
  color: var(--color-white);
  padding: var(--spacing-4) var(--spacing-6);
  border-radius: var(--radius-base);
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-base);
  border: none;
  cursor: pointer;
  transition: all var(--duration-base) var(--easing-ease-out);
  box-shadow: var(--shadow-sm);
}

.btn-primary:hover {
  background-color: #ff5518;
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: var(--shadow-sm);
}
```

### Secondary Button
```html
<button class="btn btn-secondary">
  Learn More
</button>
```

```css
.btn-secondary {
  background-color: var(--color-brand-green);
  color: var(--color-white);
  padding: var(--spacing-4) var(--spacing-6);
  border-radius: var(--radius-base);
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-base);
  border: none;
  cursor: pointer;
  transition: all var(--duration-base) var(--easing-ease-out);
}

.btn-secondary:hover {
  background-color: #00a890;
  box-shadow: var(--shadow-md);
}
```

### Outline Button
```html
<button class="btn btn-outline">
  View Courses
</button>
```

```css
.btn-outline {
  background-color: transparent;
  color: var(--color-brand-orange);
  padding: var(--spacing-4) var(--spacing-6);
  border-radius: var(--radius-base);
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-base);
  border: 2px solid var(--color-brand-orange);
  cursor: pointer;
  transition: all var(--duration-base) var(--easing-ease-out);
}

.btn-outline:hover {
  background-color: var(--color-brand-orange);
  color: var(--color-white);
}
```

## Cards

### Course Card
```html
<div class="card course-card">
  <div class="card-image">
    <img src="course-thumbnail.jpg" alt="Course Title">
    <span class="badge">NEW</span>
  </div>
  <div class="card-content">
    <h3 class="card-title">React Development Masterclass</h3>
    <p class="card-description">Master React from basics to advanced concepts</p>
    <div class="card-meta">
      <span class="rating">⭐ 4.8</span>
      <span class="students">1,234 students</span>
    </div>
    <button class="btn btn-primary btn-full">Enroll Now</button>
  </div>
</div>
```

```css
.card {
  background: var(--color-white);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-base);
  overflow: hidden;
  transition: all var(--duration-base) var(--easing-ease-out);
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.card-image {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge {
  position: absolute;
  top: var(--spacing-3);
  right: var(--spacing-3);
  background: var(--color-brand-orange);
  color: var(--color-white);
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
}

.card-content {
  padding: var(--spacing-6);
}

.card-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-brand-dark-slate);
  margin-bottom: var(--spacing-2);
}

.card-description {
  color: var(--color-gray-600);
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-4);
  line-height: var(--line-height-relaxed);
}

.card-meta {
  display: flex;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-4);
  font-size: var(--font-size-sm);
  color: var(--color-gray-600);
}

.btn-full {
  width: 100%;
}
```

## Input Fields

### Text Input
```html
<div class="form-group">
  <label for="email" class="form-label">Email Address</label>
  <input type="email" id="email" class="form-input" placeholder="your@email.com">
</div>
```

```css
.form-group {
  margin-bottom: var(--spacing-4);
}

.form-label {
  display: block;
  font-weight: var(--font-weight-medium);
  color: var(--color-brand-dark-slate);
  margin-bottom: var(--spacing-2);
  font-size: var(--font-size-sm);
}

.form-input {
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-base);
  font-size: var(--font-size-base);
  font-family: var(--font-family-primary);
  transition: all var(--duration-base) var(--easing-ease-out);
}

.form-input:focus {
  outline: none;
  border-color: var(--color-brand-orange);
  box-shadow: 0 0 0 3px rgba(255, 109, 52, 0.1);
}

.form-input::placeholder {
  color: var(--color-gray-400);
}
```

## Navigation

### Header Navigation
```html
<nav class="navbar">
  <div class="navbar-container">
    <a href="/" class="navbar-logo">
      <img src="logos/uptoskills.png" alt="UptoSkills" height="40">
    </a>
    <ul class="navbar-menu">
      <li><a href="/courses" class="navbar-link">Courses</a></li>
      <li><a href="/about" class="navbar-link">About</a></li>
      <li><a href="/blog" class="navbar-link">Blog</a></li>
      <li><a href="/contact" class="navbar-link">Contact</a></li>
    </ul>
    <button class="btn btn-primary">Sign In</button>
  </div>
</nav>
```

```css
.navbar {
  background: var(--color-white);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: var(--z-index-sticky);
}

.navbar-container {
  max-width: 1440px;
  margin: 0 auto;
  padding: var(--spacing-4) var(--spacing-6);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar-logo img {
  height: 40px;
  width: auto;
  min-width: 120px;
}

.navbar-menu {
  display: flex;
  gap: var(--spacing-6);
  list-style: none;
  margin: 0;
  padding: 0;
}

.navbar-link {
  color: var(--color-brand-dark-slate);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-base);
  transition: color var(--duration-fast) var(--easing-ease-out);
}

.navbar-link:hover {
  color: var(--color-brand-orange);
}
```

## Alerts & Notifications

### Success Alert
```html
<div class="alert alert-success">
  <svg class="alert-icon" viewBox="0 0 20 20" fill="currentColor">
    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
  </svg>
  <div class="alert-content">
    <h4 class="alert-title">Success!</h4>
    <p class="alert-message">Your enrollment was successful.</p>
  </div>
</div>
```

```css
.alert {
  display: flex;
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  border-radius: var(--radius-base);
  margin-bottom: var(--spacing-4);
}

.alert-success {
  background-color: rgba(0, 190, 163, 0.1);
  border: 1px solid var(--color-success);
  color: #006d5e;
}

.alert-icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.alert-title {
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-1);
  font-size: var(--font-size-base);
}

.alert-message {
  font-size: var(--font-size-sm);
  margin: 0;
}
```

## React Components

### Button Component (React)
```jsx
import React from 'react';
import './Button.css';

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  fullWidth = false,
  onClick,
  disabled = false,
  ...props 
}) => {
  const className = `btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''}`;
  
  return (
    <button 
      className={className}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

// Usage:
// <Button variant="primary">Enroll Now</Button>
// <Button variant="secondary" size="lg">Learn More</Button>
// <Button variant="outline" fullWidth>View Courses</Button>
```

### Card Component (React)
```jsx
import React from 'react';
import './Card.css';

export const CourseCard = ({ 
  image, 
  title, 
  description, 
  rating, 
  students,
  badge,
  onEnroll 
}) => {
  return (
    <div className="card course-card">
      <div className="card-image">
        <img src={image} alt={title} />
        {badge && <span className="badge">{badge}</span>}
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <div className="card-meta">
          <span className="rating">⭐ {rating}</span>
          <span className="students">{students} students</span>
        </div>
        <button className="btn btn-primary btn-full" onClick={onEnroll}>
          Enroll Now
        </button>
      </div>
    </div>
  );
};
```
