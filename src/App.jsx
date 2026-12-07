import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './navbar';
import Home from './home';
import About from './About.jsx';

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

function Contact() {
  return (
    <main>
      <h1>Contact</h1>
      <p>Contact us with questions or feedback about the weather app.</p>
    </main>
  );
}
export default App;
