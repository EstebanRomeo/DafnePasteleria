import React from 'react';
import './Galeria.css';

export default function Galeria() {
  const items = ['🎁', '🧁', '🥐', '🎂', '🌸', '🍪'];

  return (
    <section class="galeria-bg" id="galeria">
      <div class="section-inner">
        <p class="section-eyebrow">El feed</p>
        <h2 class="section-title reveal">Cada foto, <em>un mimo</em></h2>
        <p class="section-lead reveal">Seguinos en Instagram para ver los últimos productos, el proceso y las novedades.</p>

        <div class="masonry reveal">
          {items.map((emoji, idx) => (
            <div key={idx} class="masonry-item">
              <div class="masonry-item-ph">{emoji}</div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <a href="https://www.instagram.com/dafne.pasteleria/" target="_blank" rel="noreferrer" class="btn-secondary">Ver Instagram →</a>
        </div>
      </div>
    </section>
  );
}