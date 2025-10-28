import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <h2>Edusity</h2>
          <p>Empowering students to shape the future with knowledge and innovation.</p>
        </div>

        <div className="footer-right">
          <p>Email: info@edusity.com</p>
          <p>Phone: +1 234 567 890</p>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f">Facebook</i></a>
            <a href="#"><i className="fab fa-twitter">Twitter</i></a>
            <a href="#"><i className="fab fa-linkedin-in">Linkedin</i></a>
            <a href="#"><i className="fab fa-instagram">Instagram</i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Edusity. All rights reserved.</p>
      </div>
    </footer>
  );
}
