import React from 'react';
import aboutData from '../data/AboutData';
import img1 from '../assets/aboutImg.jpg';

function About() {
  return (
    <div className="container mt-5">
    
      <div className="text-center mb-5">
        <h1 className="display-4">{aboutData.title}</h1>
        <h4 className="text-muted">{aboutData.subtitle}</h4>
      </div>

      <div className="row mb-5">
      
        <div className="col-md-6">
          {aboutData.description.map((line, index) => (
            <p key={index} className="lead">{line}</p>
          ))}

          <h5>Our Mission</h5>
          <p>{aboutData.mission}</p>

          <h5>Our Vision</h5>
          <p>{aboutData.vision}</p>
        </div>

  
        <div className="col-md-6 text-end">
          <img src={img1} alt="About" className="img-fluid rounded" />
        </div>
      </div>

      <div className="mb-5">
        <h2>Contact Us</h2>
        <p>Email: <a href={`mailto:${aboutData.contact.email}`}>{aboutData.contact.email}</a></p>
        <p>Phone: <a href={`tel:${aboutData.contact.phone}`}>{aboutData.contact.phone}</a></p>
      </div>
    </div>
  );
}

export default About;
