import React, { useEffect } from 'react';
import { X, Download, Calendar, Tag, User } from 'lucide-react';
import { useScreenshotRestriction } from '../customHooks/ScreenshotRestriction';

const ImageModal = ({ image, onClose }) => {
  const { possibleScreenshot } = useScreenshotRestriction();
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleDownload = async () => {
    try {
      const response = await fetch(image.fullSize);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${image.title.replace(/\s+/g, '_')}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback: open image in new tab
      window.open(image.fullSize, '_blank');
    }
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={"modal-backdrop"} onClick={handleBackdropClick}>
      <div className={"modal-container"}>
        <div className="modal-header">
          <h2 className="modal-title">{image.title}</h2>
          <div className="modal-actions">
            {/* <button 
              className="modal-action-btn download-btn" 
              onClick={handleDownload}
              title="Download Image"
            >
              <Download size={20} />
              Download ♕
            </button> */}
            <button 
              className="modal-action-btn close-btn" 
              onClick={onClose}
              title="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="modal-content">
          <div className={`modal-image-container blur-container ${possibleScreenshot ? 'blurred' : ''}`}>
            <img 
              src={image.fullSize} 
              alt={image.title}
              className="modal-image"
            />
          </div>

          <div className="modal-details">
            <div className="detail-section">
              <h3>Description</h3>
              <p>{image.description}</p>
            </div>

            <div className="detail-section">
              <h3>Details</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <Calendar size={16} />
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">
                    {new Date(image.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>

                <div className="detail-item">
                  <Tag size={16} />
                  <span className="detail-label">Category:</span>
                  <span className="detail-value">{image.category}</span>
                </div>

                <div className="detail-item">
                  <User size={16} />
                  <span className="detail-label">Photographer:</span>
                  <span className="detail-value">{image.photographer}</span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3>Tags</h3>
              <div className="tags-container">
                {image.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;