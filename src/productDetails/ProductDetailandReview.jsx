import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './ProductDetailandReview.css';

import chetan from '../assets/auther/chetan.jpg';
import chetan1 from '../assets/auther/chetan-book1.jpg';
import chetan2 from '../assets/auther/chetan-book2.jpg';
import chetan3 from '../assets/auther/chetan-book3.jpg';

import akshat from '../assets/auther/akshat-gupta.jpg';
import akshat1 from '../assets/auther/akshat-book1.jpg';
import akshat2 from '../assets/auther/akshat-book2.jpg';
import akshat3 from '../assets/auther/akshat-book3.jpg';

import jk from '../assets/auther/j-k.jpg';
import jk1 from '../assets/auther/j-k-book.jpg';
import jk2 from '../assets/auther/j-k-book2.jpg';
import jk3 from '../assets/auther/j-k-book3.jpg';

const AUTHORS_SHOWCASE = [
  {
    id: 'chetan-bhagat',
    name: 'Chetan Bhagat',
    photo: chetan,
    books: [
      { cover: chetan1, title: 'Revolution Twenty20' },
      { cover: chetan2, title: 'Half Girlfriend' },
      { cover: chetan3, title: '400 Days' },
    ],
  },
  {
    id: 'akshat-gupta',
    name: 'Akshat Gupta',
    photo: akshat,
    books: [
      { cover: akshat1, title: 'The Hidden Hindu: Book 2' },
      { cover: akshat2, title: 'The Naga Warriors' },
      { cover: akshat3, title: 'The Hidden Hindu: Book 3' },
    ],
  },
  {
    id: 'jk-rowling',
    name: 'J.K. Rowling',
    photo: jk,
    books: [
      { cover: jk1, title: 'Harry Potter: The Complete Collection' },
      { cover: jk2, title: 'Harry Potter Wizarding Almanac' },
      { cover: jk3, title: "Harry Potter and the Philosopher's Stone" },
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
  },
  {
    id: 2,
    author: 'Vikram S.',
    rating: 4,
    date: '04 Oct 2026',
    verified: true,
    title: 'Great value paperback',
    body: 'Arrived neatly packed with clean margins. Slow-burn mystery that rewards patient reading.',
  },
  {
    id: 3,
    author: 'Priya M.',
    rating: 5,
    date: '22 Sep 2026',
    verified: true,
    title: 'Loved every page',
    body: 'The story moves quickly and the characters feel real. Print is clear and easy on the eyes.',
  },
  {
    id: 4,
    author: 'Rahul K.',
    rating: 4,
    date: '10 Sep 2026',
    verified: true,
    title: 'Good gift option',
    body: 'Bought it for a friend. The cover looks great and delivery was on time.',
  },
];

function ProductDetailandReview() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [userRating, setUserRating] = useState(0);
  const [userName, setUserName] = useState('');
  const [userTitle, setUserTitle] = useState('');
  const [userBody, setUserBody] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [writeReview, setWriteReview] = useState(false);

  useEffect(() => {
    if (!showAll && !writeReview) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowAll(false);
        setWriteReview(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [showAll, writeReview]);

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
    };

    setReviews((prev) => [newReview, ...prev]);
    setUserName('');
    setUserTitle('');
    setUserBody('');
    setUserRating(0);
    setWriteReview(false);
  };

  const renderReview = (review) => (
    <article className="pdr-review-card" key={review.id}>
      <div className="pdr-review-top">
        <span className="pdr-review-author">{review.author}</span>
        <span className="pdr-review-stars">
          {'★'.repeat(review.rating)}
          {'☆'.repeat(5 - review.rating)}
        </span>
      </div>
      <h4 className="pdr-review-title">{review.title}</h4>
      <p className="pdr-review-body">{review.body}</p>
      <div className="pdr-review-meta">
        <span>{review.date}</span>
        {review.verified && <span className="pdr-verified">Verified Purchase</span>}
      </div>
    </article>
  );

  return (
    <section className="pdr-section" aria-label="Product details and customer reviews">
      <div className="pdr-grid">
        {/* Left: Authors + Books (66.66%) */}
        <div className="pdr-details-col">
          <div className="pdr-header">
            <div className="pdr-brand-mark" aria-hidden="true">DE</div>
            <div>
              <p className="pdr-eyebrow">Publisher &amp; Edition Overview</p>
              <h2 className="pdr-heading">
                Literary Fiction Paperback Collection &amp; Author Spotlight
              </h2>
            </div>
          </div>

          <div className="pdr-authors-section">
            <h3 className="pdr-subheading">Authors &amp; Other Books</h3>

            {AUTHORS_SHOWCASE.map((author) => (
              <div className="pdr-author-row" key={author.id}>
                <div className="pdr-author-profile">
                  <img
                    src={author.photo}
                    alt={`${author.name} portrait`}
                    className="pdr-author-photo"
                  />
                  <h4 className="pdr-author-name">{author.name}</h4>
                </div>

                <div className="pdr-books-block">
                  <div className="pdr-books-head">
                    <h4 className="pdr-books-heading">Books by {author.name}</h4>
                    <button type="button" className="pdr-see-more">See more ›</button>
                  </div>

                  <div className="pdr-books-row">
                    {author.books.map((book) => (
                      <div className="pdr-book-item" key={book.title}>
                        <img src={book.cover} alt={book.title} className="pdr-book-cover" />
                        <div className="pdr-book-info">
                          <p className="pdr-book-title">{book.title}</p>
                          <span className="pdr-book-format">Paperback</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Reviews (33.33%) */}
        <aside className="pdr-reviews-col" aria-label="Ratings and reviews">
          <button type="button" className="wRbtn" onClick={() => setWriteReview(true)}>
            Write Review
          </button>

          <div className="pdr-review-list">
            <h3 className="pdr-reviews-heading">Top Customer Reviews</h3>
            {reviews.slice(0, 4).map(renderReview)}
            <button type="button" className="pdr-load-btn" onClick={() => setShowAll(true)}>
              Load More
            </button>
          </div>

          {writeReview &&
            createPortal(
              <div className="pdr-modal-overlay" onClick={() => setWriteReview(false)}>
                <div
                  className="pdr-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Write a review"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="pdr-modal-head">
                    <h3>Write a Rating &amp; Review</h3>
                    <button type="button" onClick={() => setWriteReview(false)} aria-label="Close">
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
                            className={`pdr-star-btn ${userRating >= star ? 'is-selected' : ''}`}
                            onClick={() => setUserRating(star)}
                            aria-label={`${star} star`}
                          >
                            ★
                          </button>
                        ))}
                        <span className="pdr-star-value">{userRating} / 5</span>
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
                      <button type="submit" className="pdr-submit-btn" disabled={userRating === 0}>
                        Submit Review
                      </button>
                    </form>
                  </div>
                </div>
              </div>,
              document.body
            )}

          {showAll &&
            createPortal(
              <div className="pdr-modal-overlay" onClick={() => setShowAll(false)}>
                <div
                  className="pdr-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label="All reviews"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="pdr-modal-head">
                    <h3>All Reviews ({reviews.length})</h3>
                    <button type="button" onClick={() => setShowAll(false)} aria-label="Close">
                      ✕
                    </button>
                  </div>
                  <div className="pdr-modal-body">{reviews.map(renderReview)}</div>
                </div>
              </div>,
              document.body
            )}
        </aside>
      </div>
    </section>
  );
}

export default ProductDetailandReview;