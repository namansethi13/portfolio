import './App.css'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import TechList from './components/TechList'
import Education from './components/Education'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import CTA from './components/CTA'
function App() {
  const text = "Contact Me!";
  const onClick = () => {
    window.open("mailto:namansethi1328@gmail.com");
  }

  return (
    <div className='flex relative flex-col items-center justify-center overflow-x-hidden bg-linear-to-r from-[#0A0A0A] via-[#252525] to-[#0A0A0A]  pb-20 lg:pb-0'>
      <div className="w-full h-full max-w-[1280px] flex justify-center items-center flex-col">
      <Navbar />
      <Hero/>
      <TechList/>
      <Experience/>
      <Projects/>
      <Education/>
      <CTA text={text} onClick={onClick} />
      <Footer/>

      </div>
    </div>
  )
}

export default App
