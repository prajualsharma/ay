import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import ProposalScene from './ProposalScene'

interface HeroProps {
  revealed: boolean
  onReveal: () => void
}

function fireConfetti() {
  const count = 200
  const defaults = {
    origin: { y: 0.7 },
    colors: ['#c86b6b', '#722f37', '#c9a86c', '#e8d5d5'],
  }
  confetti({
    ...defaults,
    particleCount: count,
    spread: 70,
  })
  confetti({
    ...defaults,
    particleCount: count,
    angle: 60,
    spread: 55,
    origin: { x: 0 },
  })
  confetti({
    ...defaults,
    particleCount: count,
    angle: 120,
    spread: 55,
    origin: { x: 1 },
  })
}

export default function Hero({ revealed, onReveal }: HeroProps) {
  if (!revealed) {
    return (
      <motion.section
        initial={{ opacity: 1 }}
        className="min-h-screen flex flex-col items-center justify-center bg-[#faf8f5] px-4 cursor-pointer select-none"
        onClick={onReveal}
      >
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className="text-6xl md:text-8xl mb-6"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5 }}
          >
            ❤️
          </motion.div>
          <p className="font-script text-xl md:text-2xl text-[#722f37]/90 font-medium tracking-wide">
            Someone special has a message for you…
          </p>
          <p className="mt-4 text-[#c86b6b] text-sm md:text-base font-sans hover:text-[#722f37] transition-colors duration-300">
            Click to open
          </p>
        </motion.div>
      </motion.section>
    )
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-b from-[#faf8f5] to-[#fffef9] overflow-hidden"
    >
      <ProposalScene />
      {/* Subtle gradient overlay behind text for readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        aria-hidden
        style={{
          background: 'linear-gradient(to bottom, transparent 30%, rgba(250,248,245,0.6) 50%, transparent 70%)',
        }}
      />
      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
      >
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl text-[#722f37] drop-shadow-sm text-glow transition-all duration-300 hover:scale-[1.02]"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          For Ayushi
        </h1>
        <motion.p
          className="mt-4 font-script text-2xl md:text-3xl text-[#c86b6b] font-medium"
          style={{ fontFamily: "'Dancing Script', cursive" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Happy Valentine&apos;s Day
        </motion.p>
      </motion.div>
    </motion.section>
  )
}

export { fireConfetti }
