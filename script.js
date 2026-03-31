document.addEventListener('DOMContentLoaded', () => {
    const qrInput = document.getElementById('qr-input');
    const generateBtn = document.getElementById('generate-btn');
    const clearBtn = document.getElementById('clear-btn');
    const outputSection = document.getElementById('output-section');
    const qrcodeContainer = document.getElementById('qrcode');
    const downloadBtn = document.getElementById('download-btn');
    const shareBtn = document.getElementById('share-btn');

    let qrCode = null;

    // Toggle clear button visibility
    qrInput.addEventListener('input', () => {
        if (qrInput.value.length > 0) {
            clearBtn.classList.remove('hidden');
        } else {
            clearBtn.classList.add('hidden');
            // Hide output when input is cleared
            outputSection.classList.add('hidden');
        }
    });

    // Clear input
    clearBtn.addEventListener('click', () => {
        qrInput.value = '';
        qrInput.focus();
        clearBtn.classList.add('hidden');
        outputSection.classList.add('hidden');
    });

    // Generate on enter
    qrInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateQR();
        }
    });

    generateBtn.addEventListener('click', generateQR);

    function generateQR() {
        const text = qrInput.value.trim();
        if (!text) {
            qrInput.classList.add('shake');
            setTimeout(() => qrInput.classList.remove('shake'), 500);
            return;
        }

        // Show output section with smooth expand
        outputSection.classList.remove('hidden');

        // Clear previous
        qrcodeContainer.innerHTML = '';

        // Add a slight delay for the CSS transition to play before rendering heavy Canvas
        setTimeout(() => {
            // Dark elegant color for the QR code
            qrCode = new QRCode(qrcodeContainer, {
                text: text,
                width: 256,
                height: 256,
                colorDark: "#0f172a", // Match a solid dark color
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
        }, 150);
    }

    // Download functionality
    downloadBtn.addEventListener('click', () => {
        const canvas = qrcodeContainer.querySelector('canvas');
        if (!canvas) return;
        
        // Convert canvas context to base64
        const imageUrl = canvas.toDataURL("image/png");
        
        // Create an anchor and trigger download
        const downloadLink = document.createElement("a");
        downloadLink.href = imageUrl;
        downloadLink.download = "QR_Code.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    });

    // Share functionality
    shareBtn.addEventListener('click', async () => {
        const canvas = qrcodeContainer.querySelector('canvas');
        if (!canvas) return;

        try {
            // Try Web Share API with image
            canvas.toBlob(async (blob) => {
                const file = new File([blob], 'QR_Code.png', { type: 'image/png' });
                
                if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                    await navigator.share({
                        title: 'Shared QR Code',
                        text: 'Check out this QR code I generated!',
                        files: [file]
                    });
                } else if (navigator.share) {
                    // Fallback to sharing the text/URL directly if sharing files is unsupported
                    await navigator.share({
                        title: 'Generated QR Code Content',
                        text: qrInput.value
                    });
                } else {
                    // Fallback to copying to clipboard
                    copyToClipboard(qrInput.value);
                }
            }, 'image/png');
        } catch (error) {
            console.error('Error sharing:', error);
            // Fallback
            copyToClipboard(qrInput.value);
        }
    });

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            // Temporarily change button text
            const originalHTML = shareBtn.innerHTML;
            shareBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"></path></svg> Copied!`;
            setTimeout(() => {
                shareBtn.innerHTML = originalHTML;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy', err);
        });
    }
});
