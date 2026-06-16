import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, addToCart, decrementQuantity } from '../features/cartSlice';
import { X, Trash2, Minus, Plus } from 'lucide-react';

export default function Cart({ open, onClose }) {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="panel-overlay" onClick={onClose}>
      <div className="slide-panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <h2>თქვენი კალათა ({totalItems})</h2>
          <button className="panel-close" onClick={onClose} aria-label="კალათის დახურვა">
            <X size={18} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="panel-empty">კალათა ცარიელია.</p>
        ) : (
          <>
            <div className="panel-items-list">
              {cartItems.map(item => (
                <div key={item.id} className="panel-item">
                  <img src={item.image} alt={item.title} />
                  <div className="panel-item-info">
                    <h4>{item.title}</h4>
                    <p>${item.price}</p>
                    <div className="qty-controls qty-controls-cart">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => dispatch(decrementQuantity(item.id))}
                        aria-label="რაოდენობის შემცირება"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => dispatch(addToCart(item))}
                        aria-label="რაოდენობის გაზრდა"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="panel-item-actions">
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      aria-label="კალათიდან წაშლა"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="panel-footer">
              <h3>ჯამი: ${totalPrice.toFixed(2)}</h3>
              <button className="checkout-btn">გადახდა</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
