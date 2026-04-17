import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
  runOnJS
} from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import { Logo } from '../components/Logo';
import { TRANSLATIONS } from '../translations';

const { width, height } = Dimensions.get('window');

// Using a clean green drawing/illustration style image
// Beautiful green leaf/nature macro
const ILLUSTRATION_IMG = 'https://images.unsplash.com/photo-1469122312224-c5846569feb1?auto=format&fit=crop&q=80&w=1200';
// Smooth green nature backdrop
const NATURE_IMG = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200';

export const IntroScreen = ({ navigation, language, theme }) => {
  const currentLanguage = language ?? 'kz';
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.kz;
  
  const illScale = useSharedValue(1);
  const illOpacity = useSharedValue(1);
  
  const natureScale = useSharedValue(1.2);
  const natureOpacity = useSharedValue(0);

  const textOpacity = useSharedValue(0);
  const textTranslate = useSharedValue(20);
  const logoOpacity = useSharedValue(0);

  const [showLogo, setShowLogo] = useState(false);

  const finishIntro = () => {
    navigation.replace('MainDrawer');
  };

  useEffect(() => {
    // 1. Zoom Illustration heavily
    illScale.value = withTiming(6, { duration: 2500, easing: Easing.inOut(Easing.ease) });
    
    // 2. Crossfade out Illustration, fade in Nature
    illOpacity.value = withDelay(1200, withTiming(0, { duration: 1300 }));
    natureOpacity.value = withDelay(1400, withTiming(1, { duration: 1500 }));
    natureScale.value = withDelay(1400, withTiming(1, { duration: 2000, easing: Easing.out(Easing.ease) }));
    
    // 3. Fade in text and then logo
    textOpacity.value = withDelay(2500, withTiming(1, { duration: 800 }));
    textTranslate.value = withDelay(2500, withTiming(0, { duration: 800, easing: Easing.out(Easing.ease) }));
    
    setTimeout(() => {
      setShowLogo(true);
      logoOpacity.value = withTiming(1, { duration: 800 });
    }, 3800);

    // 4. Move to MainDrawer after 5.5 seconds (gives time to see logo)
    setTimeout(() => {
      // Fade everything to white/green
      natureOpacity.value = withTiming(0, { duration: 800 });
      textOpacity.value = withTiming(0, { duration: 400 });
      logoOpacity.value = withTiming(0, { duration: 400 });
      setTimeout(finishIntro, 800);
    }, 5500);
  }, []);

  const illStyle = useAnimatedStyle(() => ({
    transform: [{ scale: illScale.value }],
    opacity: illOpacity.value,
  }));

  const natureStyle = useAnimatedStyle(() => ({
    transform: [{ scale: natureScale.value }],
    opacity: natureOpacity.value,
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslate.value }],
  }));

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.Image 
        source={{ uri: ILLUSTRATION_IMG }} 
        style={[styles.absoluteImage, illStyle]} 
        resizeMode="cover"
      />
      <Animated.Image 
        source={{ uri: NATURE_IMG }} 
        style={[styles.absoluteImage, natureStyle]} 
        resizeMode="cover"
      />
      
      <Animated.View style={[styles.textOverlay, textStyle]}>
        <Text style={styles.title}>{t.welcomeTitle}</Text>
        <Text style={styles.subtitle}>{t.welcomeSubtitle}</Text>
      </Animated.View>

      {showLogo && (
        <Animated.View style={[styles.logoOverlay, logoStyle]}>
          <Logo size="large" includeText={true} />
        </Animated.View>
      )}

      <StatusBar style="light" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#13381B', // Dark greenish background (softer than black)
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  absoluteImage: {
    position: 'absolute',
    width: width,
    height: height,
  },
  textOverlay: {
    position: 'absolute',
    bottom: height * 0.20,
    alignItems: 'center',
    paddingHorizontal: 24,
    width: '100%',
  },
  title: {
    fontSize: width > 400 ? 42 : 34, // Responsive font
    fontWeight: '900',
    color: '#FFF',
    textAlign: 'center',
    letterSpacing: 1,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOpacity: 0.6,
    textShadowRadius: 10,
    textShadowOffset: { width: 0, height: 4 },
  },
  subtitle: {
    fontSize: width > 400 ? 18 : 16,
    color: '#D2EACD',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 12,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOpacity: 0.8,
    textShadowRadius: 5,
    textShadowOffset: { width: 0, height: 2 },
  },
  logoOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(4, 25, 10, 0.4)', // Dim background behind logo
  }
});
