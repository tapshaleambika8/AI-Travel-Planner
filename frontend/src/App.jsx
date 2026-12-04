
import { useState, useEffect } from "react";
import {
  Plane,
  LayoutDashboard,
  Compass,
  Map,
  Heart,
  Settings,
  Plus,
  Search,
  Bell,
  MapPin,
  CalendarDays,
  Users,
  ArrowUpRight,
  Sparkles,
  Clock,
  Wallet,
  Menu,
  X
} from "lucide-react";

import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  // Backend API connection
  const API_URL = "http://127.0.0.1:8000";

// Saved trips from database
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [loadingTrips, setLoadingTrips] = useState(false);
  const [apiError, setApiError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [travelers, setTravelers] = useState("1");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [interests, setInterests] = useState([]);
  const [travelStyle, setTravelStyle] = useState("Balanced");
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Explore", icon: Compass },
    { name: "My Trips", icon: Map },
    { name: "Saved Places", icon: Heart },
  ];
  // Fetch saved trips from SQLite database
const fetchTrips = async () => {
  try {
    setLoadingTrips(true);
    setApiError("");

    const response = await fetch(`${API_URL}/trips`);

    if (!response.ok) {
      throw new Error("Unable to fetch saved trips.");
    }

    const data = await response.json();

    setTrips(data.trips || []);

  } catch (error) {
    console.error("Fetch trips error:", error);
    setApiError(error.message);
  } finally {
    setLoadingTrips(false);
  }
};
const handleDeleteTrip = async (tripId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this trip?"
  );

  if (!confirmDelete) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/trips/${tripId}`, {
      method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Unable to delete trip.");
    }

    await fetchTrips();

    alert(data.message);

  } catch (error) {
    console.error("Delete trip error:", error);
    alert(error.message);
  }
};
// Load trips when application starts
useEffect(() => {
  fetchTrips();
}, []);
  

const handleCreateTrip = async (e) => {
  e.preventDefault();

  if (!destination.trim() || !budget.trim()) {
    alert("Please enter your destination and budget.");
    return;
  }

  const tripData = {
    destination: destination.trim(),
    budget: Number(budget),
    travelers: Number(travelers),
    startDate,
    endDate,
    interests,
    travelStyle
  };

  try {
    const response = await fetch(`${API_URL}/generate-itinerary`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(tripData)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Unable to create trip.");
    }

    await fetchTrips();

    alert(data.message);

    setShowModal(false);
    setDestination("");
    setBudget("");
    setTravelers("1");
    setStartDate("");
    setEndDate("");
    setInterests([]);
    setTravelStyle("Balanced");

  } catch (error) {
    console.error("Create trip error:", error);
    alert(error.message);
  }
};

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Plane size={23} />
          </div>
          <span>WanderWise</span>
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activeTab === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActiveTab(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button
            className="nav-item"
            onClick={() => setActiveTab("Settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <h4>Traveler</h4>
              <p>Free Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">

        {/* Topbar */}
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={23} />
          </button>

          <div className="search-box">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search destinations..."
            />
          </div>

          <div className="topbar-right">
            <button className="notification">
              <Bell size={20} />
              <span></span>
            </button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        {/* Dashboard */}
        {activeTab === "Dashboard" ? (
          <section className="dashboard">

            <div className="welcome-section">
              <div>
                <p className="welcome-date">YOUR TRAVEL SPACE</p>
                <h1>Explore the world, <span>your way.</span></h1>
                <p className="welcome-description">
                  Plan smarter, travel better, and create unforgettable memories.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() => setShowModal(true)}
              >
                <Plus size={19} />
                Create New Trip
              </button>
            </div>

            {/* Hero */}
            <div className="hero-banner">
              <div className="hero-overlay">
                <div className="hero-content">
                  <span className="hero-tag">
                    <Sparkles size={14} /> AI POWERED TRAVEL
                  </span>

                  <h2>Your next adventure<br />starts here.</h2>

                  <p>
                    Let AI create a personalized itinerary
                    that matches your travel style and budget.
                  </p>

                  <button
                    className="hero-button"
                    onClick={() => setShowModal(true)}
                  >
                    Plan My Trip <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon purple">
                  <Map size={21} />
                </div>
                <div>
                  <p>Total Trips</p>
                  <h2>{String(trips.length).padStart(2, "0")}</h2>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange">
                  <Compass size={21} />
                </div>
                <div>
                  <p>Places Explored</p>
                  <h2>12</h2>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">
                  <Wallet size={21} />
                </div>
                <div>
                  <p>Travel Budget</p>
                  <h2>₹45,000</h2>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon blue">
                  <Heart size={21} />
                </div>
                <div>
                  <p>Saved Places</p>
                  <h2>15</h2>
                </div>
              </div>
            </div>

            {/* Recent trips */}
            <div className="section-heading">
              <div>
                <h2>Recent Trips</h2>
                <p>Your upcoming travel adventures</p>
              </div>

              <button
                className="view-all"
                onClick={() => setActiveTab("My Trips")}
              >
                View All <ArrowUpRight size={16} />
              </button>
              <button
                className="delete-button"
                onClick={() => handleDeleteTrip(trip.id)}
              >
                Delete Trip
              </button>
            </div>

            <div className="trip-grid">
              {loadingTrips ? (
                <p>Loading your trips...</p>
              ) : apiError ? (
                <p>{apiError}</p>
              ) : trips.length === 0 ? (
                <p>No trips saved yet. Create your first trip!</p>
              ) : (
                trips.map((trip) => {
                  const start = new Date(`${trip.start_date}T00:00:00`);
                  const end = new Date(`${trip.end_date}T00:00:00`);
                  const days = Math.round((end - start) / 86400000) + 1;

                  const dateText =
                    `${start.toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short"
                    })} - ${end.toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric"
                    })}`;

                  return (
                    <div className="trip-card" key={trip.id}>
                      <div className="trip-image">
                        <img
                          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700"
                          alt={trip.destination}
                        />
                        <span className="trip-status">Saved</span>
                        <button
                          className="save-button"
                          onClick={() => alert("Saved places feature coming soon!")}
                        >
                          <Heart size={18} />
                        </button>
                      </div>

                      <div className="trip-details">
                        <h3>{trip.destination}</h3>
                        <p className="trip-date">
                          <CalendarDays size={15} />
                          {dateText}
                        </p>
                        <div className="trip-info">
                          <span>
                            <Clock size={14} /> {days} Days
                          </span>
                          <span>
                            <Users size={14} /> {trip.travelers} Travelers
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </section>
                  ) : activeTab === "My Trips" ? (
          <section className="dashboard">

            <div className="welcome-section">
              <div>
                <p className="welcome-date">YOUR TRAVEL COLLECTION</p>
                <h1>My Trips</h1>
                <p className="welcome-description">
                  All your saved travel plans in one place.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() => setShowModal(true)}
              >
                <Plus size={19} />
                Create New Trip
              </button>
            </div>

            <div className="section-heading">
              <div>
                <h2>All Your Trips</h2>
                <p>{trips.length} trips saved</p>
              </div>
            </div>

            <div className="trip-grid">
              {loadingTrips ? (
                <p>Loading your trips...</p>
              ) : apiError ? (
                <p>{apiError}</p>
              ) : trips.length === 0 ? (
                <p>No trips saved yet. Create your first trip!</p>
              ) : (
                trips.map((trip) => {
                  const start = new Date(`${trip.start_date}T00:00:00`);
                  const end = new Date(`${trip.end_date}T00:00:00`);
                  const days = Math.round((end - start) / 86400000) + 1;

                  return (
                    <div className="trip-card" key={trip.id}>
                      <div className="trip-image">
                        <img
                          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700"
                          alt={trip.destination}
                        />
                        <span className="trip-status">Saved</span>
                      </div>

                      <div className="trip-details">
                        <h3>{trip.destination}</h3>

                        <p className="trip-date">
                          <CalendarDays size={15} />
                          {start.toLocaleDateString("en-IN")} - {end.toLocaleDateString("en-IN")}
                        </p>

                        <div className="trip-info">
                          <span>
                            <Clock size={14} /> {days} Days
                          </span>
                          <span>
                            <Users size={14} /> {trip.travelers} Travelers
                          </span>
                        </div>
                        <button
                          className="primary-button"
                          onClick={() => setSelectedTrip(trip)}
                        >
                          View Itinerary
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </section>
        ) : (
                    <section className="dashboard">
            <div className="welcome-section">
              <div>
                <p className="welcome-date">WANDERWISE</p>
                <h1>{activeTab}</h1>
                <p className="welcome-description">
                  Your {activeTab.toLowerCase()} workspace is coming soon.
                </p>
              </div>
              <button
                className="primary-button"
                onClick={() => setActiveTab("Dashboard")}
              >
                Back to Dashboard
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Create Trip Modal */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="trip-modal">
            <button
              className="modal-close"
              onClick={() => setShowModal(false)}
            >
              <X size={21} />
            </button>

            <div className="modal-icon">
              <Sparkles size={25} />
            </div>

            <h2>Plan Your Next Adventure</h2>
            <p>Tell us a little about your dream trip.</p>

            <form onSubmit={handleCreateTrip}>
              <label>Where do you want to go?</label>
              <div className="form-input">
                <MapPin size={18} />
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter destination"
                  required
                />
              </div>

              <label>Your total budget (INR)</label>
              <div className="form-input">
                <Wallet size={18} />
                <input
                  type="number"
                  min="1"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="Example: 25000"
                  required
                />
              </div>

              <label>Number of travelers</label>
              <div className="form-input">
                <Users size={18} />
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                >
                  <option value="1">1 Traveler</option>
                  <option value="2">2 Travelers</option>
                  <option value="3">3 Travelers</option>
                  <option value="4">4 Travelers</option>
                  <option value="5">5+ Travelers</option>
                </select>
              </div>
              
{/* Travel Dates */}
<label>Starting Date</label>
<div className="form-input">
  <CalendarDays size={18} />
  <input
    type="date"
    value={startDate}
    min={new Date().toISOString().split("T")[0]}
    onChange={(e) => setStartDate(e.target.value)}
    required
  />
</div>

<label>Ending Date</label>
<div className="form-input">
  <CalendarDays size={18} />
  <input
    type="date"
    value={endDate}
    min={startDate || new Date().toISOString().split("T")[0]}
    onChange={(e) => setEndDate(e.target.value)}
    required
  />
</div>

{/* Travel Style */}
<label>Preferred Travel Style</label>
<div className="form-input">
  <Compass size={18} />
  <select
    value={travelStyle}
    onChange={(e) => setTravelStyle(e.target.value)}
  >
    <option value="Balanced">Balanced</option>
    <option value="Adventure">Adventure</option>
    <option value="Relaxed">Relaxed</option>
    <option value="Luxury">Luxury</option>
    <option value="Cultural">Cultural</option>
    <option value="Budget">Budget Friendly</option>
  </select>
</div>

{/* Travel Interests */}
<label>What are you interested in?</label>

<div className="interest-options">
  {[
    "Sightseeing",
    "Food",
    "Adventure",
    "Nature",
    "Shopping",
    "Culture",
    "Beaches",
    "Nightlife"
  ].map((interest) => (
    <button
      key={interest}
      type="button"
      className={`interest-chip ${
        interests.includes(interest) ? "selected" : ""
      }`}
      onClick={() => {
        setInterests((previous) =>
          previous.includes(interest)
            ? previous.filter((item) => item !== interest)
            : [...previous, interest]
        );
      }}
    >
      {interest}
    </button>
  ))}
</div>

              <button className="submit-button" type="submit">
                Continue <ArrowUpRight size={18} />
              </button>
            </form>
          </div>
                </div>
      )}

      {/* View Itinerary Popup */}
      {selectedTrip && (
        <div className="modal-backdrop">
          <div className="trip-modal">
            <button
              className="close-button"
              onClick={() => setSelectedTrip(null)}
            >
              ×
            </button>

            <h2>{selectedTrip.destination} Itinerary</h2>

            <p>
              {selectedTrip.itinerary?.summary}
            </p>

            <h3>Daily Travel Plan</h3>

            {selectedTrip.itinerary?.days?.map((day) => (
              <div key={day.day} className="itinerary-day">
                <h3>Day {day.day}: {day.title}</h3>

                <p><strong>Morning:</strong> {day.morning}</p>
                <p><strong>Afternoon:</strong> {day.afternoon}</p>
                <p><strong>Evening:</strong> {day.evening}</p>
                <p><strong>Food:</strong> {day.food}</p>
                <p><strong>Transport:</strong> {day.transport}</p>

                <p>
                  <strong>Estimated Cost:</strong> ₹{day.estimated_cost}
                </p>
              </div>
            ))}

            <h3>Accommodation</h3>
            <ul>
              {selectedTrip.itinerary?.accommodation?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Travel Tips</h3>
            <ul>
              {selectedTrip.itinerary?.travel_tips?.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>

            <button
              className="primary-button"
              onClick={() => setSelectedTrip(null)}
            >
              Close Itinerary
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
