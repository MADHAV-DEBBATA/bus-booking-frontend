// Dummy bus data
export const busData = [
  {
    id: 1,
    name: "Express Travels",
    from: "New York",
    to: "Boston",
    time: "08:00 AM",
    price: 45,
    seats: generateSeats(40),
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "City Bus Lines",
    from: "New York",
    to: "Boston",
    time: "10:30 AM",
    price: 42,
    seats: generateSeats(40),
    date: "2024-01-15"
  },
  {
    id: 3,
    name: "Metro Express",
    from: "New York",
    to: "Boston",
    time: "02:15 PM",
    price: 48,
    seats: generateSeats(40),
    date: "2024-01-15"
  },
  {
    id: 4,
    name: "Fast Track",
    from: "New York",
    to: "Boston",
    time: "06:45 PM",
    price: 50,
    seats: generateSeats(40),
    date: "2024-01-15"
  },
  {
    id: 5,
    name: "Comfort Lines",
    from: "Boston",
    to: "New York",
    time: "09:00 AM",
    price: 45,
    seats: generateSeats(40),
    date: "2024-01-15"
  },
  {
    id: 6,
    name: "Premium Travel",
    from: "Boston",
    to: "New York",
    time: "01:30 PM",
    price: 55,
    seats: generateSeats(40),
    date: "2024-01-15"
  },
  {
    id: 7,
    name: "City Express",
    from: "Chicago",
    to: "Detroit",
    time: "07:30 AM",
    price: 35,
    seats: generateSeats(40),
    date: "2024-01-15"
  },
  {
    id: 8,
    name: "Metro Bus",
    from: "Chicago",
    to: "Detroit",
    time: "11:00 AM",
    price: 38,
    seats: generateSeats(40),
    date: "2024-01-15"
  },
  {
    id: 9,
    name: "Fast Lane",
    from: "Chicago",
    to: "Detroit",
    time: "03:45 PM",
    price: 40,
    seats: generateSeats(40),
    date: "2024-01-15"
  },
  {
    id: 10,
    name: "Comfort Ride",
    from: "Detroit",
    to: "Chicago",
    time: "08:15 AM",
    price: 35,
    seats: generateSeats(40),
    date: "2024-01-15"
  }
];

// Generate seats with some random occupied seats
function generateSeats(totalSeats) {
  const seats = [];
  for (let i = 1; i <= totalSeats; i++) {
    seats.push({
      id: i,
      number: i,
      occupied: Math.random() < 0.3 // 30% chance of being occupied
    });
  }
  return seats;
}

// Search buses based on criteria
export const searchBuses = (from, to, date) => {
  return busData.filter(bus => 
    bus.from.toLowerCase().includes(from.toLowerCase()) &&
    bus.to.toLowerCase().includes(to.toLowerCase()) &&
    bus.date === date
  );
};

// Get bus by ID
export const getBusById = (id) => {
  return busData.find(bus => bus.id === parseInt(id));
};
