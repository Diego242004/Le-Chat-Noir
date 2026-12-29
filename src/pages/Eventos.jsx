import { Sparkles, ArrowRight } from 'lucide-react';
import eventsData from '../data/events.json';
import EventCard from '../components/EventCard';
import TapasCarousel from '../components/TapasCarousel';
import { useQuote } from '../context/QuoteContext';

export default function Eventos() {
  const { openQuote, totalServices } = useQuote();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero editorial */}
      <section className="mb-12 border-b border-stone-200 pb-12">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#9E7538] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Curaduría para eventos sociales y corporativos
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            Momentos memorables,{' '}
            <span className="text-[#A67C3D] italic">servidos con arte.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-stone-600">
            Conoce nuestra propuesta de tapas gourmet para bodas, cócteles y
            celebraciones privadas. Agrégala a tu cotización y te enviaremos una
            propuesta personalizada a la medida de tus invitados.
          </p>
        </div>
      </section>

      {/* Sección destacada: Carrusel de Tapas */}
      <TapasCarousel />

      {/* Card del servicio de Tapas */}
      <section className="mb-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#9E7538] uppercase">
              Servicio disponible
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-stone-900 sm:text-3xl">
              Cotiza para tu evento
            </h2>
          </div>

          {totalServices > 0 && (
            <button
              type="button"
              onClick={openQuote}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B88A44] bg-[#B88A44]/10 px-4 py-2 text-xs font-semibold text-[#8F682D] transition-colors hover:bg-[#B88A44]/20"
            >
              <span>Ver mi cotización ({totalServices})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {eventsData.map((service) => (
            <EventCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Banner inferior de contacto personalizado */}
      <section className="mt-16 rounded-3xl border border-stone-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#9E7538] uppercase">
              Propuesta a la medida
            </span>
            <h2 className="mt-2 font-serif text-3xl font-medium text-stone-900">
              ¿Tienes una idea especial para tu evento?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Personalizamos la selección de tapas, presentación y horarios de
              servicio según tu celebración. Cuéntanos tu fecha y número de
              invitados.
            </p>
          </div>
          <button
            type="button"
            onClick={openQuote}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-stone-900 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#9E7538]"
          >
            <span>Solicitar cotización</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
