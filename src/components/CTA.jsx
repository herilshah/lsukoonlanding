import React from 'react'
import './CTA.css'

function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Find Your Sukoon?</h2>
          <p className="cta-subtitle">
            Start building healthier digital habits today. Download the APK and take control of your screen time.
          </p>
          <div className="cta-buttons">
            <a 
              href="https://github.com/herilshah/Sukoon/releases" 
              className="btn btn-primary btn-large"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download APK
            </a>
            <a 
              href="https://github.com/herilshah/Sukoon/" 
              className="btn btn-secondary btn-large"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Source Code
            </a>
          </div>
          <div className="cta-features">
            <div className="cta-feature">
              <span className="check-icon">✓</span>
              <span>No account required</span>
            </div>
            <div className="cta-feature">
              <span className="check-icon">✓</span>
              <span>100% private & local</span>
            </div>
            <div className="cta-feature">
              <span className="check-icon">✓</span>
              <span>Free forever</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA

