import React, { useState } from 'react';
import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const Posts = () => {
  const [title, setTitle] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [data, setData] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (formData) => axios.post('http://localhost:5001/gallery', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
    onSuccess: () => {
      queryClient.invalidateQueries(['gallery']);
      setTitle('');
      setImageFile(null);
      setData('');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('data', data);
    formData.append('image', imageFile);

    mutation.mutate(formData);
  };

  return (
    <div className="container mt-5">
      <h1>Add New Mehndi Design</h1>

      {mutation.isError && <div className="alert alert-danger">Error adding post</div>}
      {mutation.isSuccess && <div className="alert alert-success">Post added successfully!</div>}

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter Title" value={title} onChange={e => setTitle(e.target.value)} className="form-control mb-3" required />
        <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="form-control mb-3" required />
        <textarea placeholder="Enter Data" value={data} onChange={e => setData(e.target.value)} className="form-control mb-3" rows="5" required />
        <button type="submit" className="btn btn-primary">Add Post</button>
      </form>
    </div>
  );
};

export default Posts;
