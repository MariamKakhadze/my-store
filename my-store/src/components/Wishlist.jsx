import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, toggleWishlist } from '../features/cartSlice';
import { X, ShoppingBag, Heart } from 'lucide-react';

export default function Wishlist({ open, onClose }) {
  const wishlist = useSelector((state) => state.cart.wishlist);
  const dispatch = useDispatch();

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
          <h2>მოწონებული ({wishlist.length})</h2>
          <button className="panel-close" onClick={onClose} aria-label="მოწონებულების დახურვა">
            <X size={18} />
          </button>
        </div>

        {wishlist.length === 0 ? (
          <p className="panel-empty">ჯერ არ გაქვთ მოწონებული პროდუქტები.</p>
        ) : (
          <div className="panel-items-list">
            {wishlist.map(item => (
              <div key={item.id} className="panel-item">
                <img src={item.image} alt={item.title} />
                <div className="panel-item-info">
                  <h4>{item.title}</h4>
                  <p>${item.price}</p>
                </div>
                <div className="panel-item-actions">
                  <button
                    onClick={() => dispatch(addToCart(item))}
                    aria-label="კალათაში დამატება"
                  >
                    <ShoppingBag size={16} />
                  </button>
                  <button
                    onClick={() => dispatch(toggleWishlist(item))}
                    aria-label="მოწონებულებიდან წაშლა"
                  >
                    <Heart size={16} fill="currentColor" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
