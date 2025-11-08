import React from 'react'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Find Your <span className="gradient-text">Sukoon</span>
          </h1>
          <p className="hero-subtitle">
            Take control of your digital habits with intelligent time budgeting, 
            focus sessions, and mindful reminders.
          </p>
          <div className="hero-buttons">
            <a 
              href="https://github.com/herilshah/Sukoon/releases" 
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download APK
            </a>
            <a 
              href="https://github.com/herilshah/Sukoon/" 
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="phone-mockup">
            <div className="phone-screen">
              <div className="app-preview">
                <div className="app-header">Sukoon</div>
                <div className="app-content">
                  <div className="feature-dot"></div>
                  <div className="feature-dot"></div>
                  <div className="feature-dot"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-wave">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor"/>
        </svg>
      </div>
    </section>
  )
}

export default Hero

