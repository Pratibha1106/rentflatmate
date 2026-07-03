import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, MapPin, IndianRupee, Image, CheckCircle, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { CITIES } from '../data/mockData';
import './PostListing.css';

const STEPS = [
  { id: 1, title: 'Property Details', icon: Home },
  { id: 2, title: 'Location & Rent',  icon: MapPin },
  { id: 3, title: 'Amenities',        icon: CheckCircle },
  { id: 4, title: 'Preview & Post',   icon: Image },
];

const AMENITIES_LIST = ['WiFi', 'AC', 'Parking', 'Gym', 'Security', 'Power Backup', 'Swimming Pool', 'CCTV', 'Laundry', 'Meals Included', 'Elevator', 'Club House', 'Garden'];
const PROPERTY_TYPES = ['Apartment', 'PG', 'Room', 'House', 'Villa'];
const SUBTYPES       = ['1BHK', '2BHK', '3BHK', 'Single Room', 'Shared Room', 'Studio'];
const FURNISHING     = ['Fully Furnished', 'Semi Furnished', 'Unfurnished'];
const PREFERENCES    = ['Working Professionals', 'Students', 'Families', 'Couples', 'Girls Only', 'Boys Only', 'Any'];

export default function PostListing() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: '', type: '', subtype: '', furnishing: '',
    city: '', area: '', locality: '',
    rent: '', deposit: '', availableFrom: '',
    amenities: [], preferredTenants: [],
    petsAllowed: false, smokingAllowed: false,
    description: '',
    images: [],
  });

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }));
  const toggle = (key, val) => setForm(f => ({
    ...f,
    [key]: f[key].includes(val) ? f[key].filter(v => v !== val) : [...f[key], val],
  }));

  const canNext = () => {
    if (step === 1) return form.title && form.type && form.subtype;
    if (step === 2) return form.city && form.rent;
    return true;
  };

  if (submitted) {
    return (
      <div className="post-listing page-enter">
        <div className="container">
          <div className="post-listing__success">
            <div className="post-listing__success-icon animate-bounce-in">🎉</div>
            <h2 className="post-listing__success-title">Listing Posted Successfully!</h2>
            <p className="text-secondary">Your listing is under review and will be live within 24 hours.</p>
            <div className="post-listing__success-actions">
              <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>View Dashboard</button>
              <button className="btn btn-outline" onClick={() => { setSubmitted(false); setStep(1); setForm({ title:'',type:'',subtype:'',furnishing:'',city:'',area:'',locality:'',rent:'',deposit:'',availableFrom:'',amenities:[],preferredTenants:[],petsAllowed:false,smokingAllowed:false,description:'',images:[] }); }}>Post Another</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="post-listing page-enter">
      <div className="container post-listing__inner">
        {/* Header */}
        <div className="post-listing__header">
          <h1 className="post-listing__title">Post Your <span className="gradient-text">Listing</span></h1>
          <p className="text-secondary">Fill in the details to list your property for free.</p>
        </div>

        {/* Stepper */}
        <div className="stepper">
          {STEPS.map((s, i) => (
            <div key={s.id} className="stepper__item">
              <div className={`stepper__circle ${step > s.id ? 'stepper__circle--done' : step === s.id ? 'stepper__circle--active' : ''}`}>
                {step > s.id ? <CheckCircle size={18} /> : <s.icon size={18} />}
              </div>
              <span className={`stepper__label ${step === s.id ? 'stepper__label--active' : ''}`}>{s.title}</span>
              {i < STEPS.length - 1 && <div className={`stepper__line ${step > s.id ? 'stepper__line--done' : ''}`} />}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="post-listing__card card">
          {/* Step 1 */}
          {step === 1 && (
            <div className="post-listing__step animate-fade-in">
              <h2 className="post-listing__step-title">Property Details</h2>
              <div className="form-group">
                <label className="form-label">Listing Title *</label>
                <input id="listing-title" className="form-input" type="text" placeholder="e.g. 2BHK Furnished Flat near Koramangala" value={form.title} onChange={e => update('title', e.target.value)} />
              </div>
              <div className="post-listing__two-col">
                <div className="form-group">
                  <label className="form-label">Property Type *</label>
                  <div className="filter-chips">
                    {PROPERTY_TYPES.map(t => (
                      <button key={t} id={`ptype-${t}`} className={`filter-chip ${form.type === t ? 'filter-chip--active' : ''}`} onClick={() => update('type', t)}>{t}</button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Room Type *</label>
                  <select id="listing-subtype" className="form-input form-select" value={form.subtype} onChange={e => update('subtype', e.target.value)}>
                    <option value="">Select...</option>
                    {SUBTYPES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Furnishing</label>
                <div className="filter-chips">
                  {FURNISHING.map(f => (
                    <button key={f} id={`furnish-${f}`} className={`filter-chip ${form.furnishing === f ? 'filter-chip--active' : ''}`} onClick={() => update('furnishing', f)}>{f}</button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea id="listing-description" className="form-input" rows={4} placeholder="Describe your property — location benefits, nearby landmarks, house rules..." value={form.description} onChange={e => update('description', e.target.value)} style={{ resize: 'vertical' }} />
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="post-listing__step animate-fade-in">
              <h2 className="post-listing__step-title">Location & Rent</h2>
              <div className="post-listing__two-col">
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <select id="listing-city" className="form-input form-select" value={form.city} onChange={e => update('city', e.target.value)}>
                    <option value="">Select City</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Area / Locality *</label>
                  <input id="listing-area" className="form-input" type="text" placeholder="e.g. Koramangala, 5th Block" value={form.area} onChange={e => update('area', e.target.value)} />
                </div>
              </div>
              <div className="post-listing__two-col">
                <div className="form-group">
                  <label className="form-label">Monthly Rent (₹) *</label>
                  <input id="listing-rent" className="form-input" type="number" placeholder="e.g. 15000" value={form.rent} onChange={e => update('rent', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Security Deposit (₹)</label>
                  <input id="listing-deposit" className="form-input" type="number" placeholder="e.g. 45000" value={form.deposit} onChange={e => update('deposit', e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Available From</label>
                <input id="listing-available" className="form-input" type="date" value={form.availableFrom} onChange={e => update('availableFrom', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Preferred Tenants</label>
                <div className="filter-chips">
                  {PREFERENCES.map(p => (
                    <button key={p} id={`pref-${p.replace(/\s/g,'-')}`} className={`filter-chip ${form.preferredTenants.includes(p) ? 'filter-chip--active' : ''}`} onClick={() => toggle('preferredTenants', p)}>{p}</button>
                  ))}
                </div>
              </div>
              <div className="post-listing__toggles">
                <label className="post-listing__toggle">
                  <input type="checkbox" id="pets-allowed" checked={form.petsAllowed} onChange={e => update('petsAllowed', e.target.checked)} />
                  <span>🐾 Pets Allowed</span>
                </label>
                <label className="post-listing__toggle">
                  <input type="checkbox" id="smoking-allowed" checked={form.smokingAllowed} onChange={e => update('smokingAllowed', e.target.checked)} />
                  <span>🚬 Smoking Allowed</span>
                </label>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="post-listing__step animate-fade-in">
              <h2 className="post-listing__step-title">Amenities & Photos</h2>
              <div className="form-group">
                <label className="form-label">Select Amenities</label>
                <div className="filter-chips">
                  {AMENITIES_LIST.map(a => (
                    <button key={a} id={`amenity-${a.replace(/\s/g,'-')}`} className={`filter-chip ${form.amenities.includes(a) ? 'filter-chip--active' : ''}`} onClick={() => toggle('amenities', a)}>{a}</button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Property Photos</label>
                <div className="post-listing__upload">
                  <div className="post-listing__upload-icon"><Image size={32} /></div>
                  <p className="font-medium">Drag & drop or click to upload photos</p>
                  <p className="text-muted text-sm">JPG, PNG, WebP · Max 5MB each · Up to 10 photos</p>
                  <button className="btn btn-outline btn-sm"><Plus size={14} /> Add Photos</button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div className="post-listing__step animate-fade-in">
              <h2 className="post-listing__step-title">Preview & Confirm</h2>
              <div className="post-listing__preview card-glass">
                <div className="post-listing__preview-row">
                  <span className="form-label">Title</span>
                  <span className="font-medium">{form.title || '—'}</span>
                </div>
                <div className="post-listing__preview-row">
                  <span className="form-label">Type</span>
                  <span className="font-medium">{form.type || '—'} · {form.subtype || '—'}</span>
                </div>
                <div className="post-listing__preview-row">
                  <span className="form-label">Location</span>
                  <span className="font-medium">{form.area || '—'}, {form.city || '—'}</span>
                </div>
                <div className="post-listing__preview-row">
                  <span className="form-label">Rent</span>
                  <span className="font-medium text-success">₹{form.rent ? new Intl.NumberFormat('en-IN').format(form.rent) : '—'}/mo</span>
                </div>
                <div className="post-listing__preview-row">
                  <span className="form-label">Amenities</span>
                  <span className="font-medium">{form.amenities.join(', ') || '—'}</span>
                </div>
                <div className="post-listing__preview-row">
                  <span className="form-label">Furnishing</span>
                  <span className="font-medium">{form.furnishing || '—'}</span>
                </div>
              </div>
              <div className="post-listing__terms">
                <CheckCircle size={14} style={{ color: 'var(--color-success)' }} />
                <span className="text-sm text-secondary">By posting, you agree to our <a href="#" className="text-primary">Terms of Service</a> and <a href="#" className="text-primary">Listing Guidelines</a>.</span>
              </div>
            </div>
          )}

          {/* Step Navigation */}
          <div className="post-listing__nav">
            <button className="btn btn-outline" onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}>
              <ChevronLeft size={16} /> Previous
            </button>
            {step < STEPS.length ? (
              <button id={`next-step-${step}`} className="btn btn-primary" onClick={() => setStep(s => s + 1)} disabled={!canNext()}>
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <button id="submit-listing-btn" className="btn btn-success btn-lg" onClick={() => setSubmitted(true)}>
                <CheckCircle size={18} /> Post Listing
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
