import React from 'react';
import { QrCode } from 'lucide-react';

function Header() {
  return (
    <header className="header">
      <div className="logo-icon">
        <QrCode size={28} />
      </div>
      <h1>Generate QR</h1>
      <p>Transform anything into a shareable code instantly.</p>
    </header>
  );
}

export default Header;
