import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Mail, Phone, Globe, Share2, Link2, ExternalLink } from 'lucide-react';
import './Footer.css';

const FOOTER_LINKS = {
  Product: [
    { label: 'Find Rooms', to: '/listings' },
    { label: 'Find Flatmates', to: '/flatmates' },
    { label: 'Post a Listing', to: '/post-listing' },
    { label: 'AI Matching', to: '/#how-it-works' },
  ],
  Company: [
    { label: 'About Us', to: '/#' },
    { label: 'Blog', to: '/#' },
    { label: 'Press', to: '/#' },
    { label: 'Careers', to: '/#' },
  ],
  Support: [
    { label: 'Help Center', to: '/#' },
    { label: 'Safety Tips', to: '/#' },
    { label: 'Community', to: '/#' },
    { label: 'Contact Us', to: '/#' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/#' },
    { label: 'Terms of Service', to: '/#' },
    { label: 'Cookie Policy', to: '/#' },
  ],
};

const CITIES = ['Mumbai', 'Bangalore', 'Delhi', 'Pune', 'Hyderabad', 'Chennai', 'Noida', 'Gurgaon'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* Top Grid */}
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <div className="footer__logo-icon"><Sparkles size={16} /></div>
              <span>Room<span className="gradient-text">Match</span> <span className="footer__ai-tag">AI</span></span>
            </Link>
            <p className="footer__tagline">
              India's smartest rent & flatmate finder. Powered by AI compatibility matching to help you find your perfect home and housemates.
            </p>
            <div className="footer__contact">
              <a href="mailto:hello@roommatch.ai" className="footer__contact-item">
                <Mail size={14} /> hello@roommatch.ai
              </a>
              <a href="tel:+918888888888" className="footer__contact-item">
                <Phone size={14} /> +91 88888 88888
              </a>
              <span className="footer__contact-item">
                <MapPin size={14} /> Bangalore, India
              </span>
            </div>
            <div className="footer__social">
              <a href="#" className="footer__social-btn" title="Website"><Globe size={16} /></a>
              <a href="#" className="footer__social-btn" title="Share"><Share2 size={16} /></a>
              <a href="#" className="footer__social-btn" title="LinkedIn"><Link2 size={16} /></a>
              <a href="#" className="footer__social-btn" title="GitHub"><ExternalLink size={16} /></a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="footer__col">
              <h4 className="footer__col-title">{title}</h4>
              <ul className="footer__col-links">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="footer__link">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Cities */}
        <div className="footer__cities">
          <span className="footer__cities-label">Listings in:</span>
          {CITIES.map(city => (
            <Link key={city} to={`/listings?city=${city}`} className="footer__city-tag">{city}</Link>
          ))}
        </div>

        <hr className="divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="text-secondary text-sm">© 2026 RoomMatch AI. All rights reserved. Made with ❤️ in India.</p>
          <div className="footer__badges">
            <span className="badge badge-success">🔒 SSL Secured</span>
            <span className="badge badge-primary">🤖 AI Powered</span>
            <span className="badge badge-muted">🇮🇳 Made in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
