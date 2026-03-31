import React, { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { UploadCloud, CheckCircle, Loader2, Download, ExternalLink, RotateCcw } from 'lucide-react';

function MediaUploadForm({ activeTypeId, onGenerate, onClear }) {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const [successLink, setSuccessLink] = useState('');
  const fileInputRef = useRef(null);

  const getAcceptType = () => {
    if (activeTypeId === 'pdf') return 'application/pdf';
    if (activeTypeId === 'images') return 'image/*,.jpg,.jpeg,.png,.gif,.webp,.svg';
    if (activeTypeId === 'video') return 'video/*';
    if (activeTypeId === 'vcard') return '.vcf,text/vcard,text/csv,text/plain,.nfc';
    if (activeTypeId === 'mp3') return 'audio/mpeg,audio/mp3,.mp3';
    if (activeTypeId === 'menu') return 'application/pdf,image/*';
    if (activeTypeId === 'business') return 'application/pdf,image/*,.vcf';
    return 'image/*,video/*,audio/*,application/pdf';
  };

  const getLabel = () => {
    if (activeTypeId === 'pdf') return 'Supports PDF exclusively (Max 20MB)';
    if (activeTypeId === 'images') return 'Supports JPG, PNG, GIF, SVG, WEBP (Max 20MB)';
    if (activeTypeId === 'video') return 'Supports Video files (Max 20MB)';
    if (activeTypeId === 'vcard') return 'Supports vCard (.vcf) & NFC Datasets';
    if (activeTypeId === 'mp3') return 'Supports Audio/MP3 Files (Max 20MB)';
    if (activeTypeId === 'menu') return 'Supports Menu PDF or Images (Max 20MB)';
    if (activeTypeId === 'business') return 'Supports Digital Business Cards (PDF, Image, vCard)';
    return 'Supports Image, Video, Audio & PDF (Max 20MB)';
  };

  const handleDownloadFile = () => {
    if (!successLink) return;
    const downloadUrl = successLink.includes('/dl/') 
      ? successLink 
      : successLink.replace('tmpfiles.org/', 'tmpfiles.org/dl/');
    
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.setAttribute('download', file?.name || 'document');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      if (selected.size > 20 * 1024 * 1024) { // 20MB limit
        setError("File size must be less than 20MB");
        setFile(null);
        return;
      }
      setFile(selected);
      setError('');
      setSuccessLink('');
      onClear();
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('https://tmpfiles.org/api/v1/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      // Give them the direct download URL for better scannability
      if (data.status === 'success') {
        const publicUrl = data.data.url;
        const directUrl = publicUrl.replace('tmpfiles.org/', 'tmpfiles.org/dl/');
        setSuccessLink(directUrl);
        // We pass the direct download URL to the QR generator
        onGenerate(directUrl);
      } else {
        throw new Error('Upload failed by server');
      }
    } catch (err) {
      setError("Failed to upload file. Please try a different file or check your connection.");
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancelClick = () => {
      setFile(null);
      setSuccessLink('');
      setError('');
      onClear();
  };

  return (
    <section className="input-section">
      <form onSubmit={handleUpload} className="upload-form">
        <input 
          type="file" 
          accept={getAcceptType()} 
          onChange={handleFileChange}
          ref={fileInputRef}
          style={{ display: 'none' }}
        />
        
        <div 
          className={`upload-dropzone ${file ? 'has-file' : ''}`}
          onClick={() => { if (!successLink) fileInputRef.current?.click(); }}
          style={{ cursor: successLink ? 'default' : 'pointer' }}
        >
          {!file ? (
            <div className="dropzone-content">
              <UploadCloud size={32} className="dropzone-icon" />
              <h3 style={{ margin: '0.5rem 0' }}>Click to select a file</h3>
              <p>{getLabel()}</p>
            </div>
          ) : (
             <div className="dropzone-file-info">
               <CheckCircle size={28} className="file-ready-icon" style={{ marginBottom: '0.5rem', color: '#10B981' }} />
               <p className="file-name" style={{ fontWeight: 600, color: '#0F172A' }}>{file.name}</p>
               <span className="file-size" style={{ fontSize: '0.85rem', color: '#64748B' }}>
                   {(file.size / (1024 * 1024)).toFixed(2)} MB
               </span>
             </div>
          )}
        </div>

        {error && <p className="error-text" style={{ color: '#EF4444', fontSize: '0.85rem', marginTop: '0.5rem' }}>{error}</p>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%', marginTop: '1.5rem' }}>
            {!successLink && (
              <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
                  {file && (
                      <button type="button" className="btn secondary" onClick={handleCancelClick} disabled={isUploading}>
                          Cancel
                      </button>
                  )}
                  <button 
                    type="submit" 
                    className="btn primary" 
                    style={{ flex: 1 }}
                    disabled={!file || isUploading}
                  >
                    {isUploading ? (
                      <><Loader2 size={18} className="spin" /> Uploading to Secure Server...</>
                    ) : (
                      <>Upload & Generate QR</>
                    )}
                  </button>
              </div>
            )}
            
            {/* Success State Post-Upload Action Panel */}
            {successLink && (
               <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
                  <a href={successLink} target="_blank" rel="noreferrer" className="btn primary" style={{ flex: 1, textDecoration: 'none', justifyContent: 'center' }}>
                      <ExternalLink size={16} /> Preview Online
                  </a>
                  <button 
                    type="button" 
                    onClick={handleDownloadFile} 
                    className="btn secondary" 
                    style={{ flex: 1, textDecoration: 'none', justifyContent: 'center' }}
                  >
                      <Download size={16} /> Direct Download
                  </button>
                  <button 
                     type="button" 
                     className="btn" 
                     onClick={handleCancelClick} 
                     style={{ border: '1px solid #E2E8F0', background: '#F8FAFC', color: '#64748B' }}
                     aria-label="Upload New File"
                     title="Upload New File"
                  >
                      <RotateCcw size={16} />
                  </button>
               </div>
            )}
        </div>
      </form>
    </section>
  );
}

MediaUploadForm.propTypes = {
  activeTypeId: PropTypes.string.isRequired,
  onGenerate: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
};

export default MediaUploadForm;
