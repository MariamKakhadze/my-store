import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, Heart, Sun, Moon, User, LogOut } from 'lucide-react';
import useTheme from '../hooks/useTheme';
import { logout } from '../features/authSlice';

export default function Navbar({ onWishlistClick, onCartClick, onAuthClick }) {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlist = useSelector((state) => state.cart.wishlist);
  const user = useSelector((state) => state.auth.user);
  const visits = useSelector((state) => state.counter.visits);
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1>MINIMAL.STORE</h1>
        {visits !== null && (
          <span className="visit-counter">{visits} ვიზიტი</span>
        )}
      </div>

      <div className="nav-icons">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'მუქი რეჟიმის ჩართვა' : 'ღია რეჟიმის ჩართვა'}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {user ? (
          <div className="nav-user">
            <span className="nav-user-name">{user.name}</span>
            <button
              className="nav-icon-btn"
              onClick={() => dispatch(logout())}
              aria-label="გასვლა"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button
            className="nav-icon-btn"
            onClick={onAuthClick}
            aria-label="შესვლა"
          >
            <User size={20} />
          </button>
        )}

        <button
          className="nav-icon-btn"
          onClick={onWishlistClick}
          aria-label="მოწონებული პროდუქტები"
        >
          <Heart size={20} />
          <span>{wishlist.length}</span>
        </button>
        <button
          className="nav-icon-btn"
          onClick={onCartClick}
          aria-label="კალათის ნახვა"
        >
          <ShoppingCart size={20} />
          <span>{totalItems}</span>
        </button>
      </div>
    </nav>
  );
}
