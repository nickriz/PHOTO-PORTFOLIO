import React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import './Contact.css';

function Contact() {
  return (
    <div className="page-container">
      <Navigation />
      <main className="page-content">
        <div className="contact-container">
          <h1 className="contact-title">Contact me at:</h1>
          <a href="mailto:maroulakisgiannos@gmail.com" className="contact-email">maroulakisgiannos@gmail.com</a>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Contact; 