import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AIChatbot from './components/ai/AIChatbot';
import Home from './pages/Home';
import Listings from './pages/Listings';
import ListingDetail from './pages/ListingDetail';
import Flatmates from './pages/Flatmates';
import PostListing from './pages/PostListing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import Profile from './pages/Profile';

// Pages that should not have Footer or standard layout
const FULL_SCREEN_PAGES = ['/auth', '/chat'];

function Layout({ children }) {
  const { pathname } = useLocation();
  const isFullScreen = FULL_SCREEN_PAGES.some(p => pathname.startsWith(p));

  return (
    <>
      <Navbar />
      <main style={{ flex: 1 }}>
        {children}
      </main>
      {!isFullScreen && <Footer />}
      <AIChatbot />
    </>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/"               element={<Home />} />
        <Route path="/listings"       element={<Listings />} />
        <Route path="/listings/:id"   element={<ListingDetail />} />
        <Route path="/flatmates"      element={<Flatmates />} />
        <Route path="/flatmates/:id"  element={<Flatmates />} />
        <Route path="/post-listing"   element={<PostListing />} />
        <Route path="/auth"           element={<Auth />} />
        <Route path="/dashboard"      element={<Dashboard />} />
        <Route path="/chat"           element={<Chat />} />
        <Route path="/profile"        element={<Profile />} />
        <Route path="*"               element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

function NotFound() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', gap: '1.5rem', textAlign: 'center', paddingTop: '5rem' }}>
      <div style={{ fontSize: '5rem' }}>🏠</div>
      <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Page Not Found</h1>
      <p style={{ color: 'var(--text-secondary)' }}>The page you're looking for doesn't exist.</p>
      <a href="/" className="btn btn-primary">Go Home</a>
    </div>
  );
}
