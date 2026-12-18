interface PremiumBackgroundProps {
  baseColor?: string;
  textureUrl?: string;
  textureOpacity?: number;
}

export function PremiumBackground({
  baseColor = '#050505',
  textureUrl,
  textureOpacity = 0.3,
}: PremiumBackgroundProps) {
  return (
    <div
      className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden"
      style={{ backgroundColor: baseColor }}
    >
      {textureUrl && (
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url("${textureUrl}")`,
            backgroundRepeat: 'repeat',
            opacity: textureOpacity,
            maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 80%)',
          }}
        />
      )}
    </div>
  );
}
