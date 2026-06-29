import React, { useState, useEffect } from 'react';
import './Navbar.css'; // Mueve los estilos específicos del NAV aquí si usas CSS individual

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
      <div className="nav-logo">
        dafne
        <span>Pastelería</span>
      </div>
      <div className="nav-links">
        <a href="#historia">Nuestra historia</a>
        <a href="#productos">Productos</a>
        <a href="#experiencia">Experiencia</a>
        <a href="#faq">FAQ</a>
        <a href="https://wa.me/543585097972" className="btn-nav">Encargar 💙</a>
      </div>
    </nav>
  );
}