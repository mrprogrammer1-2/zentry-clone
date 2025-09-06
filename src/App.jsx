import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import Hero2 from "./sections/Hero2";
import About from "./sections/About";
import NavBar from "./components/NavBar";
import Features from "./sections/Features";
import Story from "./sections/Story";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

gsap.registerPlugin(ScrollTrigger);
const App = () => {
  return (
    <main className="relative w-screen min-h-screen !overflow-x-hidden">
      <NavBar />
      <Hero2 />
      <About />
      <Features />
      <Story />
      <Contact />
      <Footer />
    </main>
  );
};

export default App;
