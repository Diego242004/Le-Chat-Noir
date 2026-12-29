import { Link } from 'react-router-dom';
import { Coffee, Sparkles, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden lg:grid lg:grid-cols-2">
      {/* Insignia central de marca */}
      <div className="pointer-events-none z-20 flex items-center justify-center bg-[#09090B] py-5 lg:fixed lg:top-8 lg:left-1/2 lg:-translate-x-1/2 lg:bg-transparent lg:py-0">
        <div className="flex items-center gap-3 rounded-full border border-neutral-800 bg-neutral-950/90 px-5 py-2.5 shadow-xl backdrop-blur-md">
          <img
            src="/logo.png"
            alt="Logo Le Chat Noir"
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="font-serif text-base tracking-wide text-white">
            Le Chat <em className="text-teal-400 not-italic">Noir</em>
          </span>
        </div>
      </div>

      {/* PANEL IZQUIERDO: CAFETERÍA (Negro, Blanco, Turquesa) */}
      <section className="group relative flex min-h-[50vh] flex-col justify-between bg-[#09090B] px-8 py-14 text-white transition-all duration-500 sm:px-14 lg:min-h-screen lg:px-16 lg:py-24">
        {/* Fondo sutil */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/gallery/cafe.jpeg"
            alt=""
            className="h-full w-full object-cover opacity-20 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/80 to-[#09090B]/70" />
          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-teal-500/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="relative z-10 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-teal-400 uppercase lg:pt-8">
          <Coffee className="h-4 w-4" />
          <span>01 · E-Commerce & Menú</span>
        </div>

        <div className="relative z-10 my-10 max-w-md lg:my-0">
          <img
            src="/logo.png"
            alt="Logo Le Chat Noir Cafetería"
            className="mb-6 h-16 w-16 rounded-full border border-teal-400/30 object-cover shadow-lg sm:h-20 sm:w-20"
          />
          <h1 className="font-serif text-4xl leading-[1.05] font-medium tracking-tight text-white sm:text-5xl xl:text-6xl">
            Café de especialidad{' '}
            <span className="text-teal-400 italic">para hoy.</span>
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-neutral-400 sm:text-base">
            Explora nuestra carta de espressos, frappés signature, panadería
            artesanal y postres hechos al momento. Arma tu pedido en segundos.
          </p>

          <Link
            to="/cafeteria"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-teal-400 px-7 py-4 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:bg-teal-300 hover:shadow-[0_10px_30px_-8px_rgba(45,212,191,0.5)]"
          >
            <span>Ir a Cafetería</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="relative z-10 flex items-center gap-6 font-mono text-[11px] text-neutral-500">
          <span>Lun–Dom · Puebla</span>
          <span>•</span>
          <span>Pedido en línea</span>
        </div>
      </section>

      {/* PANEL DERECHO: EVENTOS Y CATERING (Neutros, Blanco, Dorado/Cobrizo) */}
      <section className="group relative flex min-h-[50vh] flex-col justify-between bg-[#F7F5F0] px-8 py-14 text-stone-900 transition-all duration-500 sm:px-14 lg:min-h-screen lg:px-16 lg:py-24">
        {/* Fondo sutil */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/gallery/fresas.jpeg"
            alt=""
            className="h-full w-full object-cover opacity-15 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F7F5F0] via-[#F7F5F0]/85 to-[#F7F5F0]/75" />
          <div className="absolute -right-32 -bottom-32 h-80 w-80 rounded-full bg-[#C59B5F]/20 blur-3xl" />
        </div>

        <div className="relative z-10 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#9E7538] uppercase lg:justify-end lg:pt-8">
          <Sparkles className="h-4 w-4" />
          <span>02 · Cotizador de Experiencias</span>
        </div>

        <div className="relative z-10 my-10 max-w-md lg:my-0 lg:ml-auto lg:text-right">
          <img
            src="/logo-eventos.png"
            alt="Logo Le Chat Noir Eventos y Catering"
            className="mb-6 h-20 w-20 rounded-full object-contain drop-shadow-md sm:h-24 sm:w-24 lg:ml-auto"
          />
          <h2 className="font-serif text-4xl leading-[1.05] font-medium tracking-tight text-stone-900 sm:text-5xl xl:text-6xl">
            Eventos &{' '}
            <span className="text-[#A67C3D] italic">Catering.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-stone-600 sm:text-base">
            Llevamos la esencia de Le Chat Noir a tu boda, evento corporativo o
            celebración privada con barras de café, mesas de postres y brunch a
            medida.
          </p>

          <Link
            to="/eventos"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-stone-900 px-7 py-4 text-sm font-semibold text-stone-50 transition-all duration-300 hover:bg-[#9E7538] hover:shadow-[0_10px_30px_-8px_rgba(158,117,56,0.45)]"
          >
            <span>Eventos y Catering</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="relative z-10 flex items-center gap-6 font-mono text-[11px] text-stone-500 lg:justify-end">
          <span>Bodas & Corporativos</span>
          <span>•</span>
          <span>Cotización a medida</span>
        </div>
      </section>
    </div>
  );
}
