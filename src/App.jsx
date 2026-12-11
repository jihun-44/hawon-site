import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Promise from './components/Promise.jsx'
import Flip from './components/Flip.jsx'
import Pledges from './components/Pledges.jsx'
import About from './components/About.jsx'
import Gallery from './components/Gallery.jsx'
import Song from './components/Song.jsx'
import Message from './components/Message.jsx'
import Contact from './components/Contact.jsx'
import Outro from './components/Outro.jsx'
import { contact } from './data.js'

export default function App() {
  return (
    <>
      <Header />
      <Song />
      <main>
        <Hero />
        <Promise />
        <About />
        <Pledges />
        <Flip />
        <Gallery />
        <Message />
        {contact.enabled && <Contact />}
        <Outro />
      </main>
    </>
  )
}
