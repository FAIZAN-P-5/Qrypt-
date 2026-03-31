import React, { useState } from 'react';
import QRTypeSelector from '../components/QRTypeSelector';
import QRInputForm from '../components/QRInputForm';
import MediaUploadForm from '../components/MediaUploadForm';
import PhonePreview from '../components/PhonePreview';
import QRCodeDisplay from '../components/QRCodeDisplay';
import QRStyleSettings from '../components/QRStyleSettings';
import PropTypes from 'prop-types';

const SOCIAL_LOGOS = {
  whatsapp: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjMjVEMzY2Ij48cGF0aCBkPSJNMTIuMDExIDBDNS4zNzIgMCAwIDUuMzczIDAgMTEuOTk5YzAgMi42MzIuODQ2IDUuMDY5IDIuMjg4IDcuMDdMLjcyNyAyNGw1LjA2Ni0xLjMyOGExMS45NCAxMS45NCAwIDAwNi4yMDMgMS43MjRoLjAwM2M2LjYyNCAwIDExLjk5OC01LjM3MyAxMS45OTgtMTJDMjQgNS4zNzMgMTguNjIzIDAgMTIuMDExIDB6bTAgMjIuMzk2aC0uMDAyYTkuOTIgOS45MiAwIDAxLTUuMDYtMS4zNzhsLS4zNjMtLjIxNS0zLjc2Ni45ODcuOTk0LTMuNjY3LS4yMzYtLjM3NkMyLjE4NiAxNS42NTUgMS42MyAxMy44ODIgMS42MyAxMmMwLTUuNzE0IDQuNjU0LTEwLjM2OSAxMC4zNjgtMTAuMzY5czEwLjM2OSA0LjY1NSAxMC4zNjkgMTAuMzY5UzE3LjcxMiAyMi4zOTYgMTIuMDExIDIyLjM5NnptNS42ODgtNy43NTZjLS4zMTItLjE1Ni0xLjg0NC0uOTEyLTIuMTI2LTEuMDItLjI4NC0uMTAzLS40OS0uMTU2LS42OTYuMTU2LS4yMDYuMzEyLS44MDEgMS4wMi0xLjAwNiAxLjIzLS4yMDUuMjA3LS40MTIuMjM0LS43MjQuMDc4LTIuMDI1LTEuMDEtMy40ODYtMi4yMjctNC4zMjEtMy44MTItLjEwMy0uMTkzLjEwOS0uMTg3LjQxOC0uODA0LjEwMy0uMjA1LjA1MS0uMzg5LS4wMjYtLjU0NS0uMDc4LS4xNTYtLjY5Ni0xLjY4LS45NTQtMi4zMTYtLjI1NC0uNjIyLS41MTEtLjUzNy0uNjk2LS41NDUtLjE4MS0uMDA4LS4zODctLjAwOC0uNTkzLS4wMDgtLjIwNiAwLS41NDMuMDc4LS44My4zOS0uMjg0LjMxMi0xLjA4MiAxLjA2Ni0xLjA4MiAyLjYwNyAwIDEuNTQyIDEuMTA5IDMuMDMzIDEuMjY0IDMuMjQzLjE1Ni4yMDUgMi4yMTUgMy4zOTAgNS4zODUgNC43NTcuNzU2LjMyNiAxLjM0Ni41MiAxLjgwOC42NjYuODYyLjI3NCAxLjY0OS4yMzQgMi4yNzIuMTQzLjY5Ni0uMTAyIDIuMTI2LS44NzQgMi40MjQtMS43MTYuMy0uODQzLjMtMS41NjQuMjA5LTEuNzE2LS4xMDQtLjE1Ni0uMzktLjIzNC0uNzAyLS4zOXoiLz48L3N2Zz4=',
  facebook: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjMTg3N0YyIj48cGF0aCBkPSJNMjQgMTIuMDczYzAtNi42MjctNS4zNzMtMTItMTItMTJTLTAgNS4zNzMtMCAxMi4wNzNjMCA1Ljk5IDQuMzg4IDEwLjk1NCAxMC4xMjUgMTEuODU0di04LjM4NUg3LjA3OHYtMy40NjloMy4wNDdWOS40M2MwLTMuMDA3IDEuNzkyLTQuNjY5IDQuNTMzLTQuNjY5IDEuMzEyIDAgMi42ODYuMjM1IDIuNjg2LjIzNXYyLjk1M0gxNS44M2MtMS40OTEgMC0xLjk1Ni45MjUtMS45NTYgMS44NzR2Mi4yNWgzLjMyOGwtLjUzMiAzLjQ2OWgtMi43OTZ2OC4zODVDMTkuNjEyIDIzLjAyNyAyNCAxOC4wNjIgMjQgMTIuMDczeiIvPjwvc3ZnPg==',
  instagram: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjRTQ0MDVGIj48cGF0aCBkPSJNMTIgMi4xNjNjMy4yMDQgMCAzLjU4NC4wMTIgNC44NS4wNyAzLjI1Mi4xNDggNC43NzEgMS42OTEgNC45MTkgNC45MTkuMDU4IDEuMjY1LjA2OSAxLjY0NS4wNjkgNC44NDkgMCAzLjIwNS0uMDEyIDMuNTg0LS4wNjkgNC44NDktLjE0OSAzLjIyNS0xLjY2NCA0Ljc3MS00LjkxOSA0LjkxOS0xLjI2Ni4wNTgtMS42NDQuMDctNC44NS4wNy0zLjIwNCAwLTMuNTg0LS4wMTItNC44NDktLjA3LTMuMjYtLjE0OS00Ljc3MS0xLjY5OS00LjkxOS00LjkyLS4wNTgtMS4yNjUtLjA3LTEuNjQ0LS4wNy00Ljg0OSAwLTMuMjA0LjAxMy0zLjU4My4wNy00Ljg0OS4xNDktMy4yMjcgMS42NjQtNC43NzEgNC45MTktNC45MTkgMS4yNjYtLjA1NyAxLjY0NS0uMDY5IDQuODQ5LS4wNjl6bTAtMi4xNjNjLTMuMjU5IDAtMy42NjcuMDE0LTQuOTQ3LjA3Mi00LjM1OC4yLTYuNzggMi42MTgtNi45OCA2Ljk4LS4wNTkgMS4yODEtLjA3MyAxLjY4OS0uMDczIDQuOTQ4IDAgMy4yNTkuMDE0IDMuNjY4LjA3MiA0Ljk0OC4yIDQuMzU4IDIuNjE4IDYuNzggNi45OCA2Ljk4IDEuMjgxLjA1OCAxLjY4OS4wNzIgNC45NDguMDcyIDMuMjU5IDAgMy42NjgtLjAxNCA0Ljk0OC0uMDcyIDQuMzU0LS4yIDYuNzgyLTIuNjE4IDYuOTc5LTYuOTguMDU5LTEuMjguMDczLTEuNjg5LjA3My00Ljk0OCAwLTMuMjU5LS4wMTQtMy42NjctLjA3Mi00Ljk0Ny0uMTk2LTQuMzU0LTIuNjE3LTYuNzgtNi45NzktNi45OC0xLjI4MS0uMDU5LTEuNjktLjA3My00Ljk0OS0uMDczem0wIDUuODM4Yy0zLjQwMyAwLTYuMTYyIDIuNzU5LTYuMTYyIDYuMTYycyAyLjc1OSA2LjE2MyA2LjE2MiA2LjE2MyA2LjE2Mi0yLjc1OSA2LjE2Mi02LjE2M2MwLTMuNDAzLTIuNzU5LTYuMTYyLTYuMTYyLTYuMTYyem0wIDEwLjE2MmMtMi4yMDkgMC00LTEuNzktNC00czEuNzkxLTQgNC00IDQgMS43OTEgNCA0YzAgMi4yMS0xLjc5MSA0LTQgNHptNi40MDYtMTEuODQ1Yy0uNzk2IDAtMS40NDEuNjQ1LTEuNDQxIDEuNDRzLjY0NSAxLjQ0IDEuNDQxIDEuNDRjLjc5NSAwIDEuNDM5LS42NDUgMS40MzktMS40NHMtLjY0NC0xLjQ0LTEuNDM5LTEuNDR6Ii8+PC9zdmc+',
  wifi: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="26" fill="#E0F2FE"/><g transform="translate(60,65)" fill="none" stroke="#0EA5E9" stroke-width="5" stroke-linecap="round"><circle cx="0" cy="18" r="4" fill="#0EA5E9" stroke="none"/><path d="M-14,8 a20,20 0 0,1 28,0"/><path d="M-28,-2 a40,40 0 0,1 56,0"/><path d="M-42,-12 a60,60 0 0,1 84,0"/></g></svg>')
};

function Home({ onGenerate }) {
  const [activeTypeId, setActiveTypeId] = useState('website');
  const [activeCategory, setActiveCategory] = useState('text');
  const [qrText, setQrText] = useState("");
  const [activeResult, setActiveResult] = useState("");
  const [qrDesign, setQrDesign] = useState({
    fgColor: '#000000',
    bgColor: '#FFFFFF',
    logo: null,
    level: 'H'
  });

  const handleSelectType = (id, cat) => {
    setActiveTypeId(id);
    setActiveCategory(cat);
    setQrText("");
    setActiveResult(""); // Clear the generated result when switching types

    // Auto-apply social logos if available
    if (SOCIAL_LOGOS[id]) {
      setQrDesign(prev => ({ ...prev, logo: SOCIAL_LOGOS[id] }));
    } else if (Object.values(SOCIAL_LOGOS).includes(qrDesign.logo)) {
      // Clear only if the current logo was one of our auto-injected social logos
      setQrDesign(prev => ({ ...prev, logo: null }));
    }
  };

  const handleGenerate = (resultUrl) => {
    setActiveResult(resultUrl);
    onGenerate(resultUrl);
  };

  const handleClear = () => {
    setQrText("");
    setActiveResult("");
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="page-title">Generator Wizard</h1>
        <p className="page-subtitle">Configure, design, and deploy dynamic QR codes instantaneously.</p>
      </header>

      <div className="card wizard-card">
        {/* Horizontal Pill Selector */}
        <div className="wizard-section border-bottom">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div className="section-label" style={{ margin: 0 }}>Select QR Code Type</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Move side to view other options <span style={{ fontSize: '1rem' }}>→</span>
            </div>
          </div>
          <QRTypeSelector activeId={activeTypeId} onSelect={handleSelectType} />
        </div>

        <div className="wizard-columns">
          {/* Content Input (Left side of card) */}
          <div className="wizard-input-col">
            <div className="section-label">Configure Content</div>
            <div className="input-wrap">
              {activeCategory === 'text' ? (
                <QRInputForm activeTypeId={activeTypeId} qrText={qrText} setQrText={setQrText} onGenerate={handleGenerate} onClear={handleClear} />
              ) : (
                <MediaUploadForm activeTypeId={activeTypeId} onGenerate={handleGenerate} onClear={handleClear} />
              )}
            </div>

            {activeResult && (
               <div className="success-export-box" style={{ 
                 animation: 'slideIn 0.3s ease-out', 
                 marginTop: '2.5rem', 
                 padding: '2rem', 
                 background: 'rgba(255,255,255,0.02)', 
                 borderRadius: '24px',
                 border: '1px solid var(--border-color)'
               }}>
                  <div className="section-label" style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>DESIGN & BRANDING</div>
                  <QRStyleSettings 
                    design={qrDesign} 
                    onUpdate={(newVals) => setQrDesign(prev => ({ ...prev, ...newVals }))} 
                  />

                  <div className="section-label" style={{ marginTop: '3rem', marginBottom: '1.5rem', color: 'var(--accent)' }}>EXPORT & DOWNLOAD</div>
                  <QRCodeDisplay text={activeResult} design={qrDesign} />
               </div>
            )}
          </div>

          {/* Phone Preview (Right side of card) */}
          <div className="wizard-preview-col">
             <div className="preview-container">
               <PhonePreview activeUrl={activeResult} isGenerated={!!activeResult} qrText={qrText} activeTypeId={activeTypeId} design={qrDesign} />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
