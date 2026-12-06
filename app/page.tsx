import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar />
    <main id="main"><Hero /><Projects /><About /><Skills /><Contact /></main>
    <Footer />
  </>
}
