import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Home, Heart, MessageSquare, TrendingUp,
  CheckCircle, Clock, X, Eye, Plus, ArrowRight, Bell, Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockDashboard } from '../data/mockData';
import './Dashboard.css';

const TABS = ['Overview', 'My Listings', 'Requests', 'Messages'];

export default function Dashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('Overview');
  const dash = mockDashboard;

  const STATUS_ICON = {
    pending:  { icon: Clock,        color: 'var(--color-warning)', label: 'Pending' },
    accepted: { icon: CheckCircle,  color: 'var(--color-success)', label: 'Accepted' },
    rejected: { icon: X,            color: 'var(--color-danger)',  label: 'Rejected' },
  };

  return (
    <div className="dashboard page-enter">
      <div className="container dashboard__inner">
        {/* Sidebar */}
        <aside className="dashboard__sidebar">
          <div className="dashboard__profile card">
            <img src={user?.avatar} alt={user?.name} className="dashboard__profile-avatar" />
            <div>
              <h3 className="dashboard__profile-name">{user?.name || 'User'}</h3>
              <span className="badge badge-primary" style={{ textTransform: 'capitalize' }}>{user?.role || 'Tenant'}</span>
            </div>
          </div>

          <nav className="dashboard__nav card">
            {TABS.map(t => (
              <button
                key={t}
                id={`dash-tab-${t.toLowerCase().replace(/\s/g,'-')}`}
                className={`dashboard__nav-item ${tab === t ? 'dashboard__nav-item--active' : ''}`}
                onClick={() => setTab(t)}
              >
                {t === 'Overview'    && <LayoutDashboard size={16} />}
                {t === 'My Listings' && <Home size={16} />}
                {t === 'Requests'    && <Heart size={16} />}
                {t === 'Messages'    && <MessageSquare size={16} />}
                {t}
              </button>
            ))}
          </nav>

          <Link to="/post-listing" className="btn btn-primary" style={{ width: '100%' }}>
            <Plus size={16} /> Post New Listing
          </Link>
        </aside>

        {/* Main */}
        <main className="dashboard__main">
          {/* Overview */}
          {tab === 'Overview' && (
            <div className="animate-fade-in">
              <div className="dashboard__greeting">
                <div>
                  <h1 className="dashboard__greeting-title">
                    Good evening, {user?.name?.split(' ')[0] || 'there'} 👋
                  </h1>
                  <p className="text-secondary">Here's what's happening with your account today.</p>
                </div>
                <div className="badge badge-primary">
                  <Sparkles size={12} /> AI Score Active
                </div>
              </div>

              {/* Stats Cards */}
              <div className="dashboard__stats stagger-children">
                <div className="dashboard__stat-card card">
                  <div className="dashboard__stat-icon" style={{ background: 'rgba(124,58,237,0.1)', color: 'var(--color-primary-light)' }}>
                    <Eye size={20} />
                  </div>
                  <div className="dashboard__stat-val">{dash.stats.totalViews.toLocaleString()}</div>
                  <div className="dashboard__stat-label">Total Views</div>
                </div>
                <div className="dashboard__stat-card card">
                  <div className="dashboard__stat-icon" style={{ background: 'rgba(249,115,22,0.1)', color: 'var(--color-accent)' }}>
                    <Heart size={20} />
                  </div>
                  <div className="dashboard__stat-val">{dash.stats.totalRequests}</div>
                  <div className="dashboard__stat-label">Interest Requests</div>
                </div>
                <div className="dashboard__stat-card card">
                  <div className="dashboard__stat-icon" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--color-success)' }}>
                    <Home size={20} />
                  </div>
                  <div className="dashboard__stat-val">{dash.stats.activeListings}</div>
                  <div className="dashboard__stat-label">Active Listings</div>
                </div>
                <div className="dashboard__stat-card card">
                  <div className="dashboard__stat-icon" style={{ background: 'rgba(59,130,246,0.1)', color: 'var(--color-info)' }}>
                    <Sparkles size={20} />
                  </div>
                  <div className="dashboard__stat-val">{dash.stats.compatibilityMatches}</div>
                  <div className="dashboard__stat-label">AI Matches</div>
                </div>
              </div>

              {/* Recent Requests */}
              <div className="dashboard__section">
                <div className="dashboard__section-header">
                  <h2 className="dashboard__section-title">Recent Requests Received</h2>
                  <button className="btn btn-ghost btn-sm" onClick={() => setTab('Requests')}>View All <ArrowRight size={14} /></button>
                </div>
                {dash.receivedRequests.map(req => {
                  const Status = STATUS_ICON[req.status];
                  return (
                    <div key={req.id} className="dashboard__request-item card">
                      <img src={req.from.avatar} alt={req.from.name} className="dashboard__request-avatar" />
                      <div className="dashboard__request-info">
                        <p className="font-semibold">{req.from.name}</p>
                        <p className="text-secondary text-sm">Interested in: {req.listing.title.slice(0, 40)}...</p>
                        <p className="text-muted text-xs">{req.sentAt}</p>
                      </div>
                      <div className="dashboard__request-actions">
                        <span className="badge" style={{ color: Status.color, border: `1px solid ${Status.color}33`, background: `${Status.color}11` }}>
                          <Status.icon size={11} /> {Status.label}
                        </span>
                        {req.status === 'pending' && (
                          <div className="dashboard__request-btns">
                            <button id={`accept-${req.id}`} className="btn btn-success btn-sm">Accept</button>
                            <button id={`reject-${req.id}`} className="btn btn-outline btn-sm">Decline</button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* My Listings */}
          {tab === 'My Listings' && (
            <div className="animate-fade-in">
              <div className="dashboard__section-header" style={{ marginBottom: '1.5rem' }}>
                <h2 className="dashboard__section-title">My Listings</h2>
                <Link to="/post-listing" className="btn btn-primary btn-sm"><Plus size={14} /> Add New</Link>
              </div>
              <div className="dashboard__listings-list">
                {dash.myListings.map(l => (
                  <div key={l.id} className="dashboard__listing-item card">
                    <img src={l.images[0]} alt={l.title} className="dashboard__listing-img" />
                    <div className="dashboard__listing-info">
                      <h4 className="font-semibold">{l.title}</h4>
                      <p className="text-secondary text-sm">{l.location.locality}</p>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <span className="badge badge-success">Active</span>
                        <span className="badge badge-muted"><Eye size={10} /> {l.views}</span>
                      </div>
                    </div>
                    <div className="dashboard__listing-actions">
                      <div className="dashboard__listing-rent">₹{new Intl.NumberFormat('en-IN').format(l.rent)}/mo</div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Link to={`/listings/${l.id}`} className="btn btn-outline btn-sm">View</Link>
                        <button className="btn btn-ghost btn-sm" id={`edit-${l.id}`}>Edit</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Requests */}
          {tab === 'Requests' && (
            <div className="animate-fade-in">
              <h2 className="dashboard__section-title" style={{ marginBottom: '1.5rem' }}>Sent Requests</h2>
              {dash.sentRequests.map(req => {
                const Status = STATUS_ICON[req.status];
                return (
                  <div key={req.id} className="dashboard__request-item card">
                    <img src={req.listing.images[0]} alt={req.listing.title} className="dashboard__request-avatar dashboard__request-avatar--listing" />
                    <div className="dashboard__request-info">
                      <p className="font-semibold">{req.listing.title.slice(0, 45)}...</p>
                      <p className="text-secondary text-sm">{req.listing.location.locality}</p>
                      <p className="text-muted text-xs">Sent: {req.sentAt}</p>
                    </div>
                    <span className="badge" style={{ color: Status.color, border: `1px solid ${Status.color}33`, background: `${Status.color}11`, alignSelf: 'center' }}>
                      <Status.icon size={11} /> {Status.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Messages */}
          {tab === 'Messages' && (
            <div className="animate-fade-in">
              <div className="dashboard__section-header" style={{ marginBottom: '1.5rem' }}>
                <h2 className="dashboard__section-title">Messages</h2>
                <Link to="/chat" className="btn btn-primary btn-sm">Open Chat <ArrowRight size={14} /></Link>
              </div>
              <p className="text-secondary">Your recent conversations will appear here. <Link to="/chat" className="text-primary">Open full chat →</Link></p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
