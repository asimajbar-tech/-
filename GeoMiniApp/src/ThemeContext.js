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
      background: isDarkMode ? '#0F1912' : '#EFF8F2',
      surface: isDarkMode ? '#1F2C22' : '#FFFFFF',
      primary: isDarkMode ? '#8FCB92' : '#2E7D32',
      secondary: isDarkMode ? '#5EA26A' : '#6AA96B',
      text: isDarkMode ? '#F3FBF2' : '#13341F',
      textSecondary: isDarkMode ? '#A6B9A7' : '#4A6B52',
      border: isDarkMode ? '#33503E' : '#D9E6D4',
      cardBackground: isDarkMode ? '#17261D' : '#FFFFFF',
      headerBackground: isDarkMode ? 'rgba(15, 30, 18, 0.9)' : 'rgba(5, 30, 20, 0.25)',
      overlay: isDarkMode ? 'rgba(0, 0, 0, 0.45)' : 'rgba(5, 30, 20, 0.35)',
    },
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
