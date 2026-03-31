import React, { useState, useEffect, useMemo } from 'react';
import QRCodeDisplay from './QRCodeDisplay';
import { 
  Signal, Wifi, BatteryFull, Activity,
  Globe, FileText, Link as LinkIcon, Contact2, Briefcase, 
  Video, Image as ImageIcon, Hash, 
  Music, Menu, Smartphone, Ticket
} from 'lucide-react';

const FacebookIcon = ({ size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = ({ size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const WhatsAppIcon = ({ size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M11.996 0C5.372 0 0 5.373 0 11.999c0 2.632.846 5.069 2.288 7.07L.727 24l5.066-1.328a11.94 11.94 0 006.203 1.724h.003c6.624 0 11.998-5.373 11.998-12C24 5.373 18.623 0 11.996 0zm0 22.396h-.002a9.92 9.92 0 01-5.06-1.378l-.363-.215-3.766.987.994-3.667-.236-.376C2.186 15.655 1.63 13.882 1.63 12c0-5.714 4.654-10.369 10.368-10.369s10.369 4.655 10.369 10.369S17.712 22.396 11.996 22.396zm5.688-7.756c-.312-.156-1.844-.912-2.126-1.02-.284-.103-.49-.156-.696.156-.206.312-.801 1.02-1.006 1.23-.205.207-.412.234-.724.078-2.025-1.01-3.486-2.227-4.321-3.812-.103-.193.109-.187.418-.804.103-.205.051-.389-.026-.545-.078-.156-.696-1.68-.954-2.316-.254-.622-.511-.537-.696-.545-.181-.008-.387-.008-.593-.008-.206 0-.543.078-.83.39-.284.312-1.082 1.066-1.082 2.607 0 1.542 1.109 3.033 1.264 3.243.156.205 2.215 3.39 5.385 4.757.756.326 1.346.52 1.808.666.862.274 1.649.234 2.272.143.696-.102 2.126-.874 2.424-1.716.3-.843.3-1.564.209-1.716-.104-.156-.39-.234-.702-.39z"/>
  </svg>
);

const getTypeConfig = (type) => {
   const config = {
      website: { icon: Globe, label: 'Website', color: '#3B82F6' },
      pdf: { icon: FileText, label: 'PDF', color: '#EF4444' },
      links: { icon: LinkIcon, label: 'Links', color: '#8B5CF6' },
      vcard: { icon: Contact2, label: 'vCard', color: '#10B981' },
      business: { icon: Briefcase, label: 'Business Card', color: '#F59E0B' },
      video: { icon: Video, label: 'Video', color: '#EC4899' },
      images: { icon: ImageIcon, label: 'Images', color: '#14B8A6' },
      facebook: { icon: FacebookIcon, label: 'Facebook', color: '#1877F2' },
      instagram: { icon: InstagramIcon, label: 'Instagram', color: '#E1306C' },
      social: { icon: Hash, label: 'Social', color: '#6366F1' },
      whatsapp: { icon: WhatsAppIcon, label: 'WhatsApp', color: '#25D366' },
      mp3: { icon: Music, label: 'MP3 Audio', color: '#F43F5E' },
      menu: { icon: Menu, label: 'Menu', color: '#EAB308' },
      apps: { icon: Smartphone, label: 'Apps', color: '#64748B' },
      coupon: { icon: Ticket, label: 'Coupon', color: '#F97316' },
      wifi: { icon: Wifi, label: 'WiFi', color: '#0EA5E9' }
   };
   return config[type] || { icon: Globe, label: 'QR Payload', color: '#64748B' };
};

// ⚡ Extracting Clock to its own component to prevent re-rendering the whole iPhone frame
const StatusBarClock = React.memo(({ isDark }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = useMemo(() => time.toLocaleTimeString([], { 
      hour: 'numeric', 
      minute: '2-digit', 
      hour12: false
  }), [time]);

  return (
    <span style={{ fontSize: '0.8rem', fontWeight: '700', letterSpacing: '-0.3px', color: isDark ? '#fff' : '#1C1C1E' }}>
      {formattedTime}
    </span>
  );
});

// ⚡ Dynamic Island as memoized component
const DynamicIsland = React.memo(({ isLive }) => (
  <div style={{
    position: 'absolute',
    top: '12px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 20,
    background: '#000',
    borderRadius: '20px',
    transition: 'all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
    width: isLive ? '140px' : '88px',
    height: isLive ? '34px' : '26px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    boxShadow: isLive
      ? '0 0 0 2px #10B98140, 0 4px 20px rgba(16,185,129,0.3)'
      : '0 2px 8px rgba(0,0,0,0.6)',
  }}>
    {isLive && (
      <div style={{
        display: 'flex', alignItems: 'center', gap: '5px',
        color: '#10B981', fontSize: '0.6rem', fontWeight: '700',
        letterSpacing: '0.08em', animation: 'di-fade 0.3s ease-out',
      }}>
        <div style={{ width: '6px', height: '6px', background: '#10B981', borderRadius: '50%', animation: 'di-pulse 1.4s ease-in-out infinite' }} />
        LIVE SYNC
      </div>
    )}
  </div>
));

const PhonePreview = React.memo(({ activeUrl, isGenerated, qrText, activeTypeId, design }) => {
  const [isDark, setIsDark] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'dark'
  );

  // Watch for theme changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const isLive = qrText && !isGenerated && qrText.length > 0;
  const typeConfig = getTypeConfig(activeTypeId || 'website');
  const IconCmp = typeConfig.icon;

  return (
    <div style={{
      position: 'relative',
      width: '260px',
      height: '530px',
      background: isDark
        ? 'linear-gradient(145deg, #404040 0%, #2a2a2a 30%, #1a1a1a 60%, #2d2d2d 100%)'
        : 'linear-gradient(145deg, #E8E8ED 0%, #D1D1D6 30%, #C7C7CC 60%, #D1D1D6 100%)',
      borderRadius: '52px',
      padding: '3px',
      border: isDark ? 'none' : '2.5px solid #1C1C1E',
      boxShadow: isDark
        ? '0 0 0 1px #555, 0 40px 80px -10px rgba(0,0,0,0.7), 0 20px 40px -5px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.4)'
        : '0 0 0 1px #A0A0A8, 0 20px 40px rgba(0,0,0,0.15), 0 8px 16px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.9)',
    }}>
      {/* Side buttons — theme-aware */}
      <div style={{ position: 'absolute', left: '-3px', top: '100px', width: '3px', height: '36px', background: isDark ? 'linear-gradient(to right, #555, #333)' : 'linear-gradient(to right, #B0B0B8, #C7C7CC)', borderRadius: '3px 0 0 3px' }} />
      <div style={{ position: 'absolute', left: '-3px', top: '150px', width: '3px', height: '60px', background: isDark ? 'linear-gradient(to right, #555, #333)' : 'linear-gradient(to right, #B0B0B8, #C7C7CC)', borderRadius: '3px 0 0 3px' }} />
      <div style={{ position: 'absolute', left: '-3px', top: '224px', width: '3px', height: '60px', background: isDark ? 'linear-gradient(to right, #555, #333)' : 'linear-gradient(to right, #B0B0B8, #C7C7CC)', borderRadius: '3px 0 0 3px' }} />
      <div style={{ position: 'absolute', right: '-3px', top: '160px', width: '3px', height: '90px', background: isDark ? 'linear-gradient(to left, #555, #333)' : 'linear-gradient(to left, #B0B0B8, #C7C7CC)', borderRadius: '0 3px 3px 0' }} />

      {/* Inner screen */}
      <div style={{
        width: '100%',
        height: '100%',
        background: isDark ? '#08080F' : '#F2F2F7',
        borderRadius: '50px',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}>

        <DynamicIsland isLive={isLive} />

        {/* Status Bar */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '16px 20px 4px',
          flexShrink: 0,
        }}>
          <StatusBarClock isDark={isDark} />
          <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
            <Signal size={13} strokeWidth={2.5} color={isDark ? '#fff' : '#1C1C1E'} />
            <Wifi size={13} strokeWidth={2.5} color={isDark ? '#fff' : '#1C1C1E'} />
            <BatteryFull size={15} strokeWidth={2.5} color={isDark ? '#fff' : '#1C1C1E'} />
          </div>
        </div>

        {/* Screen Content */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem 1.25rem 2rem',
          overflowY: 'auto',
        }}>
          {isGenerated && activeUrl ? (
            <>
              <div style={{
                background: '#fff',
                padding: '0.85rem',
                borderRadius: '18px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                marginBottom: '1rem',
              }}>
                <QRCodeDisplay text={activeUrl} design={design} hideActions={true} />
              </div>
              <h3 style={{ fontSize: '1.1rem', textAlign: 'center', color: isDark ? '#fff' : '#1C1C1E', fontWeight: '700', letterSpacing: '-0.02em', marginBottom: '4px' }}>
                {typeConfig.label}
              </h3>
              <p style={{ fontSize: '0.75rem', color: isDark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.6)', textAlign: 'center', lineHeight: '1.4' }}>
                Point your iPhone at the screen to test the live payload.
              </p>
            </>
          ) : isLive ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', width: '100%', animation: 'di-fade 0.3s ease-out' }}>
              <div style={{
                width: '100%', padding: '0.85rem',
                background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                border: `1px dashed ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)'}`,
                borderRadius: '14px',
                color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.7)',
                fontSize: '0.72rem',
                wordBreak: 'break-all',
                textAlign: 'center',
                lineHeight: '1.5',
              }}>
                {qrText}
              </div>
              <div style={{ color: '#3B82F6', fontWeight: '600', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '7px', height: '7px', background: '#3B82F6', borderRadius: '50%', animation: 'di-pulse 1s ease-in-out infinite' }} />
                Building Payload...
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', animation: 'di-fade 0.4s ease-out' }}>
              <div style={{
                width: '76px', height: '76px',
                borderRadius: '22px',
                background: `${typeConfig.color}1A`,
                border: `1px solid ${typeConfig.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: typeConfig.color,
                boxShadow: `0 8px 24px ${typeConfig.color}25`,
              }}>
                <IconCmp style={{ width: '36px', height: '36px' }} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: isDark ? '#fff' : '#1C1C1E', fontWeight: '800', fontSize: '1.05rem', marginBottom: '5px', letterSpacing: '-0.3px' }}>{typeConfig.label}</div>
                <div style={{ color: isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.35)', fontSize: '0.78rem' }}>Awaiting configuration...</div>
              </div>
            </div>
          )}
        </div>

        {/* Home bar */}
        <div style={{
          position: 'absolute', bottom: '8px', left: '50%',
          transform: 'translateX(-50%)',
          width: '120px', height: '4px',
          background: 'rgba(255,255,255,0.3)',
          borderRadius: '10px',
        }} />
      </div>

      <style>{`
        @keyframes di-fade {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes di-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
});

export default PhonePreview;
