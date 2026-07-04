import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Lock, Mail, User, Phone, MapPin } from 'lucide-react';

const AuthModal = ({ onClose }) => {
  const { login, register } = useContext(AppContext);
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('adopter');
  const [contact, setContact] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isLoginTab) {
      const res = login(email, password);
      if (res.success) {
        onClose();
      } else {
        setError(res.message);
      }
    } else {
      if (!name || !email || !password) {
        setError('Please fill in all required fields.');
        return;
      }
      const res = register(name, email, password, role, contact, location);
      if (res.success) {
        onClose();
      } else {
        setError(res.message);
      }
    }
  };

  const handlePreFill = (type) => {
    if (type === 'adopter') {
      setEmail('adopter@pawpatrol.org');
      setPassword('password');
    } else if (type === 'shelter') {
      setEmail('shelter@pawpatrol.org');
      setPassword('password');
    } else if (type === 'admin') {
      setEmail('admin@pawpatrol.org');
      setPassword('password');
    }
    setIsLoginTab(true);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '480px', padding: '36px' }}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h2 style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '8px' }}>
            {isLoginTab ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            {isLoginTab ? 'Sign in to connect with shelters and adopt pets.' : 'Join PawPatrol and start listing or adopting pets.'}
          </p>
        </div>

        {/* Auth Tabs */}
        <div style={{
          display: 'flex',
          backgroundColor: 'var(--bg-main)',
          padding: '4px',
          borderRadius: 'var(--radius-full)',
          marginBottom: '24px'
        }}>
          <button
            className={`btn btn-sm ${isLoginTab ? 'btn-primary' : 'btn-text'}`}
            style={{ flex: 1, borderRadius: 'var(--radius-full)', padding: '10px' }}
            onClick={() => { setIsLoginTab(true); setError(''); }}
          >
            Login
          </button>
          <button
            className={`btn btn-sm ${!isLoginTab ? 'btn-primary' : 'btn-text'}`}
            style={{ flex: 1, borderRadius: 'var(--radius-full)', padding: '10px' }}
            onClick={() => { setIsLoginTab(false); setError(''); }}
          >
            Register
          </button>
        </div>

        {error && (
          <div style={{
            backgroundColor: 'var(--danger-light)',
            color: 'var(--danger)',
            padding: '12px 16px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.85rem',
            fontWeight: '600',
            marginBottom: '20px',
            border: '1px solid rgba(230, 57, 70, 0.2)'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLoginTab && (
            <div className="form-group">
              <label htmlFor="auth-name">Full Name *</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-light)' }} />
                <input
                  id="auth-name"
                  type="text"
                  placeholder="Rahul Sharma"
                  className="input-field"
                  style={{ paddingLeft: '44px' }}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="auth-email">Email Address *</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-light)' }} />
              <input
                id="auth-email"
                type="email"
                placeholder="email@example.com"
                className="input-field"
                style={{ paddingLeft: '44px' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="auth-password">Password *</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-light)' }} />
              <input
                id="auth-password"
                type="password"
                placeholder="••••••••"
                className="input-field"
                style={{ paddingLeft: '44px' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {!isLoginTab && (
            <>
              <div className="form-group">
                <label>Register As</label>
                <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
                  <label className="checkbox-label" style={{ flex: 1, padding: '10px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', justifyContent: 'center' }}>
                    <input
                      type="radio"
                      name="role"
                      value="adopter"
                      checked={role === 'adopter'}
                      onChange={() => setRole('adopter')}
                    />
                    <span>Pet Adopter</span>
                  </label>
                  <label className="checkbox-label" style={{ flex: 1, padding: '10px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', justifyContent: 'center' }}>
                    <input
                      type="radio"
                      name="role"
                      value="shelter"
                      checked={role === 'shelter'}
                      onChange={() => setRole('shelter')}
                    />
                    <span>Shelter / NGO / Owner</span>
                  </label>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="auth-contact">Contact Phone</label>
                  <div style={{ position: 'relative' }}>
                    <Phone size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-light)' }} />
                    <input
                      id="auth-contact"
                      type="text"
                      placeholder="+91 XXXXX XXXXX"
                      className="input-field"
                      style={{ paddingLeft: '44px' }}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="auth-location">City Location</label>
                  <div style={{ position: 'relative' }}>
                    <MapPin size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-light)' }} />
                    <input
                      id="auth-location"
                      type="text"
                      placeholder="Mumbai, India"
                      className="input-field"
                      style={{ paddingLeft: '44px' }}
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '16px', padding: '12px' }}
          >
            {isLoginTab ? 'Login' : 'Create Account'}
          </button>
        </form>

        {isLoginTab && (
          <div style={{
            marginTop: '28px',
            paddingTop: '20px',
            borderTop: '1px solid var(--border)',
            fontSize: '0.8rem',
            textAlign: 'center'
          }}>
            <p style={{ fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-muted)' }}>Demo Accounts Quick Fill:</p>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-sm btn-secondary btn-text" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => handlePreFill('adopter')}>
                Adopter
              </button>
              <button className="btn btn-sm btn-secondary btn-text" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => handlePreFill('shelter')}>
                Shelter
              </button>
              <button className="btn btn-sm btn-secondary btn-text" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => handlePreFill('admin')}>
                Admin
              </button>
            </div>
            <p style={{ marginTop: '8px', color: 'var(--text-light)' }}>Password is: <code>password</code></p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
