const Contact = () => {
  return (
    <div className="page-content">
      <h1>Contact Us</h1>
      
      <div className="content-section">
        <p style={{ lineHeight: '1.6', color: '#666', marginBottom: '2rem' }}>
          We'd love to hear from you! Get in touch with us using any of the methods below, 
          or fill out our contact form and we'll get back to you as soon as possible.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        <div className="content-section">
          <h2>📧 Email Us</h2>
          <p style={{ color: '#666', marginBottom: '1rem' }}>
            For general inquiries and support:
          </p>
          <p style={{ color: '#007bff', fontWeight: 'bold' }}>hello@musicstream.com</p>
          <p style={{ color: '#666', marginTop: '1rem' }}>
            For business partnerships:
          </p>
          <p style={{ color: '#007bff', fontWeight: 'bold' }}>business@musicstream.com</p>
        </div>

        <div className="content-section">
          <h2>📞 Call Us</h2>
          <p style={{ color: '#666', marginBottom: '1rem' }}>
            Customer Support:
          </p>
          <p style={{ color: '#007bff', fontWeight: 'bold' }}>+1 (555) 123-4567</p>
          <p style={{ color: '#666', marginTop: '1rem' }}>
            Business Line:
          </p>
          <p style={{ color: '#007bff', fontWeight: 'bold' }}>+1 (555) 987-6543</p>
          <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Mon-Fri: 9AM-6PM EST
          </p>
        </div>
      </div>

      <div className="content-section">
        <h2>🏢 Visit Our Office</h2>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          <strong>MusicStream Headquarters</strong><br />
          123 Music Street, Suite 456<br />
          Sound City, SC 12345<br />
          United States
        </p>
        <p style={{ color: '#666', marginTop: '1rem' }}>
          <strong>Office Hours:</strong><br />
          Monday - Friday: 9:00 AM - 6:00 PM EST<br />
          Saturday: 10:00 AM - 4:00 PM EST<br />
          Sunday: Closed
        </p>
      </div>

      <div className="content-section">
        <h2>💬 Send Us a Message</h2>
        <form style={{ maxWidth: '600px' }}>
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="Enter your email address"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <input
              type="text"
              id="subject"
              name="subject"
              required
              placeholder="What is this regarding?"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              required
              rows="6"
              placeholder="Tell us how we can help you..."
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '1rem',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Send Message
          </button>
        </form>

        <div style={{ background: '#d1ecf1', color: '#0c5460', padding: '1rem', borderRadius: '5px', marginTop: '1rem', fontSize: '0.9rem' }}>
          <strong>Demo Note:</strong> This is a demo contact form. In a real application, this would send your message to our support team.
        </div>
      </div>

      <div className="content-section">
        <h2>🌐 Follow Us</h2>
        <p style={{ color: '#666', marginBottom: '1rem' }}>
          Stay connected with us on social media for the latest updates and music discoveries:
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
            📘 Facebook
          </a>
          <a href="#" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
            🐦 Twitter
          </a>
          <a href="#" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
            📷 Instagram
          </a>
          <a href="#" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
            💼 LinkedIn
          </a>
        </div>
      </div>

      <div className="content-section">
        <h2>❓ Frequently Asked Questions</h2>
        <p style={{ color: '#666' }}>
          Before reaching out, you might find the answer to your question in our 
          <a href="/faq" style={{ color: '#007bff', textDecoration: 'none', marginLeft: '0.25rem' }}>FAQ section</a>.
          We've compiled answers to the most common questions about using MusicStream.
        </p>
      </div>
    </div>
  );
};

export default Contact;