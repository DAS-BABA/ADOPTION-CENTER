import React, { useState, useContext, useEffect } from 'react';
import { AppContext, AppProvider } from './context/AppContext';
import AuthModal from './components/AuthModal';
import AdoptionForm from './components/AdoptionForm';
import DonationModal from './components/DonationModal';
import RescueForm from './components/RescueForm';
import AdopterDashboard from './components/AdopterDashboard';
import ShelterDashboard from './components/ShelterDashboard';
import AdminDashboard from './components/AdminDashboard';
import ShelterMap from './components/ShelterMap';
import { 
  Heart, Shield, LifeBuoy, IndianRupee, MessageSquare, Sun, Moon, 
  Bell, User, LogOut, ChevronRight, Search, MapPin, Check, 
  Phone, Plus, AlertCircle, ArrowRight, ArrowLeftRight, X, Home
} from 'lucide-react';

const AppContent = () => {
  const { 
    currentUser, pets, campaigns, rescues, successStories, notifications, 
    favorites, theme, setTheme, logout, toggleFavorite, markNotificationRead, 
    clearNotifications, users 
  } = useContext(AppContext);

  // Layout View Routing: 'home' | 'directory' | 'rescue' | 'donations' | 'dashboard'
  const [currentView, setCurrentView] = useState('home');
  
  // Modal togglers
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null); // For pet profile detail modal
  const [showAdoptionForm, setShowAdoptionForm] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null); // For donation modal
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [showRescueForm, setShowRescueForm] = useState(false);
  
  // Notification Panel
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // Quick Chat routing state
  const [chatPartnerId, setChatPartnerId] = useState(null);
  const [chatPetId, setChatPetId] = useState(null);

  // Search & Filter State (Directory page)
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecies, setFilterSpecies] = useState([]);
  const [filterGender, setFilterGender] = useState('All');
  const [filterAge, setFilterAge] = useState('All');
  const [filterSize, setFilterSize] = useState('All');
  const [filterEmergency, setFilterEmergency] = useState(false);

  // Home Quick Search
  const [quickSpecies, setQuickSpecies] = useState('All');
  const [quickLocation, setQuickLocation] = useState('All');

  // Handle dark mode side effects
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Notifications filters
  const myNotifications = currentUser 
    ? notifications.filter(n => n.userId === currentUser.id)
    : [];
  const unreadNotifs = myNotifications.filter(n => !n.read);

  // Filter logic for adoptable pets
  const getFilteredPets = () => {
    return pets.filter(pet => {
      // 1. Search term (matches name or breed or location)
      const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            pet.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      // 2. Species filter
      const matchesSpecies = filterSpecies.length === 0 || filterSpecies.includes(pet.species);
      
      // 3. Gender filter
      const matchesGender = filterGender === 'All' || pet.gender === filterGender;
      
      // 4. Age category
      let matchesAge = true;
      if (filterAge !== 'All') {
        const ageLower = pet.age.toLowerCase();
        if (filterAge === 'Puppy/Kitten') {
          matchesAge = ageLower.includes('month') || ageLower.includes('weeks');
        } else if (filterAge === 'Young') {
          matchesAge = ageLower.includes('1 year') || ageLower.includes('2 years');
        } else if (filterAge === 'Adult') {
          matchesAge = ageLower.includes('3 years') || ageLower.includes('4 years') || ageLower.includes('5 years');
        } else if (filterAge === 'Senior') {
          matchesAge = ageLower.includes('6 years') || ageLower.includes('7 years') || ageLower.includes('8 years') || ageLower.includes('senior');
        }
      }

      // 5. Size
      const matchesSize = filterSize === 'All' || pet.size === filterSize;

      // 6. Emergency status
      const matchesEmergency = !filterEmergency || pet.emergency;

      // 7. Exclude adopted pets from standard directory unless filtered
      const matchesStatus = pet.status === 'Available' || pet.status === 'Pending';

      return matchesSearch && matchesSpecies && matchesGender && matchesAge && matchesSize && matchesEmergency && matchesStatus;
    });
  };

  const filteredPetsList = getFilteredPets();

  // Execute quick search redirection
  const handleQuickSearch = (e) => {
    e.preventDefault();
    setSearchTerm('');
    if (quickSpecies !== 'All') {
      setFilterSpecies([quickSpecies]);
    } else {
      setFilterSpecies([]);
    }
    if (quickLocation !== 'All') {
      setSearchTerm(quickLocation);
    }
    setCurrentView('directory');
  };

  const handleOpenChat = (pet) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    // Set selected partner to owner of the pet
    setChatPartnerId(pet.ownerId);
    setChatPetId(pet.id);
    setSelectedPet(null);
    setCurrentView('dashboard');
  };

  const handleNotifClick = (notif) => {
    markNotificationRead(notif.id);
    if (notif.type === 'application' || notif.type === 'chat') {
      setCurrentView('dashboard');
    }
    setShowNotifPanel(false);
  };

  // Render correct dashboard component based on role
  const renderDashboard = () => {
    if (!currentUser) {
      return (
        <div style={{ textAlign: 'center', padding: '100px 24px', maxWidth: '480px', margin: '0 auto' }}>
          <Shield size={48} style={{ color: 'var(--primary)', marginBottom: '20px' }} />
          <h2>Authentication Required</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
            Please log in or register a new account to access your personalized role-based control panels.
          </p>
          <button className="btn btn-primary" onClick={() => setShowAuthModal(true)}>
            Sign In / Register
          </button>
        </div>
      );
    }

    switch (currentUser.role) {
      case 'adopter':
        return (
          <AdopterDashboard 
            onViewPet={(pet) => {
              setSelectedPet(pet);
            }} 
          />
        );
      case 'shelter':
        return <ShelterDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <div>Invalid user role configured.</div>;
    }
  };

  return (
    <div className="app-container">
      
      {/* Navigation Header */}
      <header className="navbar">
        <div className="container nav-container">
          <a href="#" className="logo" onClick={() => setCurrentView('home')}>
            <div className="logo-icon">🐾</div>
            <span>PawPatrol</span>
          </a>

          <nav className="nav-links">
            <button 
              className={`nav-link btn-text ${currentView === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentView('home')}
            >
              Home
            </button>
            <button 
              className={`nav-link btn-text ${currentView === 'directory' ? 'active' : ''}`}
              onClick={() => setCurrentView('directory')}
            >
              Adopt Pet
            </button>
            <button 
              className={`nav-link btn-text ${currentView === 'rescue' ? 'active' : ''}`}
              onClick={() => setCurrentView('rescue')}
            >
              Rescue Alerts
            </button>
            <button 
              className={`nav-link btn-text ${currentView === 'donations' ? 'active' : ''}`}
              onClick={() => setCurrentView('donations')}
            >
              Donation Hub
            </button>
            {currentUser && (
              <button 
                className={`nav-link btn-text ${currentView === 'dashboard' ? 'active' : ''}`}
                onClick={() => setCurrentView('dashboard')}
              >
                Dashboard
              </button>
            )}
          </nav>

          <div className="nav-actions">
            {/* Theme Toggle */}
            <button 
              className="btn-icon" 
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Notification Bell */}
            {currentUser && (
              <div className="dropdown-wrapper">
                <button 
                  className="btn-icon notif-btn" 
                  onClick={() => setShowNotifPanel(!showNotifPanel)}
                  aria-label="View notifications"
                >
                  <Bell size={18} />
                  {unreadNotifs.length > 0 && (
                    <span className="notif-badge">{unreadNotifs.length}</span>
                  )}
                </button>

                {showNotifPanel && (
                  <div className="notif-dropdown">
                    <div className="notif-dropdown-header">
                      <span>Notifications ({unreadNotifs.length})</span>
                      <button 
                        className="btn-text btn-sm" 
                        style={{ padding: 0, fontSize: '0.8rem', color: 'var(--primary)' }}
                        onClick={clearNotifications}
                      >
                        Clear All
                      </button>
                    </div>
                    <div className="notif-list">
                      {myNotifications.length === 0 ? (
                        <div className="notif-empty">No alerts received.</div>
                      ) : (
                        myNotifications.map(notif => (
                          <div 
                            key={notif.id} 
                            className={`notif-list-item ${!notif.read ? 'unread' : ''}`}
                            onClick={() => handleNotifClick(notif)}
                          >
                            <div className="notif-item-title">{notif.title}</div>
                            <div className="notif-item-desc">{notif.message}</div>
                            <div className="notif-item-time">
                              {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* User Profile Info */}
            {currentUser ? (
              <div className="dropdown-wrapper">
                <div className="user-profile-menu" onClick={() => setShowUserDropdown(!showUserDropdown)}>
                  <img src={currentUser.avatar} alt={currentUser.name} className="user-avatar" />
                  <span className="user-name">{currentUser.name.split(' ')[0]}</span>
                </div>
                
                {showUserDropdown && (
                  <div className="dropdown-menu">
                    <div style={{ padding: '12px 20px' }}>
                      <strong style={{ display: 'block', fontSize: '0.95rem' }}>{currentUser.name}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{currentUser.email}</span>
                    </div>
                    <div className="dropdown-divider" />
                    <button className="dropdown-item" onClick={() => { setCurrentView('dashboard'); setShowUserDropdown(false); }}>
                      <User size={16} /> My Dashboard
                    </button>
                    <div className="dropdown-divider" />
                    <button className="dropdown-item" style={{ color: 'var(--danger)' }} onClick={() => { logout(); setCurrentView('home'); setShowUserDropdown(false); }}>
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="btn btn-primary btn-sm" onClick={() => setShowAuthModal(true)}>
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="content-area">
        
        {/* ========================================================
            1. HOME VIEW
            ======================================================== */}
        {currentView === 'home' && (
          <div>
            {/* Hero Banner Section */}
            <section className="hero">
              <div className="container hero-grid">
                <div className="hero-content">
                  <div className="hero-badge">
                    <span>❤️</span> Connecting Lives, Spreading Love
                  </div>
                  <h1 className="hero-title">
                    Give a Stray <br />
                    Animal Their <span>Forever</span> Home
                  </h1>
                  <p className="hero-subtitle">
                    PawPatrol is a responsive pet adoption platform helping connect stray animals and local NGO shelters with caring adoptive families across India.
                  </p>
                  <div className="hero-actions">
                    <button className="btn btn-primary" onClick={() => setCurrentView('directory')}>
                      Browse Pets <ArrowRight size={18} />
                    </button>
                    <button className="btn btn-secondary" onClick={() => setShowRescueForm(true)}>
                      Report Distress 🚨
                    </button>
                  </div>
                  
                  {/* Rotating Stats */}
                  <div className="hero-stats">
                    <div className="stat-item">
                      <h3>120+</h3>
                      <p>Adopted Cases</p>
                    </div>
                    <div className="stat-item">
                      <h3>15+</h3>
                      <p>NGO Partners</p>
                    </div>
                    <div className="stat-item">
                      <h3>250+</h3>
                      <p>Lives Saved</p>
                    </div>
                  </div>
                </div>

                <div className="hero-image-wrapper">
                  <div className="hero-blob" />
                  <img 
                    src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600" 
                    alt="Happy adopted dog playing" 
                    className="hero-image"
                  />
                  <div className="floating-badge badge-1">
                    <span>🐱</span>
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.85rem' }}>Bella Adopted</strong>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>2 hours ago</span>
                    </div>
                  </div>
                  <div className="floating-badge badge-2">
                    <span>🐶</span>
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.85rem' }}>Simba Rescued</strong>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Yesterday</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Search Filtering */}
            <section className="container quick-search">
              <form className="search-box" onSubmit={handleQuickSearch}>
                <div className="search-grid">
                  <div className="search-input-group">
                    <label htmlFor="quick-species-select">Find Species</label>
                    <select 
                      id="quick-species-select"
                      className="input-field" 
                      value={quickSpecies}
                      onChange={(e) => setQuickSpecies(e.target.value)}
                    >
                      <option value="All">All Animals</option>
                      <option value="Dog">Dogs</option>
                      <option value="Cat">Cats</option>
                      <option value="Rabbit">Rabbits</option>
                      <option value="Bird">Birds</option>
                    </select>
                  </div>
                  <div className="search-input-group">
                    <label htmlFor="quick-location-select">Location</label>
                    <select 
                      id="quick-location-select"
                      className="input-field"
                      value={quickLocation}
                      onChange={(e) => setQuickLocation(e.target.value)}
                    >
                      <option value="All">All Cities</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Bangalore">Bangalore</option>
                    </select>
                  </div>
                  <div className="search-input-group" style={{ gridColumn: 'span 2' }}>
                    <label htmlFor="quick-breed-search">Search Keyword</label>
                    <div style={{ position: 'relative' }}>
                      <Search size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-light)' }} />
                      <input 
                        id="quick-breed-search"
                        type="text" 
                        placeholder="Breed, personality or shelter..." 
                        className="input-field"
                        style={{ paddingLeft: '36px' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ height: '48px' }}>
                    Find Match
                  </button>
                </div>
              </form>
            </section>

            {/* Emergency Adoption Cases */}
            <section className="container emergency-banner-section">
              <div className="section-header">
                <span className="section-tag">Urgent Help Needed</span>
                <h2 className="section-title">Emergency Adoptions</h2>
                <p className="section-desc">These animals have suffered severe trauma, are recovering from surgeries, or are facing immediate displacement. They need sponsor support and warm homes urgently.</p>
              </div>

              <div className="pet-grid">
                {pets.filter(p => p.emergency).map(pet => (
                  <div key={pet.id} className="pet-card" onClick={() => setSelectedPet(pet)} style={{ cursor: 'pointer' }}>
                    <div className="pet-card-image-wrapper">
                      <img src={pet.photo} alt={pet.name} className="pet-card-image" />
                      <span className="badge badge-emergency pet-card-badges">Urgent Rescue</span>
                      <button 
                        className={`fav-btn ${favorites.includes(pet.id) ? 'active' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(pet.id);
                        }}
                        aria-label="Add to favorites"
                      >
                        <Heart size={18} fill={favorites.includes(pet.id) ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="pet-card-content">
                      <div className="pet-card-header">
                        <h3 className="pet-card-name">{pet.name}</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--danger)', fontWeight: 'bold' }}>🚨 Emergency</span>
                      </div>
                      <div className="pet-card-breed">{pet.breed}</div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '4px 0 16px 0', lineClamp: 2, WebkitLineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {pet.urgentReason}
                      </p>
                      <div className="pet-card-footer">
                        <div className="pet-card-location">{pet.location}</div>
                        <button className="btn btn-sm btn-primary" style={{ backgroundColor: 'var(--danger)' }}>
                          Help Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Shelter Map Preview */}
            <section className="container map-section">
              <div className="section-header">
                <span className="section-tag">Interactive Radar</span>
                <h2 className="section-title">Shelters & Distress Cases</h2>
                <p className="section-desc">Visualize NGO partner centers and reports of stray animals in distress pinned on our real-time community map.</p>
              </div>

              <div className="map-container">
                <ShelterMap 
                  shelters={users.filter(u => u.role === 'shelter')} 
                  rescues={rescues} 
                />
              </div>
            </section>

            {/* Success Stories Carousel */}
            <section className="container" style={{ margin: '80px auto' }}>
              <div className="section-header">
                <span className="section-tag">Happy Tails</span>
                <h2 className="section-title">Success Stories</h2>
                <p className="section-desc">PawPatrol connects hundreds of pets with loving owners. Here are some of our favorite happy beginning.</p>
              </div>

              <div className="stories-grid">
                {successStories.filter(s => s.approved).slice(0, 2).map(story => (
                  <div key={story.id} className="story-card">
                    <img src={story.image} alt={story.petName} className="story-image" />
                    <div className="story-content">
                      <p className="story-text">"{story.content}"</p>
                      <div className="story-meta">
                        <div>
                          <div className="story-author">{story.author}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Adopted {story.petName}</div>
                        </div>
                        <span className="story-tag">{story.petSpecies}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ========================================================
            2. PET DIRECTORY VIEW
            ======================================================== */}
        {currentView === 'directory' && (
          <div className="container">
            <div className="section-header" style={{ marginBottom: '24px' }}>
              <h2 className="section-title">Find Your Companion</h2>
              <p className="section-desc">Filter through available dogs, cats, rabbits, and birds from verified local shelters and rescuers.</p>
            </div>

            <div className="directory-container">
              {/* Sidebar Filters */}
              <aside className="sidebar-filters">
                <div className="filter-section">
                  <div className="filter-section-title">Species</div>
                  <div className="checkbox-group">
                    {['Dog', 'Cat', 'Rabbit', 'Bird'].map(species => (
                      <label key={species} className="checkbox-label">
                        <input 
                          type="checkbox"
                          checked={filterSpecies.includes(species)}
                          onChange={() => {
                            setFilterSpecies(prev => 
                              prev.includes(species) ? prev.filter(s => s !== species) : [...prev, species]
                            );
                          }}
                        />
                        <span>{species}s</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="filter-section">
                  <div className="filter-section-title">Gender</div>
                  <select 
                    id="directory-gender-filter"
                    className="input-field" 
                    value={filterGender}
                    onChange={(e) => setFilterGender(e.target.value)}
                  >
                    <option value="All">All Genders</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div className="filter-section">
                  <div className="filter-section-title">Age Bracket</div>
                  <select 
                    id="directory-age-filter"
                    className="input-field" 
                    value={filterAge}
                    onChange={(e) => setFilterAge(e.target.value)}
                  >
                    <option value="All">All Ages</option>
                    <option value="Puppy/Kitten">Puppy / Kitten (0-6M)</option>
                    <option value="Young">Young (6M - 2Y)</option>
                    <option value="Adult">Adult (2Y - 6Y)</option>
                    <option value="Senior">Senior (6Y+)</option>
                  </select>
                </div>

                <div className="filter-section">
                  <div className="filter-section-title">Pet Size</div>
                  <select 
                    id="directory-size-filter"
                    className="input-field" 
                    value={filterSize}
                    onChange={(e) => setFilterSize(e.target.value)}
                  >
                    <option value="All">All Sizes</option>
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </select>
                </div>

                <div className="filter-section">
                  <label className="checkbox-label" style={{ fontWeight: 'bold', color: 'var(--danger)' }}>
                    <input 
                      type="checkbox"
                      checked={filterEmergency}
                      onChange={(e) => setFilterEmergency(e.target.checked)}
                    />
                    <span>🚨 Urgent Rescue Only</span>
                  </label>
                </div>

                <button 
                  className="btn btn-secondary btn-sm" 
                  style={{ width: '100%' }}
                  onClick={() => {
                    setSearchTerm('');
                    setFilterSpecies([]);
                    setFilterGender('All');
                    setFilterAge('All');
                    setFilterSize('All');
                    setFilterEmergency(false);
                  }}
                >
                  Clear Filters
                </button>
              </aside>

              {/* Grid Content */}
              <div>
                {/* Search Bar */}
                <div style={{ position: 'relative', marginBottom: '24px' }}>
                  <Search size={18} style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-light)' }} />
                  <input 
                    id="directory-search-input"
                    type="text" 
                    placeholder="Search by breed, name, location (e.g. Golden Retriever, Mumbai)..." 
                    className="input-field"
                    style={{ paddingLeft: '44px' }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                {filteredPetsList.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '80px 24px', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
                    <Heart size={48} style={{ opacity: 0.3, color: 'var(--primary)', marginBottom: '16px' }} />
                    <h3>No Companion Found</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Try modifying your filters or keyword to find matches.</p>
                  </div>
                ) : (
                  <div className="pet-grid">
                    {filteredPetsList.map(pet => (
                      <div key={pet.id} className="pet-card" onClick={() => setSelectedPet(pet)} style={{ cursor: 'pointer' }}>
                        <div className="pet-card-image-wrapper">
                          <img src={pet.photo} alt={pet.name} className="pet-card-image" />
                          <div className="pet-card-badges">
                            {pet.emergency && <span className="badge badge-emergency">Urgent</span>}
                            <span className={`badge badge-status-${pet.status.toLowerCase()}`}>{pet.status}</span>
                          </div>
                          <button 
                            className={`fav-btn ${favorites.includes(pet.id) ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(pet.id);
                            }}
                            aria-label="Toggle favorite"
                          >
                            <Heart size={18} fill={favorites.includes(pet.id) ? "currentColor" : "none"} />
                          </button>
                        </div>
                        <div className="pet-card-content">
                          <div className="pet-card-header">
                            <h3 className="pet-card-name">{pet.name}</h3>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{pet.age}</span>
                          </div>
                          <div className="pet-card-breed">{pet.breed}</div>
                          
                          <div className="pet-card-tags">
                            <span className="pet-tag">{pet.gender}</span>
                            <span className="pet-tag">{pet.size}</span>
                          </div>

                          <div className="pet-card-footer">
                            <div className="pet-card-location">
                              <MapPin size={14} /> {pet.location}
                            </div>
                            <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 'bold' }}>View Details →</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            3. RESCUE SECTION
            ======================================================== */}
        {currentView === 'rescue' && (
          <div className="container">
            <div className="section-header" style={{ marginBottom: '24px' }}>
              <span className="section-tag">SOS Emergency Reporting</span>
              <h2 className="section-title">Stray Animal Rescue Alerts</h2>
              <p className="section-desc">Have you spotted a stray animal that is sick, wounded, or in immediate danger? Log a distress alert below. Local NGOs will receive coordinates to dispatch rescue ambulances.</p>
              <button className="btn btn-primary" style={{ backgroundColor: 'var(--danger)', marginTop: '16px' }} onClick={() => setShowRescueForm(true)}>
                🚨 Report Stray in Distress
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '32px', marginTop: '40px' }}>
              
              {/* Map displaying live pin spots */}
              <div>
                <h3 style={{ marginBottom: '16px' }}>Live Distress Location Map</h3>
                <div className="map-container" style={{ height: '520px' }}>
                  <ShelterMap 
                    shelters={users.filter(u => u.role === 'shelter')} 
                    rescues={rescues} 
                  />
                </div>
              </div>

              {/* Feed of active distress reports */}
              <div>
                <h3 style={{ marginBottom: '16px' }}>Logged Alert Feed</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '520px', overflowY: 'auto', paddingRight: '6px' }}>
                  {rescues.map(rescue => (
                    <div 
                      key={rescue.id} 
                      style={{ 
                        backgroundColor: 'var(--bg-card)', 
                        border: '1px solid var(--border)', 
                        borderRadius: 'var(--radius-md)', 
                        padding: '18px',
                        boxShadow: 'var(--shadow-sm)',
                        display: 'flex',
                        gap: '12px'
                      }}
                    >
                      <img 
                        src={rescue.photo} 
                        alt={rescue.species} 
                        style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} 
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                          <h4 style={{ fontSize: '0.95rem' }}>{rescue.species} Distress</h4>
                          <span className={`status-pill ${rescue.status.toLowerCase()}`} style={{ scale: '0.9' }}>
                            {rescue.status}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <MapPin size={12} /> {rescue.location}
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '8px 0 0 0', fontStyle: 'italic' }}>
                          "{rescue.description}"
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: rescue.urgency === 'Critical' || rescue.urgency === 'High' ? 'var(--danger)' : 'var(--text-muted)' }}>
                            Urgency: {rescue.urgency}
                          </span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>
                            {new Date(rescue.reportedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            4. DONATIONS HUB VIEW
            ======================================================== */}
        {currentView === 'donations' && (
          <div className="container">
            <div className="section-header" style={{ marginBottom: '40px' }}>
              <span className="section-tag">Fundraising Portal</span>
              <h2 className="section-title">Support Our Rescue Campaigns</h2>
              <p className="section-desc">Shelters run on donations to buy medications, surgical implants, and weekly food supplies. Choose a campaign below to sponsor or donate directly.</p>
              <button 
                className="btn btn-primary" 
                style={{ marginTop: '16px' }}
                onClick={() => { setSelectedCampaign(null); setShowDonationModal(true); }}
              >
                Make a General Platform Donation
              </button>
            </div>

            <div className="donation-grid">
              {campaigns.map(camp => {
                const percent = Math.min(100, Math.round((camp.raised / camp.target) * 100));
                return (
                  <div key={camp.id} className="campaign-card">
                    <img src={camp.image} alt={camp.title} className="campaign-image" />
                    <div className="campaign-content">
                      <h3 className="campaign-title">{camp.title}</h3>
                      <p className="campaign-desc">{camp.description}</p>
                      
                      <div className="campaign-progress">
                        <div className="campaign-progress-bar">
                          <div className="campaign-progress-fill" style={{ width: `${percent}%` }} />
                        </div>
                        <div className="campaign-stats">
                          <div>Raised: <span>₹{camp.raised.toLocaleString()}</span></div>
                          <div>Target: <span>₹{camp.target.toLocaleString()}</span></div>
                        </div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--success)', marginTop: '4px', textAlign: 'right' }}>
                          {percent}% Completed
                        </div>
                      </div>

                      <button 
                        className="btn btn-primary" 
                        style={{ width: '100%', marginTop: 'auto' }}
                        onClick={() => { setSelectedCampaign(camp); setShowDonationModal(true); }}
                      >
                        Sponsor Campaign
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================
            5. ROLE-BASED DASHBOARD VIEW
            ======================================================== */}
        {currentView === 'dashboard' && renderDashboard()}

      </main>

      {/* Global Page Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <a href="#" className="logo" style={{ color: '#FFFFFF', marginBottom: '16px' }}>
                <div className="logo-icon">🐾</div>
                <span>PawPatrol</span>
              </a>
              <p>
                PawPatrol is dedicated to helping stray and abandoned animals find loving homes. We connect shelters and rescuers with adopters, and manage emergency distress rescues across major cities.
              </p>
            </div>

            <div>
              <h4 className="footer-title">Quick Navigation</h4>
              <ul className="footer-links">
                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('home'); }}>Home Page</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('directory'); }}>Adopt a Pet</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('rescue'); }}>Rescue Map</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('donations'); }}>Sponsor Campaigns</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-title">Pre-Seeded Logins</h4>
              <ul className="footer-links" style={{ color: '#B8AFA7', fontSize: '0.85rem' }}>
                <li>Adopter: <code>adopter@pawpatrol.org</code></li>
                <li>Shelter: <code>shelter@pawpatrol.org</code></li>
                <li>Admin: <code>admin@pawpatrol.org</code></li>
                <li>Password: <code>password</code></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-title">Subscribe to Newsletter</h4>
              <p style={{ color: '#B8AFA7', fontSize: '0.85rem', marginBottom: '12px' }}>Receive safety updates and adoption alerts weekly.</p>
              <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }}>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="input-field" 
                  style={{ backgroundColor: '#29201B', border: '1px solid #3C2E26', color: '#FFF' }}
                  required
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px' }}>
                  Join
                </button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} PawPatrol Animal Adoption. All Rights Reserved. Made for Animal Welfare.</p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a href="#" style={{ color: 'inherit' }}>Privacy Policy</a>
              <a href="#" style={{ color: 'inherit' }}>Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ========================================================
          GLOBAL VIEW MODALS & OVERLAYS
          ======================================================== */}

      {/* 1. Auth Login/Register Modal */}
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)} 
        />
      )}

      {/* 2. Detailed Pet Profile Modal */}
      {selectedPet && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '900px' }}>
            <button className="modal-close-btn" onClick={() => setSelectedPet(null)} aria-label="Close details">
              <X size={20} />
            </button>

            <div className="pet-detail-grid">
              
              {/* Left Side: Large Gallery Image */}
              <div className="pet-detail-gallery">
                <img src={selectedPet.photo} alt={selectedPet.name} />
                
                {selectedPet.emergency && (
                  <span className="badge badge-emergency" style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 5 }}>
                    Urgent Emergency Case
                  </span>
                )}
              </div>

              {/* Right Side: Profile Info details */}
              <div className="pet-detail-info">
                <div>
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                    {selectedPet.breed}
                  </span>
                  <div style={{ display: 'flex', justifyItems: 'center', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '4px' }}>
                    <h2 style={{ fontSize: '2rem' }}>{selectedPet.name}</h2>
                    <span className={`status-pill ${selectedPet.status === 'Available' ? 'approved' : 'rejected'}`}>
                      {selectedPet.status}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem', color: 'var(--text-muted)', margin: '8px 0 20px 0' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} /> {selectedPet.location}</span>
                    <span>•</span>
                    <span>{selectedPet.age}</span>
                    <span>•</span>
                    <span>{selectedPet.gender}</span>
                    <span>•</span>
                    <span>{selectedPet.size} Size</span>
                  </div>
                </div>

                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '6px' }}>About {selectedPet.name}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '20px' }}>
                    {selectedPet.description}
                  </p>

                  <h4 style={{ marginBottom: '6px' }}>Medical History & Records</h4>
                  <div className="medical-checklists">
                    <div className={`medical-item ${selectedPet.vaccinated ? 'checked' : 'unchecked'}`}>
                      <Check size={16} color={selectedPet.vaccinated ? 'var(--success)' : 'var(--text-light)'} />
                      <span>Vaccinations Complete</span>
                    </div>
                    <div className={`medical-item ${selectedPet.dewormed ? 'checked' : 'unchecked'}`}>
                      <Check size={16} color={selectedPet.dewormed ? 'var(--success)' : 'var(--text-light)'} />
                      <span>Dewormed Properly</span>
                    </div>
                    <div className={`medical-item ${selectedPet.spayed ? 'checked' : 'unchecked'}`}>
                      <Check size={16} color={selectedPet.spayed ? 'var(--success)' : 'var(--text-light)'} />
                      <span>Spayed / Neutered</span>
                    </div>
                    <div className="medical-item checked" style={{ gridColumn: 'span 2', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      📝 Details: {selectedPet.medicalInfo || 'No extra medical baggage noted.'}
                    </div>
                  </div>
                  
                  {selectedPet.emergency && (
                    <div style={{
                      backgroundColor: 'var(--danger-light)',
                      color: 'var(--danger)',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      marginBottom: '20px',
                      border: '1px solid rgba(230, 57, 70, 0.2)'
                    }}>
                      ⚠️ Urgent Reason: {selectedPet.urgentReason}
                    </div>
                  )}

                  {/* Owner/Shelter Overview */}
                  <div className="owner-card">
                    <img 
                      src={
                        users.find(u => u.id === selectedPet.ownerId)?.avatar || 
                        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150"
                      }
                      alt="Shelter Owner" 
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} 
                    />
                    <div className="owner-details">
                      <h4>{users.find(u => u.id === selectedPet.ownerId)?.name || 'Happy Paws Shelter'}</h4>
                      <p>Authorized Rescuer & Shelter Partner</p>
                    </div>
                  </div>
                </div>

                {/* Profile Actions */}
                <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                  {selectedPet.status === 'Available' && (
                    <button 
                      className="btn btn-primary" 
                      style={{ flex: 1.2 }}
                      onClick={() => setShowAdoptionForm(true)}
                    >
                      <Heart size={18} /> Apply for Adoption
                    </button>
                  )}
                  <button 
                    className="btn btn-secondary" 
                    style={{ flex: 1 }}
                    onClick={() => handleOpenChat(selectedPet)}
                  >
                    <MessageSquare size={18} /> Chat with Shelter
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 3. Adoption Form Modal Overlay */}
      {showAdoptionForm && selectedPet && (
        <AdoptionForm 
          pet={selectedPet} 
          onClose={() => {
            setShowAdoptionForm(false);
            setSelectedPet(null);
          }} 
        />
      )}

      {/* 4. Donation Modal Overlay */}
      {showDonationModal && (
        <DonationModal 
          campaign={selectedCampaign} 
          onClose={() => {
            setShowDonationModal(false);
            setSelectedCampaign(null);
          }} 
        />
      )}

      {/* 5. Rescue Distress Form Modal Overlay */}
      {showRescueForm && (
        <RescueForm 
          onClose={() => setShowRescueForm(false)} 
        />
      )}

    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
