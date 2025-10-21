import React from 'react';
import galleryData from '../components/galleryImg';
import { useNavigate } from 'react-router-dom';
import './Gallery.css';

const Gallery = () => {
  const navigate = useNavigate();

  const handleSeePosts = (id) => {
    navigate(`/Posts`);
  };

  return (
    <div className="gallery-container">
      <div className="gallery-header text-center mb-4">
        <h2>Mehandi Gallery</h2>
        <p>
          Welcome to our Mehandi Gallery! Explore a variety of stunning designs ranging from traditional to modern styles.  
          Each design is carefully crafted with intricate patterns and beautiful motifs.  
          Our gallery features Bridal, Arabic, Party, and Kids Mehndi designs.  
          Perfect inspiration for your special occasions or casual events.  
          Browse through our collection and find the perfect design for you!
        </p>
      </div>

      {galleryData.map(item => (
        <div key={item.id} className="gallery-item">
          <img src={item.imageUrl} alt={item.title} className="img-fluid" />
          <div className="gallery-text">
            <h5>{item.title}</h5>
            <p>{item.data}</p>
            <button className="btn btn-primary" onClick={() => handleSeePosts(item.id)}>
              See Posts
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gallery;
