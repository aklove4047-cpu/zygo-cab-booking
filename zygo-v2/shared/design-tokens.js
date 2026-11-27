/**
 * ZYGO MASTER ROADMAP 2.0 - DESIGN SYSTEM & DESIGN TOKENS
 * Brand Principle: "Ek Naam. Sab Kaam."
 * Modern Look & Feel: Clean Luxury Neumorphism & Cyber Obsidian Cockpit
 */

export const ZYGO_TOKENS = {
  colors: {
    // Ultra-Clean Backgrounds (Customer)
    backgroundPearl: '#F8FAFC',
    backgroundLight: '#FFFFFF',
    backgroundGradient: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 40%, #F1F5F9 100%)',
    surfaceWhite: '#FFFFFF',
    surfaceElevated: '#FFFFFF',

    // Primary Brand Midnight Royal Slate
    deepNavy: '#0F172A',
    deepNavyCard: '#1E293B',
    deepNavyElevated: '#334155',
    navyMuted: '#475569',

    // Sunburst Amber Gold System
    goldPrimary: '#FF9F0A',
    goldRich: '#F59E0B',
    goldBronze: '#D97706',
    goldChampagne: '#FEF3C7',
    goldGlow: 'rgba(255, 159, 10, 0.35)',

    // Borders & Glass Dividers
    borderSilver: '#E2E8F0',
    borderSubtle: 'rgba(226, 232, 240, 0.8)',
    borderDark: 'rgba(255, 255, 255, 0.1)',

    // Functional & States
    emergencyRed: '#EF4444',
    successGreen: '#10B981',
    infoBlue: '#3B82F6',
    warningOrange: '#F97316',

    // Driver Partner Cockpit (ZYGO HERO)
    driverDark: '#080C14',
    driverCard: '#111827',
    driverCardLight: '#1F2937',
    driverTeal: '#06B6D4',
    driverCyan: '#00F0FF',
    driverGold: '#FFB300',
    driverGreen: '#10B981',

    // Text Tokens
    textPrimaryDark: '#0F172A',
    textSecondaryDark: '#475569',
    textMutedDark: '#64748B',
    textPrimaryLight: '#FFFFFF',
    textSecondaryLight: '#E2E8F0',
    textMutedLight: '#94A3B8',
  },

  typography: {
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    sizes: {
      xs: '11px',
      sm: '13px',
      md: '15px',
      lg: '18px',
      xl: '22px',
      xxl: '28px',
      display: '34px',
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900',
    }
  },

  shadows: {
    softCard: '0 10px 25px -4px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.02)',
    floatingDock: '0 12px 36px rgba(15, 23, 42, 0.12)',
    goldGlow: '0 8px 24px rgba(255, 159, 10, 0.35)',
    darkCard: '0 16px 36px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
  },

  radius: {
    sm: '10px',
    md: '16px',
    lg: '22px',
    xl: '28px',
    full: '999px'
  }
};
