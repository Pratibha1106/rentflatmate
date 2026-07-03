import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin, Wifi, Car, Dumbbell, Wind, Shield, BedDouble, Bath,
  ChevronLeft, ChevronRight, Share2, Heart, CheckCircle, Calendar,
  User, Phone, MessageSquare, Star, Zap, Home, Layers, Building
} from 'lucide-react';
import { mockListings } from '../data/mockData';
import AIMatchBadge from '../components/ai/AIMatchBadge';
import './ListingDetail.css';

const AMENITY_ICONS = {
  WiFi: Wifi, AC: Wind, Parking: Car, Gym: Dumbbell,
  Security: Shield, 'Power Backup': Zap, 'Swimming Pool': Layers,
};

export default function ListingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const listing = mockListings.find(l => l.id === id) || mockListings[0];
  const [imgIdx, setImgIdx] = useState(0);
  const [interestSent, setInterestSent] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { title, type, subtype, rent, deposit, location, images, amenities,
    furnishing, availableFrom, preferredTenants, petsAllowed, smokingAllowed,
    owner, aiScore, views, isVerified, description, floorArea, floor, totalFloors } = listing;

  const formattedRent = new Intl.NumberFormat('en-IN').format(rent);
  const formattedDeposit = new Intl.NumberFormat('en-IN').format(deposit);

  const related = mockListings.filter(l => l.id !== id && l.location.city === listing.location.city).slice(0, 3);

  return (
    <div className="detail page-enter">
      <div className="container">
        {/* Breadcrumb */}
        <div className="detail__breadcrumb">
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)}>
            <ChevronLeft size={16} /> Back to Listings
          </button>
          <span className="text-muted text-sm">
            {location.city} / {location.area} / {title.slice(0, 40)}...
          </span>
        </div>

        <div className="detail__layout">
          {/* LEFT: Images + Info */}
          <div className="detail__left">
            {/* Gallery */}
            <div className="detail__gallery">
              <div className="detail__gallery-main">
                <img src={images[imgIdx]} alt={title} className="detail__gallery-img" />
                {images.length > 1 && (
                  <>
                    <button className="detail__gallery-nav detail__gallery-nav--prev btn btn-icon" onClick={() => setImgIdx(i => (i - 1 + images.length) % images.length)}>
                      <ChevronLeft size={18} />
                    </button>
                    <button className="detail__gallery-nav detail__gallery-nav--next btn btn-icon" onClick={() => setImgIdx(i => (i + 1) % images.length)}>
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                <div className="detail__gallery-dots">
                  {images.map((_, i) => (
                    <button key={i} className={`detail__gallery-dot ${i === imgIdx ? 'detail__gallery-dot--active' : ''}`} onClick={() => setImgIdx(i)} />
                  ))}
                </div>
              </div>
              <div className="detail__gallery-thumbs">
                {images.map((img, i) => (
                  <img key={i} src={img} alt="" className={`detail__gallery-thumb ${i === imgIdx ? 'detail__gallery-thumb--active' : ''}`} onClick={() => setImgIdx(i)} />
                ))}
              </div>
            </div>

            {/* Title & Meta */}
            <div className="detail__header">
              <div className="detail__header-badges">
                <span className="badge badge-primary">{type}</span>
                <span className="badge badge-muted">{subtype}</span>
                {isVerified && <span className="badge badge-verified"><CheckCircle size={11} /> Verified</span>}
              </div>
              <h1 className="detail__title">{title}</h1>
              <div className="detail__location">
                <MapPin size={15} />
                <span>{location.locality}</span>
              </div>
              <div className="detail__stats-row">
                <div className="detail__stat"><Home size={14} />{floorArea} sq.ft</div>
                <div className="detail__stat"><Building size={14} />Floor {floor}/{totalFloors}</div>
                <div className="detail__stat"><Layers size={14} />{furnishing}</div>
                <div className="detail__stat"><Star size={14} />{views} views</div>
              </div>
            </div>

            {/* Description */}
            <div className="detail__section card">
              <h2 className="detail__section-title">About This Property</h2>
              <p className="detail__description">{description}</p>
            </div>

            {/* Amenities */}
            <div className="detail__section card">
              <h2 className="detail__section-title">Amenities</h2>
              <div className="detail__amenities">
                {amenities.map(a => {
                  const Icon = AMENITY_ICONS[a] || CheckCircle;
                  return (
                    <div key={a} className="detail__amenity-item">
                      <Icon size={18} />
                      <span>{a}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Preferences */}
            <div className="detail__section card">
              <h2 className="detail__section-title">Preferred Tenants & Rules</h2>
              <div className="detail__prefs">
                {preferredTenants.map(p => (
                  <span key={p} className="badge badge-primary">{p}</span>
                ))}
                <span className={`badge ${petsAllowed ? 'badge-success' : 'badge-danger'}`}>
                  {petsAllowed ? '🐾 Pets Allowed' : '🚫 No Pets'}
                </span>
                <span className={`badge ${smokingAllowed ? 'badge-warning' : 'badge-muted'}`}>
                  {smokingAllowed ? '🚬 Smoking OK' : '🚭 No Smoking'}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Card */}
          <aside className="detail__right">
            {/* Price Card */}
            <div className="detail__price-card card">
              <div className="detail__price-header">
                <div>
                  <div className="detail__price">₹{formattedRent}<span className="detail__price-period">/month</span></div>
                  <div className="detail__deposit">Security: ₹{formattedDeposit}</div>
                </div>
                <AIMatchBadge score={aiScore} size="lg" />
              </div>

              <div className="detail__available">
                <Calendar size={14} />
                Available from {new Date(availableFrom).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>

              {!interestSent ? (
                <button
                  id="send-interest-btn"
                  className="btn btn-primary btn-lg detail__interest-btn"
                  onClick={() => setShowModal(true)}
                >
                  <Heart size={18} /> Send Interest Request
                </button>
              ) : (
                <div className="detail__interest-sent">
                  <CheckCircle size={18} /> Interest Sent! Owner will respond soon.
                </div>
              )}

              <div className="detail__actions-row">
                <button className="btn btn-outline detail__action-btn" id="share-btn" onClick={() => navigator.clipboard?.writeText(window.location.href)}>
                  <Share2 size={15} /> Share
                </button>
                <button className="btn btn-outline detail__action-btn" id="wishlist-detail-btn">
                  <Heart size={15} /> Save
                </button>
              </div>
            </div>

            {/* Owner Card */}
            <div className="detail__owner-card card">
              <h3 className="detail__section-title">Listed By</h3>
              <div className="detail__owner">
                <img src={owner.avatar} alt={owner.name} className="detail__owner-avatar" />
                <div className="detail__owner-info">
                  <h4>{owner.name}</h4>
                  <p className="text-secondary text-sm">Property Owner</p>
                  {owner.verified && (
                    <span className="badge badge-verified" style={{ marginTop: '0.25rem' }}>
                      <CheckCircle size={10} /> Verified
                    </span>
                  )}
                </div>
              </div>
              <button id="chat-owner-btn" className="btn btn-outline" style={{ width: '100%' }}>
                <MessageSquare size={15} /> Chat with Owner
              </button>
            </div>

            {/* Safety */}
            <div className="detail__safety-card card">
              <Shield size={16} style={{ color: 'var(--color-success)' }} />
              <div>
                <p className="font-semibold text-sm">Safe & Verified</p>
                <p className="text-muted text-xs">Never pay before visiting. Report suspicious listings.</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Listings */}
        {related.length > 0 && (
          <section className="detail__related">
            <h2 className="detail__related-title">More in {location.city}</h2>
            <div className="detail__related-grid">
              {related.map(l => (
                <Link key={l.id} to={`/listings/${l.id}`} className="detail__related-card card card-hover">
                  <img src={l.images[0]} alt={l.title} className="detail__related-img" />
                  <div className="detail__related-body">
                    <p className="detail__related-name">{l.title}</p>
                    <p className="text-muted text-xs"><MapPin size={11} />{l.location.area}</p>
                    <p className="detail__related-rent">₹{new Intl.NumberFormat('en-IN').format(l.rent)}/mo</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Interest Modal */}
      {showModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="modal-box animate-fade-scale" onClick={e => e.stopPropagation()}>
            <button className="modal-close btn btn-icon btn-ghost" onClick={() => setShowModal(false)}><ChevronLeft size={18} /></button>
            <h3 className="modal-title">Send Interest Request</h3>
            <p className="text-secondary text-sm" style={{ marginBottom: '1rem' }}>
              Send a message to <strong>{owner.name}</strong> about this listing.
            </p>
            <textarea
              id="interest-message"
              className="form-input"
              rows={4}
              placeholder="Hi! I'm interested in this property. When can I schedule a visit?"
              style={{ resize: 'vertical' }}
            />
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button
                id="confirm-interest-btn"
                className="btn btn-primary"
                onClick={() => { setInterestSent(true); setShowModal(false); }}
              >
                <Heart size={15} /> Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
