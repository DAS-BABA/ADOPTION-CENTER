import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import PetForm from './PetForm';
import ChatPanel from './ChatPanel';
import { 
  Plus, Edit2, Trash2, ClipboardCheck, MessageSquare, PlusCircle, 
  Check, X, Calendar, LifeBuoy, AlertTriangle, ShieldCheck, Heart 
} from 'lucide-react';

const ShelterDashboard = () => {
  const { 
    currentUser, pets, applications, rescues, deletePet, 
    updateApplicationStatus, updateRescueStatus 
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('pets');
  const [showPetForm, setShowPetForm] = useState(false);
  const [petToEdit, setPetToEdit] = useState(null);

  if (!currentUser) return null;

  // Filter listings
  const myPets = pets.filter(p => p.ownerId === currentUser.id);
  const incomingApps = applications.filter(app => app.shelterId === currentUser.id);
  const localRescues = rescues.filter(r => r.assignedShelterId === currentUser.id || r.assignedShelterId === null);

  const handleEditClick = (pet) => {
    setPetToEdit(pet);
    setShowPetForm(true);
  };

  const handleAddClick = () => {
    setPetToEdit(null);
    setShowPetForm(true);
  };

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      
      {/* Unverified Alert Banner */}
      {!currentUser.verified && (
        <div style={{
          backgroundColor: '#FFFBEB',
          color: '#B45309',
          padding: '16px 24px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid #FDE68A',
          marginBottom: '32px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <AlertTriangle size={24} style={{ flexShrink: 0 }} />
          <div>
            <h4 style={{ margin: 0, color: '#B45309', fontSize: '1rem' }}>Pending Account Verification</h4>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem' }}>
              Your organization profile is currently being reviewed by PawPatrol Administrators. 
              While you can publish listings and chat with applicants, a "Pending Verification" notice will be shown on profiles. 
              Stray rescue operations will unlock once verified.
            </p>
          </div>
        </div>
      )}

      {/* Header Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
        <img 
          src={currentUser.avatar} 
          alt={currentUser.name} 
          style={{ width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--primary-light)', objectFit: 'cover' }} 
        />
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase' }}>Shelter Panel</span>
            {currentUser.verified && (
              <span className="status-pill approved" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={12} /> Verified NGO
              </span>
            )}
          </div>
          <h1 style={{ fontSize: '2.2rem', margin: 0 }}>{currentUser.name}</h1>
          <p style={{ color: 'var(--text-muted)' }}>Location: {currentUser.location} | Contact: {currentUser.contact}</p>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-layout">
        {/* Sidebar Nav */}
        <div className="dashboard-sidebar">
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'pets' ? 'active' : ''}`}
            onClick={() => setActiveTab('pets')}
          >
            <Heart size={18} /> Manage Listings
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            <ClipboardCheck size={18} /> Adoption Forms
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'rescues' ? 'active' : ''}`}
            onClick={() => setActiveTab('rescues')}
          >
            <LifeBuoy size={18} /> Distress Cases
          </button>
          <button 
            className={`dash-menu-item btn-text ${activeTab === 'chats' ? 'active' : ''}`}
            onClick={() => setActiveTab('chats')}
          >
            <MessageSquare size={18} /> Chat Inbox
          </button>
        </div>

        {/* Content Panel */}
        <div className="dashboard-content-panel">
          
          {/* Manage Pets Tab */}
          {activeTab === 'pets' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3>Published Animal Profiles ({myPets.length})</h3>
                <button className="btn btn-primary" onClick={handleAddClick}>
                  <Plus size={18} /> List New Pet
                </button>
              </div>

              {myPets.length === 0 ? (
                <div style={{ padding: '60px 24px', textAlign: 'center', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  <Heart size={40} style={{ opacity: 0.3, marginBottom: '16px' }} />
                  <p>No listings publish yet. Share profiles to get animals adopted!</p>
                  <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={handleAddClick}>
                    List First Pet
                  </button>
                </div>
              ) : (
                <div className="table-card">
                  <div className="table-responsive">
                    <table className="custom-table">
                      <thead>
                        <tr>
                          <th>Pet Detail</th>
                          <th>Species/Breed</th>
                          <th>Age / Gender</th>
                          <th>Urgency</th>
                          <th>Adoption Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myPets.map(pet => (
                          <tr key={pet.id}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <img 
                                  src={pet.photo} 
                                  alt={pet.name} 
                                  style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} 
                                />
                                <div>
                                  <div style={{ fontWeight: 'bold' }}>{pet.name}</div>
                                  <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>ID: {pet.id}</div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div>{pet.species}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{pet.breed}</div>
                            </td>
                            <td>{pet.age} / {pet.gender}</td>
                            <td>
                              {pet.emergency ? (
                                <span className="status-pill rejected" style={{ fontSize: '0.7rem' }}>🚨 Urgent</span>
                              ) : (
                                <span style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>Standard</span>
                              )}
                            </td>
                            <td>
                              <span className={`status-pill ${pet.status === 'Available' ? 'approved' : 'rejected'}`}>
                                {pet.status}
                              </span>
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: '8px' }}>
                                <button 
                                  className="btn-icon btn-sm" 
                                  onClick={() => handleEditClick(pet)}
                                  title="Edit Profile"
                                >
                                  <Edit2 size={14} />
                                </button>
                                <button 
                                  className="btn-icon btn-sm" 
                                  style={{ color: 'var(--danger)' }}
                                  onClick={() => { if(window.confirm('Delete this listing?')) deletePet(pet.id); }}
                                  title="Delete Profile"
                                >
                                  <Trash2 size={14} />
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
          )}

          {/* Adoption Forms Tab */}
          {activeTab === 'applications' && (
            <div className="table-card">
              <div className="table-header-panel">
                <h3>Adoption Requests Received</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {incomingApps.length} Form(s) Received
                </span>
              </div>

              {incomingApps.length === 0 ? (
                <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <ClipboardCheck size={40} style={{ opacity: 0.3, marginBottom: '16px' }} />
                  <p>No adoption applications received for your listings yet.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Applicant</th>
                        <th>Target Pet</th>
                        <th>Living Setup</th>
                        <th>Notes / History</th>
                        <th>Status</th>
                        <th>Manage Approval</th>
                      </tr>
                    </thead>
                    <tbody>
                      {incomingApps.map(app => (
                        <tr key={app.id}>
                          <td>
                            <div style={{ fontWeight: 'bold' }}>{app.adopterName}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{app.adopterEmail}</div>
                          </td>
                          <td>{app.petName}</td>
                          <td>
                            <div style={{ fontSize: '0.85rem' }}>House: {app.housingType}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Yard: {app.hasYard}</div>
                          </td>
                          <td>
                            <div style={{ fontSize: '0.85rem', fontStyle: 'italic', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              "{app.notes}"
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '2px' }}>
                              Exp: {app.petExperience}
                            </div>
                          </td>
                          <td>
                            <span className={`status-pill ${app.status.toLowerCase()}`}>
                              {app.status}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', maxWidth: '200px' }}>
                              {app.status === 'Pending' && (
                                <button className="btn btn-sm btn-secondary" style={{ fontSize: '0.75rem', padding: '4px 8px' }} onClick={() => updateApplicationStatus(app.id, 'Reviewing')}>
                                  Review
                                </button>
                              )}
                              {app.status === 'Reviewing' && (
                                <button className="btn btn-sm btn-secondary" style={{ fontSize: '0.75rem', padding: '4px 8px' }} onClick={() => updateApplicationStatus(app.id, 'Interview')}>
                                  <Calendar size={12} /> Meet/Interview
                                </button>
                              )}
                              {app.status === 'Interview' && (
                                <button className="btn btn-sm btn-primary" style={{ fontSize: '0.75rem', padding: '4px 8px', backgroundColor: 'var(--success)' }} onClick={() => updateApplicationStatus(app.id, 'Approved')}>
                                  <Check size={12} /> Approve
                                </button>
                              )}
                              {app.status === 'Approved' && (
                                <button className="btn btn-sm btn-primary" style={{ fontSize: '0.75rem', padding: '4px 8px', backgroundColor: 'var(--success)' }} onClick={() => updateApplicationStatus(app.id, 'Adopted')}>
                                  <Check size={12} /> Mark Handed Over
                                </button>
                              )}
                              {app.status !== 'Adopted' && app.status !== 'Rejected' && (
                                <button className="btn btn-sm btn-secondary" style={{ fontSize: '0.75rem', padding: '4px 8px', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => updateApplicationStatus(app.id, 'Rejected')}>
                                  <X size={12} /> Reject
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Distress Rescues Tab */}
          {activeTab === 'rescues' && (
            <div className="table-card">
              <div className="table-header-panel">
                <h3>Nearby Animal Rescue Dispatch</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {localRescues.length} Rescue Alert(s)
                </span>
              </div>

              {!currentUser.verified ? (
                <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <AlertTriangle size={36} style={{ color: 'var(--accent)', marginBottom: '12px' }} />
                  <p>Rescue operations require administrator verification of your NGO credentials.</p>
                </div>
              ) : localRescues.length === 0 ? (
                <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <LifeBuoy size={40} style={{ opacity: 0.3, marginBottom: '16px' }} />
                  <p>No active stray animal rescue reports logged nearby.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Photo</th>
                        <th>Distress Info</th>
                        <th>Urgency</th>
                        <th>Address</th>
                        <th>Progress Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {localRescues.map(rescue => (
                        <tr key={rescue.id}>
                          <td>
                            <img 
                              src={rescue.photo} 
                              alt={rescue.species} 
                              style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} 
                            />
                          </td>
                          <td>
                            <div style={{ fontWeight: 'bold' }}>{rescue.species} Distress</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              "{rescue.description}"
                            </div>
                          </td>
                          <td>
                            <span className={`status-pill ${rescue.urgency === 'Critical' || rescue.urgency === 'High' ? 'rejected' : 'pending'}`}>
                              {rescue.urgency}
                            </span>
                          </td>
                          <td>{rescue.location}</td>
                          <td>
                            <span className={`status-pill ${rescue.status.toLowerCase()}`}>
                              {rescue.status}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: '8px' }}>
                              {rescue.status === 'Reported' && (
                                <button className="btn btn-sm btn-primary" onClick={() => updateRescueStatus(rescue.id, 'Dispatched', currentUser.id)}>
                                  Dispatch Team
                                </button>
                              )}
                              {rescue.status === 'Dispatched' && (
                                <button className="btn btn-sm btn-primary" style={{ backgroundColor: 'var(--success)' }} onClick={() => updateRescueStatus(rescue.id, 'Rescued')}>
                                  Mark Rescued
                                </button>
                              )}
                              {rescue.status === 'Rescued' && (
                                <span style={{ fontSize: '0.85rem', color: 'var(--success)', fontWeight: 'bold' }}>✓ Safe</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Chat Inbox Tab */}
          {activeTab === 'chats' && (
            <div>
              <h3 style={{ marginBottom: '20px' }}>Inquiries Inbox</h3>
              <ChatPanel />
            </div>
          )}

        </div>
      </div>

      {/* Pet Form Modal */}
      {showPetForm && (
        <PetForm 
          petToEdit={petToEdit} 
          onClose={() => {
            setShowPetForm(false);
            setPetToEdit(null);
          }} 
        />
      )}
    </div>
  );
};

export default ShelterDashboard;
