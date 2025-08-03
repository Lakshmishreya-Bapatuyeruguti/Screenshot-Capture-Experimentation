import React, { useState} from 'react';
import ImageGallery from './components/ImageGallery';
import ImageModal from './components/ImageModal';
import './App.css';
import { sampleImages } from './sample_image_data';
import { useScreenshotRestriction } from './customHooks/ScreenshotRestriction';


const App = () => {
  const { possibleScreenshot } = useScreenshotRestriction();
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">Image Gallery</h1>
          <p className="app-subtitle">Image collection and management</p>
        </div>
      </header>

      <main className="app-main">
      <div className={`container blur-container ${possibleScreenshot ? 'blurred' : ''}`}>
    
          <ImageGallery 
            images={sampleImages} 
            onImageClick={handleImageClick} 
          />
        </div>
      </main>

      {isModalOpen && selectedImage && (
        <ImageModal 
          image={selectedImage} 
          onClose={handleCloseModal} 
        />
      )}
    </div>
  );
};

export default App;