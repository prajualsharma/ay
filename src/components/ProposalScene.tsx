import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

type HeartVariant = 'rose' | 'ayushi' | 'connecting'

interface FloatingHeartsProps {
  variant: HeartVariant
  reducedMotion: boolean
  phase: number
}

function FloatingHearts({ variant, reducedMotion, phase }: FloatingHeartsProps) {
  if (reducedMotion || phase < 3) return null

  const configs: Record<
    HeartVariant,
    Array<{ delay: number; x: number; size?: number; duration?: number }>
  > = {
    rose: [
      { delay: 0, x: 10, size: 10 },
      { delay: 0.8, x: -5, size: 8 },
      { delay: 1.5, x: 15, size: 6 },
      { delay: 2.2, x: 0, size: 9 },
      { delay: 2.8, x: -10, size: 7 },
    ],
    ayushi: [
      { delay: 0.3, x: -8, size: 8 },
      { delay: 1, x: 5, size: 10 },
      { delay: 1.7, x: -15, size: 7 },
      { delay: 2.4, x: 10, size: 9 },
      { delay: 3, x: -5, size: 6 },
    ],
    connecting: [
      { delay: 0.5, x: 20, duration: 4 },
      { delay: 1.2, x: -15, duration: 4.5 },
      { delay: 2, x: 5, duration: 5 },
    ],
  }
  const items = configs[variant]

  return (
    <div
      className={`absolute pointer-events-none ${
        variant === 'rose'
          ? 'left-2 md:left-4 bottom-14 md:bottom-20'
          : variant === 'ayushi'
            ? 'right-2 md:right-4 bottom-14 md:bottom-20'
            : 'left-1/2 -translate-x-1/2 bottom-20 md:bottom-28'
      }`}
      aria-hidden
    >
      {items.map((item, i) => (
        <motion.div
          key={`${variant}-${i}`}
          className="absolute text-[#c86b6b] opacity-60"
          style={{
            left: variant === 'connecting' ? `${item.x}%` : `${item.x}px`,
            width: variant === 'connecting' ? 12 : item.size,
            height: variant === 'connecting' ? 12 : item.size,
            fontSize: variant === 'connecting' ? 12 : item.size,
          }}
          initial={{
            y: 0,
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            y: variant === 'connecting' ? -80 : -100,
            opacity: [0, 0.7, 0.7, 0],
            scale: [0.5, 1, 1, 0.5],
          }}
          transition={{
            duration: variant === 'connecting' ? (item.duration ?? 4) : 3,
            delay: item.delay,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        >
          {variant === 'connecting' ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <span className="block">♥</span>
          )}
        </motion.div>
      ))}
    </div>
  )
}

// Rose flower SVG for transfer animation
function RoseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden>
      <defs>
        <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e87a7a"/>
          <stop offset="100%" stopColor="#c86b6b"/>
        </linearGradient>
      </defs>
      {/* Stem and leaf */}
      <path d="M24 52 L24 38" stroke="#2d6a2d" strokeWidth="2" fill="none"/>
      <ellipse cx="24" cy="42" rx="3" ry="6" fill="#2d6a2d" transform="rotate(-25 24 42)"/>
      {/* Outer petals */}
      <path d="M24 28 Q18 22 14 28 Q16 34 24 36 Q32 34 34 28 Q30 22 24 28" fill="url(#roseGrad)"/>
      <path d="M24 30 Q30 24 36 30 Q34 36 24 38 Q14 36 12 30 Q18 24 24 30" fill="url(#roseGrad)"/>
      <path d="M24 32 Q32 26 40 32 Q38 40 24 42 Q10 40 8 32 Q16 26 24 32" fill="#b85c5c"/>
      <path d="M24 34 Q34 28 42 36 Q40 44 24 46 Q8 44 6 36 Q14 28 24 34" fill="#a05050"/>
      {/* Inner petals / bud */}
      <ellipse cx="24" cy="34" rx="5" ry="7" fill="#8B4513"/>
      <ellipse cx="24" cy="32" rx="4" ry="5" fill="#722f37"/>
    </svg>
  )
}

// Heart rain - hearts fall from top of viewport
interface HeartRainProps {
  reducedMotion: boolean
  phase: number
}

const HEART_RAIN_CONFIG = [
  { left: 5, delay: 0, duration: 6, size: 10 },
  { left: 15, delay: 0.5, duration: 7, size: 8 },
  { left: 25, delay: 1, duration: 5, size: 12 },
  { left: 35, delay: 0.2, duration: 8, size: 9 },
  { left: 45, delay: 1.5, duration: 6, size: 11 },
  { left: 55, delay: 0.8, duration: 7, size: 8 },
  { left: 65, delay: 0.3, duration: 5, size: 10 },
  { left: 75, delay: 1.2, duration: 6, size: 9 },
  { left: 85, delay: 0.6, duration: 8, size: 12 },
  { left: 95, delay: 0.4, duration: 7, size: 8 },
  { left: 10, delay: 2, duration: 6, size: 9 },
  { left: 30, delay: 2.5, duration: 7, size: 11 },
  { left: 50, delay: 2.2, duration: 5, size: 8 },
  { left: 70, delay: 2.8, duration: 8, size: 10 },
  { left: 90, delay: 2.3, duration: 6, size: 9 },
]

// Blackey the dog - jumping with excitement in background
interface BlackeyProps {
  reducedMotion: boolean
  phase: number
}

function Blackey({ reducedMotion, phase }: BlackeyProps) {
  if (phase < 2) return null

  // Path orbits around Prajual (42%) and Ayushi (58%) - center ~50%
  const roamAnimation = reducedMotion
    ? {}
    : {
        left: ['28%', '42%', '58%', '72%', '58%', '42%', '28%'],
        top: ['80%', '70%', '80%', '70%', '60%', '70%', '80%'],
        transition: {
          duration: 14,
          repeat: Infinity,
          ease: 'linear' as const,
        },
      }

  return (
    <motion.div
      className="absolute w-14 h-11 md:w-20 md:h-14 z-0 -translate-x-1/2 -translate-y-1/2"
      animate={roamAnimation}
      style={{ left: '5%', top: '85%' }}
      aria-hidden
    >
      <motion.div
        animate={reducedMotion ? {} : { y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 0.5, ease: 'easeInOut' }}
      >
        <img
          src="/blackey.svg"
          alt="Blackey"
          className="w-full h-full object-contain block border-0 outline-none"
        />
      </motion.div>
      <p
        className="text-center mt-0.5 text-xs font-script text-[#722f37] opacity-80"
        style={{ fontFamily: "'Dancing Script', cursive" }}
      >
        Blackey
      </p>
    </motion.div>
  )
}

function HeartRain({ reducedMotion, phase }: HeartRainProps) {
  if (reducedMotion || phase < 2) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[5]" aria-hidden>
      {HEART_RAIN_CONFIG.map((item, i) => (
        <motion.div
          key={`rain-${i}`}
          className="absolute text-[#c86b6b] opacity-70"
          style={{
            left: `${item.left}%`,
            top: 0,
            width: item.size,
            height: item.size,
          }}
          initial={{ y: 0, rotate: 0 }}
          animate={{
            y: '100vh',
            rotate: [0, 15, -10, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            repeatDelay: 0.5,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

export default function ProposalScene() {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setPhase(3)
      return
    }
    const t1 = setTimeout(() => setPhase(1), 1000)   // Phase 1: walk to center
    const t2 = setTimeout(() => setPhase(2), 3000)  // Phase 2: rose transfer
    const t3 = setTimeout(() => setPhase(3), 5000)   // Phase 3: idle
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [reducedMotion])

  const slideDuration = reducedMotion ? 0.01 : 0.6

  // Position keyframes: phase 0 = enter to sides, phase 1+ = walk to center (closer together)
  const prajualLeft = reducedMotion ? '42%' : phase === 0 ? '5%' : '42%'
  const ayushiLeft = reducedMotion ? '58%' : phase === 0 ? '95%' : '58%'

  const idleFloat = reducedMotion || phase < 3
    ? {}
    : { y: [0, -4, 0], transition: { repeat: Infinity, duration: 3.5, ease: 'easeInOut' as const } }
  const prajualPulse = reducedMotion || phase < 3
    ? {}
    : { scale: [1, 1.02, 1], transition: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' as const } }
  const ayushiBounce = reducedMotion || phase < 3
    ? {}
    : {
        scale: [1, 1.02, 1],
        rotate: [0, 2, -2, 0],
        transition: {
          scale: { repeat: Infinity, duration: 2, ease: 'easeInOut' as const },
          rotate: { repeat: Infinity, duration: 3, ease: 'easeInOut' as const },
        },
      }

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden
    >
      <Blackey reducedMotion={reducedMotion} phase={phase} />
      <HeartRain reducedMotion={reducedMotion} phase={phase} />
      <FloatingHearts variant="connecting" reducedMotion={reducedMotion} phase={phase} />

      {/* Rose transfer animation - flies from Prajual to Ayushi with arc */}
      {!reducedMotion && (
        <motion.div
          className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 text-[#c86b6b] z-20"
          initial={{ x: '-150px', y: 0, opacity: 0 }}
          animate={
            phase >= 2
              ? { x: '150px', y: [0, -40, 0], opacity: 1 }
              : { x: '-150px', y: 0, opacity: 0 }
          }
          transition={{
            duration: phase === 2 ? 1.5 : 0,
            ease: 'easeInOut',
            delay: phase === 2 ? 0.2 : 0,
          }}
        >
          <RoseIcon className="w-full h-full" />
        </motion.div>
      )}

      {/* Prajual */}
      <motion.div
        className="absolute bottom-0 flex flex-col items-center"
        style={{ transform: 'translateX(-50%)' }}
        initial={{ left: '-30%', opacity: 0 }}
        animate={{
          left: prajualLeft,
          opacity: 1,
        }}
        transition={{
          left: {
            duration: phase === 0 ? slideDuration : 2,
            delay: phase === 0 ? (reducedMotion ? 0 : 0.2) : 0,
            ease: 'easeOut',
          },
          opacity: { duration: slideDuration, delay: reducedMotion ? 0 : 0.2 },
        }}
      >
        <motion.div
          className="relative flex flex-col items-center"
          animate={idleFloat}
        >
          <motion.div className="relative" animate={prajualPulse}>
            <img
              src="/proposal-man.svg"
              alt="Prajual"
              className="h-[120px] md:h-[180px] lg:h-[220px] w-auto object-contain object-bottom block border-0 outline-none"
            />
          </motion.div>
          <p
            className="mt-1 text-sm md:text-base font-script text-[#722f37]"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Prajual
          </p>
          <FloatingHearts variant="rose" reducedMotion={reducedMotion} phase={phase} />
        </motion.div>
      </motion.div>

      {/* Ayushi */}
      <motion.div
        className="absolute bottom-0 flex flex-col items-center"
        style={{ transform: 'translateX(-50%)' }}
        initial={{ left: '130%', opacity: 0 }}
        animate={{
          left: ayushiLeft,
          opacity: 1,
        }}
        transition={{
          left: {
            duration: phase === 0 ? slideDuration : 2,
            delay: phase === 0 ? (reducedMotion ? 0 : 0.5) : 0,
            ease: 'easeOut',
          },
          opacity: { duration: slideDuration, delay: reducedMotion ? 0 : 0.5 },
        }}
      >
        <motion.div
          className="relative flex flex-col items-center"
          animate={idleFloat}
        >
          <motion.div className="relative" animate={ayushiBounce}>
            <img
              src="/proposal-woman.svg"
              alt="Ayushi"
              className="h-[120px] md:h-[180px] lg:h-[220px] w-auto object-contain object-bottom block border-0 outline-none"
            />
          </motion.div>
          <p
            className="mt-1 text-sm md:text-base font-script text-[#722f37]"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Ayushi
          </p>
          <FloatingHearts variant="ayushi" reducedMotion={reducedMotion} phase={phase} />
        </motion.div>
      </motion.div>
    </div>
  )
}
