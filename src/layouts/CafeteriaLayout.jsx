import { Link, Outlet } from 'react-router-dom';
import { ShoppingCart, Sparkles, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartDrawer from '../components/CartDrawer';

export default function CafeteriaLayout() {
  const { totalItems, openCart } = useCart();

  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-white selection:bg-teal-400 selection:text-neutral-950">
      {/* Navbar Cafetería (Negro, Blanco, Turquesa) */}
      <header className="sticky top-0 z-40 border-b border-neutral-800/80 bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo Le Chat Noir */}
          <Link to="/" className="group flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Logo Le Chat Noir"
              className="h-10 w-10 rounded-full border border-teal-400/40 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block font-serif text-lg font-medium tracking-tight text-white">
                Le Chat Noir
              </span>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-teal-400 uppercase">
                Cafetería · Tienda
              </span>
            </div>
          </Link>

          {/* Navegación + Carrito */}
          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              to="/"
              className="hidden items-center gap-1.5 text-xs font-medium text-neutral-400 transition-colors hover:text-white sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Inicio
            </Link>

            <Link
              to="/eventos"
              className="hidden items-center gap-1.5 rounded-full border border-neutral-800 px-3.5 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-teal-400/50 hover:text-teal-300 md:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-teal-400" />
              Eventos y Catering
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="Abrir carrito de compras"
              className="relative flex cursor-pointer items-center gap-2.5 rounded-full border border-teal-400/40 bg-teal-400/10 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-teal-400 hover:text-neutral-950"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Carrito</span>
              {totalItems > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-400 px-1.5 font-mono text-[11px] font-bold text-neutral-950">
                  {totalItems}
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

      {/* Footer Cafetería */}
      <footer className="border-t border-neutral-900 bg-black py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt=""
              className="h-8 w-8 rounded-full object-cover opacity-80"
            />
            <p className="text-xs text-neutral-500">
              Le Chat Noir Cafetería · Col. Pedregal de Guadalupe Hidalgo N°
              12514
            </p>
          </div>
          <Link
            to="/eventos"
            className="text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
          >
            ¿Planeas un evento? Conoce nuestro Catering →
          </Link>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
