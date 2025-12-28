import React, { useState } from "react";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/About";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [darkMode, setDarkMode] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
 const handleSearch = (term) => {
    setSearchTerm(term);
  };
  return (
    <div className={darkMode ? "dark" : "light"}>
      <Router>
        <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)}handleSearch={handleSearch} />
        <div className="container my-4">
          <Routes>
            <Route path="/" element={<TextForm heading="Enter your text here:" darkMode={darkMode} searchTerm={searchTerm}  />} />
            <Route path="/about" element={<About darkMode={darkMode} />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
