/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* slate-200 */
        input: "var(--color-input)", /* white */
        ring: "var(--color-ring)", /* blue-600 */
        background: "var(--color-background)", /* gray-50 */
        foreground: "var(--color-foreground)", /* slate-900 */
        primary: {
          DEFAULT: "var(--color-primary)", /* blue-600 */
          foreground: "var(--color-primary-foreground)", /* white */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* slate-800 */
          foreground: "var(--color-secondary-foreground)", /* slate-50 */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* red-600 */
          foreground: "var(--color-destructive-foreground)", /* white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* slate-100 */
          foreground: "var(--color-muted-foreground)", /* slate-500 */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* emerald-500 */
          foreground: "var(--color-accent-foreground)", /* white */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* white */
          foreground: "var(--color-popover-foreground)", /* slate-900 */
        },
        card: {
          DEFAULT: "var(--color-card)", /* white */
          foreground: "var(--color-card-foreground)", /* slate-900 */
        },
        success: {
          DEFAULT: "var(--color-success)", /* emerald-600 */
          foreground: "var(--color-success-foreground)", /* white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* amber-600 */
          foreground: "var(--color-warning-foreground)", /* white */
        },
        error: {
          DEFAULT: "var(--color-error)", /* red-600 */
          foreground: "var(--color-error-foreground)", /* white */
        },
        brand: {
          cyan: "var(--color-brand-cyan)", /* electric-cyan */
          magenta: "var(--color-brand-magenta)", /* neon-magenta */
          amber: "var(--color-brand-amber)", /* warm-amber */
          dark: "var(--color-brand-dark)", /* pure-dark */
          charcoal: "var(--color-brand-charcoal)", /* deep-charcoal */
          gray: "var(--color-brand-gray)", /* medium-gray */
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'hero': ['3rem', { lineHeight: '1.1', fontWeight: '700' }], /* 48px */
        'hero-sub': ['1.5rem', { lineHeight: '1.4', fontWeight: '400' }], /* 24px */
      },
      spacing: {
        '18': '4.5rem', /* 72px */
        '88': '22rem', /* 352px */
      },
      boxShadow: {
        'brand': '0 4px 20px rgba(0, 245, 255, 0.15)',
        'brand-lg': '0 8px 40px rgba(0, 245, 255, 0.25)',
        'glow': '0 0 20px rgba(0, 245, 255, 0.6)',
        'glow-lg': '0 0 40px rgba(0, 245, 255, 0.8)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'achievement-pulse': 'achievement-pulse 1s ease-in-out',
        'cta-pulse': 'cta-pulse 3s ease-in-out infinite',
        'data-stream': 'data-stream 2s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            opacity: '0.4',
            transform: 'scale(1)',
          },
          '50%': {
            opacity: '1',
            transform: 'scale(1.1)',
          },
        },
        'achievement-pulse': {
          '0%': {
            boxShadow: '0 0 20px rgba(0, 245, 255, 0.6)',
          },
          '50%': {
            boxShadow: '0 0 40px rgba(0, 245, 255, 0.8)',
          },
          '100%': {
            boxShadow: '0 0 20px rgba(0, 245, 255, 0.6)',
          },
        },
        'cta-pulse': {
          '0%, 100%': {
            transform: 'scale(1)',
          },
          '50%': {
            transform: 'scale(1.02)',
          },
        },
        'data-stream': {
          '0%': {
            backgroundPosition: '-200% 0',
          },
          '100%': {
            backgroundPosition: '200% 0',
          },
        },
      },
      backdropBlur: {
        'brand': '10px',
      },
      transitionTimingFunction: {
        'brand': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}