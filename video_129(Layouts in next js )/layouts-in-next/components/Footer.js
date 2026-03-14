import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto flex flex-col items-center justify-between px-4">
        <div className="text-center mb-4">
          <h4 className="text-lg font-bold">MyWebsite</h4>
          <p className="text-sm">&copy; {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
        </div>
        <div className="flex space-x-4">
          <a href="/privacy" className="hover:text-gray-400">Privacy Policy</a>
          <a href="/terms" className="hover:text-gray-400">Terms of Service</a>
          <a href="/contact" className="hover:text-gray-400">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
