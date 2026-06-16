import { useState, useEffect } from 'react';

import { useDispatch } from 'react-redux';

import Navbar from './components/Navbar';

import ProductList from './components/ProductList';

import Cart from './components/Cart';

import Wishlist from './components/Wishlist';

import AuthModal from './components/AuthModal';

import { trackVisit } from './components/counterSlice';



export default function App() {

  const [wishlistOpen, setWishlistOpen] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);

  const [authOpen, setAuthOpen] = useState(false);

  const dispatch = useDispatch();



  useEffect(() => {

    dispatch(trackVisit());

  }, [dispatch]);



  return (

    <div className="app">

      <Navbar

        onWishlistClick={() => setWishlistOpen(true)}

        onCartClick={() => setCartOpen(true)}

        onAuthClick={() => setAuthOpen(true)}

      />

      <div className="main-layout">

        <ProductList />

      </div>

      <Wishlist open={wishlistOpen} onClose={() => setWishlistOpen(false)} />

      <Cart open={cartOpen} onClose={() => setCartOpen(false)} />

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />

    </div>

  );

}


