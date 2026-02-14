import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-16 px-4 text-center"
    >
      <p
        className="font-display text-3xl md:text-4xl text-[#722f37]"
        style={{ fontFamily: "'Great Vibes', cursive" }}
      >
        Forever yours,
      </p>
      <p
        className="font-script text-2xl md:text-3xl text-[#c86b6b] font-medium mt-1"
        style={{ fontFamily: "'Dancing Script', cursive" }}
      >
        Prajual
      </p>
      <p className="mt-6 text-[#722f37]/70 text-sm font-sans">
        Valentine&apos;s Day 2025
      </p>
      <p className="mt-4 text-[#722f37]/50 text-xs font-sans">
        Made with love
      </p>
    </motion.footer>
  )
}
