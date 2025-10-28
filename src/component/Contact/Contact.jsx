import React from "react"
import "./Contact.css"; // import CSS

export default function Contact() {
    return (
  <div class="contact-container">
    <div class="contact-wrapper">
      <div class="contact-info">
        <h1>Get in touch:</h1>
        <p>Fill in the form to start a conversation</p>

        <div class="info-item">
          <span class="icon">📍</span>
          <div>Vijay Nagar , Indore (MP)</div>
        </div>

        <div class="info-item">
          <span class="icon">📞</span>
          <div>+91 9303975362</div>
        </div>

        <div class="info-item">
          <span class="icon">✉️</span>
          <div>abhayjumhare@gmail.com</div>
        </div>
      </div>

      <form class="contact-form">
        <div class="form-group">
          <label for="name">Full Name</label>
          <input type="text" id="name" placeholder="Full Name" />
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" placeholder="Email" />
        </div>

        <div class="form-group">
          <label for="tel">Number</label>
          <input type="tel" id="tel" placeholder="Telephone Number" />
        </div>

        <button type="submit" class="btn">Submit</button>
      </form>
    </div>
  </div>
    )
}