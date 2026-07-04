import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X, CreditCard, Heart, CheckCircle } from 'lucide-react';

const DonationModal = ({ campaign = null, onClose }) => {
  const { makeDonation } = useContext(AppContext);
  const [amount, setAmount] = useState('1000');
  const [message, setMessage] = useState('');
  const [isMonthly, setIsMonthly] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isPaid, setIsPaid] = useState(false);

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    // Format card number with spaces (e.g. 1234 5678 1234 5678)
    const matches = value.match(/\d{1,4}/g);
    setCardNumber(matches ? matches.join(' ') : '');
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      setCardExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setCardExpiry(value);
    }
  };

  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 3) setCardCvv(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    makeDonation(amount, campaign?.id, message, isMonthly);
    setIsPaid(true);
  };

  if (isPaid) {
    return (
      <div className="modal-overlay">
        <div className="modal-content" style={{ maxWidth: '440px', padding: '40px', textAlign: 'center' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--success-light)',
            color: 'var(--success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px auto'
          }}>
            <CheckCircle size={36} />
          </div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Thank You for Your Support!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
            Your donation of <strong>₹{amount}</strong> {isMonthly ? 'monthly' : ''} has been successfully processed. 
            A receipt has been sent to your email.
          </p>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={onClose}>
            Back to Platform
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '640px', padding: '36px' }}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase' }}>Donation & Sponsorship</span>
          <h2 style={{ fontSize: '1.6rem', marginTop: '4px' }}>
            {campaign ? `Support: ${campaign.title}` : 'Make a General Donation'}
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Every rupee helps pay for medical bills, nutrition, and shelter expansions.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '32px' }}>
          {/* Donation Details */}
          <div>
            <div className="form-group">
              <label htmlFor="donation-amount">Donation Amount (INR) *</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '16px', top: '12px', fontWeight: 'bold', color: 'var(--text-muted)' }}>₹</span>
                <input
                  id="donation-amount"
                  type="number"
                  min="100"
                  className="input-field"
                  style={{ paddingLeft: '32px' }}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                {['500', '1000', '2500', '5000'].map(val => (
                  <button
                    key={val}
                    type="button"
                    className={`btn btn-sm ${amount === val ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, padding: '4px 8px', fontSize: '0.8rem' }}
                    onClick={() => setAmount(val)}
                  >
                    ₹{val}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '16px' }}>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={isMonthly}
                  onChange={(e) => setIsMonthly(e.target.checked)}
                />
                <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Make this a monthly sponsorship</span>
              </label>
            </div>

            <div className="form-group" style={{ marginTop: '16px' }}>
              <label htmlFor="donation-message">Message of Support</label>
              <textarea
                id="donation-message"
                className="input-field"
                rows="3"
                placeholder="Send a supportive message to the shelter or animals..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          </div>

          {/* Payment Card Simulator */}
          <div>
            <label style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '8px', display: 'block' }}>
              Payment Information
            </label>

            {/* Credit Card Mockup */}
            <div className="card-preview" style={{ marginBottom: '20px' }}>
              <div className="card-preview-header">
                <CreditCard size={32} />
                <span style={{ fontWeight: 'bold', fontSize: '0.75rem', letterSpacing: '1px' }}>PAWPATROL PAY</span>
              </div>
              <div className="card-number">
                {cardNumber || '•••• •••• •••• ••••'}
              </div>
              <div className="card-preview-footer">
                <div>
                  <div style={{ fontSize: '0.55rem', opacity: 0.7, textTransform: 'uppercase' }}>Cardholder</div>
                  <div style={{ fontSize: '0.85rem' }}>{cardName.toUpperCase() || 'YOUR NAME'}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.55rem', opacity: 0.7, textTransform: 'uppercase' }}>Expires</div>
                  <div style={{ fontSize: '0.85rem' }}>{cardExpiry || 'MM/YY'}</div>
                </div>
              </div>
            </div>

            <div className="form-group">
              <input
                type="text"
                placeholder="Cardholder Name"
                className="input-field"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                placeholder="Card Number"
                className="input-field"
                value={cardNumber}
                onChange={handleCardNumberChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="input-field"
                  value={cardExpiry}
                  onChange={handleExpiryChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="CVV"
                  className="input-field"
                  value={cardCvv}
                  onChange={handleCvvChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
              <Heart size={18} /> Donate ₹{amount} {isMonthly ? '/ month' : ''}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DonationModal;
