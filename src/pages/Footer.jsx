import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center flex-wrap">


          <div>
            <p className="mb-1">&copy; {new Date().getFullYear()} Mehandi Studio. All Rights Reserved.</p>

            <p className="mb-0">
              Follow us on{' '}
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="text-white mx-2">
                Facebook
              </a> |{' '}
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="text-white mx-2">
                Instagram
              </a> |{' '}
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="text-white mx-2">
                Youtube
              </a>
            </p>
          </div>

          <div className="text-end">
            <h5>Need Help? Contact Us anytime!</h5>
            <p>Email: <strong>support@mehandi.com</strong></p>
            <p>Phone: <strong>+91 xxxxx xxxxx</strong></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
