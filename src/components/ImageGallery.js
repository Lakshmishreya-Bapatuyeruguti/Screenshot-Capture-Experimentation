import React from 'react';
import ImageCard from './ImageCard';

const ImageGallery = ({ images, onImageClick }) => {
  return (
    <div className="image-gallery">
      <div className="gallery-header">
        <h2 className="gallery-title">Image Collection</h2>
        <div className="gallery-stats">
          <span className="image-count">{images.length} images</span>
        </div>
      </div>
      
      <div className="gallery-grid">
        {images.map((image) => (
          <ImageCard
            key={image.id}
            image={image}
            onClick={() => onImageClick(image)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;