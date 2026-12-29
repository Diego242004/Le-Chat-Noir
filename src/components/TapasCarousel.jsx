import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Maximize2,
  X,
  Sparkles,
  Check,
  Plus,
} from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

const TAPAS_PHOTOS = Array.from({ length: 20 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `tapa-${num}`,
    src: `/eventos/tapas/tapa-${num}.jpg`,
    alt: `Tapa gourmet Le Chat Noir #${i + 1}`,
  };
});

const TAPAS_SERVICE = {
  id: 'evento-mesa-tapas',
  category: 'Tapas y Canapés',
  title: 'Barra de Tapas & Canapés de Autor',
  description:
    'Selección artesanal de tapas gourmet preparadas al momento con ingredientes frescos, presentación de alta cocina y montaje elegante.',
  priceFrom: 4200,
  minGuests: 'Desde 30 invitados',
  includes: [
    'Variedad de tapas saladas y gourmet de autor',
    'Montaje en madera, cerámica y bases elevadas',
    'Servicio y reposición durante el evento',
  ],
  image: '/eventos/tapas/tapa-01.jpg',
};

export default function TapasCarousel() {
  const { toggleQuoteItem, isInQuote } = useQuote();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const selected = isInQuote(TAPAS_SERVICE.id);
  const current = TAPAS_PHOTOS[currentIndex];
  const progressPercent = ((currentIndex + 1) / TAPAS_PHOTOS.length) * 100;

  const goPrev = () =>
    setCurrentIndex(
      (prev) => (prev - 1 + TAPAS_PHOTOS.length) % TAPAS_PHOTOS.length
    );

  const goNext = () =>
    setCurrentIndex((prev) => (prev + 1) % TAPAS_PHOTOS.length);

  // Auto-play suave (se pausa al pasar el cursor o abrir pantalla completa)
  useEffect(() => {
    if (!isPlaying || isHovered || lightboxOpen) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TAPAS_PHOTOS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, lightboxOpen]);

  // Navegación con teclado en lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  return (
    <section id="tapas" className="mb-16">
      <div className="overflow-hidden rounded-[2rem] border border-stone-200/90 bg-white shadow-[0_24px_70px_-30px_rgba(28,25,23,0.16)]">
        {/* Cabecera editorial limpia */}
        <div className="flex flex-col justify-between gap-6 px-6 pt-8 pb-6 sm:px-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#9E7538] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Galería Real · Especialidad de la Casa
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl">
              Sección de{' '}
              <span className="text-[#A67C3D] italic">Tapas Gourmet.</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
              Descubre nuestras creaciones reales de catering salado: bocados
              equilibrados, presentación impecable y sabores diseñados para
              sorprender a tus invitados en cócteles, bodas y eventos ejecutivos.
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleQuoteItem(TAPAS_SERVICE)}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wide transition-all ${
              selected
                ? 'border border-[#B88A44] bg-[#B88A44]/12 text-[#8F682D]'
                : 'bg-stone-900 text-stone-50 hover:bg-[#9E7538]'
            }`}
          >
            {selected ? (
              <>
                <Check className="h-4 w-4" />
                <span>Tapas en tu cotización</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>Cotizar Barra de Tapas</span>
              </>
            )}
          </button>
        </div>

        {/* Marco estilizado del carrusel (sin barra inferior ni precio) */}
        <div className="px-4 pb-6 sm:px-8 sm:pb-8">
          <div
            className="group relative overflow-hidden rounded-3xl border border-stone-200/80 bg-[#F4F0E8]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative h-[360px] w-full overflow-hidden sm:h-[480px] lg:h-[560px]">
              {/* Fondo atmosférico suave */}
              <img
                src={current.src}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-3xl transition-all duration-700"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-stone-950/15 via-transparent to-stone-950/55" />

              {/* Fotografía principal */}
              <img
                key={current.id}
                src={current.src}
                alt={current.alt}
                onClick={() => setLightboxOpen(true)}
                className="relative z-10 h-full w-full cursor-zoom-in object-contain p-3 transition-transform duration-700 ease-out sm:p-5"
              />

              {/* Controles superiores flotantes (cristal esmerilado) */}
              <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pausar carrusel' : 'Reproducir carrusel'}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/80 text-stone-800 shadow-sm backdrop-blur-md transition-all hover:bg-stone-900 hover:text-white"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Ver imagen en pantalla completa"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/80 text-stone-800 shadow-sm backdrop-blur-md transition-all hover:bg-stone-900 hover:text-white"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Flechas laterales elegantes */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto anterior de tapas"
                className="absolute top-1/2 left-4 z-30 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/45 bg-white/85 text-stone-900 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#B88A44] hover:bg-[#B88A44] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Siguiente foto de tapas"
                className="absolute top-1/2 right-4 z-30 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/45 bg-white/85 text-stone-900 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#B88A44] hover:bg-[#B88A44] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Pie editorial minimalista sobre la foto */}
              <div className="pointer-events-none absolute right-6 bottom-5 left-6 z-30 flex items-end justify-between">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#F1D5A2] uppercase drop-shadow-sm">
                    Le Chat Noir · Catering de Tapas
                  </span>
                  <p className="mt-0.5 font-serif text-xl text-white drop-shadow-sm sm:text-2xl">
                    Alta presentación para tu evento
                  </p>
                </div>
              </div>
            </div>

            {/* Línea de progreso dorada ultra sutil */}
            <div className="h-1 w-full bg-stone-200/80">
              <div
                className="h-full bg-gradient-to-r from-[#B88A44] to-[#DFBD7E] transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox pantalla completa */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada de tapas"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Cerrar vista ampliada"
            className="absolute top-5 right-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-stone-950"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Anterior"
            className="absolute top-1/2 left-4 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#C59B5F] hover:text-stone-950 sm:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
          />

          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente"
            className="absolute top-1/2 right-4 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#C59B5F] hover:text-stone-950 sm:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
