import React from 'react';
import './Historia.css';

export default function Historia() {
  const timelineItems = [
    { emoji: '🌱', title: 'La peque Daf', desc: 'Todo comenzó con tortitas de barro y el amor por crear con las manos.' },
    { emoji: '💛', title: 'La pasión que creció', desc: 'Años de cocina casera, recetas probadas y amor en cada preparación.' },
    { emoji: '✨', title: 'Dafne Pastelería nace', desc: 'En 2025 abre sus puertas: dulce, salado y saludable, siempre artesanal.' }
  ];

  return (
    <section class="historia-bg" id="historia">
      <div class="section-inner">
        <div class="historia-grid">
          <div class="historia-img-wrap reveal">
            <div class="historia-img-ph">
              <span class="ph-icon">🌸</span>
              <p>Foto de Daf<br />en la cocina</p>
            </div>
            <div class="historia-pill">
              2025
              <span>el inicio</span>
            </div>
          </div>
          <div class="historia-content">
            <p class="section-eyebrow" style={{ textAlign: 'left' }}>Nuestra historia</p>
            <h2>De las <em>tortitas de barro</em> a tu mesa</h2>
            <p>Desde muy chica, Daf disfrutaba crear cosas con sus propias manos. La peque Daf y sus tortitas de barro pueden ser el inicio de todo — ese amor por hacer algo especial para los demás.</p>
            <p>Así nace Dafne Pastelería: un espacio donde compartir y elaborar productos con dedicación, amor y muchas ganas de crecer. Un emprendimiento que nace de algo que la acompaña desde siempre: el amor por la cocina.</p>
            <p>La idea es simple y poderosa: que cada persona que pruebe algo de Dafne disfrute una experiencia especial.</p>

            <div class="timeline">
              {timelineItems.map((item, index) => (
                <div key={index} class="timeline-item reveal">
                  <div class="timeline-dot">{item.emoji}</div>
                  <div class="timeline-text">
                    <strong>{item.title}</strong>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}