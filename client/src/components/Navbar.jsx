// src/components/Navbar.jsx
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

const Navbar = ({ setIsMenuOpen }) => {
  const { user, theme, setTheme, logout } = useAppContext();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#242124]/80 backdrop-blur-md border-b border-gray-200 dark:border-[#80609F]/30">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left section - Menu toggle and logo */}
          <div className="flex items-center gap-4">
            {/* Menu toggle for mobile */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 rounded-md lg:hidden hover:bg-gray-100 dark:hover:bg-[#57317C]/20"
            >
              <img 
                src={assets.menu_icon} 
                alt="Menu" 
                className="w-5 h-5 not-dark:invert"
              />
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img 
                src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} 
                alt="S-GPT" 
                className="w-32 sm:w-40"
              />
            </Link>
          </div>

          {/* Center section - Navigation Links */}
          <div className="hidden lg:flex lg:items-center lg:space-x-6">
            <Link 
              to="/chatbox" 
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Chat
            </Link>
           
            <Link 
              to="/community" 
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Community
            </Link>
            <Link 
              to="/credits" 
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Credits
            </Link>
            <Link 
              to="/about" 
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              About
            </Link>
          </div>

          {/* Right section - User menu and theme toggle */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#57317C]/20"
              aria-label="Toggle theme"
            >
              <img 
                src={assets.theme_icon} 
                alt="Theme" 
                className="w-5 h-5 not-dark:invert"
              />
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-[#57317C]/20"
                aria-label="User menu"
              >
                <img 
                  src={assets.user_icon} 
                  alt="User" 
                  className="w-8 h-8 rounded-full"
                />
                <span className="hidden text-sm font-medium sm:block dark:text-white">
                  {user ? user.name : 'Account'}
                </span>
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <>
                  {/* Click outside to close */}
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsDropdownOpen(false)}
                  />
                  <div className="absolute right-0 w-48 mt-2 bg-white dark:bg-[#242124] border border-gray-200 dark:border-[#80609F]/30 rounded-md shadow-lg py-1 z-50">
                    {user ? (
                      <>
                        <div className="px-4 py-2 border-b border-gray-200 dark:border-[#80609F]/30">
                          <p className="text-sm font-medium dark:text-white truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                          {user.credits !== undefined && (
                            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                              Credits: {user.credits}
                            </p>
                          )}
                        </div>
                        <Link
                          to="/profile"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#57317C]/20"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          Profile Settings
                        </Link>
                        <Link
                          to="/credits"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#57317C]/20"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          Buy Credits
                        </Link>
                        <hr className="my-1 border-gray-200 dark:border-[#80609F]/30" />
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-[#57317C]/20 transition-colors"
                        >
                          Sign Out
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/login"
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#57317C]/20"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Login / Sign Up
                      </Link>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;