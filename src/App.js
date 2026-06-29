import React from 'react';
import './App.css'; // Asegúrate de importar los estilos globales aquí

import Navbar from './Componentes/Navbar';
import Hero from './Componentes/Hero';
import Historia from './Componentes/Historia';
import Productos from './Componentes/Productos';
import Experiencia from './Componentes/Experiencia';
import Galeria from './Componentes/Galeria';
import Testimonios from './Componentes/Testimonios';
import ComoPedir from './Componentes/ComoPedir';
import Faq from './Componentes/Faq';
import Footer from './Componentes/Footer';
import WhatsAppFab from './Componentes/WhatsAppFab';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Historia />
      <Productos />
      <Experiencia />
      <Galeria />
      <Testimonios />
      <ComoPedir />
      <Faq />
      <WhatsAppFab />
      <Footer />
    </>
  );
}

export default App;