import React, { useState } from 'react';
import "./SecondSectionProductDetails.css";
import book1 from "../assets/books/book1.webp";
import book2 from "../assets/books/book2.avif";
import book3 from "../assets/books/book3.jpg";
import book4 from "../assets/books/book4.webp";
import book5 from "../assets/books/book5.jpg";
import book6 from "../assets/books/book6.webp";
import book7 from "../assets/books/book7.avif";
import book8 from "../assets/books/book8.webp";
import book9 from "../assets/books/book9.webp";
import book10 from "../assets/books/book10.jpg";

const ITEMS_PER_PAGE = 10; 

const productItem = [
  { name: "Book1",  icon: book1,  price: 12059, mrp: 14099 },
  { name: "Book2",  icon: book2,  price: 8099,  mrp: 9099  },
  { name: "Book3",  icon: book3,  price: 12059, mrp: 13099 },
  { name: "Book4",  icon: book4,  price: 12059, mrp: 13099 },
  { name: "Book5",  icon: book5,  price: 12059, mrp: 13099 },
  { name: "Book6",  icon: book6,  price: 13049, mrp: 14099 },
  { name: "Book7",  icon: book7,  price: 11069, mrp: 12099 },
  { name: "Book8",  icon: book8,  price: 12099, mrp: 1232   },
  { name: "Book9",  icon: book9,  price: 1399, mrp: 1234   },
  { name: "Book10", icon: book10, price: 1259, mrp: 1399 },
];

function SecondSectionProductDetails({onImageChange}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState(0); 

  const totalPages = Math.ceil(productItem.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = productItem.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  const handleBookClick = (item)=>{
    setSelected(productItem.indexOf(item))
if(onImageChange){
    onImageChange(item.icon);
}
  }

  return (
    <div className="second-section">
      <h3 className="book-title">
        Books: <span>Novel</span>
      </h3>

      <div className="book-grid">
        {currentItems.map((item, index) => {
          const globalIndex = startIndex + index;
          return (
            <div
              className={`book-card ${selected === globalIndex ? 'selected' : ''}`}
              key={globalIndex}
              onClick={()=>handleBookClick(item)}
            >
              <div className="book-image-wrap">
                <img src={item.icon} alt={item.name} />
              </div>
              <div className="book-price">
                <span className="current-price">₹{item.price.toFixed(2)}</span>
                {item.mrp && (
                  <span className="mrp-price">₹{item.mrp.toFixed(2)}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pagination">
        <button
          className="page-btn"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          &lt;
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            className={`page-btn ${currentPage === page ? 'active' : ''}`}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        ))}
        <button
          className="page-btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          &gt;
        </button>
      </div>
    </div>
  );
}

export default SecondSectionProductDetails;