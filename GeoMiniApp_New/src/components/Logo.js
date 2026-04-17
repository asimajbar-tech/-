import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SIZE_MAP = {
  small: { icon: 24, font: 20, sub: 10 },
  medium: { icon: 32, font: 28, sub: 12 },
  large: { icon: 48, font: 40, sub: 16 },
};

export const Logo = ({ size = 'medium', includeText = true }) => {
  const S = SIZE_MAP[size] || SIZE_MAP.medium;

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { padding: S.icon * 0.2 }]}>
        <Ionicons name="leaf" size={S.icon} color="#2E7D32" />
      </View>
      {includeText && (
        <View style={styles.textContainer}>
          <Text style={[styles.appName, { fontSize: S.font }]}>AqTurism</Text>
          {size !== 'small' && (
            <Text style={[styles.appTagline, { fontSize: S.sub }]}>Akkol Eco & Tourism</Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    marginLeft: 12,
    justifyContent: 'center',
  },
  appName: {
    color: '#FFFFFF',
    fontWeight: '900',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  appTagline: {
    color: '#D4EBD1',
    marginTop: 1,
    fontWeight: '700',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});
