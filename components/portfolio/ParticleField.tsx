'use client';

export default function ParticleField() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {/* Aurora orb — indigo, top-left */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-5%',
          width: '55vw',
          height: '55vw',
          maxWidth: 700,
          maxHeight: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(129,140,248,0.18) 0%, rgba(99,102,241,0.06) 50%, transparent 70%)',
          filter: 'blur(52px)',
          animation: 'aurora-1 14s ease-in-out infinite',
        }}
      />
      {/* Aurora orb — emerald, bottom-right */}
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '-8%',
          width: '45vw',
          height: '45vw',
          maxWidth: 600,
          maxHeight: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(52,211,153,0.1) 0%, rgba(16,185,129,0.03) 50%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'aurora-2 20s ease-in-out infinite',
        }}
      />
    </div>
  );
}
