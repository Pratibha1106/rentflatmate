import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, Users, Sparkles } from 'lucide-react';
import { mockFlatmates, CITIES } from '../data/mockData';
import FlatmateCard from '../components/flatmates/FlatmateCard';
import './Flatmates.css';

const GENDERS    = ['All', 'Male', 'Female'];
const DIETS      = ['All', 'Vegetarian', 'Non-Vegetarian'];
const SCHEDULES  = ['All', 'Night Owl', 'Early Bird', 'Flexible'];

export default function Flatmates() {
  const [query, setQuery]       = useState('');
  const [city, setCity]         = useState('All');
  const [gender, setGender]     = useState('All');
  const [diet, setDiet]         = useState('All');
  const [schedule, setSchedule] = useState('All');
  const [maxBudget, setMaxBudget] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let data = [...mockFlatmates];
    if (query)    data = data.filter(f => f.name.toLowerCase().includes(query.toLowerCase()) || f.profession.toLowerCase().includes(query.toLowerCase()) || f.city.toLowerCase().includes(query.toLowerCase()));
    if (city !== 'All')    data = data.filter(f => f.city === city);
    if (gender !== 'All')  data = data.filter(f => f.gender === gender);
    if (diet !== 'All')    data = data.filter(f => f.preferences.diet === diet);
    if (schedule !== 'All') data = data.filter(f => f.preferences.sleepSchedule === schedule);
    if (maxBudget) data = data.filter(f => f.budget.min <= Number(maxBudget));
    return data.sort((a, b) => b.compatibilityScore - a.compatibilityScore);
  }, [query, city, gender, diet, schedule, maxBudget]);

  const clearFilters = () => {
    setQuery(''); setCity('All'); setGender('All');
    setDiet('All'); setSchedule('All'); setMaxBudget('');
  };

  const hasFilters = city !== 'All' || gender !== 'All' || diet !== 'All' || schedule !== 'All' || maxBudget;

  return (
    <div className="flatmates-page page-enter">
      {/* Hero Banner */}
      <section className="flatmates-hero">
        <div className="container flatmates-hero__inner">
          <div className="flatmates-hero__content">
            <div className="hero__eyebrow" style={{ margin: 0 }}>
              <Users size={14} /> AI Compatibility Matching
            </div>
            <h1 className="flatmates-hero__title">
              Find Your Perfect <span className="gradient-text">Flatmate</span>
            </h1>
            <p className="flatmates-hero__sub">
              Our AI analyzes lifestyle preferences, schedules, and habits to find flatmates with the highest compatibility scores for you.
            </p>
            <div className="flatmates-hero__search">
              <Search size={16} className="flatmates-hero__search-icon" />
              <input
                id="flatmates-search"
                type="text"
                className="form-input"
                placeholder="Search by name, profession, city..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                style={{ paddingLeft: '2.75rem' }}
              />
            </div>
          </div>
          <div className="flatmates-hero__stats">
            <div className="flatmates-hero__stat">
              <span className="flatmates-hero__stat-value gradient-text">94%</span>
              <span className="flatmates-hero__stat-label">Avg Match Rate</span>
            </div>
            <div className="flatmates-hero__stat">
              <span className="flatmates-hero__stat-value gradient-text">12K+</span>
              <span className="flatmates-hero__stat-label">Active Seekers</span>
            </div>
            <div className="flatmates-hero__stat">
              <span className="flatmates-hero__stat-value gradient-text">15+</span>
              <span className="flatmates-hero__stat-label">AI Parameters</span>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="container flatmates-body">
        {/* Sidebar */}
        {sidebarOpen && <div className="listings__sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

        <aside className={`listings__sidebar card flatmates-sidebar ${sidebarOpen ? 'listings__sidebar--open' : ''}`}>
          <div className="listings__sidebar-header">
            <h3 className="listings__sidebar-title">Filters</h3>
            {hasFilters && <button className="btn btn-ghost btn-sm" onClick={clearFilters}><X size={14} /> Clear</button>}
            <button className="btn btn-icon btn-ghost listings__sidebar-close" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
          </div>

          <div className="filter-group">
            <label className="form-label">City</label>
            <select id="fm-city" className="form-input form-select" value={city} onChange={e => setCity(e.target.value)}>
              <option value="All">All Cities</option>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <label className="form-label">Gender</label>
            <div className="filter-chips">
              {GENDERS.map(g => (
                <button key={g} id={`gender-${g}`} className={`filter-chip ${gender === g ? 'filter-chip--active' : ''}`} onClick={() => setGender(g)}>{g}</button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label className="form-label">Diet</label>
            <div className="filter-chips">
              {DIETS.map(d => (
                <button key={d} id={`diet-${d}`} className={`filter-chip ${diet === d ? 'filter-chip--active' : ''}`} onClick={() => setDiet(d)}>{d}</button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label className="form-label">Sleep Schedule</label>
            <div className="filter-chips">
              {SCHEDULES.map(s => (
                <button key={s} id={`sched-${s}`} className={`filter-chip ${schedule === s ? 'filter-chip--active' : ''}`} onClick={() => setSchedule(s)}>{s}</button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label className="form-label">Max Budget (₹/mo)</label>
            <input id="fm-max-budget" type="number" className="form-input" placeholder="e.g. 20000" value={maxBudget} onChange={e => setMaxBudget(e.target.value)} />
          </div>
        </aside>

        {/* Grid */}
        <main className="listings__main">
          <div className="listings__topbar-actions" style={{ marginBottom: '1.5rem' }}>
            <p className="text-secondary text-sm" style={{ flex: 1 }}>
              <strong className="text-primary">{filtered.length}</strong> flatmates found · Sorted by AI Compatibility
            </p>
            <button
              id="mobile-fm-filter-btn"
              className={`btn btn-outline listings__filter-btn ${hasFilters ? 'listings__filter-btn--active' : ''}`}
              onClick={() => setSidebarOpen(true)}
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="listings__empty">
              <div className="listings__empty-icon">🤝</div>
              <h3>No matches found</h3>
              <p className="text-secondary">Try adjusting your filters.</p>
              <button className="btn btn-primary" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="flatmates-grid-main stagger-children">
              {filtered.map(f => <FlatmateCard key={f.id} flatmate={f} />)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
