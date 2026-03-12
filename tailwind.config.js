module.exports = {
  // ...existing config
  theme: {
    extend: {
      // ...existing
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        }
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out',
        'fade-in-up': 'fade-in 0.9s cubic-bezier(.48,.52,.16,1) both',
      }
    }
  }
}