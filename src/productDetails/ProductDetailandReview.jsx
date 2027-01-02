import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './ProductDetailandReview.css';

import chetan from '../assets/auther/chetan.jpg';
import chetan1 from '../assets/auther/chetan-book1.jpg';
import chetan2 from '../assets/auther/chetan-book2.jpg';

import akshat from '../assets/auther/akshat-gupta.jpg';
import akshat1 from '../assets/auther/akshat-book1.jpg';
import akshat2 from '../assets/auther/akshat-book2.jpg';

import jk from '../assets/auther/j-k.jpg';
import jk1 from '../assets/auther/j-k-book.jpg';
import jk2 from '../assets/auther/j-k-book2.jpg';
import useCart from "../Custom/useCart";
import customer  from "../assets/customer/customer.jpg";
import customer1  from "../assets/customer/customer1.avif";
import customer2  from "../assets/customer/customer2.avif";
import customer3  from "../assets/customer/customer3.jpg";
import customer4  from "../assets/customer/customer4.jpg";
import customer5  from "../assets/customer/product5.jpg";
import customer6  from "../assets/customer/product6.jpg";
import customer7  from "../assets/customer/product7.jpg";
import customer8  from "../assets/customer/customer8.jpg";
import customer9  from "../assets/customer/customer9.jpg";
import customer10  from "../assets/customer/customer10.webp";
import customer11  from "../assets/customer/customer11.jpg";
import customer12  from "../assets/customer/customer12.webp";
import customer13  from "../assets/customer/customer13.avif";

const AUTHORS_SHOWCASE = [
  {
    id: 'chetan-bhagat',
    name: 'Chetan Bhagat',
    role: 'Best Selling Author',
    photo: chetan,
    books: [
      { cover: chetan1, title: 'Revolution Twenty20', rating: 4.3, reviews: '12k' },
      { cover: chetan2, title: 'Half Girlfriend', rating: 4.4, reviews: '20k' },
    ],
  },
  {
    id: 'akshat-gupta',
    name: 'Akshat Gupta',
    role: 'Author & Writer',
    photo: akshat,
    books: [
      { cover: akshat1, title: 'The Hidden Hindu: Book 2', rating: 4.5, reviews: '18k' },
      { cover: akshat2, title: 'The Naga Warriors', rating: 4.4, reviews: '14k' },
    ],
  },
  {
    id: 'jk-rowling',
    name: 'J.K. Rowling',
    role: 'Bestselling Author',
    photo: jk,
    books: [
      { cover: jk1, title: "Harry Potter and the Philosopher's Stone", rating: 4.7, reviews: '28k' },
      { cover: jk2, title: 'Harry Potter and the Chamber of Secrets', rating: 4.6, reviews: '24k' },
    ],
  },
];

const INITIAL_REVIEWS = [
  {
    id: 1,
    author: 'Ananya R.',
    rating: 5,
    date: '12 Nov 2026',
    verified: true,
    title: 'Atmospheric and unforgettable',
    body: 'Paper quality is crisp, binding holds up well, and the interconnected chapters keep you hooked till the last page.',
    image: [customer,customer4,customer8,customer12,customer13]
  },
  {
    id: 2,
    author: 'Vikram S.',
    rating: 4,
    date: '04 Oct 2026',
    verified: true,
    title: 'Great value paperback',
    body: 'Arrived neatly packed with clean margins. Slow-burn mystery that rewards patient reading.',
    image: [customer1,customer5,customer9],
  },
  {
    id: 3,
    author: 'Priya M.',
    rating: 5,
    date: '22 Sep 2026',
    verified: true,
    title: 'Loved every page',
    body: 'The story moves quickly and the characters feel real. Print is clear and easy on the eyes.',
    image: [customer2,customer6,customer10],
  },
  {
    id: 4,
    author: 'Rahul K.',
    rating: 4,
    date: '10 Sep 2026',
    verified: true,
    title: 'Good gift option',
    body: 'Bought it for a friend. The cover looks great and delivery was on time.',
    image: [customer3,customer7,customer11],
  },
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const avatarColors = [
  'linear-gradient(135deg, #f59e0b, #ef4444)',
  'linear-gradient(135deg, #3b82f6, #6366f1)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #8b5cf6, #ec4899)',
];

/* =========================================================
   BOOKS & AUTHORS PANEL (LEFT)
========================================================= */
export function BooksAndAuthorsPanel() {
  const [addedBooks, setAddedBooks] = useState({});
  const { addToCart } = useCart();

  return (
    <div className="pdr-details-col">
      <div className="pdr-top-header">
        <span className="pdr-book-icon" aria-hidden="true">
          <svg viewBox="0 0 36 32" width="34" height="30" fill="none">
            <path
              d="M4 6.5C4 5.1 5.1 4 6.5 4H14c2.2 0 4 1.8 4 4v19.5c0-1.4-1.1-2.5-2.5-2.5H6.5A2.5 2.5 0 0 1 4 22.5v-16Z"
              fill="#2563eb"
            />
            <path
              d="M32 6.5C32 5.1 30.9 4 29.5 4H22c-2.2 0-4 1.8-4 4v19.5c0-1.4 1.1-2.5 2.5-2.5h9A2.5 2.5 0 0 0 32 22.5v-16Z"
              fill="#f97316"
            />
          </svg>
        </span>
        <h2 className="pdr-main-heading">Books &amp; Authors</h2>
      </div>

      <div className="pdr-authors-list">
        {AUTHORS_SHOWCASE.map((author) => (
          <div className="pdr-author-card" key={author.id}>
            <div className="pdr-author-profile">
              <div className="pdr-author-avatar-wrap">
                <img
                  src={author.photo}
                  alt={`${author.name} portrait`}
                  className="pdr-author-photo"
                />
              </div>
              <h3 className="pdr-author-name">{author.name}</h3>
              <p className="pdr-author-role">{author.role}</p>
            </div>

            <div className="pdr-books-block">
              <div className="pdr-books-head">
                <h4 className="pdr-books-heading">
                  <span className="pdr-orange-bar" />
                  Books by {author.name}
                </h4>
                <button type="button" className="pdr-see-more">
                  See more <span aria-hidden="true">→</span>
                </button>
              </div>

              <div className="pdr-books-row">
                {author.books.map((book) => {
                  const bookKey = `${author.id}-${book.title}`;
                  const isAdded = !!addedBooks[bookKey];

                  return (
                    <div className="pdr-book-card" key={bookKey}>
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="pdr-book-cover"
                      />

                      <div className="pdr-book-info">
                        <p className="pdr-book-title" title={book.title}>
                          {book.title}
                        </p>
                        <span className="pdr-book-format">Paperback</span>

                        <div className="pdr-book-rating">
                          <span className="pdr-book-star">★</span>
                          <strong>{book.rating}</strong>
                          <span className="pdr-book-reviews">({book.reviews})</span>
                        </div>

                        <button
                          type="button"
                          className={`pdr-book-cart-btn ${isAdded ? 'is-added' : ''}`}
                          onClick={() => {
                            addToCart({
                              id: `${author.id}-${book.title}`,
                              name: book.title,
                              image: book.cover,
                              price: 299,
                              oldPrice: 499,
                              description: `Paperback by ${author.name}`,
                            });

                            setAddedBooks((prev) => ({
                              ...prev,
                              [bookKey]: true,
                            }));
                          }}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            width="13"
                            height="13"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="9" cy="20" r="1.5" />
                            <circle cx="18" cy="20" r="1.5" />
                            <path d="M2 3h3l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h9.6a1.5 1.5 0 0 0 1.5-1.2L21.5 7H6" />
                          </svg>
                          {isAdded ? 'Added' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   CUSTOMER REVIEWS SIDEBAR (SINGLE)
========================================================= */
export function CustomerReviewsSidebar({ className = '', openAll = false, onCloseAll })  {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [userRating, setUserRating] = useState(0);
  const [userName, setUserName] = useState('');
  const [userTitle, setUserTitle] = useState('');
  const [userBody, setUserBody] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [writeReview, setWriteReview] = useState(false);
  const [upload, setUpload] = useState(null);
  const fileInputRef = useRef(null);
const [gallery, setGallery] = useState(null);
const [activeIndex, setActiveIndex] = useState(0);
const isAllOpen = showAll || openAll;

const closeAll = () => {
  setShowAll(false);
  onCloseAll?.();
};

useEffect(() => {
  if (!isAllOpen && !writeReview && !gallery) return;
  const onKey = (e) => {
    if (e.key === 'Escape') {
      closeWriteReview();
      closeAll();
      setGallery(null);
    }
  };
  document.body.style.overflow = 'hidden';
  window.addEventListener('keydown', onKey);
  return () => {
    document.body.style.overflow = '';
    window.removeEventListener('keydown', onKey);
  };
}, [isAllOpen, writeReview, gallery]);
 

// useEffect(() => {
//     if (!isAllOpen && !writeReview) return;
//     const onKey = (e) => {
//       if (e.key === 'Escape') {
//         closeWriteReview();
//         onCloseAll();
//       }
//     };
//     document.body.style.overflow = 'hidden';
//     window.addEventListener('keydown', onKey);
//     return () => {
//       document.body.style.overflow = '';
//       window.removeEventListener('keydown', onKey);
//     };
//   }, [isAllOpen, writeReview]);

  useEffect(() => {
    return () => {
      if (upload?.preview) URL.revokeObjectURL(upload.preview);
    };
  }, []);

  const clearUpload = () => {
    if (upload?.preview) URL.revokeObjectURL(upload.preview);
    setUpload(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const closeWriteReview = () => {
    clearUpload();
    setWriteReview(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setUpload(null);
      return;
    }
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      alert('Image is too large. Max size is 5 MB.');
      e.target.value = '';
      return;
    }
    if (upload?.preview) URL.revokeObjectURL(upload.preview);
    const preview = URL.createObjectURL(file);
    setUpload({ file, preview });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const trimmedBody = userBody.trim();
    if (!trimmedBody || userRating === 0) return;

    const newReview = {
      id: Date.now(),
      author: userName.trim() || 'You',
      rating: userRating,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      verified: false,
      title: userTitle.trim() || 'Customer Review',
      body: trimmedBody,
           image: upload?.preview ? [upload.preview] : [],
    };

    setReviews((prev) => [newReview, ...prev]);
    setUserName('');
    setUserTitle('');
    setUserBody('');
    setUserRating(0);
    setUpload(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setWriteReview(false);
  };

  const renderReview = (review, index = 0) => {
    const initials = review.author
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <article className="pdr-review-card" key={review.id}>
        <div className="pdr-review-head-row">
          <div className="pdr-review-user">
            <span
              className="pdr-avatar"
              style={{ background: avatarColors[index % avatarColors.length] }}
            >
              {initials}
            </span>
            <span className="pdr-review-author">{review.author}</span>
          </div>

          {review.verified && (
            <span className="pdr-verified">
              <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                <circle cx="12" cy="12" r="10" fill="#10b981" />
                <path
                  d="M7.5 12.5l3 3 6-6.5"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Verified Purchase
            </span>
          )}
        </div>

        <div className="pdr-review-rating-row">
          <span className="pdr-review-stars">
            {'★'.repeat(review.rating)}
            <span className="pdr-star-off">{'★'.repeat(5 - review.rating)}</span>
          </span>
          <span className="pdr-review-date">{review.date}</span>
        </div>

        <h4 className="pdr-review-title">{review.title}</h4>
        <p className="pdr-review-body">{review.body}</p>

              
{Array.isArray(review.image) && review.image.length > 0 && (
  <div className="pdr-review-images">
    {review.image.slice(0, 3).map((img, i) => {
      const hasMore = i === 3 && review.image.length > 3;
      return (
        <div className="pdr-review-thumb" key={i}>
          <img
            src={img}
            alt={`Customer attachment ${i + 1}`}
            className="pdr-review-image"
            onClick={() => {
              setGallery({ review, index: i });
              setActiveIndex(i);
            }}
          />
          {hasMore && (
            <button
              type="button"
              className="pdr-review-more"
              onClick={(e) => {
                e.stopPropagation();
                setGallery({ review, index: i });
                setActiveIndex(i);
              }}
            >
              +{review.image.length - 3}
            </button>
          )}
        </div>
      );
    })}
  </div>
)}

{!Array.isArray(review.image) && review.image && (
  <img
    src={review.image}
    alt="Customer attachment"
    className="pdr-review-image"
  />
)}

        
      </article>
    );
  };

  return (
    <aside className={`pdr-reviews-col ${className}`} aria-label="Customer reviews">
     <div className="pdr-rev-banner">
  <div className="pdr-rev-banner-title">Customer Reviews</div>

  {(() => {
    const average =
      reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);

    return (
      <>
        <div className="pdr-rev-score-row">
          <span className="pdr-rev-score">{average.toFixed(1)}</span>
          <span className="pdr-rev-score-stars">
          
            <span
              className="pdr-rev-score-fill"
              style={{ width: `${(average / 5) * 100}%` }}
            >
              ★★★★★
            </span>
          </span>
        </div>
       
      </>
    );
  })()}
</div>

      <div className="pdr-review-list">
        {reviews.slice(0, 3).map((rev, idx) => renderReview(rev, idx))}
      </div>

      <div className="pdr-reviews-footer">
        <button
          type="button"
          className="pdr-write-btn"
          onClick={() => setWriteReview(true)}
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          Write a Review
        </button>

        {reviews.length > 3 && (
          <button
            type="button"
            className="pdr-load-more-link"
            onClick={() => setShowAll(true)}
          >
            View all reviews
          </button>
        )}
      </div>

      {writeReview &&
        createPortal(
          <div className="pdr-modal-overlay" onClick={closeWriteReview}>
            <div
              className="pdr-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Write a review"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pdr-modal-head">
                <h3>Write a Rating &amp; Review</h3>
                <button type="button" onClick={closeWriteReview} aria-label="Close" >
                  ✕
                </button>
              </div>

              <div className="pdr-modal-body">
                <form className="pdr-review-form" onSubmit={handleReviewSubmit}>
                  <div className="pdr-star-picker" role="group" aria-label="Select star rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        className={`pdr-star-btn ${
                          userRating >= star ? 'is-selected' : ''
                        }`}
                        onClick={() => setUserRating(star)}
                        aria-label={`${star} star`}
                      >
                        ★
                      </button>
                    ))}
                    {/* <span className="pdr-star-value">{userRating} / 5</span> */}
                  </div>

                  <input
                    type="text"
                    className="pdr-input"
                    placeholder="Your name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                  />
                  <input
                    type="text"
                    className="pdr-input"
                    placeholder="Review headline"
                    value={userTitle}
                    onChange={(e) => setUserTitle(e.target.value)}
                  />
                  <textarea
                    className="pdr-textarea"
                    rows={4}
                    placeholder="Share your thoughts about this book..."
                    value={userBody}
                    onChange={(e) => setUserBody(e.target.value)}
                    required
                  />

                  <div className="pdr-upload-wrap">
                    {!upload ? (
                      <>
                        <label htmlFor="pdr-upload-input" className="pdr-upload-label">
                          + Add image and Video
                        </label>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          id="pdr-upload-input"
                          className="pdr-upload-input"
                          onChange={handleFileChange}
                        />
                      </>
                    ) : (
                      <div className="pdr-upload-preview">
                        <img src={upload.preview} alt="Selected preview" />
                        <button
                          type="button"
                          className="pdr-upload-remove"
                          onClick={clearUpload}
                          aria-label="Remove image"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="pdr-submit-btn"
                    disabled={userRating === 0 || !userBody.trim()}
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            </div>
          </div>,
          document.body
        )}


 {gallery &&
  createPortal(
    <div
      className="pdr-modal-overlay"
      onClick={() => setGallery(null)}
    >
      <div
        className="pdr-gallery-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Review photos"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pdr-modal-head">
          <h3>
            Customer Photos ({gallery.review.image.length})
          </h3>
          <button
            type="button"
            onClick={() => setGallery(null)}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="pdr-gallery-stage">
          <img
            src={gallery.review.image[activeIndex]}
            alt={`Customer photo ${activeIndex + 1}`}
            className="pdr-gallery-main-img"
          />
        </div>

        <div className="pdr-gallery-thumbs">
          {gallery.review.image.map((img, i) => (
            <button
              type="button"
              key={i}
              className={`pdr-gallery-thumb ${
                i === activeIndex ? 'is-active' : ''
              }`}
              onClick={() => setActiveIndex(i)}
            >
              <img src={img} alt={`Thumb ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  )}

     {isAllOpen &&
  createPortal(
    <div className="pdr-modal-overlay" onClick={closeAll}>
      <div
        className="pdr-modal"
        role="dialog"
        aria-modal="true"
        aria-label="All reviews"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pdr-modal-head">
          <h3>All Reviews ({reviews.length})</h3>
          <button type="button" onClick={closeAll} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="pdr-modal-body">
          {reviews.map((rev, idx) => renderReview(rev, idx))}
        </div>
      </div>
    </div>,
    document.body
  )}
    </aside>
  );
}

/* =========================================================
   DEFAULT EXPORT 
========================================================= */
function ProductDetailandReview() {
  return (
    <section className="pdr-section" aria-label="Books, authors and customer reviews">
      <div className="pdr-grid">
        <BooksAndAuthorsPanel />
        <CustomerReviewsSidebar />
      </div>
    </section>
  );
}

export default ProductDetailandReview;