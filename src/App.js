import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';

// Import your other pages (stubs for now)
import Me from './pages/Me';
import Blog from './pages/Blog';
import Highlights from './pages/Highlights';
import Talks from './pages/Talks';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/me" element={<Me />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/achievements" element={<Highlights />} />
        <Route path="/talks" element={<Talks />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}
export default App;