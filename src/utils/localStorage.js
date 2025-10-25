// LocalStorage utility functions

// User management
export const saveUser = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData));
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const removeUser = () => {
  localStorage.removeItem('user');
};

// Booking management
export const saveBooking = (booking) => {
  const bookings = getBookings();
  const newBooking = {
    id: Date.now(),
    ...booking,
    bookingDate: new Date().toISOString()
  };
  bookings.push(newBooking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  return newBooking;
};

export const getBookings = () => {
  const bookings = localStorage.getItem('bookings');
  return bookings ? JSON.parse(bookings) : [];
};

export const removeBooking = (bookingId) => {
  const bookings = getBookings();
  const filteredBookings = bookings.filter(booking => booking.id !== bookingId);
  localStorage.setItem('bookings', JSON.stringify(filteredBookings));
};

export const getUserBookings = (userId) => {
  const bookings = getBookings();
  return bookings.filter(booking => booking.userId === userId);
};
