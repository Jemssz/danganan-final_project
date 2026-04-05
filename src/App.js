import React from 'react';
import './index.css';

import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-brandBlack text-white font-sans min-h-screen">
      <header className="text-center py-8 bg-brandRed">
        <h1 className="text-4xl font-bold">My Portfolio</h1>
      </header>
      <main className="max-w-4xl mx-auto p-6 space-y-10">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;