import React, { useState } from 'react';
import './Productos.css';
import boxPadre from "../Componentes/img/boxPadre.jpeg"
import alfajor1 from "../Componentes/img/alfajor1.jpeg"
import marquise from "../Componentes/img/marquise.jpeg"
import chocotorta from "../Componentes/img/chocotorta.jpeg"
import durazno from "../Componentes/img/durazno.jpeg"
import oreo from "../Componentes/img/oreo.jpeg"
import pastaflora from "../Componentes/img/pastaflora.jpeg"
import pavlova from "../Componentes/img/pavlova.jpeg"
import picada from "../Componentes/img/picada.jpeg"



const PRODUCTOS_DATA = [
  {
    id: 1,
    cat: 'box',
    featured: 'Especial Día del Padre',
    img: boxPadre,
    tag: 'Box regalo',
    name: 'Box Mixto Especial',
    desc: 'Una combinación de sabores caseros dulces y salados para sorprender a alguien especial. Incluye mini chocotorta, alfajorcitos, scones de queso, sandwichitos y mucho más.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20un%20Box%20Mixto%20Especial%20🎁'
  },
  {
    id: 2,
    cat: 'dulce',
    img: alfajor1,
    tag: 'Dulce · Clásico',
    name: 'Alfajores Artesanales',
    desc: 'Alfajorcitos de maicena con dulce de leche casero, y de choco bañados en chocolate. Pequeños en tamaño, enormes en sabor.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20alfajores%20🧁'
  },
  {
    id: 3,
    cat: 'dulce',
    img: marquise,
    tag: 'Dulce · Tortas',
    name: 'Marquise',
    desc: 'Tortas hechas a pedido para cumpleaños, reuniones y fechas especiales. Cada torta es única, igual que la persona a quien va dedicada.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20una%20torta%20personalizada%20🎂'
  },
  {
    id: 4,
    cat: 'salado',
    img: '🥐',
    tag: 'Salado · Desayuno',
    name: 'Scones de Queso',
    desc: 'Recién salidos del horno, esponjosos y llenos de queso. Perfectos para el desayuno o para acompañar en cualquier momento del día.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20scones%20🥐'
  },
  {
    id: 5,
    cat: 'salado',
    img: picada,
    tag: 'Salado · Snack',
    name: 'Sandwichitos Caseros',
    desc: 'Sandwichitos de jamón y queso, preparados con el mismo cariño de siempre. Ideales para eventos, reuniones o desayunos compartidos.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20sandwichitos%20🥪'
  },
  {
    id: 6,
    cat: 'saludable',
    img: '🌿',
    tag: 'Saludable · Sin azúcar',
    name: 'Opciones Saludables',
    desc: 'Porque el cuidado también merece sabor. Opciones integrales, sin azúcar y snacks nutritivos. Consultá disponibilidad y personalizaciones.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20consultar%20las%20opciones%20saludables%20🌿',
    ctaText: 'Consultar →'
  },
   {
    id: 7,
    cat: 'dulce',
    img: chocotorta,
    tag: 'Dulce · Tortas',
    name: 'Chocotorta',
    desc: 'Tortas hechas a pedido para cumpleaños, reuniones y fechas especiales. Cada torta es única, igual que la persona a quien va dedicada.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20una%20torta%20personalizada%20🎂'
  },
   {
    id: 8,
    cat: 'dulce',
    img: durazno,
    tag: 'Dulce · Tortas',
    name: 'Torta Durazno',
    desc: 'Tortas hechas a pedido para cumpleaños, reuniones y fechas especiales. Cada torta es única, igual que la persona a quien va dedicada.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20una%20torta%20personalizada%20🎂'
  },
   {
    id: 9,
    cat: 'dulce',
    img: oreo,
    tag: 'Dulce · Tortas',
    name: 'Torta Oreo',
    desc: 'Tortas hechas a pedido para cumpleaños, reuniones y fechas especiales. Cada torta es única, igual que la persona a quien va dedicada.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20una%20torta%20personalizada%20🎂'
  },
   {
    id: 10,
    cat: 'dulce',
    img: pastaflora,
    tag: 'Dulce · Tortas',
    name: 'Pastaflora',
    desc: 'Tortas hechas a pedido para cumpleaños, reuniones y fechas especiales. Cada torta es única, igual que la persona a quien va dedicada.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20una%20torta%20personalizada%20🎂'
  },
     {
    id: 11,
    cat: 'dulce',
    img: pavlova,
    tag: 'Dulce · Tortas',
    name: 'Pavlova',
    desc: 'Tortas hechas a pedido para cumpleaños, reuniones y fechas especiales. Cada torta es única, igual que la persona a quien va dedicada.',
    link: 'https://wa.me/543585097972?text=Hola%20Daf!%20Quiero%20encargar%20una%20torta%20personalizada%20🎂'
  }
];

export default function Productos() {
  const [activeCat, setActiveCat] = useState('all');

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'dulce', label: '🧁 Dulces' },
    { id: 'salado', label: '🥐 Salados' },
    { id: 'saludable', label: '🌿 Saludables' },
    { id: 'box', label: '🎁 Boxes' }
  ];

  const filteredProductos = activeCat === 'all' 
    ? PRODUCTOS_DATA 
    : PRODUCTOS_DATA.filter(prod => prod.cat === activeCat);

  return (
    <section class="productos-bg" id="productos">
      <div class="section-inner">
        <p class="section-eyebrow">El menú</p>
        <h2 class="section-title">Para <em>todos los gustos</em></h2>
        <p class="section-lead">Dulce o salado, especial o de todos los días, con o sin azúcar. Cada producto está preparado con el mismo cariño.</p>

        <div class="cat-tabs">
          {categories.map(cat => (
            <button 
              key={cat.id}
              class={`cat-tab ${activeCat === cat.id ? 'active' : ''}`} 
              onClick={() => setActiveCat(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div class="productos-grid" id="productos-grid">
          {filteredProductos.map(prod => (
            <div key={prod.id} class="product-card reveal" data-cat={prod.cat}>
              {prod.featured && <span class="badge-featured">{prod.featured}</span>}
              <div className="product-img-wrap">
  <img src={prod.img} alt={prod.name} className="product-img" />
</div>
              <div class="product-body">
                <p class="product-tag">{prod.tag}</p>
                <h3 class="product-name">{prod.name}</h3>
                <p class="product-desc">{prod.desc}</p>
                <a href={prod.link} class="product-cta">
                  {prod.ctaText || 'Encargar →'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}