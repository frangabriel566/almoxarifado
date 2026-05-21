type Props = {
  variant?: 'full' | 'icon'
  className?: string
  light?: boolean
}

export function ConnectLogo({ variant = 'full', className = '', light = false }: Props) {
  const textColor   = light ? '#ffffff' : 'url(#textGrad)'
  const taglineColor = light ? '#a7f3d0' : '#00b894'

  if (variant === 'icon') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 70" className={className} aria-label="Connect">
        <defs>
          <linearGradient id="wifiGradIcon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#00b894" />
            <stop offset="50%"  stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#0984e3" />
          </linearGradient>
        </defs>
        <circle cx="40" cy="62" r="7" fill="url(#wifiGradIcon)" />
        <path d="M22 47 Q40 33 58 47" fill="none" stroke="url(#wifiGradIcon)" strokeWidth="7" strokeLinecap="round" />
        <path d="M10 33 Q40 14 70 33" fill="none" stroke="url(#wifiGradIcon)" strokeWidth="7" strokeLinecap="round" />
        <path d="M1 19 Q40 -3 79 19"  fill="none" stroke="url(#wifiGradIcon)" strokeWidth="7" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 110" className={className} aria-label="Connect — Seu Provedor de Internet">
      <defs>
        <linearGradient id="wifiGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#00b894" />
          <stop offset="50%"  stopColor="#00b4d8" />
          <stop offset="100%" stopColor="#0984e3" />
        </linearGradient>
        <linearGradient id="textGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#0984e3" />
          <stop offset="100%" stopColor="#1565c0" />
        </linearGradient>
      </defs>

      {/* WiFi icon */}
      <circle cx="52" cy="94" r="8"  fill="url(#wifiGrad)" />
      <path d="M30 74 Q52 57 74 74"  fill="none" stroke="url(#wifiGrad)" strokeWidth="8" strokeLinecap="round" />
      <path d="M14 55 Q52 30 90 55"  fill="none" stroke="url(#wifiGrad)" strokeWidth="8" strokeLinecap="round" />
      <path d="M1 36  Q52 5  103 36" fill="none" stroke="url(#wifiGrad)" strokeWidth="8" strokeLinecap="round" />

      {/* "connect" */}
      <text
        x="118" y="75"
        fontFamily="'DM Sans', Arial, sans-serif"
        fontWeight="800"
        fontSize="56"
        fill={textColor}
        letterSpacing="-1"
      >
        connect
      </text>

      {/* tagline */}
      <text
        x="120" y="98"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontSize="20"
        fill={taglineColor}
        letterSpacing="0.5"
      >
        Seu Provedor de Internet
      </text>
    </svg>
  )
}
