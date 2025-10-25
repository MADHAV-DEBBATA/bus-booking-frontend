import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { searchBuses } from '../utils/busData';

const BusList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const from = params.get('from') || '';
    const to = params.get('to') || '';
    const date = params.get('date') || '';

    if (from && to && date) {
      const results = searchBuses(from, to, date);
      setBuses(results);
    } else {
      // If no search parameters, show some default buses
      setBuses([]);
    }
    setLoading(false);
  }, [location.search]);

  const handleViewSeats = (busId) => {
    navigate(`/bus/${busId}`);
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h2>Loading buses...</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ padding: '2rem 0' }}>
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '2rem', 
          color: '#333',
          fontSize: '2rem'
        }}>
          Available Buses
        </h1>

        {buses.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <h3 style={{ color: '#666', marginBottom: '1rem' }}>No buses found</h3>
            <p style={{ color: '#888' }}>Try adjusting your search criteria or check back later.</p>
            <button 
              className="btn" 
              onClick={() => navigate('/')}
              style={{ marginTop: '1rem' }}
            >
              Search Again
            </button>
          </div>
        ) : (
          <div>
            <div style={{ 
              background: 'white', 
              padding: '1rem', 
              borderRadius: '8px', 
              marginBottom: '2rem',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <p style={{ color: '#666', margin: 0 }}>
                Found {buses.length} bus{buses.length !== 1 ? 'es' : ''} for your journey
              </p>
            </div>

            {buses.map(bus => (
              <div key={bus.id} className="bus-card">
                <div className="bus-info">
                  <h3>{bus.name}</h3>
                  <div className="bus-route">
                    {bus.from} → {bus.to}
                  </div>
                  <div className="bus-time">
                    Departure: {bus.time}
                  </div>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <div className="bus-price">
                    ${bus.price}
                  </div>
                  <button 
                    className="btn"
                    onClick={() => handleViewSeats(bus.id)}
                  >
                    View Seats
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BusList;
