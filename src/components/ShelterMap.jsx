import React, { useEffect, useRef } from 'react';

const ShelterMap = ({ shelters = [], rescues = [], onSelectPet = null }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    // Check if Leaflet is loaded
    if (!window.L) {
      console.error('Leaflet is not loaded on the window object.');
      return;
    }

    const L = window.L;

    // Initialize map if it doesn't exist
    if (!mapInstance.current && mapRef.current) {
      // Default center around Mumbai, zoom out slightly to see multi-city seeds if needed
      mapInstance.current = L.map(mapRef.current).setView([19.0760, 72.8777], 11);

      // Add tile layer (beautiful warm cartodb voyager tiles)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(mapInstance.current);
    }

    const map = mapInstance.current;
    if (!map) return;

    // Clear previous markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Custom Icon Creators
    const createCustomIcon = (color, isShelter = false) => {
      const htmlMarkup = `
        <div style="
          background-color: ${color}; 
          width: 32px; 
          height: 32px; 
          border-radius: 50% 50% 50% 0; 
          transform: rotate(-45deg); 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          border: 2px solid white;
          box-shadow: 0 4px 8px rgba(0,0,0,0.3);
          position: relative;
        ">
          <div style="
            transform: rotate(45deg);
            color: white;
            font-size: 14px;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
          ">
            ${isShelter ? '🏠' : '🐾'}
          </div>
        </div>
      `;
      return L.divIcon({
        html: htmlMarkup,
        className: 'custom-leaflet-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
      });
    };

    const shelterIcon = createCustomIcon('#2A9D8F', true); // Success/Green
    const rescueHighIcon = createCustomIcon('#E63946', false); // Red/Critical
    const rescueMedIcon = createCustomIcon('#F4A261', false); // Orange/Medium
    const rescueRescuedIcon = createCustomIcon('#A89B8F', false); // Grey/Rescued

    let bounds = [];

    // Add Shelter Markers
    shelters.forEach(shelter => {
      if (shelter.lat && shelter.lng) {
        const marker = L.marker([shelter.lat, shelter.lng], { icon: shelterIcon })
          .bindPopup(`
            <div style="font-family: sans-serif; padding: 5px;">
              <h4 style="margin: 0 0 4px 0; color: #E76F51;">🏠 ${shelter.name}</h4>
              <p style="margin: 0 0 6px 0; font-size: 12px; color: #666;">${shelter.location}</p>
              <p style="margin: 0; font-size: 11px; font-weight: bold; color: ${shelter.verified ? '#2A9D8F' : '#E63946'}">
                ${shelter.verified ? '✓ Verified Partner' : '⚠️ Pending Verification'}
              </p>
            </div>
          `)
          .addTo(map);
        markersRef.current.push(marker);
        bounds.push([shelter.lat, shelter.lng]);
      }
    });

    // Add Rescue Markers
    rescues.forEach(rescue => {
      if (rescue.lat && rescue.lng) {
        let icon = rescueMedIcon;
        if (rescue.urgency === 'High' || rescue.urgency === 'Critical') {
          icon = rescueHighIcon;
        }
        if (rescue.status === 'Rescued') {
          icon = rescueRescuedIcon;
        }

        const marker = L.marker([rescue.lat, rescue.lng], { icon })
          .bindPopup(`
            <div style="font-family: sans-serif; padding: 5px; width: 180px;">
              <span style="
                background-color: ${rescue.urgency === 'Critical' || rescue.urgency === 'High' ? '#E63946' : '#F4A261'};
                color: white; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: bold; text-transform: uppercase;
              ">${rescue.urgency} Urgency</span>
              <h4 style="margin: 6px 0 2px 0;">🚨 ${rescue.species} Distress</h4>
              <p style="margin: 0 0 6px 0; font-size: 11px; color: #666;">${rescue.location}</p>
              <p style="margin: 0 0 8px 0; font-size: 12px; font-style: italic;">"${rescue.description.substring(0, 50)}..."</p>
              <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #eee; padding-top: 6px;">
                <span style="font-size: 11px; font-weight: bold; color: ${rescue.status === 'Rescued' ? '#2A9D8F' : '#E76F51'}">${rescue.status}</span>
              </div>
            </div>
          `)
          .addTo(map);
        markersRef.current.push(marker);
        bounds.push([rescue.lat, rescue.lng]);
      }
    });

    // Adjust map viewport to fit all markers if present
    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
    }

  }, [shelters, rescues]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div 
        ref={mapRef} 
        id="map-element" 
        style={{ width: '100%', height: '100%', zIndex: 1 }}
      />
      
      {/* Map Legend Overlay */}
      <div style={{
        position: 'absolute',
        bottom: '16px',
        left: '16px',
        backgroundColor: 'var(--bg-card)',
        padding: '12px 16px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-md)',
        zIndex: 10,
        fontSize: '0.8rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        pointerEvents: 'none'
      }}>
        <div style={{ fontWeight: 'bold', marginBottom: '2px', color: 'var(--text-main)' }}>Map Legend</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#2A9D8F' }}></span>
          <span style={{ color: 'var(--text-muted)' }}>Shelters & NGOs</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#E63946' }}></span>
          <span style={{ color: 'var(--text-muted)' }}>Active Rescue (High/Critical)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#F4A261' }}></span>
          <span style={{ color: 'var(--text-muted)' }}>Active Rescue (Medium)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#A89B8F' }}></span>
          <span style={{ color: 'var(--text-muted)' }}>Rescued / Resolved</span>
        </div>
      </div>
    </div>
  );
};

export default ShelterMap;
