const Terms = () => {
  return (
    <div className="page-content">
      <h1>Terms of Service</h1>
      
      <div className="content-section">
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Last updated: January 1, 2025
        </p>
        
        <h2>1. Acceptance of Terms</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          By accessing and using MusicStream, you accept and agree to be bound by the terms 
          and provision of this agreement. If you do not agree to abide by the above, please 
          do not use this service.
        </p>
      </div>

      <div className="content-section">
        <h2>2. Use License</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          Permission is granted to temporarily download one copy of MusicStream per device 
          for personal, non-commercial transitory viewing only. This is the grant of a license, 
          not a transfer of title, and under this license you may not:
        </p>
        <ul style={{ lineHeight: '1.8', color: '#666', marginLeft: '2rem' }}>
          <li>modify or copy the materials</li>
          <li>use the materials for any commercial purpose or for any public display</li>
          <li>attempt to reverse engineer any software contained on the website</li>
          <li>remove any copyright or other proprietary notations from the materials</li>
        </ul>
      </div>

      <div className="content-section">
        <h2>3. User Accounts</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          When you create an account with us, you must provide information that is accurate, 
          complete, and current at all times. You are responsible for safeguarding the password 
          and for all activities that occur under your account.
        </p>
      </div>

      <div className="content-section">
        <h2>4. Music Content</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          All music content on MusicStream is provided through third-party APIs and platforms. 
          We do not own or control the music content and are not responsible for its availability, 
          quality, or accuracy.
        </p>
      </div>

      <div className="content-section">
        <h2>5. Prohibited Uses</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          You may not use our service for any unlawful purpose or to solicit others to perform 
          unlawful acts. You may not violate any international, federal, provincial, or state 
          regulations, rules, or laws.
        </p>
      </div>

      <div className="content-section">
        <h2>6. Disclaimer</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          The information on this website is provided on an "as is" basis. To the fullest extent 
          permitted by law, this Company excludes all representations, warranties, conditions and 
          terms relating to our website and the use of this website.
        </p>
      </div>

      <div className="content-section">
        <h2>7. Contact Information</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          If you have any questions about these Terms of Service, please contact us at:
        </p>
        <p style={{ color: '#666' }}>
          Email: legal@musicstream.com<br />
          Phone: +1 (555) 123-4567<br />
          Address: 123 Music Street, Sound City, SC 12345
        </p>
      </div>
    </div>
  );
};

export default Terms;