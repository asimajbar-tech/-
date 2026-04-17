import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TRANSLATIONS, STORAGE_KEYS } from '../translations';
import { Logo } from '../components/Logo';

export const RegisterScreen = ({ navigation, route, onLoginSuccess }) => {
  const defaultLanguage = route.params?.language || 'ru';
  const onLoginSuccessParam = route.params?.onLoginSuccess || onLoginSuccess;
  
  const [language, setLanguage] = useState(defaultLanguage);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;
  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 750, useNativeDriver: true }),
    ]).start();
  }, []);

  async function registerUser() {
    setError('');
    if (!name.trim()) return setError(t.errorName);
    if (!email.includes('@')) return setError(t.errorEmail);
    if (password.length < 4) return setError(t.errorPassword);

    try {
      const usersJSON = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      const users = usersJSON ? JSON.parse(usersJSON) : [];
      const exists = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
      if (exists) return setError(t.errorExists);

      const newUser = { name, email, password, language };
      const nextUsers = [...users, newUser];
      
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(nextUsers));
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));
      await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
      
      if (onLoginSuccessParam) {
        onLoginSuccessParam(newUser, language);
      }
      navigation.replace('MainDrawer');
    } catch (e) {
      setError('Something went wrong');
    }
  }

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a56?w=1200' }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <SafeAreaView style={styles.safeArea}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <View style={styles.backButtonCircle}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </View>
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.pageContent} keyboardShouldPersistTaps="handled">
          <Animated.View style={[styles.brandArea, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}> 
            <Logo size="large" includeText={true} />
            <Text style={styles.brandSubtitle}>{t.appSubtitle}</Text>
          </Animated.View>

          <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}> 
            <Text style={styles.cardTitle}>{t.registerTitle}</Text>
            
            <TextInput
              style={styles.input}
              placeholder={t.name}
              placeholderTextColor="#7D9E80"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder={t.email}
              placeholderTextColor="#7D9E80"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder={t.password}
              placeholderTextColor="#7D9E80"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            {!!error && <Text style={styles.errorText}>{error}</Text>}
            
            <TouchableOpacity style={styles.actionButton} onPress={registerUser}>
              <Text style={styles.actionButtonText}>{t.registerButton}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => navigation.navigate('Login', { onLoginSuccess: onLoginSuccessParam, language })}>
              <Text style={styles.linkText}>{t.chooseAccount}</Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
      <StatusBar style="light" />
    </ImageBackground>
  );
};

// Mirror LoginScreen styles for consistency
const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255, 255, 255, 0.2)' },
  safeArea: { flex: 1, paddingTop: 12 },
  backButton: { padding: 20 },
  backButtonCircle: { backgroundColor: '#4CAF50', width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, elevation: 3 },
  pageContent: { paddingHorizontal: 24, paddingBottom: 160 },
  brandArea: { marginBottom: 30, marginTop: 10 },
  brandSubtitle: { color: '#1B5E20', marginTop: 10, fontSize: 15, maxWidth: '80%', lineHeight: 22, fontWeight: '700' },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 1)',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },
  cardTitle: { color: '#0B450F', fontSize: 32, fontWeight: '900', marginBottom: 24 },
  input: {
    backgroundColor: '#F7FCF6',
    borderColor: '#C8E6C9',
    borderWidth: 1,
    borderRadius: 16,
    color: '#0B450F',
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 16,
    fontSize: 16,
  },
  actionButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#4CAF50',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  actionButtonText: { color: '#FFF', fontSize: 16, fontWeight: '800' },
  linkText: { color: '#2E7D32', textAlign: 'center', marginTop: 8, fontSize: 15, fontWeight: '700' },
  errorText: { color: '#D32F2F', marginBottom: 12, fontSize: 14, fontWeight: '600' },
});
