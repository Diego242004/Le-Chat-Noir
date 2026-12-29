import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const showImage = Boolean(product.image) && !imgError;

  const handleDecrement = () => setQuantity((q) => Math.max(1, q - 1));
  const handleIncrement = () => setQuantity((q) => q + 1);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setQuantity(1);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="product product-card">
      {/* Zona de imagen con fondo blanco limpio (o emblema minimalista si no hay foto) */}
      <div className={`product-card-media${showImage ? '' : ' no-image'}`}>
        {showImage ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="product-card-placeholder" aria-hidden="true">
            <span className="product-icon">{product.accent}</span>
            <small>{product.category}</small>
          </div>
        )}
        <span className="product-card-badge">{product.category}</span>
        {product.calories && (
          <span className="product-card-cal">{product.calories}</span>
        )}
      </div>

      {/* Contenido de la card */}
      <div className="product-card-body">
        <div className="product-card-top">
          <h3>{product.name}</h3>
          <strong className="product-card-price">
            {product.priceLabel || `$${product.price}`}
          </strong>
        </div>

        <p className="product-card-desc">{product.description}</p>

        {/* Controles de cantidad y botón Agregar al carrito */}
        <div className="product-card-actions">
          <div className="qty-control" aria-label="Selector de cantidad">
            <button
              type="button"
              onClick={handleDecrement}
              aria-label={`Disminuir cantidad de ${product.name}`}
            >
              <Minus size={14} />
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={handleIncrement}
              aria-label={`Aumentar cantidad de ${product.name}`}
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`add-to-cart-btn${added ? ' is-added' : ''}`}
          >
            {added ? (
              <>
                <Check size={15} />
                <span>Agregado</span>
              </>
            ) : (
              <>
                <ShoppingBag size={15} />
                <span>Agregar al carrito</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
