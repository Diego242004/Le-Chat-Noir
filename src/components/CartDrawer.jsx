import { X, Trash2, Plus, Minus, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  if (!isCartOpen) return null;

  const handleCheckoutWhatsApp = () => {
    const lines = items.map(
      (item) =>
        `• ${item.quantity}x ${item.name} — $${(item.price * item.quantity).toLocaleString('es-MX')}`
    );
    const message = encodeURIComponent(
      `Hola Le Chat Noir, quiero realizar el siguiente pedido:\n\n${lines.join('\n')}\n\nTotal: $${totalPrice.toLocaleString('es-MX')} MXN`
    );
    window.open(
      `https://wa.me/522226641913?text=${message}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#151513]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
    >
      <div className="absolute inset-0" onClick={closeCart} />

      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-[#d7cab8] bg-[#f3eddf] text-[#151513] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#dcd2c1] bg-[#fbf7ef] px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#151513] text-[#d8ad65]">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-medium tracking-tight text-[#151513]" style={{ letterSpacing: '-0.5px', fontSize: '20px' }}>
                Tu Carrito
              </h2>
              <p className="font-mono text-[11px] text-[#756e62]">
                {totalItems} {totalItems === 1 ? 'producto' : 'productos'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#cfc2ae] bg-white text-[#5c341e] transition-colors hover:bg-[#151513] hover:text-[#f3eddf]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Lista de productos */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-4 h-12 w-12 text-[#bfb3a3]" />
              <p className="font-serif text-lg font-medium text-[#151513]">
                Tu carrito está vacío
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#756e62]">
                Explora nuestro menú y agrega tus bebidas, alimentos o postres
                favoritos de la casa.
              </p>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3.5 rounded-xl border border-[#dcd2c1] bg-[#fbf7ef] p-3.5"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-lg border border-[#e7ddcc] bg-white object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#e7ddcc] bg-white text-xl text-[#5c341e]">
                      {item.accent || '☕'}
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[#151513]">
                          {item.name}
                        </h3>
                        <p className="font-mono text-xs text-[#5c341e]">
                          ${item.price.toLocaleString('es-MX')} c/u
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Eliminar ${item.name}`}
                        className="cursor-pointer p-1 text-[#8f8576] transition-colors hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-[#d7cab8] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label="Restar uno"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#5c341e] hover:bg-[#f3eddf]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-medium text-[#151513]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label="Sumar uno"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#5c341e] hover:bg-[#f3eddf]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-[#151513]">
                        ${(item.price * item.quantity).toLocaleString('es-MX')}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / Total */}
        {items.length > 0 && (
          <div className="border-t border-[#dcd2c1] bg-[#fbf7ef] px-6 py-5">
            <div className="mb-4 flex items-baseline justify-between">
              <span className="font-mono text-xs tracking-wider text-[#756e62] uppercase">
                Total estimado
              </span>
              <span className="font-serif text-2xl font-semibold text-[#151513]">
                ${totalPrice.toLocaleString('es-MX')}{' '}
                <span className="font-sans text-xs font-normal text-[#756e62]">
                  MXN
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckoutWhatsApp}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#151513] py-3.5 text-sm font-semibold text-[#f3eddf] transition-colors hover:bg-[#5c341e]"
            >
              <span>Enviar pedido por WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 text-[#d8ad65]" />
            </button>

            <button
              type="button"
              onClick={clearCart}
              className="mt-2.5 w-full cursor-pointer py-1.5 text-xs text-[#756e62] transition-colors hover:text-[#151513]"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
