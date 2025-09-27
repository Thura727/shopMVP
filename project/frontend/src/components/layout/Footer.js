'use client';

import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  // Shop owner information - replace with dynamic data from your app state/API
  const shopOwner = {
    id: 'shop123', // Replace with dynamic shop ID
    name: 'John Doe',
    email: 'owner@shopmvp.com',
    phone: '+1 (555) 123-4567',
    address: '123 Shop Street, City, State 12345',
    avatar: '/images/shop-owner.jpg', // Path to shop owner's image
    rating: 4.8,
    shopName: 'Premium Shop'
  };
  
  return (
    <footer className="bg-gray-300  ">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-blue-500 pl-3">About ShopMVP:</h3>
            <p className="text-black text-sm">
              Your one-stop shop for all your needs. Quality products, fast delivery, and excellent customer service.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-blue-500 pl-3">Quick Links:</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-black hover:  text-sm flex items-center">
                <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span> Home
              </Link></li>
              <li><Link href="/products" className="text-black hover:  text-sm flex items-center">
                <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span> Products
              </Link></li>
              <li><Link href="/shops" className="text-black hover:  text-sm flex items-center">
                <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span> Shops
              </Link></li>
              <li><Link href="/about" className="text-black hover:  text-sm flex items-center">
                <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span> About Us
              </Link></li>
            </ul>
          </div>
          
          {/* Shop Owner Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-blue-500 pl-3">Shop Owner:</h3>
            <div className="flex items-start space-x-3 mb-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
                  {shopOwner.avatar ? (
                    <img 
                      src={shopOwner.avatar} 
                      alt={shopOwner.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xl font-medium  ">
                      {shopOwner.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </span>
                  )}
                </div>
              </div>
              <div>
                <h4 className="font-medium  ">{shopOwner.name}</h4>
                <p className="text-sm text-black">Owner, {shopOwner.shopName}</p>
                <div className="flex items-center mt-1">
                  <span className="text-yellow-400 text-sm">★ {shopOwner.rating}</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Link 
                href={`/shops/${shopOwner.id}/contact`} 
                className="inline-block text-sm bg-blue-600 hover:bg-blue-700   px-3 py-2 rounded-md transition-colors"
              >
                Contact {shopOwner.name.split(' ')[0]}
              </Link>
              <div className="text-black text-sm flex items-start mt-3">
                <FaMapMarkerAlt className="mt-1 mr-2 text-blue-400 flex-shrink-0" />
                <span>{shopOwner.address}</span>
              </div>
              <div className="text-black text-sm flex items-center">
                <FaPhone className="mr-2 text-blue-400 flex-shrink-0" />
                <a href={`tel:${shopOwner.phone.replace(/[^\d+]/g, '')}`} className="hover: ">
                  {shopOwner.phone}
                </a>
              </div>
              <div className="text-black text-sm flex items-center">
                <FaEnvelope className="mr-2 text-blue-400 flex-shrink-0" />
                <a href={`mailto:${shopOwner.email}`} className="hover:  truncate">
                  {shopOwner.email}
                </a>
              </div>
            </div>
          </div>
          
          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-blue-500 pl-3">Follow Us:</h3>
            <div className="grid grid-cols-2 gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" 
                 className="text-black hover:  transition-colors duration-200 flex items-center text-sm">
                <FaFacebook className="w-5 h-5 mr-2 text-blue-400" />
                Facebook
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                 className="text-black hover:  transition-colors duration-200 flex items-center text-sm">
                <FaInstagram className="w-5 h-5 mr-2 text-pink-400" />
                Instagram
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                 className="text-black hover:  transition-colors duration-200 flex items-center text-sm">
                <FaTwitter className="w-5 h-5 mr-2 text-blue-400" />
                Twitter
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="text-black hover:  transition-colors duration-200 flex items-center text-sm">
                <FaLinkedin className="w-5 h-5 mr-2 text-blue-600" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} ShopMVP. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;