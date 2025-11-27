
import React from 'react';
import { CollegeHeader } from './components/CollegeHeader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { MenuSection } from './components/MenuSection';
import { ContactFooter } from './components/ContactFooter';
import { AiChefWidget } from './components/AiChefWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7fa]">
      <CollegeHeader />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Features />
        <MenuSection />
      </main>
      <ContactFooter />
      <AiChefWidget />
    </div>
  );
};

export default App;
