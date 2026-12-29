import { Link, Outlet } from 'react-router-dom';
import { FileText, Coffee, ArrowLeft } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';
import QuoteDrawer from '../components/QuoteDrawer';

export default function EventosLayout() {
  const { totalServices, openQuote } = useQuote();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF8] text-stone-900 selection:bg-[#C59B5F]/30 selection:text-stone-950">
      {/* Navbar Eventos (Neutros, Blanco, Grises Claros y Dorado/Cobrizo) */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAFAF8]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo Le Chat Noir Eventos */}
          <Link to="/" className="group flex items-center gap-3">
            <img
              src="/logo-eventos.png"
              alt="Logo Le Chat Noir Eventos y Catering"
              className="h-12 w-12 rounded-full object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block font-serif text-lg font-medium tracking-tight text-stone-900">
                Le Chat Noir
              </span>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-[#9E7538] uppercase">
                Eventos & Catering
              </span>
            </div>
          </Link>

          {/* Navegación + Botón Cotizar */}
          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              to="/"
              className="hidden items-center gap-1.5 text-xs font-medium text-stone-500 transition-colors hover:text-stone-900 sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Inicio
            </Link>

            <Link
              to="/cafeteria"
              className="hidden items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:border-stone-400 hover:text-stone-900 md:inline-flex"
            >
              <Coffee className="h-3.5 w-3.5 text-[#B88A44]" />
              Ir a Cafetería
            </Link>

            <button
              type="button"
              onClick={openQuote}
              className="relative flex cursor-pointer items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-xs font-semibold tracking-wide text-stone-50 transition-all hover:bg-[#9E7538]"
            >
              <FileText className="h-3.5 w-3.5 text-[#E5C792]" />
              <span>Cotizar</span>
              {totalServices > 0 && (
                <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C59B5F] px-1.5 font-mono text-[11px] font-bold text-stone-950">
                  {totalServices}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer Eventos */}
      <footer className="border-t border-stone-200 bg-stone-100/70 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/logo-eventos.png"
              alt="Logo Le Chat Noir Eventos y Catering"
              className="h-9 w-9 rounded-full object-contain"
            />
            <p className="text-xs text-stone-500">
              Le Chat Noir Eventos & Catering · Experiencias a medida en Puebla
            </p>
          </div>
          <Link
            to="/cafeteria"
            className="text-xs font-medium text-[#9E7538] transition-colors hover:text-stone-900"
          >
            ¿Antojo hoy? Visita nuestra Cafetería en línea →
          </Link>
        </div>
      </footer>

      <QuoteDrawer />
    </div>
  );
}
