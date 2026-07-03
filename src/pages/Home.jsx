import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, MapPin, Sparkles, ArrowRight, Star, Shield, Zap,
  Users, Home as HomeIcon, TrendingUp, ChevronRight, CheckCircle,
  Building, Heart
} from 'lucide-react';
import { mockListings, mockFlatmates, CITIES } from '../data/mockData';
import ListingCard from '../components/listings/ListingCard';
import FlatmateCard from '../components/flatmates/FlatmateCard';
import './Home.css';

const STATS = [
  { value: '50K+', label: 'Active Listings', icon: HomeIcon },
  { value: '120K+', label: 'Happy Tenants', icon: Users },
  { value: '98%', label: 'Match Success', icon: Star },
  { value: '25+', label: 'Cities Covered', icon: MapPin },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Search,
    title: 'Search & Filter',
    desc: 'Browse thousands of verified listings. Use smart filters for city, budget, room type, and amenities.',
    color: 'var(--color-primary)',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'AI Compatibility',
    desc: 'Our Gemini AI analyzes 15+ lifestyle parameters to score your compatibility with listings and flatmates.',
    color: 'var(--color-accent)',
  },
  {
    step: '03',
    icon: Heart,
    title: 'Send Interest',
    desc: 'Found a great match? Send an interest request. Connect and chat once the owner accepts.',
    color: 'var(--color-success)',
  },
  {
    step: '04',
    icon: CheckCircle,
    title: 'Move In!',
    desc: 'Finalize your deal, schedule visits, and move into your perfect home stress-free.',
    color: 'var(--color-info)',
  },
];

const FEATURES = [
  { icon: Sparkles, title: 'AI Matching Engine', desc: 'Gemini-powered compatibility scoring across 15+ lifestyle parameters.' },
  { icon: Shield, title: 'Verified Listings', desc: 'Every listing goes through identity verification and document checks.' },
  { icon: Zap, title: 'Instant Connect', desc: 'Real-time chat powered by Socket.io once a request is accepted.' },
  { icon: TrendingUp, title: 'Market Insights', desc: 'Live rent data and area analysis to help you make informed decisions.' },
  { icon: Building, title: 'All Property Types', desc: 'Apartments, PGs, shared rooms, independent houses — all in one place.' },
  { icon: Users, title: 'Flatmate Network', desc: 'Find roommates who match your vibe, schedule, and lifestyle preferences.' },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCity, setSearchCity] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity) params.set('city', searchCity);
    if (searchQuery) params.set('q', searchQuery);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <div className="home page-enter">
      {/* ===== HERO ===== */}
      <section className="hero bg-mesh">
        <div className="hero__bg-orbs">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
          <div className="hero__orb hero__orb--3" />
        </div>

        <div className="container hero__inner">
          <div className="hero__content">
            <div className="hero__eyebrow animate-fade-in">
              <Sparkles size={14} />
              <span>Powered by Gemini AI</span>
            </div>

            <h1 className="hero__title animate-slide-up">
              Find Your Perfect
              <span className="gradient-text"> Home</span> &<br />
              <span className="gradient-text">Flatmate</span> — Smarter
            </h1>

            <p className="hero__subtitle animate-slide-up" style={{ animationDelay: '100ms' }}>
              India's most intelligent rent & roommate finder. AI-powered compatibility matching
              helps you discover rooms and flatmates that truly fit your lifestyle.
            </p>

            {/* Search Bar */}
            <form className="hero__search animate-slide-up" style={{ animationDelay: '200ms' }} onSubmit={handleSearch}>
              <div className="hero__search-city">
                <MapPin size={16} className="hero__search-icon" />
                <select
                  id="hero-city-select"
                  className="form-input form-select hero__search-select"
                  value={searchCity}
                  onChange={e => setSearchCity(e.target.value)}
                >
                  <option value="">All Cities</option>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="hero__search-divider" />
              <div className="hero__search-input-wrap">
                <Search size={16} className="hero__search-icon" />
                <input
                  id="hero-search-input"
                  type="text"
                  className="form-input hero__search-input"
                  placeholder="Search area, locality, landmark..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
              <button type="submit" id="hero-search-btn" className="btn btn-primary btn-lg hero__search-btn">
                <Search size={18} /> Search
              </button>
            </form>

            {/* Quick Tags */}
            <div className="hero__tags animate-fade-in" style={{ animationDelay: '300ms' }}>
              <span className="hero__tag-label">Popular:</span>
              {['Koramangala', 'Bandra West', 'Hinjewadi', 'Jubilee Hills', 'Sector 17'].map(tag => (
                <button
                  key={tag}
                  className="hero__tag"
                  onClick={() => navigate(`/listings?q=${tag}`)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Hero Right — Featured Card Preview */}
          <div className="hero__preview animate-fade-in" style={{ animationDelay: '400ms' }}>
            <div className="hero__preview-card card-glass">
              <div className="hero__preview-header">
                <Sparkles size={14} style={{ color: 'var(--color-primary-light)' }} />
                <span>AI Top Pick For You</span>
              </div>
              <img
                src={mockListings[0].images[0]}
                alt={mockListings[0].title}
                className="hero__preview-img"
              />
              <div className="hero__preview-body">
                <h4>{mockListings[0].title}</h4>
                <div className="hero__preview-meta">
                  <MapPin size={12} />
                  <span>{mockListings[0].location.locality}</span>
                </div>
                <div className="hero__preview-footer">
                  <span className="hero__preview-rent">
                    ₹{new Intl.NumberFormat('en-IN').format(mockListings[0].rent)}/mo
                  </span>
                  <span className="badge badge-success">
                    {mockListings[0].aiScore}% Match
                  </span>
                </div>
              </div>
            </div>

            {/* Floating indicators */}
            <div className="hero__float-badge hero__float-badge--1 animate-float card-glass">
              <CheckCircle size={14} style={{ color: 'var(--color-success)' }} />
              <span>Verified Listing</span>
            </div>
            <div className="hero__float-badge hero__float-badge--2 animate-float card-glass" style={{ animationDelay: '1s' }}>
              <Users size={14} style={{ color: 'var(--color-accent)' }} />
              <span>+120K users</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="stats section-sm">
        <div className="container">
          <div className="stats__grid stagger-children">
            {STATS.map(({ value, label, icon: Icon }) => (
              <div key={label} className="stat-card card animate-fade-in">
                <div className="stat-card__icon">
                  <Icon size={22} />
                </div>
                <div className="stat-card__value">{value}</div>
                <div className="stat-card__label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED LISTINGS ===== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Handpicked for you</p>
              <h2 className="section-title">Featured <span className="gradient-text">Listings</span></h2>
              <p className="section-sub">Verified, available now, loved by tenants like you.</p>
            </div>
            <Link to="/listings" className="btn btn-outline hide-mobile">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="listings-grid stagger-children">
            {mockListings.filter(l => l.isFeatured).map(listing => (
              <ListingCard key={listing.id} listing={listing} featured />
            ))}
          </div>

          <div className="section-cta-mobile">
            <Link to="/listings" className="btn btn-outline">Browse All Listings <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="section how-it-works">
        <div className="container">
          <div className="section-header section-header--center">
            <p className="section-eyebrow">Simple Process</p>
            <h2 className="section-title">How <span className="gradient-text">RoomMatch AI</span> Works</h2>
            <p className="section-sub">Four simple steps to find your dream home and compatible flatmates.</p>
          </div>

          <div className="hiw-grid stagger-children">
            {HOW_IT_WORKS.map(({ step, icon: Icon, title, desc, color }, i) => (
              <div key={step} className="hiw-card card animate-fade-in">
                <div className="hiw-card__step" style={{ color }}>{step}</div>
                <div className="hiw-card__icon" style={{ background: `${color}15`, color }}>
                  <Icon size={24} />
                </div>
                <h3 className="hiw-card__title">{title}</h3>
                <p className="hiw-card__desc">{desc}</p>
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hiw-card__connector"><ChevronRight size={20} /></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TOP FLATMATES ===== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Compatibility Matching</p>
              <h2 className="section-title">Find Your <span className="gradient-text">Flatmates</span></h2>
              <p className="section-sub">Meet vetted, verified people looking for rooms just like you.</p>
            </div>
            <Link to="/flatmates" className="btn btn-outline hide-mobile">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="flatmates-grid stagger-children">
            {mockFlatmates.slice(0, 3).map(fm => (
              <FlatmateCard key={fm.id} flatmate={fm} />
            ))}
          </div>

          <div className="section-cta-mobile">
            <Link to="/flatmates" className="btn btn-outline">Find More Flatmates <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section features">
        <div className="container">
          <div className="section-header section-header--center">
            <p className="section-eyebrow">Why Choose Us</p>
            <h2 className="section-title">Everything You Need to <span className="gradient-text">Find Home</span></h2>
          </div>

          <div className="features-grid stagger-children">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="feature-card card animate-fade-in">
                <div className="feature-card__icon">
                  <Icon size={22} />
                </div>
                <h3 className="feature-card__title">{title}</h3>
                <p className="feature-card__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner__bg" />
            <div className="cta-banner__content">
              <div className="cta-banner__eyebrow">
                <Sparkles size={14} /> Start Today — It's Free
              </div>
              <h2 className="cta-banner__title">
                Your Perfect Room is<br />Just One Click Away
              </h2>
              <p className="cta-banner__sub">
                Join 120,000+ people who found their home using RoomMatch AI
              </p>
              <div className="cta-banner__actions">
                <Link to="/auth?mode=register" className="btn btn-primary btn-lg">
                  Get Started Free <ArrowRight size={18} />
                </Link>
                <Link to="/listings" className="btn btn-outline btn-lg cta-banner__secondary">
                  Browse Listings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
