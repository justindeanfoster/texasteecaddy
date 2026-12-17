import { useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Product from "./components/Product";
import Features from "./components/Features";
import OnCourse from "./components/OnCourse";
import HowItsMade from "./components/HowItsMade";
import Specs from "./components/Specs";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";
import { colorways } from "./data/product";

function App() {
  const [colorId, setColorId] = useState(colorways[0].id);

  return (
    <div id="top" className="min-h-screen bg-cream">
      <Nav />
      <Hero />
      <Product colorId={colorId} onColorChange={setColorId} />
      <OnCourse />
      <Features />
      <HowItsMade />
      <Specs />
      <Waitlist colorId={colorId} onColorChange={setColorId} />
      <Footer />
    </div>
  );
}

export default App;
