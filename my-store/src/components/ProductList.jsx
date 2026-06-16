import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, toggleWishlist } from '../features/cartSlice';
import { Heart, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import ProductModal from './ProductModal';
import QuantityControls from './QuantityControls';

const DEFAULT_FILTERS = {
  category: 'all',
  sortBy: 'default',
  priceRange: 'all',
};

const categoryLabels = {
  beauty: 'კოსმეტიკა',
  fragrances: 'სუნამოები',
  furniture: 'ავეჯი',
  groceries: 'სურსათი',
};

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.cart.wishlist);
  const cartItems = useSelector((state) => state.cart.cartItems);

  useEffect(() => {
    axios.get('/api/products')
      .then(res => {
        setProducts(res.data);
        setError(null);
      })
      .catch(() => {
        setError('პროდუქტების ჩატვირთვა ვერ მოხერხდა. დარწმუნდით, რომ API სერვერი გაშვებულია (npm run server).');
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map(p => p.category))].sort(),
    [products]
  );

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.sortBy !== 'default' ||
    filters.priceRange !== 'all';

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = filters.category === 'all' || p.category === filters.category;
      const matchesPrice =
        filters.priceRange === 'all' ||
        (filters.priceRange === 'under25' && p.price < 25) ||
        (filters.priceRange === '25-100' && p.price >= 25 && p.price <= 100) ||
        (filters.priceRange === 'over100' && p.price > 100);

      return matchesSearch && matchesCategory && matchesPrice;
    });

    switch (filters.sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return result;
  }, [products, search, filters]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <div className="storefront">
      <div className="search-filter-row">
        <input
          type="text"
          placeholder="პროდუქტების ძებნა..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />
        <button
          className={`filter-btn${hasActiveFilters ? ' active' : ''}`}
          onClick={() => setFiltersOpen(prev => !prev)}
          aria-label="ფილტრების ჩართვა"
          aria-expanded={filtersOpen}
        >
          <SlidersHorizontal size={16} />
          ფილტრი
          {hasActiveFilters && <span className="filter-dot" />}
        </button>
      </div>

      {filtersOpen && (
        <div className="filter-panel">
          <div className="filter-group">
            <label htmlFor="category-filter">კატეგორია</label>
            <select
              id="category-filter"
              value={filters.category}
              onChange={(e) => updateFilter('category', e.target.value)}
            >
              <option value="all">ყველა კატეგორია</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {categoryLabels[cat] ?? cat}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="price-filter">ფასი</label>
            <select
              id="price-filter"
              value={filters.priceRange}
              onChange={(e) => updateFilter('priceRange', e.target.value)}
            >
              <option value="all">ყველა ფასი</option>
              <option value="under25">$25-ზე ნაკლები</option>
              <option value="25-100">$25 – $100</option>
              <option value="over100">$100-ზე მეტი</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="sort-filter">სორტირება</label>
            <select
              id="sort-filter"
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value)}
            >
              <option value="default">ნაგულისხმები</option>
              <option value="price-asc">ფასი: ზრდადობით</option>
              <option value="price-desc">ფასი: კლებადობით</option>
              <option value="name">სახელი: ა – ჰ</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              <X size={14} /> ფილტრების გასუფთავება
            </button>
          )}
        </div>
      )}

      {loading ? (
        <p className="no-results">პროდუქტები იტვირთება...</p>
      ) : error ? (
        <p className="no-results">{error}</p>
      ) : filteredProducts.length === 0 ? (
        <p className="no-results">თქვენს ძებნას ან ფილტრებს არ შეესაბამება არც ერთი პროდუქტი.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map(product => {
            const isWishlisted = wishlist.some(item => item.id === product.id);
            const cartQuantity = cartItems.find(item => item.id === product.id)?.quantity || 0;

            return (
              <div
                key={product.id}
                className="product-card"
                onClick={() => setSelectedProduct(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedProduct(product)}
              >
                <img src={product.image} alt={product.title} />
                <div className="product-card-content">
                  <p className="product-price">${product.price}</p>
                  <h3 className="product-title">{product.title}</h3>
                </div>

                <div className="card-buttons">
                  {cartQuantity > 0 ? (
                    <QuantityControls product={product} quantity={cartQuantity} />
                  ) : (
                    <button onClick={(e) => { e.stopPropagation(); dispatch(addToCart(product)); }}>
                      <ShoppingBag size={16} /> კალათაში
                    </button>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); dispatch(toggleWishlist(product)); }}
                    className={isWishlisted ? 'wishlisted' : ''}
                  >
                    <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
