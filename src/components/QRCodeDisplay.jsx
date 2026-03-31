import React, { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Share2, Check } from 'lucide-react';

const QRCodeDisplay = ({ text, design = {}, hideActions = false }) => {
  const { fgColor = '#000000', bgColor = '#FFFFFF', logo = null, level = 'H' } = design;
  const svgRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    const svgNode = svgRef.current;
    if (!svgNode) return;

    const svgData = new XMLSerializer().serializeToString(svgNode);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    const size = 300; 
    const padding = 22;
    canvas.width = size;
    canvas.height = size;
    
    img.onload = () => {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, padding, padding, 256, 256);
      
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = "QR_Code.png";
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Shared QR Code',
          text: `Check out this data: ${text}`
        });
      } catch (err) {
        fallbackCopy();
      }
    } else {
      fallbackCopy();
    }
  };

  const fallbackCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  console.log("Rendering QR with Level:", level, design);

  // Ensure documents from tmpfiles.org are always direct downloads for scanners
  const scannableText = text.startsWith('https://tmpfiles.org/') && !text.includes('/dl/')
    ? text.replace('tmpfiles.org/', 'tmpfiles.org/dl/')
    : text;

  return (
    <section className="output-section">
      <div className="qr-wrapper" style={hideActions ? { padding: '0', boxShadow: 'none', border: 'none', margin: '0' } : {}}>
        <QRCodeSVG 
          key={`${scannableText}-${level}-${logo ? 'with-logo' : 'no-logo'}`}
          value={scannableText} 
          size={hideActions ? 180 : 256} 
          bgColor={bgColor}
          fgColor={fgColor}
          level={level}
          includeMargin={true}
          imageSettings={logo ? {
            src: logo,
            x: undefined,
            y: undefined,
            height: 48,
            width: 48,
            excavate: true,
          } : undefined}
          ref={svgRef}
        />
      </div>
      {!hideActions && (
        <div className="actions">
          <button className="btn secondary" onClick={handleDownload} title="Download standard PNG">
            <Download size={18} />
            Download
          </button>
          <button className="btn secondary" onClick={handleShare}>
            {copied ? <Check size={18} /> : <Share2 size={18} />}
            {copied ? "Copied!" : "Share"}
          </button>
        </div>
      )}
    </section>
  );
};

QRCodeDisplay.propTypes = {
  text: PropTypes.string.isRequired,
  hideActions: PropTypes.bool,
  design: PropTypes.object
};

export default QRCodeDisplay;
