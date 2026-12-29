import { useState } from 'react';
import { X, Trash2, Sparkles, Calendar, Users, ArrowUpRight } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function QuoteDrawer() {
  const {
    quoteItems,
    isQuoteOpen,
    closeQuote,
    removeFromQuote,
    clearQuote,
    estimatedTotal,
  } = useQuote();

  const [clientName, setClientName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('');

  if (!isQuoteOpen) return null;

  const handleRequestQuote = (e) => {
    e.preventDefault();
    const serviceList =
      quoteItems.length > 0
        ? quoteItems
            .map(
              (s) =>
                `• ${s.title} (Desde $${s.priceFrom.toLocaleString('es-MX')})`
            )
            .join('\n')
        : '• Asesoría general de eventos y catering';

    const details = [
      `Hola Le Chat Noir Eventos, me gustaría solicitar una cotización:`,
      ``,
      `Nombre: ${clientName || 'No especificado'}`,
      `Fecha tentativa: ${eventDate || 'Por definir'}`,
      `Invitados aprox.: ${guests || 'Por definir'}`,
      ``,
      `Servicios de interés:`,
      serviceList,
      quoteItems.length > 0
        ? `\nEstimado base: Desde $${estimatedTotal.toLocaleString('es-MX')} MXN`
        : '',
    ].join('\n');

    window.open(
      `https://wa.me/522226641913?text=${encodeURIComponent(details)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Resumen de cotización de eventos"
    >
      <div className="absolute inset-0" onClick={closeQuote} />

      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-stone-200 bg-[#FAFAF8] text-stone-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B88A44]/15 text-[#9A7131]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-medium text-stone-900">
                Tu Cotización
              </h2>
              <p className="font-mono text-xs text-stone-500">
                {quoteItems.length}{' '}
                {quoteItems.length === 1 ? 'servicio' : 'servicios'} seleccionados
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeQuote}
            aria-label="Cerrar cotización"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-stone-200 text-stone-500 transition-colors hover:border-stone-400 hover:text-stone-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Contenido */}
        <form
          onSubmit={handleRequestQuote}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
            {/* Servicios seleccionados */}
            <div>
              <h3 className="mb-3 font-mono text-[11px] tracking-widest text-stone-400 uppercase">
                Servicios seleccionados
              </h3>

              {quoteItems.length === 0 ? (
                <div className="rounded-xl border border-dashed border-stone-300 bg-white p-5 text-center">
                  <p className="text-sm font-medium text-stone-700">
                    Aún no agregas servicios
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Selecciona experiencias del catálogo o envíanos tus datos
                    para una propuesta a medida.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {quoteItems.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-stone-900">
                          {service.title}
                        </p>
                        <p className="mt-0.5 text-xs text-stone-500">
                          Desde ${service.priceFrom.toLocaleString('es-MX')} MXN
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromQuote(service.id)}
                        aria-label={`Quitar ${service.title}`}
                        className="cursor-pointer rounded-lg p-1.5 text-stone-400 transition-colors hover:bg-stone-100 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Datos rápidos del evento */}
            <div className="space-y-3.5 border-t border-stone-200 pt-5">
              <h3 className="font-mono text-[11px] tracking-widest text-stone-400 uppercase">
                Detalles de tu evento
              </h3>

              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">
                  Tu nombre
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ej. Sofía Ramírez"
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-[#B88A44]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-stone-600">
                    <Calendar className="h-3.5 w-3.5 text-[#B88A44]" />
                    Fecha
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-[#B88A44]"
                  />
                </div>
                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-stone-600">
                    <Users className="h-3.5 w-3.5 text-[#B88A44]" />
                    Invitados
                  </label>
                  <input
                    type="number"
                    min="10"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder="Ej. 60"
                    className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-[#B88A44]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-stone-200 bg-white px-6 py-5">
            {quoteItems.length > 0 && (
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-xs tracking-wide text-stone-500 uppercase">
                  Estimado inicial
                </span>
                <span className="font-serif text-2xl font-semibold text-stone-900">
                  Desde ${estimatedTotal.toLocaleString('es-MX')}
                  <span className="ml-1 font-sans text-xs font-normal text-stone-400">
                    MXN
                  </span>
                </span>
              </div>
            )}

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-stone-900 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E7538]"
            >
              <span>Solicitar cotización por WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {quoteItems.length > 0 && (
              <button
                type="button"
                onClick={clearQuote}
                className="mt-2.5 w-full cursor-pointer py-1.5 text-xs text-stone-400 transition-colors hover:text-stone-700"
              >
                Limpiar selección
              </button>
            )}
          </div>
        </form>
      </aside>
    </div>
  );
}
