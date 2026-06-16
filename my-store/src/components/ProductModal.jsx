import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, toggleWishlist } from '../features/cartSlice';
import { X, ShoppingBag, Heart, Star } from 'lucide-react';
import QuantityControls from './QuantityControls';

const categoryLabels = {
  beauty: 'კოსმეტიკა',
  fragrances: 'სუნამოები',
  furniture: 'ავეჯი',
  groceries: 'სურსათი',
};

export default function ProductModal({ product, onClose }) {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.cart.wishlist);
  const cartItems = useSelector((state) => state.cart.cartItems);

  const isWishlisted = wishlist.some(item => item.id === product.id);
  const cartQuantity = cartItems.find(item => item.id === product.id)?.quantity || 0;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button className="product-modal-close" onClick={onClose} aria-label="დახურვა">
          <X size={20} />
        </button>

        <div className="product-modal-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-modal-details">
          <p className="product-modal-category">{categoryLabels[product.category] ?? product.category}</p>
          <h2>{product.title}</h2>

          {product.rating && (
            <div className="product-modal-rating">
              <Star size={14} fill="currentColor" />
              <span>{product.rating.rate}</span>
              <span className="rating-count">({product.rating.count} შეფასება)</span>
            </div>
          )}

          <p className="product-modal-price">${product.price}</p>
          <p className="product-modal-description">{product.description}</p>

          <div className="product-modal-actions">
            {cartQuantity > 0 ? (
              <QuantityControls product={product} quantity={cartQuantity} />
            ) : (
              <button
                className="modal-add-btn"
                onClick={() => dispatch(addToCart(product))}
              >
                <ShoppingBag size={16} /> კალათაში
              </button>
            )}
            <button
              className={`modal-wishlist-btn${isWishlisted ? ' wishlisted' : ''}`}
              onClick={() => dispatch(toggleWishlist(product))}
              aria-label={isWishlisted ? 'მოწონებულებიდან წაშლა' : 'მოწონებულებში დამატება'}
            >
              <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
