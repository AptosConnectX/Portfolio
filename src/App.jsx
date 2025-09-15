import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import './index.css';

const App = () => {
  return (
    <Router>
      <div className="relative flex size-full min-h-screen flex-col bg-[#121a21]">
        <Header />
        <div className="flex-grow pt-3rem sm:pt-3.5rem md:pt-4rem">
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;