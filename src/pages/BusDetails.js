import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBusById } from '../utils/busData';
import { saveBooking, getUser } from '../utils/localStorage';

const BusDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bus, setBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const busData = getBusById(id);
    if (busData) {
      setBus(busData);
    } else {
      navigate('/');
    }
    setLoading(false);
  }, [id, navigate]);

  const handleSeatClick = (seatId) => {
    const seat = bus.seats.find(s => s.id === seatId);
    if (seat.occupied) return;

    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(id => id !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const handleConfirmBooking = () => {
    const user = getUser();
    if (!user) {
      alert('Please login to book a seat');
      navigate('/login');
      return;
    }

    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    const booking = {
      busId: bus.id,
      busName: bus.name,
      from: bus.from,
      to: bus.to,
      time: bus.time,
      date: bus.date,
      price: bus.price,
      selectedSeats: selectedSeats,
      totalAmount: selectedSeats.length * bus.price,
      userId: user.id,
      userName: user.name
    };

    saveBooking(booking);
    alert(`Booking confirmed! Total amount: $${booking.totalAmount}`);
    navigate('/my-bookings');
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h2>Loading bus details...</h2>
      </div>
    );
  }

  if (!bus) {
    return (
      <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h2>Bus not found</h2>
        <button className="btn" onClick={() => navigate('/')}>
          Go Home
        </button>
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
          Select Your Seats
        </h1>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <h2 style={{ color: '#333', marginBottom: '0.5rem' }}>{bus.name}</h2>
              <p style={{ color: '#666', margin: 0 }}>
                {bus.from} → {bus.to} | {bus.time} | ${bus.price} per seat
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: '600', color: '#667eea' }}>
                ${bus.price} per seat
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>Available Seats</h3>
            <div className="seat-grid">
              {bus.seats.map(seat => (
                <div
                  key={seat.id}
                  className={`seat ${
                    seat.occupied 
                      ? 'occupied' 
                      : selectedSeats.includes(seat.id) 
                        ? 'selected' 
                        : ''
                  }`}
                  onClick={() => handleSeatClick(seat.id)}
                >
                  {seat.number}
                </div>
              ))}
            </div>
            
            <div style={{ 
              display: 'flex', 
              gap: '2rem', 
              marginTop: '1rem',
              fontSize: '0.9rem',
              color: '#666'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ 
                  width: '20px', 
                  height: '20px', 
                  backgroundColor: '#e1e5e9', 
                  borderRadius: '4px' 
                }}></div>
                Available
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ 
                  width: '20px', 
                  height: '20px', 
                  backgroundColor: '#667eea', 
                  borderRadius: '4px' 
                }}></div>
                Selected
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ 
                  width: '20px', 
                  height: '20px', 
                  backgroundColor: '#e9ecef', 
                  borderRadius: '4px' 
                }}></div>
                Occupied
              </div>
            </div>
          </div>

          {selectedSeats.length > 0 && (
            <div className="booking-summary">
              <h3 style={{ marginBottom: '1rem', color: '#333' }}>Booking Summary</h3>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '1rem'
              }}>
                <div>
                  <p style={{ margin: 0, color: '#666' }}>
                    Selected Seats: {selectedSeats.join(', ')}
                  </p>
                  <p style={{ margin: 0, color: '#666' }}>
                    Number of Seats: {selectedSeats.length}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#667eea' }}>
                    Total: ${selectedSeats.length * bus.price}
                  </div>
                </div>
              </div>
              
              <button 
                className="btn btn-success"
                onClick={handleConfirmBooking}
                style={{ width: '100%' }}
              >
                Confirm Booking
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BusDetails;
