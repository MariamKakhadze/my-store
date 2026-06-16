import { useDispatch } from 'react-redux';
import { addToCart, decrementQuantity } from '../features/cartSlice';
import { Minus, Plus } from 'lucide-react';

export default function QuantityControls({ product, quantity = 0 }) {
  const dispatch = useDispatch();

  const handleDecrement = (e) => {
    e.stopPropagation();
    dispatch(decrementQuantity(product.id));
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  return (
    <div className="qty-controls">
      {quantity > 0 && (
        <>
          <button
            type="button"
            className="qty-btn"
            onClick={handleDecrement}
            aria-label="რაოდენობის შემცირება"
          >
            <Minus size={14} />
          </button>
          <span className="qty-value">{quantity}</span>
        </>
      )}
      <button
        type="button"
        className="qty-btn qty-btn-add"
        onClick={handleIncrement}
        aria-label="რაოდენობის გაზრდა"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
