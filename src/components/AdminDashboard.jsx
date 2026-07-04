import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Users, Heart, ClipboardList, Shield, ShieldCheck, ShieldAlert, 
  LifeBuoy, Check, Trash2, IndianRupee, MessageSquare, Award 
} from 'lucide-react';
import PetForm from './PetForm';

const AdminDashboard = () => {
  const { 
    currentUser, users, pets, applications, rescues, successStories, 
    verifyShelter, deletePet, approveSuccessStory, campaigns 
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPetToEdit, setSelectedPetToEdit] = useState(null);
  const [showPetForm, setShowPetForm] = useState(false);

  if (!currentUser) return null;

  // Filter listings
  const shelters = users.filter(u => u.role === 'shelter');
  const pendingStories = successStories.filter(s => !s.approved);
  const approvedStories = successStories.filter(s => s.approved);

  // Calculations
  const totalDonations = campaigns.reduce((acc, curr) => acc + curr.raised, 0);

  const handleEditPet = (pet) => {
    setSelectedPetToEdit(pet);
    setShowPetForm(true);
  };

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      
      {/* Header Panel */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
        <img 
          src={currentUser.avatar} 
          alt={currentUser.name} 
          style={{ width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--primary-light)', objectFit: 'cover' }} 
        />
        <div>
          <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase' }}>System Administration</span>
          <h1 style={{ fontSize: '2.2rem', margin: 0 }}>Administrator Control Center</h1>
          <p style={{ color: 'var(--text-muted)' }}>Audit shelters, verify accounts, manage listings, and view donation campaigns.</p>
        </div>
      </div>

      <div className="dashboard-layout">
        {/* Sidebar Nav */}
        <div className="dashboard-sidebar">
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <Shield size={18} /> System Overview
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'verification' ? 'active' : ''}`}
            onClick={() => setActiveTab('verification')}
          >
            <ShieldCheck size={18} /> Shelter Approvals
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'stories' ? 'active' : ''}`}
            onClick={() => setActiveTab('stories')}
          >
            <Award size={18} /> Success Stories
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'listings' ? 'active' : ''}`}
            onClick={() => setActiveTab('listings')}
          >
            <Heart size={18} /> Global Listings
          </button>
        </div>

        {/* Content Panel */}
        <div className="dashboard-content-panel">
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              
              {/* Stat Widgets */}
              <div className="stats-row">
                <div className="stat-card-widget">
                  <div className="stat-card-icon">
                    <Users size={24} />
                  </div>
                  <div className="stat-card-details">
                    <h4>{users.length}</h4>
                    <p>Total Users</p>
                  </div>
                </div>

                <div className="stat-card-widget">
                  <div className="stat-card-icon">
                    <Heart size={24} />
                  </div>
                  <div className="stat-card-details">
                    <h4>{pets.length}</h4>
                    <p>Pets Cataloged</p>
                  </div>
                </div>

                <div className="stat-card-widget">
                  <div className="stat-card-icon">
                    <ClipboardList size={24} />
                  </div>
                  <div className="stat-card-details">
                    <h4>{applications.length}</h4>
                    <p>Applications</p>
                  </div>
                </div>

                <div className="stat-card-widget">
                  <div className="stat-card-icon">
                    <IndianRupee size={24} />
                  </div>
                  <div className="stat-card-details">
                    <h4>₹{totalDonations.toLocaleString()}</h4>
                    <p>Funds Raised</p>
                  </div>
                </div>
              </div>

              {/* Distress Rescue status counts */}
              <div className="table-card">
                <div className="table-header-panel">
                  <h3>Stray Rescue Alert Statuses</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                    {rescues.length} Rescue Tickets Logged
                  </span>
                </div>
                <div className="table-responsive" style={{ padding: '24px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', textAlign: 'center' }}>
                    <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)' }}>
                      <span className="status-pill pending" style={{ marginBottom: '8px' }}>Reported</span>
                      <h4 style={{ fontSize: '2rem' }}>{rescues.filter(r => r.status === 'Reported').length}</h4>
                    </div>
                    <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)' }}>
                      <span className="status-pill reviewing" style={{ marginBottom: '8px' }}>Dispatched</span>
                      <h4 style={{ fontSize: '2rem' }}>{rescues.filter(r => r.status === 'Dispatched').length}</h4>
                    </div>
                    <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)' }}>
                      <span className="status-pill approved" style={{ marginBottom: '8px' }}>Rescued</span>
                      <h4 style={{ fontSize: '2rem' }}>{rescues.filter(r => r.status === 'Rescued').length}</h4>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Shelter Approvals Tab */}
          {activeTab === 'verification' && (
            <div className="table-card">
              <div className="table-header-panel">
                <h3>Shelters & NGOs Verification</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {shelters.length} Partners Registered
                </span>
              </div>
              <div className="table-responsive">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Shelter / NGO Name</th>
                      <th>Location</th>
                      <th>Contact Details</th>
                      <th>Account Status</th>
                      <th>Verification Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shelters.map(shelter => (
                      <tr key={shelter.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img 
                              src={shelter.avatar} 
                              alt={shelter.name} 
                              style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} 
                            />
                            <div>
                              <div style={{ fontWeight: 'bold' }}>{shelter.name}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{shelter.email}</div>
                            </div>
                          </div>
                        </td>
                        <td>{shelter.location}</td>
                        <td>{shelter.contact}</td>
                        <td>
                          {shelter.verified ? (
                            <span className="status-pill approved" style={{ gap: '4px' }}>
                              <ShieldCheck size={12} /> Verified
                            </span>
                          ) : (
                            <span className="status-pill pending" style={{ gap: '4px' }}>
                              <ShieldAlert size={12} /> Pending Review
                            </span>
                          )}
                        </td>
                        <td>
                          {shelter.verified ? (
                            <button 
                              className="btn btn-sm btn-secondary" 
                              style={{ color: 'var(--danger)', borderColor: 'var(--danger)', fontSize: '0.75rem' }}
                              onClick={() => verifyShelter(shelter.id, false)}
                            >
                              Revoke Verification
                            </button>
                          ) : (
                            <button 
                              className="btn btn-sm btn-primary" 
                              style={{ backgroundColor: 'var(--success)', fontSize: '0.75rem' }}
                              onClick={() => verifyShelter(shelter.id, true)}
                            >
                              Verify Account
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Success Stories Tab */}
          {activeTab === 'stories' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              
              {/* Pending Approvals */}
              <div className="table-card">
                <div className="table-header-panel">
                  <h3>Pending Success Story Submissions</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                    {pendingStories.length} Story Approvals Pending
                  </span>
                </div>
                {pendingStories.length === 0 ? (
                  <div style={{ padding: '36px', textAlign: 'center', color: 'var(--text-light)' }}>
                    No success story submissions waiting for approval.
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="custom-table">
                      <thead>
                        <tr>
                          <th>Author</th>
                          <th>Pet Info</th>
                          <th>Story Content Preview</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pendingStories.map(story => (
                          <tr key={story.id}>
                            <td>{story.author}</td>
                            <td>{story.petName} ({story.petSpecies})</td>
                            <td style={{ fontSize: '0.85rem', fontStyle: 'italic', maxWidth: '300px' }}>
                              "{story.content.substring(0, 100)}..."
                            </td>
                            <td>
                              <button 
                                className="btn btn-sm btn-primary"
                                style={{ backgroundColor: 'var(--success)' }}
                                onClick={() => approveSuccessStory(story.id)}
                              >
                                <Check size={14} /> Approve & Publish
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Published Stories */}
              <div className="table-card">
                <div className="table-header-panel">
                  <h3>Approved & Published Success Stories</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                    {approvedStories.length} Stories Online
                  </span>
                </div>
                <div className="table-responsive">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Author</th>
                        <th>Pet Name</th>
                        <th>Story Details</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {approvedStories.map(story => (
                        <tr key={story.id}>
                          <td>{story.author}</td>
                          <td>{story.petName}</td>
                          <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {story.content}
                          </td>
                          <td>
                            <span className="status-pill approved">Published</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* Global Listings Management */}
          {activeTab === 'listings' && (
            <div className="table-card">
              <div className="table-header-panel">
                <h3>Global Pet Directory Registry</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {pets.length} Active Listings
                </span>
              </div>
              <div className="table-responsive">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Pet Name</th>
                      <th>Species / Breed</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Listing Operations</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pets.map(pet => (
                      <tr key={pet.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img 
                              src={pet.photo} 
                              alt={pet.name} 
                              style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} 
                            />
                            <strong>{pet.name}</strong>
                          </div>
                        </td>
                        <td>{pet.species} / {pet.breed}</td>
                        <td>{pet.location}</td>
                        <td>
                          <span className={`status-pill ${pet.status === 'Available' ? 'approved' : 'rejected'}`}>
                            {pet.status}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="btn-icon btn-sm" onClick={() => handleEditPet(pet)}>
                              <Trash2 size={12} style={{ display: 'none' }} /> Edit
                            </button>
                            <button 
                              className="btn-icon btn-sm" 
                              style={{ color: 'var(--danger)' }}
                              onClick={() => { if(window.confirm('Confirm global deletion of this listing?')) deletePet(pet.id); }}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>

      {showPetForm && (
        <PetForm 
          petToEdit={selectedPetToEdit}
          onClose={() => {
            setShowPetForm(false);
            setSelectedPetToEdit(null);
          }}
        />
      )}

    </div>
  );
};

export default AdminDashboard;
