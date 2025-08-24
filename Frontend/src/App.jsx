 
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Projects from './components/Projects';
import WalletConnector from './components/WalletConnector';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Features />
      <Projects />
      <WalletConnector />
      <Footer />
    </div>
  );
}

export default App;