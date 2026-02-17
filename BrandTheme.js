/**
 * UptoSkills Brand Theme Configuration
 * 
 * This file contains the official brand colors, spacing, and sizing
 * guidelines for use in React and React Native applications.
 * 
 * Usage:
 * import { UptoSkillsTheme } from './BrandTheme';
 * 
 * @version 1.0.0
 * @lastUpdated February 2026
 */

export const UptoSkillsTheme = {
  // Brand Colors
  colors: {
    // Primary Colors
    orange: '#ff6d34',      // Upto Orange - Primary Accents / Action Buttons
    green: '#00bea3',       // Skills Green - Primary Brand Color / Headers
    
    // Typography
    text: '#2D3436',        // Dark Slate - Primary Typography
    textLight: '#636E72',   // Secondary Text
    textWhite: '#FFFFFF',   // White Text
    
    // Neutrals
    white: '#FFFFFF',
    lightGrey: '#F5F5F5',
    mediumGrey: '#CCCCCC',
    darkGrey: '#333333',
    black: '#1A1A1A',
    
    // Semantic Colors
    success: '#00bea3',
    error: '#E74C3C',
    warning: '#F39C12',
    info: '#3498DB',
  },
  
  // Logo Sizing (in pixels)
  logoSizes: {
    small: 120,       // Mobile Header / Minimum Web Size
    medium: 200,      // Desktop Navigation
    large: 400,       // Hero Sections / Large Displays
    favicon: 32,      // Favicon / Small Icons
  },
  
  // Typography Scale
  typography: {
    fontFamily: {
      primary: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      heading: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
    fontSize: {
      h1: 48,
      h2: 36,
      h3: 28,
      h4: 22,
      h5: 18,
      h6: 16,
      body: 16,
      small: 14,
      tiny: 12,
    },
    fontWeight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  
  // Spacing (8px grid system)
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },
  
  // Border Radius
  borderRadius: {
    small: 4,
    medium: 8,
    large: 12,
    xlarge: 16,
    round: 9999,
  },
  
  // Breakpoints (for responsive design)
  breakpoints: {
    mobile: 320,
    tablet: 768,
    desktop: 1024,
    wide: 1440,
  },
  
  // Logo Safe Zone
  // Minimum clear space around logo = height of 'S' in 'SKILLS'
  clearSpace: {
    multiplier: 1, // 1x the height of letter 'S'
  },
};

// Helper function to get color with opacity
export const hexToRgba = (hex, alpha = 1) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// React Native StyleSheet helper
export const createThemeStyles = (theme = UptoSkillsTheme) => ({
  container: {
    backgroundColor: theme.colors.white,
  },
  primaryButton: {
    backgroundColor: theme.colors.orange,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
  },
  secondaryButton: {
    backgroundColor: theme.colors.green,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
  },
  heading: {
    fontFamily: theme.typography.fontFamily.heading,
    fontSize: theme.typography.fontSize.h1,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
  },
  bodyText: {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.text,
  },
});

export default UptoSkillsTheme;
