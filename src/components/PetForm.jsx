import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Save, Plus } from 'lucide-react';

const PetForm = ({ petToEdit = null, onClose }) => {
  const { addPet, updatePet } = useContext(AppContext);
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('Dog');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [size, setSize] = useState('Medium');
  const [photo, setPhoto] = useState('');
  const [description, setDescription] = useState('');
  const [vaccinated, setVaccinated] = useState(false);
  const [dewormed, setDewormed] = useState(false);
  const [spayed, setSpayed] = useState(false);
  const [emergency, setEmergency] = useState(false);
  const [urgentReason, setUrgentReason] = useState('');
  const [medicalInfo, setMedicalInfo] = useState('');

  useEffect(() => {
    if (petToEdit) {
      setName(petToEdit.name || '');
      setSpecies(petToEdit.species || 'Dog');
      setBreed(petToEdit.breed || '');
      setAge(petToEdit.age || '');
      setGender(petToEdit.gender || 'Male');
      setSize(petToEdit.size || 'Medium');
      setPhoto(petToEdit.photo || '');
      setDescription(petToEdit.description || '');
      setVaccinated(petToEdit.vaccinated || false);
      setDewormed(petToEdit.dewormed || false);
      setSpayed(petToEdit.spayed || false);
      setEmergency(petToEdit.emergency || false);
      setUrgentReason(petToEdit.urgentReason || '');
      setMedicalInfo(petToEdit.medicalInfo || '');
    }
  }, [petToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    let finalPhoto = photo;
    if (!finalPhoto) {
      // Pick a beautiful Unsplash placeholder based on species
      if (species === 'Dog') finalPhoto = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600';
      else if (species === 'Cat') finalPhoto = 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600';
      else if (species === 'Rabbit') finalPhoto = 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&q=80&w=600';
      else finalPhoto = 'https://images.unsplash.com/photo-1522850959076-58d7c244737a?auto=format&fit=crop&q=80&w=600';
    }

    const petData = {
      name,
      species,
      breed,
      age,
      gender,
      size,
      photo: finalPhoto,
      description,
      vaccinated,
      dewormed,
      spayed,
      emergency,
      urgentReason: emergency ? urgentReason : '',
      medicalInfo
    };

    if (petToEdit) {
      updatePet(petToEdit.id, petData);
    } else {
      addPet(petData);
    }

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '680px', padding: '36px' }}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase' }}>
            {petToEdit ? 'Management Panel' : 'Publish Listing'}
          </span>
          <h2 style={{ fontSize: '1.6rem', marginTop: '4px' }}>
            {petToEdit ? `Edit Profile of ${petToEdit.name}` : 'List a Pet for Adoption'}
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Provide complete, transparent medical and social details to help adopters make decisions faster.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="pet-name">Pet Name *</label>
              <input
                id="pet-name"
                type="text"
                placeholder="e.g. Simba"
                className="input-field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="pet-species">Species *</label>
              <select
                id="pet-species"
                className="input-field"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Bird">Bird</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="pet-breed">Breed *</label>
              <input
                id="pet-breed"
                type="text"
                placeholder="e.g. Golden Retriever / Indie Cross"
                className="input-field"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="pet-age">Age (number & scale) *</label>
              <input
                id="pet-age"
                type="text"
                placeholder="e.g. 4 months / 2 years"
                className="input-field"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="pet-gender">Gender *</label>
              <select
                id="pet-gender"
                className="input-field"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="pet-size">Size *</label>
              <select
                id="pet-size"
                className="input-field"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                <option value="Small">Small (e.g. kitten, toy breed)</option>
                <option value="Medium">Medium (e.g. Indie dog, adult cat)</option>
                <option value="Large">Large (e.g. German Shepherd, Great Dane)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="pet-photo-url">Photo URL</label>
            <input
              id="pet-photo-url"
              type="url"
              placeholder="Paste a direct image link (leave blank for default matching placeholder)"
              className="input-field"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="pet-desc">Description & Personality *</label>
            <textarea
              id="pet-desc"
              className="input-field"
              rows="3"
              placeholder="Describe their backstory, behavior with children/other animals, activity levels, and daily habits..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Medical Flags */}
          <div className="form-group">
            <label>Health Checks & Records</label>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '6px' }}>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={vaccinated}
                  onChange={(e) => setVaccinated(e.target.checked)}
                />
                <span>Up-to-date Vaccinations</span>
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={dewormed}
                  onChange={(e) => setDewormed(e.target.checked)}
                />
                <span>Dewormed regularly</span>
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={spayed}
                  onChange={(e) => setSpayed(e.target.checked)}
                />
                <span>Neutered / Spayed</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="pet-medical-info">Detailed Medical Information</label>
            <input
              id="pet-medical-info"
              type="text"
              placeholder="e.g. Minor arthritis, fully healthy, recovers from surgery"
              className="input-field"
              value={medicalInfo}
              onChange={(e) => setMedicalInfo(e.target.value)}
            />
          </div>

          {/* Urgent / Emergency Option */}
          <div style={{
            backgroundColor: 'var(--primary-light)',
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(231, 111, 81, 0.2)',
            marginTop: '20px',
            marginBottom: '20px'
          }}>
            <label className="checkbox-label" style={{ fontWeight: 'bold' }}>
              <input
                type="checkbox"
                checked={emergency}
                onChange={(e) => setEmergency(e.target.checked)}
              />
              <span style={{ color: 'var(--primary)' }}>🚨 Mark this as an Emergency adoption case</span>
            </label>
            
            {emergency && (
              <div className="form-group" style={{ marginTop: '12px', marginBottom: 0 }}>
                <label htmlFor="urgent-reason">Urgent Reason / Action Needed *</label>
                <input
                  id="urgent-reason"
                  type="text"
                  placeholder="e.g. Senior dog suffering in monsoon / Funding needed for fracture surgery"
                  className="input-field"
                  value={urgentReason}
                  onChange={(e) => setUrgentReason(e.target.value)}
                  required={emergency}
                />
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              {petToEdit ? <Save size={18} /> : <Plus size={18} />}
              {petToEdit ? 'Save Profile Details' : 'Publish Pet Profile'}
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

export default PetForm;
