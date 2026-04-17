import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TRANSLATIONS } from '../translations';
import { Logo } from './Logo';

export const CustomHeader = ({ navigation, currentUser, language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;

  return (
    <View style={styles.container}>      
      {/* Top Left: Logo */}
      <View style={styles.topLeft}>
        <Logo size="small" includeText={true} />
      </View>

      {/* Slightly below Logo: Menu Slider */}
      <TouchableOpacity 
        style={styles.menuBtn} 
        onPress={() => navigation.toggleDrawer()}
      >
        <Ionicons name="menu-outline" size={32} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Top Right: Auth Buttons or Profile */}
      <View style={styles.topRight}>
        {currentUser ? (
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Profile')}>
            <Ionicons name="person-circle-outline" size={34} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <View style={styles.authButtons}>
            <TouchableOpacity 
              style={styles.loginBtn} 
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.loginText}>{t.loginButton || 'Login'}</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.registerBtn} 
              onPress={() => navigation.navigate('Register')}
            >
              <Text style={styles.registerText}>{t.registerButton || 'Register'}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
    pointerEvents: 'box-none',
  },
  topLeft: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 24 : 45, // Adjust for safe area
    left: 20,
    zIndex: 10,
  },
  menuBtn: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 70 : 90, // Slightly below the logo
    left: 20,
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)', // Glass effect
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  topRight: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 24 : 45,
    right: 20,
  },
  iconBtn: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 20,
    padding: 2,
  },
  authButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  loginBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  loginText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  registerBtn: {
    backgroundColor: '#388E3C', // Modern Green
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  registerText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 14,
  }
});
