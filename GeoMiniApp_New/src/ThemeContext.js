import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme !== null) {
        setIsDarkMode(JSON.parse(savedTheme));
      }
    } catch (e) {
      console.warn('Load theme error', e);
    }
  };

  const toggleTheme = async () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    await AsyncStorage.setItem('theme', JSON.stringify(newTheme));
  };

  const theme = {
    isDarkMode,
    colors: {
      background: isDarkMode ? '#121212' : '#EFF8EE',
      surface: isDarkMode ? '#1E1E1E' : '#FFFFFF',
      primary: isDarkMode ? '#4CAF50' : '#2E7D32',
      secondary: isDarkMode ? '#81C784' : '#4CAF50',
      text: isDarkMode ? '#FFFFFF' : '#2E7D32',
      textSecondary: isDarkMode ? '#B0B0B0' : '#4B7751',
      border: isDarkMode ? '#333333' : '#C8E6C9',
      cardBackground: isDarkMode ? '#2A2A2A' : '#FFFFFF',
      headerBackground: isDarkMode ? '#1A1A1A' : 'rgba(5, 30, 20, 0.45)',
      overlay: isDarkMode ? 'rgba(0, 0, 0, 0.7)' : 'rgba(5, 30, 20, 0.45)',
    },
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};