 
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="name">  <h1>Svarna Tales</h1></div>
      <div className="footer-container">
        <div className="footer-column">
        
          <h3>Useful Links</h3>
          <ul>
            <li><a href="#">Delivery Information</a></li>
            <li><a href="#">International Shipping</a></li>
            <li><a href="#">Payment Options</a></li>
            <li><a href="#">Track your Order</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Find a Store</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Information</h3>
          <ul>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Offers & Contest Details</a></li>
            <li><a href="#">Help & FAQs</a></li>
            <li><a href="#">About Us</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>
          <p>1800-266-0123</p>
          <h4 className='text-center'>Chat With Us</h4>
          <p>+91 12345 67890</p>
          <div className="icons">
            <a href="#"><i className="fas fa-comment-dots "></i></a>
            <a href="#"><i className="fas fa-envelope "></i></a>
            <a href="#"><i className="fas fa-search "></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="social">
          <span>Social: </span>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-facebook"></i></a>
          <a href="#"><i className="fab fa-youtube"></i></a>
        </div>
        <div className="bottom-links">
          <p className='text-white'>© 2025 Svarna Tales. All Rights Reserved.</p>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Disclaimer</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
