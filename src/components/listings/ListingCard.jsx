import { Link } from 'react-router-dom';
import { MapPin, Wifi, Car, Dumbbell, Wind, Shield, Star, Heart, Eye, CheckCircle, Zap, BedDouble } from 'lucide-react';
import AIMatchBadge from '../ai/AIMatchBadge';
import './ListingCard.css';

const AMENITY_ICONS = {
  WiFi: <Wifi size={12} />,
  AC: <Wind size={12} />,
  Parking: <Car size={12} />,
  Gym: <Dumbbell size={12} />,
  Security: <Shield size={12} />,
};

const TYPE_COLORS = {
  Apartment: 'badge-primary',
  PG: 'badge-accent',
  Room: 'badge-success',
  House: 'badge-warning',
};

export default function ListingCard({ listing, featured = false }) {
  const {
    id, title, type, subtype, rent, location,
    images, amenities, furnishing, aiScore,
    views, isVerified, isFeatured, owner,
    availableFrom,
  } = listing;

  const formattedRent = new Intl.NumberFormat('en-IN').format(rent);
  const availDate = new Date(availableFrom).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  return (
    <div className={`listing-card card card-hover ${featured ? 'listing-card--featured' : ''}`}>
      {/* Image */}
      <div className="listing-card__img-wrap">
        <Link to={`/listings/${id}`}>
          <img
            src={images[0]}
            alt={title}
            className="listing-card__img"
            loading="lazy"
          />
        </Link>

        {/* Overlay badges */}
        <div className="listing-card__img-badges">
          <span className={`badge ${TYPE_COLORS[type] || 'badge-muted'}`}>{type}</span>
          {isFeatured && <span className="badge badge-accent"><Star size={10} fill="currentColor" /> Featured</span>}
        </div>

        {/* AI Score */}
        <div className="listing-card__ai-score">
          <AIMatchBadge score={aiScore} size="sm" />
        </div>

        {/* Wishlist */}
        <button className="listing-card__wishlist btn btn-icon" title="Save listing" id={`wishlist-${id}`}>
          <Heart size={16} />
        </button>
      </div>

      {/* Body */}
      <div className="listing-card__body">
        <div className="listing-card__meta">
          <span className="badge badge-muted text-xs">{subtype}</span>
          {isVerified && (
            <span className="listing-card__verified">
              <CheckCircle size={12} /> Verified
            </span>
          )}
        </div>

        <Link to={`/listings/${id}`}>
          <h3 className="listing-card__title">{title}</h3>
        </Link>

        <div className="listing-card__location">
          <MapPin size={13} />
          <span>{location.locality}</span>
        </div>

        {/* Amenities */}
        <div className="listing-card__amenities">
          {amenities.slice(0, 4).map(a => (
            <span key={a} className="listing-card__amenity">
              {AMENITY_ICONS[a] || <BedDouble size={12} />}
              {a}
            </span>
          ))}
          {amenities.length > 4 && (
            <span className="listing-card__amenity listing-card__amenity--more">+{amenities.length - 4}</span>
          )}
        </div>

        <div className="listing-card__footer">
          <div>
            <div className="listing-card__rent">
              ₹{formattedRent}<span className="listing-card__rent-period">/mo</span>
            </div>
            <div className="listing-card__available">
              <Zap size={11} /> Available {availDate}
            </div>
          </div>

          <div className="listing-card__owner">
            <img src={owner.avatar} alt={owner.name} className="listing-card__owner-avatar" />
            <div className="listing-card__views">
              <Eye size={11} />
              <span>{views}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
