# 🚌 Bus Booking System

A **Frontend-Only Online Bus Booking System** built with React.js, HTML, and CSS. No backend or database required - uses localStorage for data persistence.

## ✨ Features

### 🏠 **Home Page**
- Simple search form with From, To, and Date fields
- "Search Buses" button to find available buses
- Beautiful landing page with feature highlights

### 🚌 **Bus List Page**
- Displays available buses based on search criteria
- Each bus card shows:
  - Bus Name
  - Route (From → To)
  - Departure Time
  - Price per seat
  - "View Seats" button

### 🪑 **Seat Selection Page**
- Interactive seat grid (4 seats per row)
- Visual seat status indicators:
  - Available (white)
  - Selected (blue gradient)
  - Occupied (gray)
- Real-time price calculation
- Booking confirmation

### 📋 **My Bookings Page**
- View all previous bookings
- Booking details including:
  - Bus name and route
  - Date and time
  - Selected seats
  - Total amount
- Cancel booking functionality

### 🔐 **Authentication**
- Simple Login/Register pages
- User data stored in localStorage
- Protected routes (My Bookings requires login)

## 🎨 **Design Features**

- **Responsive Design**: Mobile-friendly layout
- **Modern UI**: Gradient backgrounds and smooth animations
- **Interactive Elements**: Hover effects and transitions
- **Clean Typography**: Professional font choices
- **Color Scheme**: Purple/blue gradient theme

## 🚀 **Getting Started**

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📱 **How to Use**

### 1. **Search for Buses**
- Go to the home page
- Enter departure city, destination, and date
- Click "Search Buses"

### 2. **Book a Seat**
- Browse available buses
- Click "View Seats" on your preferred bus
- Select seats by clicking on them
- Review your booking summary
- Click "Confirm Booking" (requires login)

### 3. **Manage Bookings**
- Login/Register to access "My Bookings"
- View all your bookings
- Cancel bookings if needed

## 🛠️ **Technical Details**

### **Tech Stack**
- **React.js** (Functional components + Hooks)
- **React Router** for navigation
- **HTML5** semantic markup
- **CSS3** with modern features (Grid, Flexbox, Gradients)

### **Data Storage**
- **localStorage** for user data and bookings
- **Dummy bus data** with realistic routes and pricing
- **No backend required** - fully frontend solution

### **Key Components**
- `App.js` - Main application with routing
- `Navbar.js` - Navigation component
- `Home.js` - Search form and landing page
- `BusList.js` - Display available buses
- `BusDetails.js` - Seat selection interface
- `MyBookings.js` - User's booking history
- `Login.js` / `Register.js` - Authentication

### **Utilities**
- `busData.js` - Dummy data and search functions
- `localStorage.js` - Data persistence utilities

## 🎯 **Sample Data**

The app includes dummy data for popular routes:
- New York ↔ Boston
- Chicago ↔ Detroit
- Various departure times and prices
- Realistic seat availability

## 📱 **Responsive Design**

- **Desktop**: Full-width layout with grid systems
- **Tablet**: Adjusted grid columns and spacing
- **Mobile**: Single-column layout with touch-friendly buttons

## 🔧 **Customization**

### **Adding New Routes**
Edit `src/utils/busData.js` to add more bus routes and schedules.

### **Styling Changes**
Modify `src/index.css` for custom colors, fonts, and layouts.

### **Adding Features**
The modular structure makes it easy to add new components and functionality.

## 🚀 **Production Build**

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder.

## 📄 **License**

This project is open source and available under the MIT License.

---

**Enjoy your bus booking experience! 🚌✨**
