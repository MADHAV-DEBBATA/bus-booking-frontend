import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchData.from || !searchData.to || !searchData.date) {
      alert('Please fill in all fields');
      return;
    }
    
    // Navigate to bus list with search parameters
    const params = new URLSearchParams({
      from: searchData.from,
      to: searchData.to,
      date: searchData.date
    });
    navigate(`/buses?${params.toString()}`);
  };

  return (
    <div className="container">
      <div style={{ padding: '2rem 0' }}>
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '2rem', 
          color: '#333',
          fontSize: '2.5rem',
          fontWeight: '700'
        }}>
          Find Your Perfect Bus Journey
        </h1>
        
        <div className="search-form">
          <form onSubmit={handleSearch}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="from">From</label>
                <input
                  type="text"
                  id="from"
                  name="from"
                  className="form-control"
                  placeholder="Enter departure city"
                  value={searchData.from}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="to">To</label>
                <input
                  type="text"
                  id="to"
                  name="to"
                  className="form-control"
                  placeholder="Enter destination city"
                  value={searchData.to}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  className="form-control"
                  value={searchData.date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="form-group">
                <button type="submit" className="btn">
                  Search Buses
                </button>
              </div>
            </div>
          </form>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          marginTop: '3rem'
        }}>
          <div className="card">
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>🚌 Comfortable Travel</h3>
            <p>Experience comfortable seating with modern amenities and professional service.</p>
          </div>
          
          <div className="card">
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>⏰ On-Time Service</h3>
            <p>Reliable and punctual service to get you to your destination on time.</p>
          </div>
          
          <div className="card">
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>💰 Best Prices</h3>
            <p>Competitive pricing with no hidden fees. Book with confidence.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
