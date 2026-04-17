import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, MapPin, MessageCircle, Phone, Star, 
  Search, ShieldCheck, Loader, X, ChevronRight,
  Clock, Calendar, Sparkles
} from 'lucide-react';

// --- DESIGN SYSTEM ---
const THEME = {
  primary: '#E8531A',       // Saffron
  primaryLight: '#FDF8F3',  // Off-white/Cream
  textMain: '#1C1C1E',      // Charcoal
  textSecondary: '#6B6B6B',
  success: '#22C55E',
  surface: '#FFFFFF',
  shadow: '0 8px 30px rgba(232, 83, 26, 0.06)',
  radius: '18px'
};

const SKILL_THEMES = {
  'electrical repair': { color: '#F59E0B', emoji: '🔌', bg: '#FEF3C7' },
  'plumbing': { color: '#3B82F6', emoji: '🔧', bg: '#DBEAFE' },
  'carpentry': { color: '#92400E', emoji: '🪚', bg: '#F3E8FF' },
  'cleaning': { color: '#10B981', emoji: '🧹', bg: '#D1FAE5' },
  'appliance repair': { color: '#06B6D4', emoji: '❄️', bg: '#CFFAFE' },
};

// --- SUB-COMPONENTS ---

const ChatMessage = ({ message, isUser }) => (
  <div style={{
    display: 'flex',
    justifyContent: isUser ? 'flex-end' : 'flex-start',
    marginBottom: '16px',
    animation: 'slideIn 0.3s ease-out',
  }}>
    <div style={{
      maxWidth: '80%',
      padding: '12px 16px',
      borderRadius: isUser ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
      backgroundColor: isUser ? THEME.primary : '#F1F1F1',
      color: isUser ? '#FFF' : THEME.textMain,
      fontSize: '14px',
      lineHeight: '1.5',
      boxShadow: isUser ? '0 4px 12px rgba(232, 83, 26, 0.2)' : 'none'
    }}>
      {message}
    </div>
  </div>
);

function WorkerCard({ worker, onSelect }) {
  const theme = SKILL_THEMES[worker.service] || { color: '#6B6B6B', bg: '#F5F5F5' };

  return (
    <div 
      onClick={() => onSelect(worker)}
      style={{
        backgroundColor: THEME.surface,
        borderRadius: THEME.radius,
        padding: '20px',
        marginBottom: '16px',
        boxShadow: THEME.shadow,
        display: 'flex',
        gap: '16px',
        cursor: 'pointer',
        transition: 'transform 0.2s ease',
        border: '1px solid rgba(0,0,0,0.02)'
      }}
    >
      <div style={{
        width: '64px', height: '64px', borderRadius: '16px',
        backgroundColor: theme.bg, color: theme.color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '24px', fontWeight: '700'
      }}>
        {worker.image}
      </div>
      
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <h3 style={{ margin: 0, fontSize: '17px', fontWeight: '700' }}>{worker.name}</h3>
              {worker.verified && <ShieldCheck size={16} color={THEME.primary} />}
            </div>
            <p style={{ margin: '2px 0 0', color: THEME.textSecondary, fontSize: '13px', textTransform: 'capitalize' }}>
              {worker.service} • {worker.distance}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: '800', fontSize: '16px', color: THEME.textMain }}>{worker.price.split('/')[0]}</div>
            <div style={{ fontSize: '11px', color: THEME.textSecondary }}>per hour</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#FFF9F0', padding: '4px 8px', borderRadius: '8px' }}>
            <Star size={14} fill="#F59E0B" color="#F59E0B" />
            <span style={{ fontWeight: '700', fontSize: '13px', color: '#B45309' }}>{worker.rating}</span>
          </div>
          <span style={{ fontSize: '12px', color: THEME.textSecondary }}>{worker.reviews} reviews</span>
        </div>
      </div>
    </div>
  );
}

// --- MAIN APP ---

export default function AddaApp() {
  const [view, setView] = useState('home'); 
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { text: 'Namaste! What help do you need with your home today?', isUser: false }
  ]);

  const handleSendMessage = async (query) => {
    if (!query.trim()) return;
    setHasSearched(true);
    setIsLoading(true);
    
    // Simulating search logic
    setTimeout(() => {
      const queryLower = query.toLowerCase();
      const filtered = MOCK_WORKERS.filter(w => 
        w.service.includes(queryLower) || queryLower.includes(w.service.split(' ')[0])
      );
      setSearchResults(filtered);
      setIsLoading(false);
    }, 800);
  };

  if (view === 'home') {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: THEME.primaryLight,
        fontFamily: "'Poppins', sans-serif",
        color: THEME.textMain
      }}>
        {/* Header Section */}
        <div style={{ 
          padding: '40px 20px 30px', 
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FDF8F3 100%)',
          borderBottomLeftRadius: '30px',
          borderBottomRightRadius: '30px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '800', margin: 0, color: THEME.primary, letterSpacing: '-0.5px' }}>adda</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#FFF', padding: '8px 12px', borderRadius: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <MapPin size={14} color={THEME.primary} />
              <span style={{ fontSize: '12px', fontWeight: '600' }}>Hitech City, HYD</span>
            </div>
          </div>

          <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '20px', lineHeight: '1.3' }}>
            Find the right help,<br/>right now.
          </h2>

          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="e.g. fix leaking tap or electrician"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
              style={{
                width: '100%', padding: '18px 20px 18px 50px', borderRadius: '16px',
                border: 'none', boxShadow: '0 10px 25px rgba(232, 83, 26, 0.1)',
                fontSize: '15px', outline: 'none', boxSizing: 'border-box'
              }}
            />
            <Search size={20} color={THEME.textSecondary} style={{ position: 'absolute', left: '18px', top: '18px' }} />
            <button 
              onClick={() => handleSendMessage(inputValue)}
              style={{ 
                position: 'absolute', right: '10px', top: '10px', padding: '8px 16px',
                backgroundColor: THEME.primary, color: '#FFF', border: 'none', borderRadius: '10px',
                fontWeight: '600', cursor: 'pointer'
              }}
            >
              Search
            </button>
          </div>
        </div>

        {/* Results / Categories */}
        <div style={{ padding: '30px 20px' }}>
          {!hasSearched ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <Sparkles size={18} color={THEME.primary} />
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '700' }}>Popular Services</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {Object.entries(SKILL_THEMES).map(([name, config]) => (
                  <button 
                    key={name}
                    onClick={() => { setInputValue(name); handleSendMessage(name); }}
                    style={{
                      padding: '20px', backgroundColor: THEME.surface, borderRadius: '16px',
                      border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <span style={{ fontSize: '24px' }}>{config.emoji}</span>
                    <span style={{ fontSize: '13px', fontWeight: '600', textTransform: 'capitalize' }}>{name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '700' }}>
                  {isLoading ? 'Searching...' : `${searchResults.length} Experts Found`}
                </h3>
                <button onClick={() => setHasSearched(false)} style={{ background: 'none', border: 'none', color: THEME.primary, fontWeight: '600', fontSize: '13px' }}>Clear</button>
              </div>
              {searchResults.map(w => (
                <WorkerCard key={w.id} worker={w} onSelect={(worker) => { setSelectedWorker(worker); setView('booking'); }} />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Booking and Chat views would follow the same THEME constants...
  return <div style={{ padding: '40px', textAlign: 'center' }}>Loading View...</div>;
}

// Mock data (kept from your original)
const MOCK_WORKERS = [
  { id: 1, name: 'Ramesh Kumar', service: 'electrical repair', rating: 4.8, reviews: 127, price: '₹300/hour', distance: '0.8 km', verified: true, image: '🔌', description: 'Licensed electrician with 8 years experience' },
  { id: 2, name: 'Priya Sharma', service: 'plumbing', rating: 4.9, reviews: 89, price: '₹250/hour', distance: '1.2 km', verified: true, image: '🔧', description: 'Expert plumber, emergency calls available' },
  { id: 4, name: 'Fatima Khan', service: 'cleaning', rating: 4.6, reviews: 156, price: '₹200/hour', distance: '0.5 km', verified: true, image: '✨', description: 'Professional home cleaning' }
];