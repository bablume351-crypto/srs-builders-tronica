import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import FeaturedProperties from "./components/FeaturedProperties";
import WhyChooseUs from "./components/WhyChooseUs";
import About from "./components/About";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <FeaturedProperties />
      <WhyChooseUs />
      <About />
      <MapSection />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;