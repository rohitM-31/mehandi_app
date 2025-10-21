import React from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

const AllPosts = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['gallery'],
    queryFn: () => axios.get('http://localhost:5001/gallery').then(res => res.data)
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error loading designs.</p>;

  return (
    <div className="container mt-5">
      <h1>All Mehndi Designs</h1>
      <div className="row">
        {data.map(item => (
          <div key={item.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img src={item.imageUrl} alt={item.title} className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text">{item.data}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllPosts;
