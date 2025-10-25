import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserBookings, removeBooking, getUser } from '../utils/localStorage';

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getUser();
    if (!user) {
      navigate('/login');
      return;
    }

    const userBookings = getUserBookings(user.id);
    setBookings(userBookings);
    setLoading(false);
  }, [navigate]);

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      removeBooking(bookingId);
      setBookings(prev => prev.filter(booking => booking.id !== bookingId));
      alert('Booking cancelled successfully');
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h2>Loading your bookings...</h2>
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
          My Bookings
        </h1>

        {bookings.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <h3 style={{ color: '#666', marginBottom: '1rem' }}>No bookings found</h3>
            <p style={{ color: '#888', marginBottom: '2rem' }}>
              You haven't made any bookings yet. Start by searching for buses!
            </p>
            <button 
              className="btn" 
              onClick={() => navigate('/')}
            >
              Search Buses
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
                You have {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
              </p>
            </div>

            {bookings.map(booking => (
              <div key={booking.id} className="booking-item">
                <div className="booking-info">
                  <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>
                    {booking.busName}
                  </h4>
                  <div className="booking-details">
                    <p style={{ margin: '0.25rem 0' }}>
                      <strong>Route:</strong> {booking.from} → {booking.to}
                    </p>
                    <p style={{ margin: '0.25rem 0' }}>
                      <strong>Date & Time:</strong> {booking.date} at {booking.time}
                    </p>
                    <p style={{ margin: '0.25rem 0' }}>
                      <strong>Seats:</strong> {booking.selectedSeats.join(', ')}
                    </p>
                    <p style={{ margin: '0.25rem 0' }}>
                      <strong>Booking Date:</strong> {new Date(booking.bookingDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <div style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: '700', 
                    color: '#667eea',
                    marginBottom: '1rem'
                  }}>
                    ${booking.totalAmount}
                  </div>
                  <button 
                    className="btn btn-danger"
                    onClick={() => handleCancelBooking(booking.id)}
                  >
                    Cancel Booking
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

export default MyBookings;
