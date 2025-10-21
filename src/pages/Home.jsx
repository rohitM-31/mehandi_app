import React from 'react';
import homeData from '../data/HomeData';


function Home() {
  return (
    <div className="container mt-5">
  
      <div className="text-center mb-5">
        <h1 className="display-4">{homeData.title}</h1>
        <h4 className="text-muted">{homeData.subtitle}</h4>
      </div>

      <div className="mb-5">
        {homeData.description.map((line, index) => (
          <p key={index} className="lead">{line}</p>
        ))}
      </div>

    
      <div className="mb-5">
        <h2 className="mb-3">Our Services</h2>
        <div className="row">
          {homeData.services.map((service, index) => (
            <div key={index} className="col-md-3 col-sm-6 mb-3">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h5 className="card-title">{service}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    
      <div className="mb-5">
        <h2>Contact Us</h2>
        <p>Email: <a href={`mailto:${homeData.contact.email}`}>{homeData.contact.email}</a></p>
        <p>Phone: <a href={`tel:${homeData.contact.phone}`}>{homeData.contact.phone}</a></p>
      </div>
    </div>
  );
}

export default Home;
