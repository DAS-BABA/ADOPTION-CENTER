import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Send, MapPin, AlertTriangle } from 'lucide-react';

const RescueForm = ({ onClose }) => {
  const { reportRescue, currentUser } = useContext(AppContext);
  const [reporterName, setReporterName] = useState(currentUser?.name || '');
  const [reporterContact, setReporterContact] = useState(currentUser?.contact || '');
  const [species, setSpecies] = useState('Dog');
  const [urgency, setUrgency] = useState('Medium');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [coords, setCoords] = useState({ lat: null, lng: null });

  const getGeoLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLocation(`My Current Location (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`);
          setIsLocating(false);
        },
        (error) => {
          console.warn('Geolocation error, falling back to random coordinate variance');
          // Mock location coordinates inside Mumbai
          setCoords({
            lat: 19.0760 + (Math.random() - 0.5) * 0.1,
            lng: 72.8777 + (Math.random() - 0.5) * 0.1
          });
          setIsLocating(false);
        }
      );
    } else {
      setIsLocating(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Choose a fallback photo based on species if none provided
    let fallbackPhoto = photo;
    if (!fallbackPhoto) {
      if (species === 'Dog') fallbackPhoto = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400';
      else if (species === 'Cat') fallbackPhoto = 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400';
      else fallbackPhoto = 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&q=80&w=400';
    }

    reportRescue({
      reporterName,
      reporterContact,
      species,
      urgency,
      location,
      description,
      photo: fallbackPhoto,
      lat: coords.lat,
      lng: coords.lng
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '580px', padding: '36px' }}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ color: 'var(--danger)', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase' }}>🚨 Report Distress Case</span>
          <h2 style={{ fontSize: '1.6rem', marginTop: '4px' }}>Report Stray Animal Rescue</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Report an injured, sick, or trapped stray animal. Nearby shelters and rescue teams will be alerted.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="reporter-name">Your Name *</label>
              <input
                id="reporter-name"
                type="text"
                placeholder="e.g. Rahul Sharma"
                className="input-field"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="reporter-contact">Your Contact Phone *</label>
              <input
                id="reporter-contact"
                type="text"
                placeholder="e.g. +91 98765 43210"
                className="input-field"
                value={reporterContact}
                onChange={(e) => setReporterContact(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="rescue-species">Animal Species *</label>
              <select
                id="rescue-species"
                className="input-field"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Bird">Bird</option>
                <option value="Cattle">Cattle / Cow / Buffalo</option>
                <option value="Wild">Wild Animal</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="rescue-urgency">Urgency Level *</label>
              <select
                id="rescue-urgency"
                className="input-field"
                style={{
                  color: urgency === 'Critical' || urgency === 'High' ? 'var(--danger)' : 'var(--text-main)',
                  fontWeight: urgency === 'Critical' || urgency === 'High' ? 'bold' : 'normal'
                }}
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
              >
                <option value="Low">Low (Skin disease, old injury)</option>
                <option value="Medium">Medium (Limping, minor wound)</option>
                <option value="High">High (Sick, severe fracture, puppy/kitten abandoned)</option>
                <option value="Critical">Critical (Bleeding, accident, abuse, active danger)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="rescue-location" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Distress Location Description *</span>
              <button
                type="button"
                className="btn-text btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: 0, color: 'var(--primary)' }}
                onClick={getGeoLocation}
                disabled={isLocating}
              >
                <MapPin size={14} /> {isLocating ? 'Locating...' : 'Pin My Location'}
              </button>
            </label>
            <input
              id="rescue-location"
              type="text"
              placeholder="e.g. Near platform 1 entrance, Bandra Railway Station, Mumbai"
              className="input-field"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="rescue-description">Distress Situation & Injury Details *</label>
            <textarea
              id="rescue-description"
              className="input-field"
              rows="3"
              placeholder="Please describe the animal's condition, behavior, and any visible wounds."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="rescue-photo">Distress Photo URL (optional)</label>
            <input
              id="rescue-photo"
              type="url"
              placeholder="Paste photo link if available (Unsplash, Imgur, etc.)"
              className="input-field"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
            />
          </div>

          <div style={{
            backgroundColor: '#FEF3C7',
            color: '#92400E',
            padding: '12px 16px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.8rem',
            lineHeight: '1.4',
            display: 'flex',
            gap: '8px',
            marginTop: '16px',
            border: '1px solid #FDE68A'
          }}>
            <AlertTriangle size={18} style={{ flexShrink: 0 }} />
            <span>
              <strong>Note:</strong> In case of extreme life-threatening emergencies, please contact local veterinary ambulance numbers or local police immediately alongside submitting this report.
            </span>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" style={{ flex: 1, backgroundColor: 'var(--danger)' }}>
              <Send size={18} /> Submit Distress Report
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RescueForm;
