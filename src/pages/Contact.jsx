import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    setSent(true)
  }

  return (
    <div className="contact-page">
      <div className="contact-form">
        <div className="contact-header">
          <span className="section-tag">✦ Get In Touch</span>
          <h2 className="section-title">Contact Us</h2>
        </div>

        {sent ? (
          <div className="success-msg">
            <p>Message Sent! ✦</p>
            <p>We'll get back to you soon.</p>
          </div>
        ) : (
          <>
            {[['Name', 'name', 'text'], ['Email', 'email', 'email']].map(([label, key, type]) => (
              <div key={key} className="form-group">
                <label>{label.toUpperCase()}</label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={e => setForm({ ...form, [key]: e.target.value })}
                />
              </div>
            ))}
            <div className="form-group">
              <label>MESSAGE</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button onClick={handleSubmit} className="btn-primary submit-btn">Send Message</button>
          </>
        )}
      </div>
    </div>
  )
}