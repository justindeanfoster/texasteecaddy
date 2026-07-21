import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Features from "./components/Features";
import InAction from "./components/InAction";
import HowItsMade from "./components/HowItsMade";
import Specs from "./components/Specs";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";

function App() {
  return (
    <div id="top" className="min-h-screen bg-cream">
      <Nav />
      <Hero />
      <Features />
      <InAction />
      <HowItsMade />
      <Specs />
      <Waitlist />
      <Footer />
    </div>
  );
}

export default App;
