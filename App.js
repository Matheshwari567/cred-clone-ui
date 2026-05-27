
import './style/global.css';
import Hero from './components/hero';
import Features from './components/features';
import About from './components/about';
import Footer from './components/footer';
import Navbar from './components/navabar';
import Marquee from './components/marquee';
function App() {
  return (
    <>
    <Navbar />
    <Hero />
    <Features/>
    <Marquee/>
    <About />
    <Footer />
    </>
  );
}

export default App;
