import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { X, Zap, Wifi, Lock, Eye, EyeOff } from 'lucide-react';

function QRInputForm({ activeTypeId, qrText, setQrText, onGenerate, onClear }) {
  const [shake, setShake] = useState(false);
  const [error, setError] = useState('');
  const [wifiPass, setWifiPass] = useState('');
  const [showWifiPass, setShowWifiPass] = useState(false);
  const [couponType, setCouponType] = useState('Percentage Discount');
  const [couponBrand, setCouponBrand] = useState('Amazon');

  const handleSubmit = (e) => {
    e.preventDefault();
    const txt = qrText.trim();
    
    if (!txt) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    let finalPayload = txt;
    let err = '';
    const urlRegex = /^(https?:\/\/)?(localhost|(([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}))(:\d+)?(\/.*)?$/;

    if (activeTypeId === 'website' || activeTypeId === 'links') {
       if (!urlRegex.test(txt)) err = "Please enter a valid website format (e.g. google.com or http://link.com)";
       else finalPayload = /^https?:\/\//i.test(txt) ? txt : 'https://' + txt;
    }
    else if (activeTypeId === 'apps') {
       if (!urlRegex.test(txt)) err = "Please enter a valid App Store, Google Play, or direct APK link";
       else finalPayload = /^https?:\/\//i.test(txt) ? txt : 'https://' + txt;
    }
    else if (activeTypeId === 'facebook') {
       if (/facebook\.com/i.test(txt)) finalPayload = /^https?:\/\//i.test(txt) ? txt : 'https://' + txt;
       else finalPayload = 'https://facebook.com/' + txt.replace(/^@/, '');
    }
    else if (activeTypeId === 'instagram') {
       if (/instagram\.com/i.test(txt)) finalPayload = /^https?:\/\//i.test(txt) ? txt : 'https://' + txt;
       else finalPayload = 'https://instagram.com/' + txt.replace(/^@/, '');
    }
    else if (activeTypeId === 'whatsapp') {
       if (/whatsapp\.com/i.test(txt) || /wa\.me/i.test(txt)) {
           finalPayload = /^https?:\/\//i.test(txt) ? txt : 'https://' + txt;
       } else {
           const cleanPhone = txt.replace(/[^0-9]/g, '');
           if (cleanPhone.length < 11) {
               err = "Please include the country code (e.g. 91 for India) before the number.";
           } else {
               finalPayload = 'https://wa.me/' + cleanPhone;
           }
       }
    }
    else if (activeTypeId === 'wifi') {
       finalPayload = `WIFI:T:WPA;S:${txt};P:${wifiPass};;`;
    }
    else if (activeTypeId === 'coupon') {
       finalPayload = `STORE: ${couponBrand}\nOFFER: ${couponType}\nCODE: ${txt.toUpperCase()}`;
    }

    if (err) {
      setError(err);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    
    setError('');
    onGenerate(finalPayload);
  };

  const clearInput = () => {
      setError('');
      setWifiPass('');
      onClear();
  };

  const getPlaceholder = () => {
     if (activeTypeId === 'facebook') return "Enter Page ID or Profile URI (e.g. zuck)";
     if (activeTypeId === 'instagram') return "Enter Instagram ID (e.g. zuck)";
     if (activeTypeId === 'whatsapp') return "Enter Number with Country Code or Group Link (e.g. 919876543210)";
     if (activeTypeId === 'wifi') return "Enter WiFi Network Name (SSID)";
     if (activeTypeId === 'coupon') return "Enter Promo / Coupon Code (e.g. SUMMER50)";
     if (activeTypeId === 'website') return "Enter a website URL (e.g. google.com)";
     if (activeTypeId === 'links') return "Enter any link (YouTube, Maps, Portfolios, etc.)";
     if (activeTypeId === 'apps') return "Enter Google Play, App Store URL, or direct APK link";
     return "Enter custom text, payload, or URL...";
  };

  const getBtnText = () => {
     if (['facebook', 'instagram'].includes(activeTypeId)) return "Generate Profile QR";
     if (activeTypeId === 'whatsapp') return "Generate Chat QR";
     if (activeTypeId === 'wifi') return "Generate WiFi QR";
     if (activeTypeId === 'coupon') return "Generate Promotional QR";
     if (activeTypeId === 'apps') return "Generate App QR";
     if (['website', 'links'].includes(activeTypeId)) return "Generate URL QR";
     return "Generate QR";
  };

  return (
    <section className="input-section">
      <form onSubmit={handleSubmit} className="input-section" style={{ gap: '0.8rem' }}>
        
        {activeTypeId === 'coupon' && (
            <div style={{ display: 'flex', gap: '0.75rem', width: '100%', marginBottom: '0.25rem' }}>
              <select 
                value={couponBrand} 
                onChange={(e) => setCouponBrand(e.target.value)}
                style={{ flex: 1 }}
              >
                <option value="Amazon">Amazon</option>
                <option value="Starbucks">Starbucks</option>
                <option value="Nike">Nike</option>
                <option value="Target">Target</option>
                <option value="Best Buy">Best Buy</option>
                <option value="Walmart">Walmart</option>
                <option value="Uber / UberEats">Uber / UberEats</option>
                <option value="Generic Store">Other / Custom</option>
              </select>

              <select 
                value={couponType} 
                onChange={(e) => setCouponType(e.target.value)}
                style={{ flex: 1 }}
              >
                <option value="Percentage Discount">Percentage Discount (%)</option>
                <option value="Fixed Amount">Fixed Amount Off ($)</option>
                <option value="Free Shipping">Free Shipping</option>
                <option value="Buy 1 Get 1">Buy 1 Get 1 Free</option>
                <option value="Gift Card">Gift Card Balance</option>
              </select>
            </div>
        )}

        <div className="input-wrapper">
          <input
            type="text"
            className={shake ? 'shake' : ''}
            value={qrText}
            onChange={(e) => { setQrText(e.target.value); setError(''); }}
            placeholder={getPlaceholder()}
            autoComplete="off"
            style={error ? { borderColor: '#EF4444', paddingRight: '2.5rem' } : { paddingRight: '2.5rem' }}
          />
          {qrText.length > 0 && (
            <button 
              type="button" 
              onClick={clearInput} 
              aria-label="Clear Input"
              style={{ position: 'absolute', right: '0.8rem', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: '#94A3B8' }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        {activeTypeId === 'wifi' && (
           <div className="input-wrapper" style={{ width: '100%' }}>
              <input
                type={showWifiPass ? "text" : "password"}
                value={wifiPass}
                onChange={(e) => setWifiPass(e.target.value)}
                placeholder="Enter WiFi Password"
                autoComplete="off"
                style={{ paddingRight: '2.5rem' }}
              />
              {wifiPass.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowWifiPass(!showWifiPass)}
                    style={{ position: 'absolute', right: '0.8rem', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: '#94A3B8' }}
                  >
                    {showWifiPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
              )}
           </div>
        )}

        {error && <p style={{ color: '#EF4444', fontSize: '0.8rem', fontWeight: '500', marginLeft: '0.2rem', marginTop: '-0.3rem' }}>{error}</p>}
        
        <button type="submit" className="btn primary full-width" style={{ marginTop: '0.2rem' }}>
          {getBtnText()} <Zap size={20} />
        </button>
      </form>
    </section>
  );
}

QRInputForm.propTypes = {
  activeTypeId: PropTypes.string,
  qrText: PropTypes.string.isRequired,
  setQrText: PropTypes.func.isRequired,
  onGenerate: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
};

export default QRInputForm;
