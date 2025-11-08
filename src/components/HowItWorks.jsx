import React from 'react'
import './HowItWorks.css'

function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Set Your Budgets',
      description: 'Choose which apps to limit and set daily time budgets. The timer only runs when you\'re actively using those apps.'
    },
    {
      number: '2',
      title: 'Stay Focused',
      description: 'Use Zen Mode or Pomodoro sessions to lock your device and focus on what matters. No distractions, no interruptions.'
    },
    {
      number: '3',
      title: 'Build Better Habits',
      description: 'Get gentle reminders for hydration and track your progress with weekly usage reports.'
    },
    {
      number: '4',
      title: 'Enjoy Your Freedom',
      description: 'When budgets expire, take a break. After 15 minutes away, your budgets reset automatically.'
    }
  ]

  return (
    <section className="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            Simple, intelligent, and designed to help you succeed
          </p>
        </div>
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks

