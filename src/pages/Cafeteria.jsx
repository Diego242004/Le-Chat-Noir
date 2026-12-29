import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShoppingCart } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import productsData from '../data/products.json';
import ProductCard from '../components/ProductCard';
import CartDrawer from '../components/CartDrawer';
import { useCart } from '../context/CartContext';
import '../styles/cafeteria-original.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const categories = ['Todo', 'Café', 'Fríos', 'Bebidas', 'Comida', 'Postres'];

const navigationItems = [
  { label: 'Historia', href: '#historia' },
  { label: 'Menú', href: '#menu' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Visítanos', href: '#visitanos' },
];

const galleryPhotos = [
  { src: '/gallery/cafe.jpeg', alt: 'Bebida de chocolate con galleta Oreo en Le Chat Noir', title: 'Sabor que acompaña' },
  { src: '/gallery/cafe-3.jpeg', alt: 'Bebida fría cremosa frente al emblema de Le Chat Noir', title: 'Una pausa para ti' },
  { src: '/gallery/local.jpeg', alt: 'Fachada de la cafetería Le Chat Noir', title: 'Nuestro rincón' },
  { src: '/gallery/fresas.jpeg', alt: 'Bebida cremosa con fresas frente al emblema de Le Chat Noir', title: 'Un antojo de la casa' },
  { src: '/gallery/cafeteria.mp4', type: 'video', title: 'Así se vive Le Chat Noir' },
];

export default function Cafeteria() {
  const { totalItems, openCart } = useCart();
  const pageRef = useRef(null);
  const productsRef = useRef(null);
  const galleryRef = useRef(null);
  const [active, setActive] = useState('Todo');
  const [open, setOpen] = useState(false);
  const [catPlayful, setCatPlayful] = useState(false);
  const [selectedSection, setSelectedSection] = useState('');
  const menuToggleRef = useRef(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const products =
    active === 'Todo'
      ? productsData
      : productsData.filter((item) => item.category === active);
  const currentPhoto = galleryPhotos[galleryIndex];

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.7 } })
        .from('.hero-copy > .eyebrow', { opacity: 0, y: 12 })
        .from('.hero-line', { opacity: 0, y: 28, stagger: 0.13 }, '-=0.45')
        .from('.hero-copy .lede, .hero-actions', { opacity: 0, y: 16, stagger: 0.12 }, '-=0.4')
        .from('.hero-art', { opacity: 0, y: 20, duration: 1 }, 0.2);

      const select = gsap.utils.selector(pageRef);
      select('.story-title, .story-copy, .menu-section .section-heading, .gallery-main > h2, .gallery-intro, .visit > div, .contact-intro').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 24,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true },
        });
      });
    });
    return () => motion.revert();
  }, { scope: pageRef });

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.product-card', {
        opacity: 0,
        y: 12,
        duration: 0.3,
        stagger: { each: 0.025, amount: 0.25 },
        ease: 'power2.out',
      });
    });
    ScrollTrigger.refresh();
    return () => motion.revert();
  }, { scope: productsRef, dependencies: [active], revertOnUpdate: true });

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.gallery-media', { opacity: 0.25, scale: 1.025, duration: 0.65, ease: 'power2.out' });
      gsap.from('.gallery-overlay p', { opacity: 0, y: 10, duration: 0.4, delay: 0.1 });
    });
    return () => motion.revert();
  }, { scope: galleryRef, dependencies: [galleryIndex], revertOnUpdate: true });

  function changePhoto(direction) {
    setGalleryIndex((index) => (index + direction + galleryPhotos.length) % galleryPhotos.length);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name');
    const message = form.get('message');
    const text = encodeURIComponent(
      `Hola, quiero reservar una mesa en Le Chat Noir.\n\nNombre: ${name}\nMensaje: ${message || 'Sin mensaje adicional'}`
    );
    window.open(`https://wa.me/522226641913?text=${text}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="cafeteria-original">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Le Chat Noir, inicio">
          <img src="/logo.png" alt="Logo de Le Chat Noir" />
          <span>Le Chat<br /><em>Noir</em></span>
        </a>

        <div className="topbar-actions">
          <nav
            id="main-navigation"
            className={open ? 'open' : ''}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setOpen(false);
                menuToggleRef.current?.focus();
              }
            }}
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={selectedSection === item.href ? 'location' : undefined}
                onClick={() => {
                  setSelectedSection(item.href);
                  setOpen(false);
                }}
              >
                {item.label}
              </a>
            ))}

            {/* Botón píldora para volver al selector de secciones */}
            <Link
              className="nav-pill"
              to="/"
              onClick={() => setOpen(false)}
            >
              <Sparkles className="nav-pill-icon" aria-hidden="true" />
              <span>Eventos y Catering</span>
            </Link>

            <a className="nav-cta" href="#contacto" onClick={() => setOpen(false)}>
              Reservar mesa
            </a>
          </nav>

          {/* Botón del carrito siempre visible */}
          <button
            type="button"
            className="nav-cart"
            onClick={openCart}
            aria-label="Abrir carrito de compras"
          >
            <ShoppingCart size={16} />
            <span>Carrito</span>
            {totalItems > 0 && (
              <span className="nav-cart-badge">{totalItems}</span>
            )}
          </button>

          <button
            ref={menuToggleRef}
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="main-navigation"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main ref={pageRef}>
        <section id="inicio" className="hero">
          <div className="hero-glow" />
          <div className="hero-copy">
            <p className="eyebrow">CAFÉ DE ESPECIALIDAD · HECHO SIN PRISA</p>
            <h1>
              <span className="hero-line">Donde la noche</span>
              <span className="hero-line">sabe a <i>café.</i></span>
            </h1>
            <p className="lede">
              Una pausa cálida, una taza honesta y el pequeño ritual de volver a ti.
            </p>
            <div className="hero-actions">
              <a className="button gold" href="#menu">Explora el menú <span>↘</span></a>
              <a className="text-link" href="#historia">Conoce nuestra historia <span>→</span></a>
            </div>
          </div>

          <div className="hero-art" aria-label="Ilustración decorativa de una taza de café y luna">
            <div className="moon" />
            <button
              type="button"
              className={`cat${catPlayful ? ' playful' : ''}`}
              aria-label="Jugar con el gato"
              aria-pressed={catPlayful}
              onClick={() => setCatPlayful((value) => !value)}
            >
              <span aria-hidden="true">◡</span>
              <span aria-hidden="true">◡</span>
              <b aria-hidden="true">⌣</b>
            </button>
            <div className="cup">
              <div className="steam" aria-hidden="true"><span /><span /><span /></div>
              <div className="coffee" />
              <div className="cup-mark">✦</div>
            </div>
            <div className="saucer" />
          </div>

          <p className="scroll">DESLIZA PARA DESCUBRIR <span>↓</span></p>
        </section>

        <section id="historia" className="story section-wrap">
          <div className="story-number">01</div>
          <div className="story-title">
            <p className="eyebrow">NUESTRA HISTORIA</p>
            <h2>Una casa para<br /><i>buenas historias.</i></h2>
          </div>
          <div className="story-copy">
            <p>
              Le Chat Noir nació de una idea sencilla: hacer del café un momento para quedarse.
              Seleccionamos granos mexicanos, horneamos despacio y dejamos siempre una silla libre para ti.
            </p>
            <a className="text-link" href="#visitanos">Conoce el espacio <span>→</span></a>
          </div>
        </section>

        {/* Menú E-Commerce con Cards y Carrito */}
        <section id="menu" className="menu-section">
          <div className="section-wrap">
            <p className="eyebrow">PREPARADO PARA TI · PEDIDO EN LÍNEA</p>
            <div className="section-heading">
              <h2>Favoritos de<br /><i>la casa.</i></h2>
            </div>

            <div className="filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={active === cat ? 'active' : ''}
                  aria-pressed={active === cat}
                  onClick={() => setActive(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="products-grid" ref={productsRef}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section id="galeria" className="gallery gallery-new">
          <div className="gallery-main">
            <p className="eyebrow">UN RINCÓN PARA QUEDARSE</p>
            <h2>Encuentra tu<br /><i>mesa favorita.</i></h2>
            <p className="gallery-intro">Café, conversación y momentos que se quedan.</p>
            <div className="gallery-counter">
              <span>{String(galleryIndex + 1).padStart(2, '0')}</span> / {String(galleryPhotos.length).padStart(2, '0')}
            </div>
          </div>

          <div className="gallery-carousel" aria-roledescription="carrusel" aria-label="Galería de Le Chat Noir">
            <div className="gallery-image-wrap" ref={galleryRef}>
              {currentPhoto.type === 'video' ? (
                <video
                  className="gallery-media"
                  key={currentPhoto.src}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Video de Le Chat Noir"
                >
                  <source src={currentPhoto.src} type="video/mp4" />
                  Tu navegador no puede reproducir este video.
                </video>
              ) : (
                <img
                  className="gallery-media"
                  key={currentPhoto.src}
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  width="1600"
                  height="1200"
                />
              )}
              <div className="gallery-overlay">
                <p>{currentPhoto.title}</p>
              </div>
            </div>

            <div className="gallery-controls">
              <button type="button" onClick={() => changePhoto(-1)} aria-label="Ver contenido anterior">←</button>
              <div className="gallery-dots" aria-label="Seleccionar contenido">
                {galleryPhotos.map((photo, index) => (
                  <button
                    type="button"
                    key={photo.src}
                    className={index === galleryIndex ? 'active' : ''}
                    onClick={() => setGalleryIndex(index)}
                    aria-label={`Ver ${photo.type === 'video' ? 'video' : 'foto'} ${index + 1}`}
                    aria-current={index === galleryIndex ? 'true' : undefined}
                  />
                ))}
              </div>
              <button type="button" onClick={() => changePhoto(1)} aria-label="Ver contenido siguiente">→</button>
            </div>
          </div>
        </section>

        <section id="visitanos" className="visit section-wrap">
          <div>
            <p className="eyebrow">VEN A VERNOS</p>
            <h2>El café está<br /><i>servido.</i></h2>
          </div>
          <div className="visit-details">
            <div>
              <span>HORARIO</span>
              <p>
                Lun–Vie · 8:00–14:00 y 17:00–21:00<br />
                Sábado · 9:00–14:00 y 17:00–21:00<br />
                Domingo · Cerrado
              </p>
            </div>
            <div>
              <span>ENCUÉNTRANOS</span>
              <p>Col. Pedregal de Guadalupe Hidalgo<br />N° 12514, Privada A, Oriente de la 16 de Sep.</p>
            </div>
            <a
              className="button outline"
              href="https://goo.gl/maps/wBpBBHYBSNmNuJUJ8?g_st=awb"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cómo llegar <span>↗</span>
            </a>
          </div>
        </section>

        <section id="contacto" className="contact">
          <div className="contact-intro">
            <p className="eyebrow">RESERVA TU RINCÓN</p>
            <h2>Nos vemos<br /><i>pronto.</i></h2>
            <p>Completa tus datos y te llevaremos a WhatsApp para confirmar tu mesa al momento.</p>
          </div>
          <form onSubmit={handleSubmit}>
            <label>
              Nombre
              <input required name="name" placeholder="Tu nombre" />
            </label>
            <label>
              Mensaje
              <textarea name="message" placeholder="¿Para cuándo te gustaría reservar?" />
            </label>
            <button className="button gold" type="submit">
              Reservar por WhatsApp <span>↗</span>
            </button>
          </form>
        </section>
      </main>

      <footer>
        <a className="brand" href="#inicio">
          <img src="/logo.png" alt="" />
          <span>Le Chat<br /><em>Noir</em></span>
        </a>
        <p>Hecho con cariño, café y una pizca de misterio.</p>
        <div className="social-links">
          <a
            href="https://www.instagram.com/lechatnoire14?igsi=MXV2c2pva2d4Nmh2NQ=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visita nuestro Instagram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" />
            </svg>
            <span>Instagram</span>
          </a>
          <a
            href="https://www.tiktok.com/@lechatnoire14?_r=1&_t=ZS-996DA1JZMqi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visita nuestro TikTok"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 3v11.1a3.4 3.4 0 1 1-2.6-3.3V8.1A6 6 0 1 0 17 14V8.4c1.2.9 2.6 1.4 4 1.4V6.7c-2.3 0-4.2-1.5-4.8-3.7H14Z" />
            </svg>
            <span>TikTok</span>
          </a>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
