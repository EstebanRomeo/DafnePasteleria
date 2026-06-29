import React from 'react';
import './ComoPedir.css';

export default function ComoPedir() {
  const steps = [
    { icon: '🧁', title: 'Elegí tu producto', desc: 'Explorá el menú y elegí lo que más te gusta. Dulce, salado, saludable o un box mixto.' },
    { icon: '💬', title: 'Escribinos', desc: 'Mandanos un WhatsApp con tu pedido. Daf te responde y coordinamos todos los detalles.' },
    { icon: '✅', title: 'Confirmá', desc: 'Acordamos fecha, seña del 50% y cualquier personalización que necesites.' },
    { icon: '🎀', title: 'Recibilo con amor', desc: 'Tu pedido llega empaquetado con todos los detalles, listo para sorprender.' }
  ];

  return (
    <section class="pedido-bg" id="pedido">
      <div class="section-inner">
        <p class="section-eyebrow">Simple y fácil</p>
        <h2 class="section-title reveal">¿Cómo <em>hacer tu pedido?</em></h2>
        <p class="section-lead reveal">En cuatro pasos recibís algo hecho especialmente para vos.</p>

        <div class="steps-grid">
          {steps.map((step, idx) => (
            <div key={idx} class="step-item reveal">
              <div class="step-num"><span class="step-icon">{step.icon}</span></div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="https://wa.me/543585097972" class="btn-primary">Encargar ahora →</a>
        </div>
      </div>
    </section>
  );
}