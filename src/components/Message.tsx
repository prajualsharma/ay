import { motion } from 'framer-motion'

export default function Message() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="max-w-2xl mx-auto px-4 py-16"
    >
      <div
        className="font-serif text-lg md:text-xl leading-relaxed text-[#722f37]/95 space-y-6"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        <p>
          Ayushi, every moment with you feels like a little piece of magic.
          Your smile brightens my day, and your presence makes everything better.
        </p>
        <div className="border-l-2 border-[#c9a86c]/50 pl-6 my-8 italic text-[#722f37]/90 font-script text-2xl">
          &ldquo;You are the reason I believe in love—in us.&rdquo;
        </div>
        <p>
          I made this little corner of the internet just for you,
          to remind you how special you are and how grateful I am to have you.
        </p>
        <p>
          Here&apos;s to many more adventures, laughs, and memories together.
          Forever and always.
        </p>
      </div>
    </motion.section>
  )
}
