import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Heart, X } from 'lucide-react';
import './Wishlist.css';
import Header from '../Layout/Header';
import { useWishlist } from '../Custom/WishlistContext';
import Profile from '../Profile/Profile';
import useCart from '../Custom/useCart';
const formatPrice = (value) => `₹${Number(value).toLocaleString('en-IN')}`;

function Wishlist() {
  const navigate = useNavigate();
  const { wishlist, removeFromWishlist } = useWishlist();
  const [itemToRemove, setItemToRemove] = useState(null); 
const { addToCart } = useCart();
  const closePopup = () => setItemToRemove(null);

  const confirmRemove = () => {
    removeFromWishlist(itemToRemove.id);
    closePopup();
  };
  
  useEffect(() => {
    if (!itemToRemove) return undefined;
    const onKey = (e) => e.key === 'Escape' && setItemToRemove(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [itemToRemove]);

 const handleAddToCart = (product) => {
  addToCart(product);
  alert(`${product.name} added to cart!`);
};

  return (
    <>
      <Header />

      <div className="fk-page">
        <Profile />

        <main className="fk-list">
          <h1 className="fk-title">My Wishlist ({wishlist.length})</h1>

          {wishlist.length === 0 ? (
            <div className="fk-empty">
              <Heart size={50} />
              <h2>Your Wishlist is Empty!</h2>
              <p>Save your favorite products and come back later.</p>
              <button onClick={() => navigate('/product-categories')}>
                Continue Shopping
              </button>
            </div>
          ) : (
            wishlist.map((product) => {
              const price = Number(product.price) || 0;
              const oldPrice = Number(product.oldPrice) || 0;
              const off =
                oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;

              return (
                <article className="fk-item" key={product.id}>
                  <img
                    className="fk-image"
                    src={product.image}
                    alt={product.name}
                    onClick={() => navigate('/productdetails')}
                  />

                  <div className="fk-info">
                    <button
                      className="fk-name"
                      onClick={() => navigate('/productdetails')}
                    >
                      {product.name}
                    </button>

                    <div className="fk-price">
                      <strong>{formatPrice(price)}</strong>
                      {off > 0 && (
                        <>
                          <del>{formatPrice(oldPrice)}</del>
                          <span>{off}% off</span>
                        </>
                      )}
                    </div>

                    <button className="fk-cart" onClick={() => handleAddToCart(product)}>
                      Add to Cart
                    </button>
                  </div>

                  <button
                    className="fk-delete"
                    onClick={() => setItemToRemove(product)}
                    aria-label={`Remove ${product.name}`}
                  >
                    <Trash2 size={19} />
                  </button>
                </article>
              );
            })
          )}
        </main>
      </div>

      {itemToRemove && (
        <div className="fk-overlay" onClick={closePopup}>
          <div
            className="fk-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fk-popup-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="fk-popup-close" onClick={closePopup} aria-label="Close">
              <X size={18} />
            </button>

            <div className="fk-popup-icon">
              <X size={30} strokeWidth={3} />
            </div>

            <h2 id="fk-popup-title">Are you sure?</h2>
            <p>
              Do you want to remove <b>{itemToRemove.name}</b> from My Wishlist?
            </p>

            <div className="fk-popup-actions">
              <button className="fk-no" onClick={closePopup} autoFocus>
                No, Cancel
              </button>
              <button className="fk-yes" onClick={confirmRemove}>
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Wishlist;