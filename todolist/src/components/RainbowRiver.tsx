export default function RainbowRiver() {
  return (
    <div className="fixed bottom-0 left-0 right-0 pointer-events-none z-0">
      <svg
        className="w-full h-32 animate-wave"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 60 Q360 20 720 60 T1440 60 L1440 120 L0 120 Z"
          fill="url(#rainbow-gradient-1)"
          opacity="0.3"
        />
        <path
          d="M0 70 Q360 30 720 70 T1440 70 L1440 120 L0 120 Z"
          fill="url(#rainbow-gradient-2)"
          opacity="0.3"
        />
        <path
          d="M0 80 Q360 40 720 80 T1440 80 L1440 120 L0 120 Z"
          fill="url(#rainbow-gradient-3)"
          opacity="0.3"
        />

        <defs>
          <linearGradient id="rainbow-gradient-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFB3D9" />
            <stop offset="25%" stopColor="#E5D4FF" />
            <stop offset="50%" stopColor="#D4FFE5" />
            <stop offset="75%" stopColor="#D4E5FF" />
            <stop offset="100%" stopColor="#FFD4C4" />
          </linearGradient>
          <linearGradient id="rainbow-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E5D4FF" />
            <stop offset="25%" stopColor="#D4FFE5" />
            <stop offset="50%" stopColor="#D4E5FF" />
            <stop offset="75%" stopColor="#FFD4C4" />
            <stop offset="100%" stopColor="#FFB3D9" />
          </linearGradient>
          <linearGradient id="rainbow-gradient-3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4FFE5" />
            <stop offset="25%" stopColor="#D4E5FF" />
            <stop offset="50%" stopColor="#FFD4C4" />
            <stop offset="75%" stopColor="#FFB3D9" />
            <stop offset="100%" stopColor="#E5D4FF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
