import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PizzeriaProvider, usePizzeria } from "./context/PizzeriaContext";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { MenuSection } from "./components/MenuSection";
import { InfoSection } from "./components/InfoSection";
import { ContattiSection } from "./components/ContattiSection";
import { Footer } from "./components/Footer";

// Pagina principale - One Page
const HomePage = () => {
  return (
    <div className="pizzeria-container">
      <Header />
      <main>
        <HeroSection />
        <MenuSection />
        <InfoSection />
        <ContattiSection />
      </main>
      <Footer />
    </div>
  );
};

// Pagina Privacy
const PrivacyPage = () => {
  const { config } = usePizzeria();
  
  return (
    <div className="pizzeria-container">
      <Header />
      <main style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '60vh' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1.5rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}>Privacy Policy</h1>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            Questa pagina contiene la Privacy Policy della {config.nome}. 
            I dati personali raccolti vengono trattati nel rispetto del GDPR e della normativa italiana vigente.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

// Pagina Cookie
const CookiePage = () => {
  const { config } = usePizzeria();
  
  return (
    <div className="pizzeria-container">
      <Header />
      <main style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '60vh' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1.5rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}>Cookie Policy</h1>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            Questa pagina contiene la Cookie Policy della {config.nome}.
            Il sito utilizza cookie tecnici per garantire il corretto funzionamento.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <PizzeriaProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/cookie" element={<CookiePage />} />
          </Routes>
        </BrowserRouter>
      </PizzeriaProvider>
    </div>
  );
}

export default App;
