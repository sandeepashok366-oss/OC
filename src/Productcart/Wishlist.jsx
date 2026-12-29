
import React, { useState } from 'react';
import './Wishlist.css';
import {
  Heart,
  ShoppingCart,
  Eye,
  Trash2,
  ArrowLeft,
  ShoppingBag,
  Check,
  Share2
} from 'lucide-react';
import Header from '../Layout/Header';

const initialProducts = [
  {
    id: 1,
    name: "Nike Air Force 1 '07",
    description: 'Classic white sneakers',
    price: 6999,
    oldPrice: 9999,
    discount: 30,
    rating: 4.6,
    reviews: '12.5k',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600',
    stock: true
  },
  {
    id: 2,
    name: 'Sony WH-1000XM5',
    description: 'Wireless Headphones',
    price: 29999,
    oldPrice: 39999,
    discount: 25,
    rating: 4.7,
    reviews: '8.2k',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    stock: true
  },
  {
    id: 3,
    name: 'Apple Watch Series 10',
    description: 'Smartwatch',
    price: 42999,
    oldPrice: 71999,
    discount: 40,
    rating: 4.8,
    reviews: '15k',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    stock: true
  },
  {
    id: 4,
    name: 'Chanel Bleu De Chanel',
    description: 'Eau De Parfum, 100ml',
    price: 12999,
    oldPrice: 16999,
    discount: 24,
    rating: 4.7,
    reviews: '3.1k',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600',
    stock: true
  },
  {
    id: 5,
    name: 'Michael Kors Handbag',
    description: "Women's Tote Bag",
    price: 19999,
    oldPrice: 24999,
    discount: 20,
    rating: 4.5,
    reviews: '6.7k',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600',
    stock: true
  },
  {
    id: 6,
    name: 'Estée Lauder Skincare Set',
    description: 'Advanced Night Repair',
    price: 15999,
    oldPrice: 24999,
    discount: 35,
    rating: 4.6,
    reviews: '4.1k',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600',
    stock: true
  },
  {
    id: 7,
    name: 'U.S. Polo Assn. T-Shirt',
    description: "Men's Polo T-Shirt",
    price: 1499,
    oldPrice: 1999,
    discount: 25,
    rating: 4.4,
    reviews: '9.3k',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
    stock: true
  },
  {
    id: 8,
    name: 'Philips LED Table Lamp',
    description: 'Smart Lamp',
    price: 2999,
    oldPrice: 3499,
    discount: 15,
    rating: 4.5,
    reviews: '2.8k',
    category: 'Home Decor',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
    stock: true
  }
];

const categories = ['All', 'Fashion', 'Electronics', 'Beauty', 'Home Decor'];

function Wishlist() {
  const [products, setProducts] = useState(initialProducts);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selected, setSelected] = useState([]);
  const [sort, setSort] = useState('Recently Added');

  const filteredProducts = [...products]
    .filter(product =>
      activeCategory === 'All' || product.category === activeCategory
    )
    .sort((a, b) => {
      if (sort === 'Price Low to High') return a.price - b.price;
      if (sort === 'Price High to Low') return b.price - a.price;
      return a.id - b.id;
    });

  const removeProduct = (id) => {
    setProducts(prev => prev.filter(product => product.id !== id));
    setSelected(prev => prev.filter(item => item !== id));
  };

  const toggleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const selectAll = () => {
    const allSelected =
      filteredProducts.length > 0 &&
      filteredProducts.every(product => selected.includes(product.id));

    if (allSelected) {
      setSelected(prev =>
        prev.filter(id => !filteredProducts.some(product => product.id === id))
      );
    } else {
      setSelected(prev => [
        ...new Set([...prev, ...filteredProducts.map(product => product.id)])
      ]);
    }
  };

  const removeSelected = () => {
    setProducts(prev => prev.filter(product => !selected.includes(product.id)));
    setSelected([]);
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };

  return (
    <>
      <Header />

      <div className="wishlist-page">
        <main className="wishlist-container">

          {/* Wishlist Heading */}
          <div className="wishlist-heading">
            <div>
              <span className="wishlist-eyebrow">YOUR COLLECTION</span>
              <h1>My <span>Wishlist</span></h1>
              <p>Your favorite products, saved in one place.</p>
            </div>

            <div className="wishlist-total">
              <div className="wishlist-total-icon">
                <Heart size={23} fill="currentColor" />
              </div>
              <div>
                <strong>{products.length}</strong>
                <span>Saved Products</span>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="wishlist-toolbar">
            <div className="category-tabs">
              {categories.map(category => (
                <button
                  key={category}
                  className={activeCategory === category ? 'tab active' : 'tab'}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                  {category === 'All' && ` (${products.length})`}
                </button>
              ))}
            </div>

            <div className="wishlist-sort">
              <label>Sort by</label>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                <option>Recently Added</option>
                <option>Price Low to High</option>
                <option>Price High to Low</option>
              </select>
            </div>
          </div>

          {/* Selection */}
          <div className="wishlist-actions">
            <label className="select-all">
              <input
                type="checkbox"
                checked={
                  filteredProducts.length > 0 &&
                  filteredProducts.every(product =>
                    selected.includes(product.id)
                  )
                }
                onChange={selectAll}
              />
              Select All
            </label>

            <button
              className="remove-selected"
              onClick={removeSelected}
              disabled={selected.length === 0}
            >
              <Trash2 size={17} />
              Remove Selected
              {selected.length > 0 && ` (${selected.length})`}
            </button>
          </div>

          {/* Wishlist Cards */}
          {filteredProducts.length > 0 ? (
            <div className="wishlist-grid">
              {filteredProducts.map(product => (
                <article className="wishlist-card" key={product.id}>

                  {/* Image Section */}
                  <div className="wishlist-card-visual">

                    <div className="card-top-actions">
                      <label className="card-checkbox">
                        <input
                          type="checkbox"
                          checked={selected.includes(product.id)}
                          onChange={() => toggleSelect(product.id)}
                        />
                      </label>

                      <button
                        className="card-icon-btn remove-heart"
                        onClick={() => removeProduct(product.id)}
                        title="Remove from wishlist"
                      >
                        <Heart size={19} fill="currentColor" />
                      </button>

                      <button
                        className="card-icon-btn"
                        onClick={() => {
                          if (navigator.share) {
                            navigator.share({
                              title: product.name,
                              text: product.description,
                              url: window.location.href
                            }).catch(() => {});
                          } else {
                            alert('Sharing is not supported on this browser.');
                          }
                        }}
                        title="Share product"
                      >
                        <Share2 size={17} />
                      </button>
                    </div>

                    <span className="card-discount">
                      {product.discount}% OFF
                    </span>

                    <div className="product-image-circle">
                      <img src={product.image} alt={product.name} />
                    </div>

                    <button
                      className="card-quick-view"
                      onClick={() => alert(product.name)}
                      title="Quick View"
                    >
                      <Eye size={18} />
                      <span>Quick View</span>
                    </button>

                    <div className="visual-bottom-label">
                      <span>{product.category}</span>
                      <span className="visual-dot"></span>
                      <span>Premium Collection</span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="wishlist-card-details">

                    <div className="card-product-heading">
                      <div>
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                      </div>

                      <span className="card-rating">
                        <span>★</span> {product.rating}
                      </span>
                    </div>

                    <div className="card-review-count">
                      {product.reviews} customer reviews
                    </div>

                    <div className="card-price-row">
                      <div className="card-price">
                        <strong>
                          ₹{product.price.toLocaleString('en-IN')}
                        </strong>
                        <del>
                          ₹{product.oldPrice.toLocaleString('en-IN')}
                        </del>
                      </div>

                      <span className="card-stock">
                        <Check size={12} />
                        In Stock
                      </span>
                    </div>

                    <div className="card-bottom-actions">
                      <button
                        className="card-add-cart"
                        onClick={() => addToCart(product)}
                      >
                        <ShoppingCart size={18} />
                        Add to Cart
                      </button>
                    </div>

                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-wishlist">
              <div className="empty-icon">
                <ShoppingBag size={55} />
                <Heart size={25} fill="#F97316" />
              </div>
              <h2>Your Wishlist is Empty!</h2>
              <p>Save your favorite products and come back later.</p>
              <button onClick={() => setActiveCategory('All')}>
                <ArrowLeft size={18} />
                Continue Shopping
              </button>
            </div>
          )}

          <div className="continue-shopping">
            <button onClick={() => setActiveCategory('All')}>
              <ArrowLeft size={17} />
              Continue Shopping
            </button>
          </div>

        </main>
      </div>
    </>
  );
}

export default Wishlist;
