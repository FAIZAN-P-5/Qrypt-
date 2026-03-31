import React from 'react';
import { 
  Globe, FileText, Link as LinkIcon, Contact2, Briefcase, 
  Video, Image as ImageIcon, Users, Camera, Hash, 
  MessageCircle, Music, Menu, Smartphone, Ticket, Wifi,
  ChevronLeft, ChevronRight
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

const types = [
  { id: 'website', title: 'Website', icon: Globe, cat: 'text' },
  { id: 'pdf', title: 'PDF', icon: FileText, cat: 'file' },
  { id: 'links', title: 'Links', icon: LinkIcon, cat: 'text' },
  { id: 'vcard', title: 'vCard', icon: Contact2, cat: 'file' },
  { id: 'business', title: 'Business', icon: Briefcase, cat: 'file' },
  { id: 'video', title: 'Video', icon: Video, cat: 'file' },
  { id: 'images', title: 'Images', icon: ImageIcon, cat: 'file' },
  { id: 'facebook', title: 'Facebook', icon: FacebookIcon, cat: 'text' },
  { id: 'instagram', title: 'Instagram', icon: InstagramIcon, cat: 'text' },
  { id: 'social', title: 'Social', icon: Hash, cat: 'text' },
  { id: 'whatsapp', title: 'WhatsApp', icon: WhatsAppIcon, cat: 'text' },
  { id: 'mp3', title: 'MP3', icon: Music, cat: 'file' },
  { id: 'menu', title: 'Menu', icon: Menu, cat: 'file' },
  { id: 'apps', title: 'Apps', icon: Smartphone, cat: 'text' },
  { id: 'coupon', title: 'Coupon', icon: Ticket, cat: 'text' },
  { id: 'wifi', title: 'WiFi', icon: Wifi, cat: 'text' },
];

function QRTypeSelector({ activeId, onSelect }) {
  const scrollRef = React.useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' });
    }
  };

  return (
    <div className="type-selector-wrapper" style={{ position: 'relative' }}>
      <button
        className="scroll-arrow scroll-arrow-left"
        onClick={() => scroll(-1)}
        aria-label="Scroll left"
      >
        <ChevronLeft size={18} />
      </button>
      <div className="type-selector-scroll" ref={scrollRef}>
        {types.map((t) => {
          const Icon = t.icon;
          const isActive = activeId === t.id;
          return (
            <button 
              key={t.id} 
              className={`pill-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(t.id, t.cat)}
            >
              <Icon size={16} strokeWidth={isActive ? 2 : 1.5} />
              <span>{t.title}</span>
            </button>
          );
        })}
      </div>
      <button
        className="scroll-arrow scroll-arrow-right"
        onClick={() => scroll(1)}
        aria-label="Scroll right"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

export default QRTypeSelector;
