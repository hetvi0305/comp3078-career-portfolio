import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Resume from "./pages/Resume";
import Credentials from "./pages/Credentials";
import AcademicWork from "./pages/AcademicWork";
import Capstone from "./pages/Capstone";
import Professional from "./pages/Professional";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/credentials" element={<Credentials />} />
        <Route path="/academic-work" element={<AcademicWork />} />
        <Route path="/capstone" element={<Capstone />} />
        <Route path="/professional" element={<Professional />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;