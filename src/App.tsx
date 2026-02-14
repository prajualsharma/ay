import { useState } from 'react'
import Hero, { fireConfetti } from './components/Hero'
import Message from './components/Message'
import Footer from './components/Footer'

function App() {
  const [revealed, setRevealed] = useState(false)

  const handleReveal = () => {
    fireConfetti()
    setRevealed(true)
  }

  if (!revealed) {
    return <Hero revealed={false} onReveal={handleReveal} />
  }

  return (
    <div className="min-h-screen bg-[#fffef9]">
      <Hero revealed={true} onReveal={handleReveal} />
      <Message />
      <Footer />
    </div>
  )
}

export default App
