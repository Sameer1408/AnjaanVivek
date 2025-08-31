import logo from './logo.svg';
import './App.css';
import FirstLoadingPage from './components/FirstLoadingPage';
import Home from './components/Home';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import FirstLoadingPage_ from './components/FirstLoadingPage_';
import { useState, useEffect } from 'react';
import Artist from './components/Artist';
import PaintingDetails from "./components/PaintingDetails" 

function App() {
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth > 600);

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth > 600);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>

      <Router>
        <Routes>
          {/* Default route */}
          <Route
            path="/"
            element={isLargeScreen ? <FirstLoadingPage_ /> : <FirstLoadingPage />}
          />
          <Route path="/home" element={<><Navbar /><Home /></>} />
          <Route path="/artist" element={<><Navbar /><Artist /></>} />
           <Route path="/detailPainting/:id" element={<><Navbar /><PaintingDetails /></>} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
