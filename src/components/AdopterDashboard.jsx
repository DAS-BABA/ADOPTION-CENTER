import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import ChatPanel from './ChatPanel';
import { ClipboardList, Heart, LifeBuoy, MessageSquare, User, Check, AlertCircle, Edit2, ShieldAlert } from 'lucide-react';

const AdopterDashboard = ({ onViewPet }) => {
  const { currentUser, applications, pets, favorites, rescues, updateProfile, toggleFavorite } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('applications');
  const [selectedApp, setSelectedApp] = useState(null); // For tracking status modal
  
  // Profile editing state
  const [name, setName] = useState(currentUser?.name || '');
  const [contact, setContact] = useState(currentUser?.contact || '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  if (!currentUser) return null;

  // Filter lists relevant to current adopter
  const myApplications = applications.filter(app => app.adopterId === currentUser.id);
  const myFavorites = pets.filter(p => favorites.includes(p.id));
  const myRescues = rescues.filter(r => r.reporterName === currentUser.name || r.reporterContact === currentUser.contact);

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateProfile({ name, contact, location });
    setIsEditingProfile(false);
  };

  const getStatusStepIndex = (status) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Reviewing': return 2;
      case 'Interview': return 3;
      case 'Approved': return 4;
      case 'Adopted': return 5;
      default: return 1;
    }
  };

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
        <img 
          src={currentUser.avatar} 
          alt={currentUser.name} 
          style={{ width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--primary-light)', objectFit: 'cover' }} 
        />
        <div>
          <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase' }}>Adopter Console</span>
          <h1 style={{ fontSize: '2.2rem', margin: 0 }}>Hello, {currentUser.name}</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your adoptions, favorited pets, messages, and rescue updates.</p>
        </div>
      </div>

      <div className="dashboard-layout">
        {/* Sidebar Nav */}
        <div className="dashboard-sidebar">
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            <ClipboardList size={18} /> My Applications
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            <Heart size={18} /> Favorite Pets
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'rescues' ? 'active' : ''}`}
            onClick={() => setActiveTab('rescues')}
          >
            <LifeBuoy size={18} /> Reported Rescues
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'chats' ? 'active' : ''}`}
            onClick={() => setActiveTab('chats')}
          >
            <MessageSquare size={18} /> Live Chats
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={18} /> Edit Profile
          </button>
        </div>

        {/* Content Panel */}
        <div className="dashboard-content-panel">
          
          {/* My Applications Tab */}
          {activeTab === 'applications' && (
            <div className="table-card">
              <div className="table-header-panel">
                <h3>Active Adoption Requests</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {myApplications.length} Application(s) Submitted
                </span>
              </div>
              
              {myApplications.length === 0 ? (
                <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <ClipboardList size={40} style={{ opacity: 0.3, marginBottom: '16px' }} />
                  <p>You have not submitted any adoption applications yet.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Pet Info</th>
                        <th>Date Filed</th>
                        <th>Current Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myApplications.map(app => (
                        <tr key={app.id}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <img 
                                src={app.petPhoto} 
                                alt={app.petName} 
                                style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} 
                              />
                              <div>
                                <div style={{ fontWeight: 'bold' }}>{app.petName}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>ID: {app.petId}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            {new Date(app.submittedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                          </td>
                          <td>
                            <span className={`status-pill ${app.status.toLowerCase()}`}>
                              {app.status}
                            </span>
                          </td>
                          <td>
                            <button 
                              className="btn btn-sm btn-secondary" 
                              onClick={() => setSelectedApp(app)}
                            >
                              Track Status
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Favorite Pets Tab */}
          {activeTab === 'favorites' && (
            <div>
              <h3 style={{ marginBottom: '20px' }}>Shortlisted Animals</h3>
              {myFavorites.length === 0 ? (
                <div style={{ padding: '60px 24px', textAlign: 'center', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  <Heart size={40} style={{ opacity: 0.3, marginBottom: '16px' }} />
                  <p>Your shortlist is currently empty. Star pets in the Directory to save them here!</p>
                </div>
              ) : (
                <div className="pet-grid">
                  {myFavorites.map(pet => (
                    <div key={pet.id} className="pet-card" onClick={() => onViewPet(pet)} style={{ cursor: 'pointer' }}>
                      <div className="pet-card-image-wrapper">
                        <img src={pet.photo} alt={pet.name} className="pet-card-image" />
                        <button 
                          className="fav-btn active"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(pet.id);
                          }}
                          aria-label="Remove from favorites"
                        >
                          <Heart size={18} fill="currentColor" />
                        </button>
                      </div>
                      <div className="pet-card-content">
                        <div className="pet-card-header">
                          <h3 className="pet-card-name">{pet.name}</h3>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{pet.age}</span>
                        </div>
                        <div className="pet-card-breed">{pet.breed}</div>
                        <div className="pet-card-footer">
                          <div className="pet-card-location">{pet.location}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Reported Rescues Tab */}
          {activeTab === 'rescues' && (
            <div className="table-card">
              <div className="table-header-panel">
                <h3>My Reported Stray Cases</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {myRescues.length} Case(s) Logged
                </span>
              </div>
              
              {myRescues.length === 0 ? (
                <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <LifeBuoy size={40} style={{ opacity: 0.3, marginBottom: '16px' }} />
                  <p>You have not filed any distress or rescue reports yet.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Reporter Detail</th>
                        <th>Species</th>
                        <th>Urgency</th>
                        <th>Location</th>
                        <th>Rescue Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myRescues.map(rescue => (
                        <tr key={rescue.id}>
                          <td>
                            <div style={{ fontWeight: 'bold' }}>{rescue.reporterName}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{rescue.reporterContact}</div>
                          </td>
                          <td>{rescue.species}</td>
                          <td>
                            <span style={{
                              color: rescue.urgency === 'Critical' || rescue.urgency === 'High' ? 'var(--danger)' : 'var(--text-muted)',
                              fontWeight: 'bold'
                            }}>
                              {rescue.urgency}
                            </span>
                          </td>
                          <td>{rescue.location}</td>
                          <td>
                            <span className={`status-pill ${rescue.status.toLowerCase()}`}>
                              {rescue.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Live Chats Tab */}
          {activeTab === 'chats' && (
            <div>
              <h3 style={{ marginBottom: '20px' }}>Shelter Dialogues</h3>
              <ChatPanel />
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '36px' }}>
              <h3 style={{ marginBottom: '24px' }}>Edit Adopter Profile Details</h3>
              <form onSubmit={handleProfileSave}>
                <div className="form-group">
                  <label htmlFor="edit-name">Full Name</label>
                  <input 
                    id="edit-name"
                    type="text" 
                    className="input-field" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="edit-email">Email Address (Read-only)</label>
                  <input 
                    id="edit-email"
                    type="email" 
                    className="input-field" 
                    value={currentUser.email} 
                    disabled 
                    style={{ opacity: 0.6, cursor: 'not-allowed' }}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="edit-contact">Contact Phone</label>
                    <input 
                      id="edit-contact"
                      type="text" 
                      className="input-field" 
                      value={contact} 
                      onChange={(e) => setContact(e.target.value)} 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="edit-location">Default City Location</label>
                    <input 
                      id="edit-location"
                      type="text" 
                      className="input-field" 
                      value={location} 
                      onChange={(e) => setLocation(e.target.value)} 
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ marginTop: '16px' }}>
                  Save Profile Settings
                </button>
              </form>
            </div>
          )}

        </div>
      </div>

      {/* Stepper Status Modal overlay */}
      {selectedApp && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px', padding: '36px' }}>
            <button className="modal-close-btn" onClick={() => setSelectedApp(null)} aria-label="Close tracking">
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Adoption Status Tracker</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              Tracking application for <strong>{selectedApp.petName}</strong> (Submitted: {new Date(selectedApp.submittedAt).toLocaleDateString()})
            </p>

            {/* Stepper UI */}
            {selectedApp.status === 'Rejected' ? (
              <div style={{
                backgroundColor: 'var(--danger-light)',
                color: 'var(--danger)',
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                gap: '12px',
                alignItems: 'center',
                border: '1px solid rgba(230, 57, 70, 0.2)'
              }}>
                <AlertCircle size={24} />
                <div>
                  <h4 style={{ margin: 0, color: 'var(--danger)' }}>Application Declined</h4>
                  <p style={{ fontSize: '0.85rem', margin: '4px 0 0 0' }}>The shelter reviewed your profile and determined it was not a match at this time. Don't worry, there are many other pets waiting for home!</p>
                </div>
              </div>
            ) : (
              <div style={{ padding: '10px 0' }}>
                <div className="stepper-container">
                  <div className="stepper-line" />
                  <div 
                    className="stepper-progress" 
                    style={{ width: `${((getStatusStepIndex(selectedApp.status) - 1) / 4) * 100}%` }} 
                  />

                  {/* Step 1 */}
                  <div className={`step-node ${getStatusStepIndex(selectedApp.status) >= 1 ? 'completed' : ''} ${getStatusStepIndex(selectedApp.status) === 1 ? 'active' : ''}`}>
                    <div className="step-circle">1</div>
                    <span className="step-label">Applied</span>
                  </div>

                  {/* Step 2 */}
                  <div className={`step-node ${getStatusStepIndex(selectedApp.status) >= 2 ? 'completed' : ''} ${getStatusStepIndex(selectedApp.status) === 2 ? 'active' : ''}`}>
                    <div className="step-circle">2</div>
                    <span className="step-label">Reviewing</span>
                  </div>

                  {/* Step 3 */}
                  <div className={`step-node ${getStatusStepIndex(selectedApp.status) >= 3 ? 'completed' : ''} ${getStatusStepIndex(selectedApp.status) === 3 ? 'active' : ''}`}>
                    <div className="step-circle">3</div>
                    <span className="step-label">Interview</span>
                  </div>

                  {/* Step 4 */}
                  <div className={`step-node ${getStatusStepIndex(selectedApp.status) >= 4 ? 'completed' : ''} ${getStatusStepIndex(selectedApp.status) === 4 ? 'active' : ''}`}>
                    <div className="step-circle">4</div>
                    <span className="step-label">Approved</span>
                  </div>

                  {/* Step 5 */}
                  <div className={`step-node ${getStatusStepIndex(selectedApp.status) >= 5 ? 'completed' : ''} ${getStatusStepIndex(selectedApp.status) === 5 ? 'active' : ''}`}>
                    <div className="step-circle">
                      <Check size={14} />
                    </div>
                    <span className="step-label">Adopted</span>
                  </div>
                </div>

                <div style={{
                  marginTop: '32px',
                  backgroundColor: 'var(--bg-main)',
                  padding: '20px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)'
                }}>
                  <h4 style={{ marginBottom: '8px' }}>Status Description:</h4>
                  {selectedApp.status === 'Pending' && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>The shelter has received your adoption application. They will soon inspect your answers regarding housing, lifestyle, and pet history.</p>}
                  {selectedApp.status === 'Reviewing' && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>A coordinator is currently inspecting your application details. You may receive chat inquiries if they need additional details.</p>}
                  {selectedApp.status === 'Interview' && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}><strong>Action Required:</strong> The shelter has scheduled a virtual video interview or physical home check! Please check your chats or email to align on a slot.</p>}
                  {selectedApp.status === 'Approved' && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}><strong>Congratulations!</strong> Your application has been approved. Please coordinate with the shelter to schedule the handover and complete paperwork.</p>}
                  {selectedApp.status === 'Adopted' && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}><strong>Welcome Home!</strong> Simba is officially part of your family. Share your success story with us when you are ready!</p>}
                </div>
              </div>
            )}

            <button className="btn btn-primary" style={{ width: '100%', marginTop: '24px' }} onClick={() => setSelectedApp(null)}>
              Close Tracker
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdopterDashboard;
