import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-links">
          <Link to="/terms">Terms of Service</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/support">Support</Link>
        </div>
        <p>&copy; 2025 MusicStream. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;