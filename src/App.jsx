import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Experience from './components/Experience';
import CaseStudy from './components/CaseStudy';
import Skills from './components/Skills';
import Projects from './components/Projects';
import SideQuests from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ForLibra from './components/ForLibra';


export default function App() {
  return (
    <>

      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <CaseStudy />
        <Skills />
        <Projects />
        <ForLibra />
        <SideQuests />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
