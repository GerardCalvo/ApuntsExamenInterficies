import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./exercici1-Navbar";

function Home() {
  return <h2>Inici</h2>;
}

function About() {
  return <h2>Sobre nosaltres</h2>;
}

function Contact() {
  return <h2>Contacte</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;