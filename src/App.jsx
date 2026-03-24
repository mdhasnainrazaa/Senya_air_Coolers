import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import './App.css'
import Navbar from './Component/Navbar'
import CoolerGrid from './Component/CoolerGrid'
import ScienceOfCool from './Component/Scienceofcool'
import Certifications from './Component/Certification'
import WhyChooseCoolBreeze from './WhyChooseCool'
import CaseStudies from './CaseStudies'
import AboutUs from './AboutUs'
import CoolingHero from './Component/CoolingHero'
import Contact from './Component/Contact'
import AboutCompany from './Component/AboutCompany'
import TentCooler30 from './Component/TentCooler30'
import Mars26 from './Component/Mars26'
import Sindoor26 from './Component/Sindoor26'
import MarsDeluxe26 from './Component/MarsDeluxe26'
import Dhurandhar22 from './Component/Dhurandhar22'
import Aerochill5000 from './Component/Aerochill5000'
import Footer from './Component/Footer'

const ScrollToHash = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={
          <div id="home">
            <Navbar />
            <CoolingHero />
            <AboutUs />
            <CoolerGrid />
            <ScienceOfCool />
            <WhyChooseCoolBreeze />
            <Certifications />
            <CaseStudies />
          </div>
        } />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutCompany />} />
        <Route path="/products/tent-cooler-30" element={<TentCooler30 />} />
        <Route path="/products/mars-26" element={<Mars26 />} />
        <Route path="/products/sindoor-26" element={<Sindoor26 />} />
        <Route path="/products/mars-deluxe-26" element={<MarsDeluxe26 />} />
        <Route path="/products/dhurandhar-22" element={<Dhurandhar22 />} />
        <Route path="/products/aerochill-5000" element={<Aerochill5000 />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
