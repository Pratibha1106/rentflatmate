import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Camera, Edit2, MapPin, Phone, Mail, Briefcase, CheckCircle, Save, X } from 'lucide-react';
import { CITIES } from '../data/mockData';
import './Profile.css';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    city: 'Bangalore',
    profession: 'Software Engineer',
    bio: 'Passionate about finding the perfect home. Love cooking, gaming, and quiet evenings.',
    sleepSchedule: 'Night Owl',
    diet: 'Vegetarian',
    cleanliness: 'Very Clean',
    smoking: false,
    pets: false,
  });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    updateUser({ name: form.name, phone: form.phone });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="profile page-enter">
      <div className="container profile__inner">
        {/* Left: Profile Card */}
        <aside className="profile__left">
          <div className="profile__card card">
            {/* Avatar */}
            <div className="profile__avatar-wrap">
              <img src={user?.avatar} alt={user?.name} className="profile__avatar" />
              <button className="profile__avatar-edit btn btn-icon" title="Change photo">
                <Camera size={16} />
              </button>
            </div>
            <h2 className="profile__name">{user?.name}</h2>
            <span className="badge badge-primary" style={{ textTransform: 'capitalize' }}>{user?.role}</span>
            {user?.isEmailVerified && (
              <span className="badge badge-verified"><CheckCircle size={11} /> Verified</span>
            )}
            <hr className="divider" />
            <div className="profile__contact-list">
              <div className="profile__contact-item">
                <Mail size={14} />
                <span>{user?.email}</span>
              </div>
              {form.phone && (
                <div className="profile__contact-item">
                  <Phone size={14} />
                  <span>{form.phone}</span>
                </div>
              )}
              <div className="profile__contact-item">
                <MapPin size={14} />
                <span>{form.city}</span>
              </div>
              <div className="profile__contact-item">
                <Briefcase size={14} />
                <span>{form.profession}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right: Edit Form */}
        <main className="profile__main">
          <div className="profile__header">
            <h1 className="profile__title">My Profile</h1>
            {!editing ? (
              <button id="edit-profile-btn" className="btn btn-outline btn-sm" onClick={() => setEditing(true)}>
                <Edit2 size={14} /> Edit Profile
              </button>
            ) : (
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}><X size={14} /> Cancel</button>
                <button id="save-profile-btn" className="btn btn-primary btn-sm" onClick={handleSave}><Save size={14} /> Save Changes</button>
              </div>
            )}
          </div>

          {saved && (
            <div className="profile__saved-toast">
              <CheckCircle size={16} /> Profile updated successfully!
            </div>
          )}

          {/* Basic Info */}
          <div className="profile__section card">
            <h3 className="profile__section-title">Basic Information</h3>
            <div className="profile__two-col">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                {editing ? (
                  <input id="profile-name" className="form-input" value={form.name} onChange={e => update('name', e.target.value)} />
                ) : <p className="profile__field-val">{form.name}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                {editing ? (
                  <input id="profile-phone" className="form-input" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 XXXXX XXXXX" />
                ) : <p className="profile__field-val">{form.phone || '—'}</p>}
              </div>
            </div>
            <div className="profile__two-col">
              <div className="form-group">
                <label className="form-label">City</label>
                {editing ? (
                  <select id="profile-city" className="form-input form-select" value={form.city} onChange={e => update('city', e.target.value)}>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                ) : <p className="profile__field-val">{form.city}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Profession</label>
                {editing ? (
                  <input id="profile-profession" className="form-input" value={form.profession} onChange={e => update('profession', e.target.value)} />
                ) : <p className="profile__field-val">{form.profession}</p>}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">About Me</label>
              {editing ? (
                <textarea id="profile-bio" className="form-input" rows={3} value={form.bio} onChange={e => update('bio', e.target.value)} style={{ resize: 'vertical' }} />
              ) : <p className="profile__field-val">{form.bio}</p>}
            </div>
          </div>

          {/* Flatmate Preferences */}
          <div className="profile__section card">
            <h3 className="profile__section-title">Flatmate Preferences</h3>
            <p className="text-secondary text-sm" style={{ marginBottom: '1rem' }}>
              These preferences help our AI find you the most compatible flatmates and listings.
            </p>
            <div className="profile__prefs-grid">
              {[
                { label: 'Sleep Schedule', key: 'sleepSchedule', options: ['Night Owl', 'Early Bird', 'Flexible'] },
                { label: 'Diet', key: 'diet', options: ['Vegetarian', 'Non-Vegetarian', 'Vegan'] },
                { label: 'Cleanliness', key: 'cleanliness', options: ['Very Clean', 'Clean', 'Moderate'] },
              ].map(({ label, key, options }) => (
                <div key={key} className="form-group">
                  <label className="form-label">{label}</label>
                  {editing ? (
                    <select id={`pref-${key}`} className="form-input form-select" value={form[key]} onChange={e => update(key, e.target.value)}>
                      {options.map(o => <option key={o}>{o}</option>)}
                    </select>
                  ) : <span className="badge badge-muted">{form[key]}</span>}
                </div>
              ))}
            </div>
            <div className="profile__toggles">
              <label className="post-listing__toggle">
                <input type="checkbox" id="pref-smoking" checked={form.smoking} onChange={e => editing && update('smoking', e.target.checked)} disabled={!editing} />
                <span>🚬 Smoker</span>
              </label>
              <label className="post-listing__toggle">
                <input type="checkbox" id="pref-pets" checked={form.pets} onChange={e => editing && update('pets', e.target.checked)} disabled={!editing} />
                <span>🐾 Has Pets</span>
              </label>
            </div>
          </div>

          {/* Account Settings */}
          <div className="profile__section card">
            <h3 className="profile__section-title">Account Settings</h3>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button id="change-password-btn" className="btn btn-outline btn-sm">Change Password</button>
              <button id="verify-email-btn" className="btn btn-outline btn-sm">Resend Verification</button>
              <button id="delete-account-btn" className="btn btn-outline btn-sm" style={{ color: 'var(--color-danger)', borderColor: 'var(--color-danger-glow)' }}>Delete Account</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
