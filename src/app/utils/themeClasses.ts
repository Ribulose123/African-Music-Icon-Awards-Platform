// Theme-aware class utilities for consistent theming across all components

export const themeClasses = {
  // Background colors
  bg: {
    primary: 'dark:bg-black light:bg-white',
    secondary: 'dark:bg-neutral-900 light:bg-neutral-100',
    tertiary: 'dark:bg-neutral-800 light:bg-neutral-200',
    card: 'dark:bg-neutral-900 light:bg-white',
    hover: 'dark:hover:bg-white/5 light:hover:bg-black/5',
  },
  
  // Text colors
  text: {
    primary: 'dark:text-white light:text-black',
    secondary: 'dark:text-white/70 light:text-black/70',
    tertiary: 'dark:text-white/60 light:text-black/60',
    muted: 'dark:text-white/40 light:text-black/40',
    disabled: 'dark:text-neutral-500 light:text-neutral-400',
  },
  
  // Border colors
  border: {
    primary: 'dark:border-white/10 light:border-black/10',
    secondary: 'dark:border-white/5 light:border-black/5',
    hover: 'dark:hover:border-white/20 light:hover:border-black/20',
  },
  
  // Combined patterns
  section: 'dark:bg-black light:bg-white',
  heading: 'dark:text-white light:text-black',
  body: 'dark:text-white/70 light:text-black/70',
  card: 'dark:bg-neutral-900 dark:text-white light:bg-neutral-100 light:text-black',
  cardHover: 'dark:hover:bg-neutral-800 light:hover:bg-neutral-200',
  buttonSecondary: 'dark:border-white/30 dark:text-white dark:hover:bg-white/5 light:border-black/30 light:text-black light:hover:bg-black/5',
  buttonDisabled: 'dark:bg-neutral-800 dark:text-neutral-500 light:bg-neutral-200 light:text-neutral-400',
  glass: 'dark:bg-white/5 dark:border-white/10 light:bg-black/5 light:border-black/10',
};
