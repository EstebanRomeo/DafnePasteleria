import React, { useState } from 'react';
import './Faq.css';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { q: '¿Con cuánto tiempo de anticipación hay que encargar?', a: 'Lo ideal es encargar con al menos 48–72 horas de anticipación para asegurar disponibilidad. Para pedidos especiales como tortas personalizadas o boxes grandes, se recomienda una semana.' },
    { q: '¿Cómo son las formas de pago?', a: 'Se trabaja con seña del 50% al confirmar el pedido y el saldo restante al retirar o recibir. Los métodos de pago disponibles se coordinan por WhatsApp.' },
    { q: '¿Se pueden personalizar los productos?', a: '¡Sí! Muchos de los productos admiten personalizaciones: sabores, rellenos, mensajes en tarjetitas, colores de cinta en el packaging. Consultá por WhatsApp qué es posible en cada caso.' },
    { q: '¿Hacen entregas a domicilio?', a: 'Los pedidos se pueden retirar en Río Cuarto, Córdoba. Las opciones de envío o delivery se coordinan caso a caso. Consultá por WhatsApp para más info.' },
    { q: '¿Tienen opciones sin azúcar o sin gluten?', a: 'Sí, hay opciones saludables, integrales y sin azúcar disponibles. La oferta puede variar según la semana. Consultá disponibilidad directamente por WhatsApp.' }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section class="faq-bg" id="faq">
      <div class="section-inner">
        <p class="section-eyebrow">Preguntas</p>
        <h2 class="section-title">Preguntas <em>frecuentes</em></h2>

        <div class="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} class={`faq-item ${openIndex === index ? 'open' : ''}`}>
              <button class="faq-q" onClick={() => toggleFaq(index)}>
                {faq.q}
                <span class="arrow">{openIndex === index ? '×' : '+'}</span>
              </button>
              <div 
                class="faq-a" 
                style={{ 
                  maxHeight: openIndex === index ? '200px' : '0',
                  paddingBottom: openIndex === index ? '1.25rem' : '0' 
                }}
              >
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}