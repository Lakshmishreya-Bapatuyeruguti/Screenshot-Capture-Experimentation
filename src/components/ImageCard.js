import React from 'react';
import { Calendar, Tag } from 'lucide-react';

const ImageCard = ({ image, onClick }) => {
  return (
    <div className="image-card" onClick={onClick}>
      <div className="image-card-media">
        <img 
          src={image.thumbnail} 
          alt={image.title}
          className="image-card-img"
          loading="lazy"
        />
        <div className="image-card-overlay">
          <span className="view-details">View Details</span>
        </div>
      </div>
      
      <div className="image-card-content">
        <h3 className="image-card-title">{image.title}</h3>
        <p className="image-card-description">{image.description}</p>
        
        <div className="image-card-meta">
          <div className="meta-item">
            <Calendar size={14} />
            <span>{new Date(image.date).toLocaleDateString()}</span>
          </div>
          <div className="meta-item">
            <Tag size={14} />
            <span>{image.category}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;