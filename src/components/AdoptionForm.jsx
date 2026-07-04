import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Heart, Home, AlertCircle } from 'lucide-react';

const AdoptionForm = ({ pet, onClose }) => {
  const { submitApplication, currentUser } = useContext(AppContext);
  const [housingType, setHousingType] = useState('Apartment');
  const [hasYard, setHasYard] = useState('No');
  const [familySize, setFamilySize] = useState('3');
  const [hasOtherPets, setHasOtherPets] = useState('No');
  const [petExperience, setPetExperience] = useState('');
  const [notes, setNotes] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) {
      setError('You must agree to the terms and declaration.');
      return;
    }
    
    submitApplication({
      petId: pet.id,
      housingType,
      hasYard,
      familySize,
      hasOtherPets,
      petExperience,
      notes
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '640px', padding: '36px' }}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <img 
            src={pet.photo} 
            alt={pet.name} 
            style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} 
          />
          <div>
            <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase' }}>Adoption Application</span>
            <h2 style={{ fontSize: '1.6rem', margin: 0 }}>Apply to Adopt {pet.name}</h2>
          </div>
        </div>

        {!currentUser && (
          <div style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            backgroundColor: 'var(--danger-light)',
            color: 'var(--danger)',
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '24px',
            border: '1px solid rgba(230, 57, 70, 0.2)'
          }}>
            <AlertCircle size={20} />
            <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>
              You are currently submitting this form as a Guest. 
              Please log in or sign up first to track this application in your dashboard.
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="housing-type">Housing Type *</label>
              <select
                id="housing-type"
                className="input-field"
                value={housingType}
                onChange={(e) => setHousingType(e.target.value)}
              >
                <option value="Apartment">Apartment / Flat</option>
                <option value="Independent House">Independent House</option>
                <option value="Villa">Villa / Bungalow</option>
                <option value="Farmhouse">Farmhouse / Rural Property</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="has-yard">Do you have a fenced yard? *</label>
              <select
                id="has-yard"
                className="input-field"
                value={hasYard}
                onChange={(e) => setHasYard(e.target.value)}
              >
                <option value="No">No fenced yard</option>
                <option value="Yes">Yes, fenced yard</option>
                <option value="Shared">Shared garden / open area</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="family-size">Family Size (Co-residents) *</label>
              <input
                id="family-size"
                type="number"
                min="1"
                max="20"
                className="input-field"
                value={familySize}
                onChange={(e) => setFamilySize(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="has-other-pets">Do you have other pets currently? *</label>
              <select
                id="has-other-pets"
                className="input-field"
                value={hasOtherPets}
                onChange={(e) => setHasOtherPets(e.target.value)}
              >
                <option value="No">No other pets</option>
                <option value="Yes">Yes (dogs/cats)</option>
                <option value="Birds/Small">Yes (birds or small mammals)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="pet-experience">Describe your past pet ownership experience *</label>
            <textarea
              id="pet-experience"
              className="input-field"
              rows="3"
              placeholder="e.g. Owned an Indie dog for 8 years, experienced with puppy training, etc."
              value={petExperience}
              onChange={(e) => setPetExperience(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="adopter-notes">Why do you want to adopt {pet.name}? *</label>
            <textarea
              id="adopter-notes"
              className="input-field"
              rows="3"
              placeholder={`Tell the shelter why you feel ${pet.name} is the perfect match for your home.`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              required
            />
          </div>

          <div className="form-group" style={{ marginTop: '16px' }}>
            <label className="checkbox-label" style={{ alignItems: 'flex-start' }}>
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                style={{ marginTop: '4px' }}
              />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                I declare that the information provided is true and accurate. I understand that adoption involves a long-term commitment, vaccine requirements, and house checks, and the shelter reserves the right to make the final decision.
              </span>
            </label>
          </div>

          {error && (
            <div className="error-message" style={{ marginBottom: '12px' }}>
              {error}
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              <Heart size={18} /> Submit Application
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

export default AdoptionForm;
