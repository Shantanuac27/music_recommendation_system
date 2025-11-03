const Support = () => {
  return (
    <div className="page-content">
      <h1>Support Center</h1>
      
      <div className="content-section">
        <p style={{ lineHeight: '1.6', color: '#666', marginBottom: '2rem' }}>
          Welcome to the MusicStream Support Center. Here you'll find help articles, 
          troubleshooting guides, and ways to get in touch with our support team.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        <div className="content-section">
          <h2>🚀 Getting Started</h2>
          <ul style={{ lineHeight: '1.8', color: '#666' }}>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>How to create an account</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Setting up your profile</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Finding and playing music</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Creating your first playlist</a></li>
          </ul>
        </div>

        <div className="content-section">
          <h2>🎵 Music & Playback</h2>
          <ul style={{ lineHeight: '1.8', color: '#666' }}>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Troubleshooting playback issues</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Why some songs won't play</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Managing your liked songs</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Using search and filters</a></li>
          </ul>
        </div>

        <div className="content-section">
          <h2>👤 Account & Settings</h2>
          <ul style={{ lineHeight: '1.8', color: '#666' }}>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Changing your password</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Updating profile information</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Privacy settings</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Deleting your account</a></li>
          </ul>
        </div>

        <div className="content-section">
          <h2>🔧 Technical Issues</h2>
          <ul style={{ lineHeight: '1.8', color: '#666' }}>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>App won't load or crashes</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Audio quality problems</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Browser compatibility</a></li>
            <li><a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Mobile device issues</a></li>
          </ul>
        </div>
      </div>

      <div className="content-section">
        <h2>📞 Contact Support</h2>
        <p style={{ color: '#666', marginBottom: '1.5rem' }}>
          Can't find what you're looking for? Our support team is here to help!
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ color: '#333', marginBottom: '1rem' }}>💬 Live Chat</h3>
            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Get instant help from our support team
            </p>
            <button className="btn btn-primary">Start Chat</button>
            <p style={{ color: '#999', fontSize: '0.8rem', marginTop: '0.5rem' }}>
              Available 24/7
            </p>
          </div>

          <div style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ color: '#333', marginBottom: '1rem' }}>📧 Email Support</h3>
            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Send us a detailed message
            </p>
            <a href="mailto:support@musicstream.com" className="btn btn-primary" style={{ textDecoration: 'none' }}>
              Email Us
            </a>
            <p style={{ color: '#999', fontSize: '0.8rem', marginTop: '0.5rem' }}>
              Response within 24 hours
            </p>
          </div>

          <div style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ color: '#333', marginBottom: '1rem' }}>📞 Phone Support</h3>
            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Speak directly with our team
            </p>
            <a href="tel:+15551234567" className="btn btn-primary" style={{ textDecoration: 'none' }}>
              Call Now
            </a>
            <p style={{ color: '#999', fontSize: '0.8rem', marginTop: '0.5rem' }}>
              Mon-Fri: 9AM-6PM EST
            </p>
          </div>
        </div>
      </div>

      <div className="content-section">
        <h2>🐛 Report a Bug</h2>
        <p style={{ color: '#666', marginBottom: '1rem' }}>
          Found a bug or experiencing unexpected behavior? Help us improve MusicStream by reporting it.
        </p>
        <form style={{ maxWidth: '600px' }}>
          <div className="form-group">
            <label htmlFor="bug-title">Bug Title *</label>
            <input
              type="text"
              id="bug-title"
              name="bug-title"
              required
              placeholder="Brief description of the issue"
            />
          </div>

          <div className="form-group">
            <label htmlFor="bug-description">Detailed Description *</label>
            <textarea
              id="bug-description"
              name="bug-description"
              required
              rows="4"
              placeholder="Please describe what happened, what you expected to happen, and steps to reproduce the issue..."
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

          <div className="form-group">
            <label htmlFor="browser">Browser/Device</label>
            <input
              type="text"
              id="browser"
              name="browser"
              placeholder="e.g., Chrome 91, Safari on iPhone, etc."
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Submit Bug Report
          </button>
        </form>

        <div style={{ background: '#d1ecf1', color: '#0c5460', padding: '1rem', borderRadius: '5px', marginTop: '1rem', fontSize: '0.9rem' }}>
          <strong>Demo Note:</strong> This is a demo bug report form. In a real application, this would be sent to our development team.
        </div>
      </div>

      <div className="content-section">
        <h2>💡 Feature Requests</h2>
        <p style={{ color: '#666', marginBottom: '1rem' }}>
          Have an idea for a new feature or improvement? We'd love to hear from you!
        </p>
        <a href="/contact" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
          Submit Feature Request
        </a>
      </div>

      <div className="content-section">
        <h2>📚 Additional Resources</h2>
        <ul style={{ lineHeight: '1.8', color: '#666' }}>
          <li><a href="/faq" style={{ color: '#007bff', textDecoration: 'none' }}>Frequently Asked Questions</a></li>
          <li><a href="/about" style={{ color: '#007bff', textDecoration: 'none' }}>About MusicStream</a></li>
          <li><a href="/terms" style={{ color: '#007bff', textDecoration: 'none' }}>Terms of Service</a></li>
          <li><a href="/privacy" style={{ color: '#007bff', textDecoration: 'none' }}>Privacy Policy</a></li>
        </ul>
      </div>
    </div>
  );
};

export default Support;