import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Plans from '@/pages/Plans';
import MarketMonitoring from '@/pages/MarketMonitoring';
import FAQ from '@/pages/FAQ';
import Contact from '@/pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Helmet>
          <title>The Algorithm PRO - Bot de Trading Automático</title>
          <meta name="description" content="Bot de trading automático de divisas con rendimiento promedio del 5% mensual. Invierte seguro y haz rendir tu dinero al máximo." />
          <meta property="og:title" content="The Algorithm PRO - Bot de Trading Automático" />
          <meta property="og:description" content="Bot de trading automático de divisas con rendimiento promedio del 5% mensual. Invierte seguro y haz rendir tu dinero al máximo." />
          <meta property="og:type" content="website" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        </Helmet>
        
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="/planes" element={<Plans />} />
            <Route path="/monitoreo" element={<MarketMonitoring />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contacto" element={<Contact />} />
          </Routes>
        </main>
        
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;