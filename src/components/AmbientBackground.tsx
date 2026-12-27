import { motion, useReducedMotion } from 'framer-motion';

export function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#06070d]"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Top-left vibrant purple orb */}
      <motion.div
        className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[130px]"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 30, -10, 0], y: [0, 20, -15, 0], scale: [1, 1.06, 0.98, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Top-right electric blue / cyan orb */}
      <motion.div
        className="absolute top-1/4 -right-32 h-[480px] w-[480px] rounded-full bg-cyan-500/15 blur-[130px]"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -25, 15, 0], y: [0, -30, 20, 0], scale: [1, 0.96, 1.05, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom-center subtle orange & blue accent */}
      <motion.div
        className="absolute -bottom-48 left-1/3 h-[440px] w-[440px] rounded-full bg-blue-600/15 blur-[130px]"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 20, -20, 0], y: [0, -20, 10, 0] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute bottom-1/3 right-1/4 h-[300px] w-[300px] rounded-full bg-orange-500/[0.06] blur-[120px]" />

      {/* Top radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_20%,#06070d_85%)]" />
    </div>
  );
}
