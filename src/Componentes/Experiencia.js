import React from 'react';
import './Experiencia.css';

export default function Experiencia() {
  const cards = [
    { icon: '🤲', title: 'Hecho a mano', desc: 'Cada producto se prepara desde cero, sin atajos. Lo que ponemos en la mesa es lo mismo que haríamos para la familia.' },
    { icon: '🎀', title: 'Empaque artesanal', desc: 'La cinta de tela cuadrillé, la caja con moño, el sticker redondo. Cada detalle del packaging está pensado para que llegues con algo especial.' },
    { icon: '💌', title: 'Tarjetita personal', desc: 'Cada pedido lleva una tarjetita con mensaje. Porque los detalles son los que hacen que algo se sienta hecho especialmente para vos.' },
    { icon: '💬', title: 'Trato cercano', desc: 'Hablás directo con Daf. Sin formularios ni esperas. Un emprendimiento de persona a persona, con la calidez de siempre.' }
  ];

  return (
    <section class="experiencia-bg" id="experiencia">
      <div class="section-inner">
        <p class="section-eyebrow">La diferencia</p>
        <h2 class="section-title">La <em>experiencia Dafne</em></h2>
        <p class="section-lead">No es solo lo que se come. Es todo lo que rodea el momento en que llegás con ese box a la mesa de alguien que querés.</p>

        <div class="exp-grid">
          {cards.map((card, i) => (
            <div key={i} class="exp-card reveal">
              <div class="exp-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}