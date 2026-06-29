import React from 'react';
import './Testimonios.css';

export default function Testimonios() {
  const testimonials = [
    { avatar: 'VR', name: 'Vicky R.', text: 'El box del Día del Padre llegó perfectamente armado y todo riquísimo. Papá lo amó. Los alfajorcitos de maicena son un escándalo.' },
    { avatar: 'MC', name: 'Mari C.', text: 'Encargué una torta personalizada para el cumple de mi hija y quedó hermosa. Muy buen trato, responde rápido y cumple con todo lo acordado.' },
    { avatar: 'LP', name: 'Laura P.', text: 'Los scones de queso son adictivos. Los compro cada semana. Es una pastelería casera de verdad, se nota el amor en cada cosa.' }
  ];

  return (
    <section class="testimonios-bg" id="testimonios">
      <div class="section-inner">
        <p class="section-eyebrow">Clientes</p>
        <h2 class="section-title">Lo que <em>dicen ellos</em></h2>

        <div class="testi-grid">
          {testimonials.map((t, idx) => (
            <div key={idx} class="testi-card reveal">
              <div class="testi-quote">"</div>
              <p class="testi-text">{t.text}</p>
              <div class="testi-author">
                <div class="testi-avatar">{t.avatar}</div>
                <div>
                  <p class="testi-name">{t.name}</p>
                  <p class="testi-stars">★★★★★</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}