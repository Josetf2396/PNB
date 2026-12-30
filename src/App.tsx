import { motion } from 'motion/react'
import { Header } from './components/Header.tsx'
import { Reveal } from './components/Reveal.tsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <section id="home" className="hero container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h1>Your headline goes here</h1>
            <p>Placeholder text. Replace it with a sentence about the site.</p>
          </motion.div>
        </section>
        <section id="about" className="section container">
          <Reveal>
            <h2>About</h2>
            <p>Placeholder text for the about section.</p>
          </Reveal>
        </section>
        <section id="contact" className="section container">
          <Reveal>
            <h2>Contact</h2>
            <p>Placeholder text for the contact section.</p>
          </Reveal>
        </section>
      </main>
      <footer className="footer">
        <div className="container">PNB</div>
      </footer>
    </>
  )
}
