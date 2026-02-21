// ============================================
// CYBERPUNK THEME — Shared Design Tokens
// Use this in both Web and Mobile projects
// ============================================

export const theme = {
  colors: {
    // Core backgrounds
    bg: {
      primary: '#0a0a0f',
      secondary: '#0d0d1a',
      card: '#0f0f1e',
      elevated: '#13131f',
    },

    // Neon accents
    neon: {
      pink: '#ff2d78',
      pinkGlow: '#ff2d7880',
      cyan: '#00f5ff',
      cyanGlow: '#00f5ff80',
      purple: '#bd00ff',
      purpleGlow: '#bd00ff60',
    },

    // Text
    text: {
      primary: '#e8e8ff',
      secondary: '#8888aa',
      muted: '#44445a',
      pink: '#ff2d78',
      cyan: '#00f5ff',
    },

    // Borders
    border: {
      subtle: '#1a1a2e',
      glow: '#ff2d7840',
      cyan: '#00f5ff40',
    },
  },

  fonts: {
    display: "'Orbitron', sans-serif",       // Headings — futuristic
    body: "'Share Tech Mono', monospace",    // Body — terminal feel
    accent: "'Rajdhani', sans-serif",        // Labels, tags
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40,
    xxl: 64,
  },

  borderRadius: {
    sm: 2,
    md: 4,
    lg: 8,
  },

  shadows: {
    pink: '0 0 20px #ff2d7880, 0 0 60px #ff2d7840',
    cyan: '0 0 20px #00f5ff80, 0 0 60px #00f5ff40',
    card: '0 4px 24px #00000080, inset 0 1px 0 #ffffff08',
  },

  // Animation durations (ms)
  animation: {
    fast: 150,
    normal: 300,
    slow: 600,
    glitch: 80,
  },
};

// Tailwind color classes for web
export const tw = {
  bgPrimary: 'bg-[#0a0a0f]',
  bgCard: 'bg-[#0f0f1e]',
  textPrimary: 'text-[#e8e8ff]',
  textSecondary: 'text-[#8888aa]',
  neonPink: 'text-[#ff2d78]',
  neonCyan: 'text-[#00f5ff]',
  borderPink: 'border-[#ff2d7840]',
  borderCyan: 'border-[#00f5ff40]',
};
