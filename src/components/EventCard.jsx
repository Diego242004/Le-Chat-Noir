import { Check, Plus, Users, Sparkles } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function EventCard({ service }) {
  const { toggleQuoteItem, isInQuote } = useQuote();
  const selected = isInQuote(service.id);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        selected
          ? 'border-[#B88A44] shadow-[0_14px_40px_-15px_rgba(184,138,68,0.28)]'
          : 'border-stone-200/90 hover:border-[#C59B5F]/60 hover:shadow-[0_14px_36px_-18px_rgba(28,25,23,0.12)]'
      }`}
    >
      {/* Fotografía del servicio */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/gallery/local.jpeg';
          }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/50 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 rounded-full border border-white/30 bg-white/90 px-3 py-1 font-mono text-[11px] tracking-widest text-stone-800 uppercase backdrop-blur-sm">
          {service.category}
        </span>
        {service.minGuests && (
          <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-stone-900/75 px-3 py-1 text-xs text-stone-100 backdrop-blur-sm">
            <Users className="h-3.5 w-3.5 text-[#D8B273]" />
            {service.minGuests}
          </span>
        )}
      </div>

      {/* Contenido editorial */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl font-medium tracking-tight text-stone-900">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
          {service.description}
        </p>

        {/* Highlights incluidos */}
        {service.includes?.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-stone-100 pt-4 text-xs text-stone-600">
            {service.includes.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B88A44]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Precio Desde $X + CTA Cotización */}
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-stone-100 pt-5">
          <div>
            <span className="block font-mono text-[10px] tracking-widest text-stone-400 uppercase">
              Inversión estimada
            </span>
            <p className="mt-0.5 text-lg font-semibold text-stone-900">
              <span className="mr-1 text-xs font-normal text-stone-500">
                Desde
              </span>
              ${service.priceFrom.toLocaleString('es-MX')}
              <span className="ml-1 text-xs font-normal text-stone-400">
                MXN
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleQuoteItem(service)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 ${
              selected
                ? 'border border-[#B88A44] bg-[#B88A44]/10 text-[#8F682D] hover:bg-[#B88A44]/15'
                : 'bg-stone-900 text-stone-50 hover:bg-[#A67C3D] active:scale-[0.98]'
            }`}
          >
            {selected ? (
              <>
                <Check className="h-4 w-4" />
                <span>En Cotización</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>Agregar a Cotización</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
