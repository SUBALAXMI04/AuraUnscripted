import Particles from "./components/Particles";
import BackgroundEffects from "./components/BackgroundEffects";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
// import Stories from "./components/Stories";
import Works from "./components/Works";
import Clients from "./components/Clients";
import About from "./components/About";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";

function App() {
  return (
    <>
      <Reveal>
        <BackgroundEffects />
      </Reveal>
      <Particles />
      <Reveal>
        <Navbar />
      </Reveal>
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal>
        <Stats />
      </Reveal>
      <Reveal>
        <Services />
      </Reveal>
      <Reveal>
        <Clients />
      </Reveal>
      <Reveal>
        <Works />
      </Reveal>
      {/* <Reveal>
        <Stories />
      </Reveal> */}
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Team />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
      <Footer />
    </>
  );
}

export default App;