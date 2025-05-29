import React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import './About.css';

const About = () => {
  return (
    <div className="page-container">
      <Navigation />
      <main className="page-content">
        <div className="about-container">
          <div className="about-content-wrapper">
            <div className="about-media">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              >
                <source src="/images/about/portfolio gif.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="about-content">
              <h1 className="about-title">About me</h1>
              <div className="about-subtitle">📷 I create images the customers didn't know they needed.</div>
              <div className="about-text">
                <p>
                  What I care about it not just to shoot a product, but bring it to life, create a feeling, draw eyes, have a meaning.
                </p>
                <p>
                  Since I was 10, I've always carried a camera on trips — disposable film cameras, whatever I could get my hands on. In journalism school, during a photojournalism class, my professor (Anastasatos) handed me his camera to "play with." A few days later, he said, "It would be a shame if you didn't pursue photography." I never forgot that.
                </p>
                <p>
                  I started by shooting friends' stores, creating promo content for the coffee places I hung out at. Then came my first real camera, my first set — and I never stopped. During my internship, I worked on sets with Kaplanidis, and that's when I realized something simple: this work doesn't tire me out — it fills me up. I'm drawn to being behind the lights and the lens, creating harmony between image and emotion.
                </p>
                <p>
                  Today I mostly shoot commercial images for products, food, and video — working with restaurants, breweries, wineries, and brands that need visuals that speak.
                </p>
                <p>
                  I don't see clients as "clients." I want them to feel like they've handed the project to their best friend — someone they can joke around with, but who they fully trust to deliver. I'm not just here to hand over some files. I want to see their business grow because we did something great together. That's what really matters to me.
                </p>
                <p>
                  As for my style? Sunny, clean, with a summer mood. I want the viewer to get lost in the image, to wonder whether they're looking at just a glass of wine… or something more. I want them to pause, to feel something.
                </p>
                <p>
                  What I often say — and truly stand by — is: I want to create images the client didn't know they wanted. To show them what they had in mind… and then just a little more.
                </p>
              </div>
            </div>
          </div>
          <div className="about-cta">
            <h2 className="about-question">Do you want to create something unique with me?</h2>
            <a href="/contact" className="about-contact-button">Contact me</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About; 