import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import Navbar from './pages/Navbar';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Footer from './pages/Footer';
import Posts from './pages/Posts';
import AllPosts from './pages/AllPosts';

function App() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
    <Router>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/home" element={<Home />} />
           <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
           <Route path="/posts" element={<Posts />} />
            <Route path="/getAll" element={<AllPosts />} />
       
        </Routes>
      </div>
      <Footer/>
    </Router>
    </QueryClientProvider>
  );
}

export default App;
