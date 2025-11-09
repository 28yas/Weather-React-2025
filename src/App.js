import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import NavBar2 from './components/NavBar2';

import About from './pages/About';
import Home from './pages/Home';
import Weather from './pages/Weather';
import Auth from './pages/Auth';

import './styles/App.css';


export default function App() {
  return (
    <Router>
      <div className='App'>
        <Header />
        <NavBar2 />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/about" element={<About />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </div>
    </Router>
  );
}