import { useState } from "react";
import "./index.css";

// Mock NGO data
const mockNGOs = [
  {
    id: 1,
    name: "Green Earth Foundation",
    category: "Environment",
    description:
      "Working towards reforestation and sustainable environmental practices.",
    icon: "🌍",
    raised: 125000,
    verified: true,
  },
  {
    id: 2,
    name: "Education for All",
    category: "Education",
    description: "Providing quality education to underprivileged children.",
    icon: "📚",
    raised: 89000,
    verified: true,
  },
  {
    id: 3,
    name: "Health First Initiative",
    category: "Healthcare",
    description:
      "Delivering essential healthcare services to communities in need.",
    icon: "🏥",
    raised: 156000,
    verified: true,
  },
  {
    id: 4,
    name: "Clean Water Project",
    category: "Environment",
    description: "Bringing clean drinking water to villages across nations.",
    icon: "💧",
    raised: 78000,
    verified: true,
  },
  {
    id: 5,
    name: "Women Empowerment",
    category: "Social",
    description: "Empowering women through skill development.",
    icon: "👩‍💼",
    raised: 92000,
    verified: false,
  },
  {
    id: 6,
    name: "Animal Rescue Alliance",
    category: "Animals",
    description: "Rescuing and rehabilitating animals in distress.",
    icon: "🐾",
    raised: 45000,
    verified: true,
  },
];

// Mock donation history
const mockDonations = [
  {
    id: 1,
    ngo: "Green Earth Foundation",
    amount: 500,
    date: "2 days ago",
    icon: "🌍",
  },
  {
    id: 2,
    ngo: "Education for All",
    amount: 250,
    date: "1 week ago",
    icon: "📚",
  },
  {
    id: 3,
    ngo: "Health First Initiative",
    amount: 1000,
    date: "2 weeks ago",
    icon: "🏥",
  },
];

const categories = [
  "All",
  "Environment",
  "Education",
  "Healthcare",
  "Social",
  "Animals",
];

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeNav, setActiveNav] = useState("dashboard");

  // Filter NGOs
  const filteredNGOs = mockNGOs.filter((ngo) => {
    const matchesSearch = ngo.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || ngo.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const totalDonated = mockDonations.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">💝</div>
          <h1>NGO Connect</h1>
        </div>

        <nav className="nav-menu">
          {[
            { id: "dashboard", icon: "🏠", label: "Dashboard" },
            { id: "explore", icon: "🔍", label: "Explore NGOs" },
            { id: "donations", icon: "💳", label: "My Donations" },
            { id: "favorites", icon: "❤️", label: "Favorites" },
            { id: "settings", icon: "⚙️", label: "Settings" },
          ].map((item) => (
            <div
              key={item.id}
              className={`nav-item ${activeNav === item.id ? "active" : ""}`}
              onClick={() => setActiveNav(item.id)}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="user-profile">
          <div className="user-avatar">JD</div>
          <div className="user-info">
            <h4>John Doe</h4>
            <p>Premium Donor</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <h2>Welcome back, John! 👋</h2>
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search NGOs by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon donations">💰</div>
            <h3>₹{totalDonated.toLocaleString()}</h3>
            <p>Total Donated</p>
            <div className="stat-change">↑ 12% from last month</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon ngos">🏢</div>
            <h3>{mockDonations.length}</h3>
            <p>NGOs Supported</p>
            <div className="stat-change">↑ 2 new this month</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon impact">👥</div>
            <h3>1,250</h3>
            <p>Lives Impacted</p>
            <div className="stat-change">↑ 150 this month</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon favorites">❤️</div>
            <h3>3</h3>
            <p>Favorite NGOs</p>
            <div className="stat-change">Add more to watch</div>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-chips">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-chip ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* NGOs */}
        <div className="section-header">
          <h3>Recommended NGOs</h3>
          <span className="view-all">View All →</span>
        </div>

        <div className="ngo-grid">
          {filteredNGOs.map((ngo) => (
            <div key={ngo.id} className="ngo-card">
              <div className="ngo-image">
                {ngo.icon}
                {ngo.verified && <span className="ngo-badge">✓ Verified</span>}
              </div>
              <div className="ngo-content">
                <span className="ngo-category">{ngo.category}</span>
                <h4>{ngo.name}</h4>
                <p>{ngo.description}</p>
                <div className="ngo-footer">
                  <div className="ngo-raised">
                    <span>₹{ngo.raised.toLocaleString()}</span> raised
                  </div>
                  <button className="donate-btn">Donate Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredNGOs.length === 0 && (
          <div className="empty-state">
            No NGOs found. Try a different search.
          </div>
        )}

        {/* Donation History */}
        <div className="section-header">
          <h3>Recent Donations</h3>
          <span className="view-all">View All →</span>
        </div>

        <div className="donation-history">
          <div className="donation-list">
            {mockDonations.map((donation) => (
              <div key={donation.id} className="donation-item">
                <div className="donation-avatar">{donation.icon}</div>
                <div className="donation-info">
                  <h4>{donation.ngo}</h4>
                  <p>Donation completed</p>
                </div>
                <div className="donation-amount">
                  <h4>₹{donation.amount}</h4>
                  <p>{donation.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
