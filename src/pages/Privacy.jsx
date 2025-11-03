const Privacy = () => {
  return (
    <div className="page-content">
      <h1>Privacy Policy</h1>
      
      <div className="content-section">
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Last updated: January 1, 2025
        </p>
        
        <h2>1. Information We Collect</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          We collect information you provide directly to us, such as when you create an account, 
          use our services, or contact us for support. This may include your name, email address, 
          username, and music preferences.
        </p>
      </div>

      <div className="content-section">
        <h2>2. How We Use Your Information</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          We use the information we collect to:
        </p>
        <ul style={{ lineHeight: '1.8', color: '#666', marginLeft: '2rem' }}>
          <li>Provide, maintain, and improve our services</li>
          <li>Process transactions and send related information</li>
          <li>Send technical notices and support messages</li>
          <li>Respond to your comments and questions</li>
          <li>Personalize your music experience</li>
        </ul>
      </div>

      <div className="content-section">
        <h2>3. Information Sharing</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          We do not sell, trade, or otherwise transfer your personal information to third parties 
          without your consent, except as described in this policy. We may share your information 
          with trusted service providers who assist us in operating our website and conducting our business.
        </p>
      </div>

      <div className="content-section">
        <h2>4. Data Security</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          We implement appropriate security measures to protect your personal information against 
          unauthorized access, alteration, disclosure, or destruction. However, no method of 
          transmission over the internet is 100% secure.
        </p>
      </div>

      <div className="content-section">
        <h2>5. Cookies and Tracking</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          We use cookies and similar tracking technologies to enhance your experience on our website. 
          You can choose to disable cookies through your browser settings, but this may affect the 
          functionality of our service.
        </p>
      </div>

      <div className="content-section">
        <h2>6. Third-Party Services</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          Our service integrates with third-party music platforms and APIs. These services have 
          their own privacy policies, and we encourage you to review them. We are not responsible 
          for the privacy practices of these third-party services.
        </p>
      </div>

      <div className="content-section">
        <h2>7. Your Rights</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          You have the right to access, update, or delete your personal information. You may also 
          opt out of certain communications from us. To exercise these rights, please contact us 
          using the information provided below.
        </p>
      </div>

      <div className="content-section">
        <h2>8. Changes to This Policy</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          We may update this privacy policy from time to time. We will notify you of any changes 
          by posting the new policy on this page and updating the "Last updated" date.
        </p>
      </div>

      <div className="content-section">
        <h2>9. Contact Us</h2>
        <p style={{ lineHeight: '1.6', color: '#666' }}>
          If you have any questions about this Privacy Policy, please contact us at:
        </p>
        <p style={{ color: '#666' }}>
          Email: privacy@musicstream.com<br />
          Phone: +1 (555) 123-4567<br />
          Address: 123 Music Street, Sound City, SC 12345
        </p>
      </div>
    </div>
  );
};

export default Privacy;