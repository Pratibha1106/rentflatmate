import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, MapPin, ChevronDown } from 'lucide-react';
import { mockListings, CITIES } from '../data/mockData';
import ListingCard from '../components/listings/ListingCard';
import './Listings.css';

const TYPES    = ['All', 'Apartment', 'PG', 'Room', 'House'];
const FURNISH  = ['All', 'Fully Furnished', 'Semi Furnished', 'Unfurnished'];
const SORT_BY  = ['Newest', 'Rent: Low to High', 'Rent: High to Low', 'AI Score'];

export default function Listings() {
  const [query, setQuery]     = useState('');
  const [city, setCity]       = useState('All');
  const [type, setType]       = useState('All');
  const [furnish, setFurnish] = useState('All');
  const [sortBy, setSortBy]   = useState('Newest');
  const [minRent, setMinRent] = useState('');
  const [maxRent, setMaxRent] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let data = [...mockListings];

    if (query) data = data.filter(l =>
      l.title.toLowerCase().includes(query.toLowerCase()) ||
      l.location.city.toLowerCase().includes(query.toLowerCase()) ||
      l.location.area.toLowerCase().includes(query.toLowerCase())
    );
    if (city !== 'All') data = data.filter(l => l.location.city === city);
    if (type !== 'All') data = data.filter(l => l.type === type);
    if (furnish !== 'All') data = data.filter(l => l.furnishing === furnish);
    if (minRent) data = data.filter(l => l.rent >= Number(minRent));
    if (maxRent) data = data.filter(l => l.rent <= Number(maxRent));

    if (sortBy === 'Rent: Low to High') data.sort((a, b) => a.rent - b.rent);
    else if (sortBy === 'Rent: High to Low') data.sort((a, b) => b.rent - a.rent);
    else if (sortBy === 'AI Score') data.sort((a, b) => b.aiScore - a.aiScore);

    return data;
  }, [query, city, type, furnish, sortBy, minRent, maxRent]);

  const clearFilters = () => {
    setQuery(''); setCity('All'); setType('All');
    setFurnish('All'); setMinRent(''); setMaxRent(''); setSortBy('Newest');
  };

  const hasFilters = city !== 'All' || type !== 'All' || furnish !== 'All' || minRent || maxRent;

  const Sidebar = (
    <aside className={`listings__sidebar card ${sidebarOpen ? 'listings__sidebar--open' : ''}`}>
      <div className="listings__sidebar-header">
        <h3 className="listings__sidebar-title">Filters</h3>
        {hasFilters && (
          <button className="btn btn-ghost btn-sm" onClick={clearFilters}>
            <X size={14} /> Clear All
          </button>
        )}
        <button className="btn btn-icon btn-ghost listings__sidebar-close" onClick={() => setSidebarOpen(false)}>
          <X size={18} />
        </button>
      </div>

      {/* City */}
      <div className="filter-group">
        <label className="form-label">City</label>
        <select id="filter-city" className="form-input form-select" value={city} onChange={e => setCity(e.target.value)}>
          <option value="All">All Cities</option>
          {CITIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Type */}
      <div className="filter-group">
        <label className="form-label">Property Type</label>
        <div className="filter-chips">
          {TYPES.map(t => (
            <button key={t} id={`type-${t}`}
              className={`filter-chip ${type === t ? 'filter-chip--active' : ''}`}
              onClick={() => setType(t)}
            >{t}</button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="filter-group">
        <label className="form-label">Monthly Rent (₹)</label>
        <div className="filter-rent-range">
          <input
            id="filter-min-rent"
            type="number"
            className="form-input"
            placeholder="Min"
            value={minRent}
            onChange={e => setMinRent(e.target.value)}
          />
          <span className="filter-rent-sep">–</span>
          <input
            id="filter-max-rent"
            type="number"
            className="form-input"
            placeholder="Max"
            value={maxRent}
            onChange={e => setMaxRent(e.target.value)}
          />
        </div>
      </div>

      {/* Furnishing */}
      <div className="filter-group">
        <label className="form-label">Furnishing</label>
        <div className="filter-chips">
          {FURNISH.map(f => (
            <button key={f} id={`furnish-${f.replace(/\s/g,'-')}`}
              className={`filter-chip ${furnish === f ? 'filter-chip--active' : ''}`}
              onClick={() => setFurnish(f)}
            >{f}</button>
          ))}
        </div>
      </div>
    </aside>
  );

  return (
    <div className="listings page-enter">
      {/* Top Bar */}
      <div className="listings__topbar">
        <div className="container listings__topbar-inner">
          <div className="listings__search-wrap">
            <Search size={16} className="listings__search-icon" />
            <input
              id="listings-search"
              type="text"
              className="form-input listings__search"
              placeholder="Search city, area, property type..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>

          <div className="listings__topbar-actions">
            <select
              id="listings-sort"
              className="form-input form-select listings__sort"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              {SORT_BY.map(s => <option key={s}>{s}</option>)}
            </select>

            <button
              id="mobile-filter-btn"
              className={`btn btn-outline listings__filter-btn ${hasFilters ? 'listings__filter-btn--active' : ''}`}
              onClick={() => setSidebarOpen(true)}
            >
              <SlidersHorizontal size={16} />
              Filters
              {hasFilters && <span className="listings__filter-count">!</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && <div className="listings__sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <div className="container listings__body">
        {Sidebar}

        {/* Grid */}
        <main className="listings__main">
          <div className="listings__results-info">
            <p className="text-secondary text-sm">
              <strong className="text-primary">{filtered.length}</strong> listings found
              {city !== 'All' && <> in <strong className="text-primary">{city}</strong></>}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="listings__empty">
              <div className="listings__empty-icon">🏠</div>
              <h3>No listings found</h3>
              <p className="text-secondary">Try adjusting your filters or search term.</p>
              <button className="btn btn-primary" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="listings__grid stagger-children">
              {filtered.map(listing => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
