import React, { useState } from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import "./Footer.css";
import { FaXTwitter } from "react-icons/fa6";

const linkGroups = [
  {
    title: "Shop Categories",
    links: ["Men's Wear", "Women Fashion", "Kids Fashion", "Skin Care"],
  },
  {
    title: "Resources",
    links: [
      "Warranty Policy",
      "Shipping & Returns",
      "Privacy Policy",
      "Blogs",
      "Pages",
    ],
  },
  {
    title: "Follow Us On",
    links: ["Facebook", "Instagram"],
  },
];

function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
    setTimeout(() => setDone(false), 2500);
  };

  return (
    <footer className="dsf-footer">
    
      <div className="dsf-curve" aria-hidden="true" />

      <div className="dsf-inner dsf-brand">
  <a href="/" className="dsf-logo">
    Demo<span>Shop</span>
  </a>
</div>
      <div className="dsf-newsletter">
        <h2>Subscribe to our newsletter</h2>
        <p>to stay up to date on all the latest news and offers from us</p>

        <form className="dsf-form" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
          />
          <button type="submit">{done ? "Done!" : "Subscribe"}</button>
        </form>
      </div>

      <div className="dsf-inner">
       
        <div className="dsf-links">
          {linkGroups.map((group) => (
            <div className="dsf-links-col" key={group.title}>
              <h4>{group.title}</h4>
              <ul>
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#!">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="dsf-links-col dsf-social-col">
            <div className="dsf-social">
              <a href="#!" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#!" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#!" aria-label="twitter">
                <FaXTwitter />
              </a>
            </div>
          </div>
        </div>
      </div>

     
      <div className="dsf-bottom">
        <span>© 2026 DemoShop. All rights reserved.</span>
        <span>Designed &amp; developed in Gurgaon</span>
      </div>
    </footer>
  );
}

export default Footer;