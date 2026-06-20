import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import GoTop from './components/GoTop/GoTop';
import BookingModal from './components/BookingModal/BookingModal';
import Home from './pages/Home';
import useScrollSpy from './hooks/useScrollSpy';

const AppContent = () => {
  useScrollSpy();

  return (
    <div id="top">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
      <GoTop />
      <BookingModal />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
