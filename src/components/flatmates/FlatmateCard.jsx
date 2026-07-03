import { Link } from 'react-router-dom';
import { MapPin, Briefcase, Heart, Moon, Star, CheckCircle, MessageCircle } from 'lucide-react';
import AIMatchBadge from '../ai/AIMatchBadge';
import './FlatmateCard.css';

const PREF_ICONS = {
  'Night Owl': '🌙',
  'Early Bird': '🌅',
  'Flexible': '☀️',
  'Very Clean': '✨',
  'Clean': '🧹',
  'Vegetarian': '🥗',
  'Non-Vegetarian': '🍗',
  'Rarely': '🏠',
  'Occasional': '🤝',
  'Frequent': '🎉',
};

export default function FlatmateCard({ flatmate }) {
  const {
    id, name, age, gender, profession, company, city,
    budget, avatar, preferences, bio, interests,
    compatibilityScore, isVerified, languages,
  } = flatmate;

  return (
    <div className="flatmate-card card card-hover">
      {/* Header */}
      <div className="flatmate-card__header">
        <div className="flatmate-card__avatar-wrap">
          <img src={avatar} alt={name} className="flatmate-card__avatar" />
          {isVerified && (
            <div className="flatmate-card__verified-badge" title="Verified">
              <CheckCircle size={14} fill="var(--color-success)" color="var(--bg-base)" />
            </div>
          )}
        </div>

        <div className="flatmate-card__identity">
          <h3 className="flatmate-card__name">{name}</h3>
          <p className="flatmate-card__age-gender">{age} yrs · {gender}</p>
          <div className="flatmate-card__profession">
            <Briefcase size={12} />
            {profession} @ {company}
          </div>
          <div className="flatmate-card__city">
            <MapPin size={12} />
            {city}
          </div>
        </div>

        <div className="flatmate-card__score">
          <AIMatchBadge score={compatibilityScore} size="md" showLabel={true} />
        </div>
      </div>

      {/* Bio */}
      <p className="flatmate-card__bio">{bio}</p>

      {/* Preferences */}
      <div className="flatmate-card__prefs">
        {[preferences.sleepSchedule, preferences.cleanliness, preferences.diet].map(p => (
          <span key={p} className="flatmate-card__pref-tag">
            {PREF_ICONS[p] || '•'} {p}
          </span>
        ))}
        {preferences.pets && <span className="flatmate-card__pref-tag">🐾 Pets OK</span>}
        {preferences.smoking && <span className="flatmate-card__pref-tag">🚬 Smoker</span>}
      </div>

      {/* Interests */}
      <div className="flatmate-card__interests">
        {interests.slice(0, 3).map(i => (
          <span key={i} className="badge badge-muted flatmate-card__interest">{i}</span>
        ))}
        {interests.length > 3 && (
          <span className="badge badge-muted">+{interests.length - 3}</span>
        )}
      </div>

      {/* Footer */}
      <div className="flatmate-card__footer">
        <div>
          <div className="flatmate-card__budget">
            ₹{new Intl.NumberFormat('en-IN').format(budget.min)}
            <span className="flatmate-card__budget-sep"> – </span>
            ₹{new Intl.NumberFormat('en-IN').format(budget.max)}
          </div>
          <div className="flatmate-card__budget-label">Monthly Budget</div>
        </div>
        <Link
          to={`/flatmates/${id}`}
          id={`connect-${id}`}
          className="btn btn-primary btn-sm flatmate-card__connect"
        >
          <MessageCircle size={14} />
          Connect
        </Link>
      </div>
    </div>
  );
}
