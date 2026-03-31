import React from 'react';
import PropTypes from 'prop-types';
import { Palette, Image as ImageIcon, Sparkles, Sliders, X } from 'lucide-react';

const PRESETS = [
  { id: 'classic', label: 'Classic', fg: '#000000', bg: '#ffffff' },
  { id: 'midnight', label: 'Midnight', fg: '#0F172A', bg: '#F1F5F9' },
  { id: 'emerald', label: 'Emerald', fg: '#065F46', bg: '#ECFDF5' },
  { id: 'corporate', label: 'Corporate', fg: '#1E40AF', bg: '#EFF6FF' },
  { id: 'sunset', label: 'Sunset', fg: '#9D174D', bg: '#FFF1F2' },
];

function QRStyleSettings({ design, onUpdate }) {
  const [localFg, setLocalFg] = React.useState(design.fgColor);
  const [localBg, setLocalBg] = React.useState(design.bgColor);

  // Sync back if parent changes (e.g. from presets)
  React.useEffect(() => {
    setLocalFg(design.fgColor);
    setLocalBg(design.bgColor);
  }, [design.fgColor, design.bgColor]);

  // Debounced update for color pickers - only send the slice that changed
  React.useEffect(() => {
    const timer = setTimeout(() => {
      const updates = {};
      if (localFg !== design.fgColor) updates.fgColor = localFg;
      if (localBg !== design.bgColor) updates.bgColor = localBg;
      
      if (Object.keys(updates).length > 0) {
        onUpdate(updates);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [localFg, localBg]);

  const handleChange = (key, value) => {
    if (key === 'logo' || key === 'level') {
      onUpdate({ [key]: value });
    } else if (key === 'fgColor') {
      setLocalFg(value);
    } else if (key === 'bgColor') {
      setLocalBg(value);
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => handleChange('logo', ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="design-panel" style={{ marginTop: '1.5rem', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
        <Palette size={18} className="text-accent" />
        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)', letterSpacing: '0.02em' }}>
          DESIGN CUSTOMIZATION
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Color Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Foreground</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '10px' }}>
              <input 
                type="color" 
                value={localFg} 
                onChange={(e) => setLocalFg(e.target.value)}
                style={{ width: '32px', height: '32px', border: 'none', background: 'none', cursor: 'pointer', outline: 'none' }}
              />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>{localFg.toUpperCase()}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Background</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '10px' }}>
              <input 
                type="color" 
                value={localBg} 
                onChange={(e) => setLocalBg(e.target.value)}
                style={{ width: '32px', height: '32px', border: 'none', background: 'none', cursor: 'pointer', outline: 'none' }}
              />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>{localBg.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Presets Row */}
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>Style Presets</label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {PRESETS.map(p => (
              <button
                key={p.id}
                onClick={() => onUpdate({ ...design, fgColor: p.fg, bgColor: p.bg })}
                style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: `linear-gradient(135deg, ${p.fg} 50%, ${p.bg} 50%)`,
                  border: design.fgColor === p.fg && design.bgColor === p.bg ? '2px solid var(--accent)' : '2px solid var(--border-color)',
                  cursor: 'pointer', transition: 'transform 0.2s',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                title={p.label}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            ))}
          </div>
        </div>

        {/* Logo Section */}
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>Center Logo</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <label style={{ 
              flex: 1, display: 'flex', alignItems: 'center', justifyCenter: 'center', gap: '8px', 
              padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.04)', 
              border: '1px dashed var(--border-color)', borderRadius: '12px', 
              fontSize: '0.85rem', color: 'var(--text-muted)', cursor: 'pointer',
              transition: 'all 0.2s'
            }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}>
              <ImageIcon size={16} />
              <span>{design.logo ? 'Change Logo' : 'Upload Center Logo'}</span>
              <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ display: 'none' }} />
            </label>
            {design.logo && (
              <button 
                onClick={() => handleChange('logo', null)}
                style={{ padding: '0.6rem', background: 'rgba(239,68,68,0.1)', color: '#EF4444', border: 'none', borderRadius: '12px', cursor: 'pointer' }}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Error Correction */}
        <div>
           <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>Security Level (Error Correction)</label>
           <div style={{ display: 'flex', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '3px', border: '1px solid var(--border-color)' }}>
              {[
                { id: 'L', pct: '7%' },
                { id: 'M', pct: '15%' },
                { id: 'Q', pct: '25%' },
                { id: 'H', pct: '30%' }
              ].map(lvl => (
                <button
                  key={lvl.id}
                  onClick={() => handleChange('level', lvl.id)}
                   style={{
                    flex: 1, padding: '8px 4px', border: 'none', borderRadius: '7px',
                    background: design.level === lvl.id ? 'var(--accent)' : 'transparent',
                    color: design.level === lvl.id ? '#fff' : 'var(--text-main)',
                    opacity: design.level === lvl.id ? 1 : 0.7,
                    cursor: 'pointer', transition: 'all 0.2s',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px'
                  }}
                >
                  <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>{lvl.id}</span>
                  <span style={{ fontSize: '0.65rem', fontWeight: 600 }}>{lvl.pct}</span>
                </button>
              ))}
           </div>
           <p style={{ marginTop: '8px', fontSize: '0.7rem', color: 'var(--text-main)', opacity: 0.8, fontStyle: 'italic', lineHeight: '1.2' }}>
             Higher levels allow scanning even if the code is partially dirty or damaged. 
             Grid density increases automatically to support higher security.
           </p>
        </div>
      </div>
    </div>
  );
}

QRStyleSettings.propTypes = {
  design: PropTypes.shape({
    fgColor: PropTypes.string,
    bgColor: PropTypes.string,
    logo: PropTypes.string,
    level: PropTypes.string
  }).isRequired,
  onUpdate: PropTypes.func.isRequired
};

export default QRStyleSettings;
