import React from 'react'
import './Features.css'

function Features() {
  const features = [
    {
      icon: '⏱️',
      title: 'Time Budgeting',
      description: 'Set daily limits for distracting apps. Time only counts when you\'re actively using them, and budgets reset after 15 minutes away.'
    },
    {
      icon: '🧘',
      title: 'Zen Mode',
      description: 'Lock your device for focused sessions. Perfect for deep work, meditation, or simply disconnecting from digital distractions.'
    },
    {
      icon: '🍅',
      title: 'Pomodoro Timer',
      description: 'Stay focused with the proven Pomodoro technique. Work in focused intervals with built-in break reminders.'
    },
    {
      icon: '💧',
      title: 'Water Reminders',
      description: 'Gentle hydration reminders help you maintain healthy habits throughout your day.'
    },
    {
      icon: '🚫',
      title: 'Shorts Blocker',
      description: 'Automatically block YouTube Shorts, Instagram Reels, and TikTok feeds to prevent endless scrolling.'
    },
    {
      icon: '📊',
      title: 'Usage Reports',
      description: 'Weekly insights into your screen time and app usage patterns to help you make informed decisions.'
    }
  ]

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Powerful Features for Digital Wellness</h2>
          <p className="section-subtitle">
            Everything you need to build healthier phone habits and reclaim your time
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

