import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./component/Header/Heater.jsx";
import Footer from "./component/Footer/footer.jsx";
import Home from "./component/Home/home.jsx";
import Program from "./component/Program/Program.jsx";
import Aboutus from "./component/Aboutus/Aboutus.jsx";
import Contact from "./component/Contact/Contact.jsx"
import Testimonials from "./component/Testimonials/Testimonials.jsx";
import Campus from "./component/Campus/Campus.jsx";
import Started from "./component/Started/Started.jsx"; // ✅ fixed

function App() {
  return (
    <BrowserRouter>
      <Header  />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Program" element={<Program />} />
        <Route path="/Aboutus" element={<Aboutus/>} />
        <Route path="/Campus" element={<Campus/>} />
        <Route path="/Testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Started" element={<Started />} />

        
      
      </Routes>

      <Footer />
    </BrowserRouter>

  );
}


export default App;