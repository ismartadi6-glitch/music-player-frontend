/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check localStorage for saved preference
    const savedTheme = localStorage.getItem('spotify-theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Default to dark mode (Spotify style)
    return true;
  });

  // Update localStorage and document class when theme changes
  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('spotify-theme', theme);

    // Update document root class for global CSS transitions
    if (isDarkMode) {
      document.documentElement.classList.remove('light-mode');
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
      document.documentElement.classList.add('light-mode');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Theme colors - Spotify style for dark mode, professional for light mode
  const theme = {
    isDarkMode,
    toggleTheme,
    colors: isDarkMode ? {
      // Dark Mode - Spotify Style
      primary: '#1DB954', // Spotify green
      primaryHover: '#1ed760',
      primaryLight: '#30de64',
      secondary: '#191414', // Spotify black
      background: '#121212',
      surface: '#181818',
      surfaceHover: '#282828',
      border: '#282828',
      text: '#FFFFFF',
      textSecondary: '#B3B3B3',
      textTertiary: '#7F7F7F',
      error: '#E22134',
      success: '#1DB954',
      warning: '#FDB533',
      info: '#0084FF',
    } : {
      // Light Mode - Professional
      primary: '#1DB954', // Keep Spotify green
      primaryHover: '#1ed760',
      primaryLight: '#30de64',
      secondary: '#F0F0F0',
      background: '#FFFFFF',
      surface: '#F5F5F5',
      surfaceHover: '#EBEBEB',
      border: '#E0E0E0',
      text: '#191414',
      textSecondary: '#666666',
      textTertiary: '#999999',
      error: '#E22134',
      success: '#1DB954',
      warning: '#FDB533',
      info: '#0084FF',
    },
    classes: isDarkMode ? {
      bg: {
        primary: 'bg-black',
        secondary: 'bg-gray-900',
        tertiary: 'bg-gray-800',
        quaternary: 'bg-gray-700',
        hover: 'hover:bg-gray-800',
      },
      text: {
        primary: 'text-white',
        secondary: 'text-gray-300',
        tertiary: 'text-gray-400',
        muted: 'text-gray-500',
      },
      border: {
        default: 'border-gray-700',
        light: 'border-gray-800',
      },
      button: {
        primary: 'bg-green-500 hover:bg-green-600 text-black',
        secondary: 'bg-gray-700 hover:bg-gray-600 text-white',
        danger: 'bg-red-600 hover:bg-red-700 text-white',
        ghost: 'bg-transparent hover:bg-gray-800 text-white',
      },
    } : {
      bg: {
        primary: 'bg-white',
        secondary: 'bg-gray-50',
        tertiary: 'bg-gray-100',
        quaternary: 'bg-gray-200',
        hover: 'hover:bg-gray-50',
      },
      text: {
        primary: 'text-gray-900',
        secondary: 'text-gray-700',
        tertiary: 'text-gray-600',
        muted: 'text-gray-500',
      },
      border: {
        default: 'border-gray-300',
        light: 'border-gray-200',
      },
      button: {
        primary: 'bg-green-500 hover:bg-green-600 text-white',
        secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900',
        danger: 'bg-red-600 hover:bg-red-700 text-white',
        ghost: 'bg-transparent hover:bg-gray-100 text-gray-900',
      },
    },
  };

  const value = {
    isDarkMode,
    toggleTheme,
    theme,
    colors: theme.colors,
    classes: theme.classes,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default ThemeContext;
