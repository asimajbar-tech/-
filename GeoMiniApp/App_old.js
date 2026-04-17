import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const TRANSLATIONS = {
  ru: {
    appTitle: 'Ақкөл',
    appSubtitle: 'Туристический гид по природе и достопримечательностям',
    loginTitle: 'Вход в приложение',
    registerTitle: 'Регистрация',
    name: 'Ваше имя',
    email: 'Электронная почта',
    password: 'Пароль',
    loginButton: 'Войти',
    registerButton: 'Зарегистрироваться',
    logoutButton: 'Выйти',
    chooseAccount: 'Уже есть аккаунт? Войти',
    chooseRegister: 'Нет аккаунта? Зарегистрироваться',
    language: 'Язык',
    welcome: 'Добро пожаловать в Ақкөл',
    tourismText: 'Природа, озера и активный отдых в Казахстане',
    savedAs: 'Сохранено как',
    errorEmail: 'Введите корректную почту',
    errorPassword: 'Введите пароль не короче 4 символов',
    errorName: 'Введите имя',
    errorInvalid: 'Неверная почта или пароль',
    errorExists: 'Пользователь с этой почтой уже существует',
  },
  kz: {
    appTitle: 'Ақкөл',
    appSubtitle: 'Туристік гид табиғат пен көрікті орындарға',
    loginTitle: 'Қолданбаға кіру',
    registerTitle: 'Тіркелу',
    name: 'Атыңыз',
    email: 'Электрондық пошта',
    password: 'Құпиясөз',
    loginButton: 'Кіру',
    registerButton: 'Тіркелу',
    logoutButton: 'Шығу',
    chooseAccount: 'Есептік жазбаңыз бар ма? Кіру',
    chooseRegister: 'Есептік жазба жоқ па? Тіркелу',
    language: 'Тіл',
    welcome: 'Ақкөлге қош келдіңіз',
    tourismText: 'Қазақстандағы табиғат, көлдер және демалыс',
    savedAs: 'Сақталған',
    errorEmail: 'Дұрыс пошта енгізіңіз',
    errorPassword: 'Құпиясөз 4 таңбадан кем болмауы қажет',
    errorName: 'Атыңызды енгізіңіз',
    errorInvalid: 'Пошта немесе құпиясөз қате',
    errorExists: 'Бұл поштаға тіркелген пайдаланушы бар',
  },
  en: {
    appTitle: 'Ақкөл',
    appSubtitle: 'Tourist guide for nature and attractions',
    loginTitle: 'Sign in to app',
    registerTitle: 'Register',
    name: 'Your name',
    email: 'Email',
    password: 'Password',
    loginButton: 'Sign In',
    registerButton: 'Register',
    logoutButton: 'Sign Out',
    chooseAccount: 'Already have an account? Sign in',
    chooseRegister: 'No account yet? Register',
    language: 'Language',
    welcome: 'Welcome to Ақкөл',
    tourismText: 'Nature, lakes and active tourism in Kazakhstan',
    savedAs: 'Saved as',
    errorEmail: 'Enter a valid email',
    errorPassword: 'Password must be at least 4 chars',
    errorName: 'Enter your name',
    errorInvalid: 'Invalid email or password',
    errorExists: 'A user with this email already exists',
  },
};

const STORAGE_KEYS = {
  USERS: 'AKKOL_USERS',
  CURRENT_USER: 'AKKOL_CURRENT_USER',
  LANGUAGE: 'AKKOL_LANGUAGE',
};

export default function App() {
  const [language, setLanguage] = useState('ru');
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      const savedLanguage = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
      const savedSession = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (savedSession) {
        setCurrentUser(JSON.parse(savedSession));
      }
    } catch (e) {
      console.warn('Load settings error', e);
    } finally {
      setLoading(false);
    }
  }

  async function persistLanguage(newLanguage) {
    setLanguage(newLanguage);
    await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, newLanguage);
    if (currentUser) {
      const usersJSON = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      const users = usersJSON ? JSON.parse(usersJSON) : [];
      const updated = users.map((user) =>
        user.email === currentUser.email ? { ...user, language: newLanguage } : user
      );
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updated));
      setCurrentUser((prev) => prev ? { ...prev, language: newLanguage } : prev);
    }
  }

  async function registerUser() {
    setError('');
    if (!name.trim()) return setError(t.errorName);
    if (!email.includes('@')) return setError(t.errorEmail);
    if (password.length < 4) return setError(t.errorPassword);

    try {
      const usersJSON = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      const users = usersJSON ? JSON.parse(usersJSON) : [];
      const exists = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        return setError(t.errorExists);
      }
      const newUser = { name, email, password, language };
      const nextUsers = [...users, newUser];
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(nextUsers));
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));
      await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
      setCurrentUser(newUser);
      setMode('login');
    } catch (e) {
      console.warn('Register error', e);
      setError('Something went wrong');
    }
  }

  async function loginUser() {
    setError('');
    if (!email.includes('@')) return setError(t.errorEmail);
    if (password.length < 4) return setError(t.errorPassword);

    try {
      const usersJSON = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      const users = usersJSON ? JSON.parse(usersJSON) : [];
      const found = users.find(
        (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password
      );
      if (!found) {
        return setError(t.errorInvalid);
      }
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(found));
      if (found.language) {
        setLanguage(found.language);
        await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, found.language);
      }
      setCurrentUser(found);
    } catch (e) {
      console.warn('Login error', e);
      setError('Something went wrong');
    }
  }

  async function signOut() {
    setCurrentUser(null);
    setMode('login');
    setError('');
    setName('');
    setEmail('');
    setPassword('');
    await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }

  if (loading) {
    return <View style={styles.loadingScreen}><Text style={styles.loadingText}>Loading...</Text></View>;
  }

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80' }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.logoText}>Ақкөл</Text>
            <Text style={styles.logoSubtitle}>{t.appSubtitle}</Text>
          </View>
          <View style={styles.languageRow}>
            <Text style={styles.languageLabel}>{t.language}</Text>
            {['en', 'ru', 'kz'].map((lang) => (
              <TouchableOpacity
                key={lang}
                style={[styles.langButton, language === lang && styles.langButtonActive]}
                onPress={() => persistLanguage(lang)}
              >
                <Text style={[styles.langButtonText, language === lang && styles.langButtonTextActive]}>{lang.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.pageContent} keyboardShouldPersistTaps="handled">
          {currentUser ? (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{t.welcome}</Text>
              <Text style={styles.cardSubtitle}>{t.tourismText}</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{t.savedAs}:</Text>
                <Text style={styles.infoValue}>{currentUser.name}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Email:</Text>
                <Text style={styles.infoValue}>{currentUser.email}</Text>
              </View>
              <TouchableOpacity style={styles.actionButton} onPress={signOut}>
                <Text style={styles.actionButtonText}>{t.logoutButton}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{mode === 'login' ? t.loginTitle : t.registerTitle}</Text>
              {mode === 'register' && (
                <TextInput
                  style={styles.input}
                  placeholder={t.name}
                  placeholderTextColor="rgba(255,255,255,0.7)"
                  value={name}
                  onChangeText={setName}
                />
              )}
              <TextInput
                style={styles.input}
                placeholder={t.email}
                placeholderTextColor="rgba(255,255,255,0.7)"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
              <TextInput
                style={styles.input}
                placeholder={t.password}
                placeholderTextColor="rgba(255,255,255,0.7)"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
              {!!error && <Text style={styles.errorText}>{error}</Text>}
              <TouchableOpacity
                style={styles.actionButton}
                onPress={mode === 'login' ? loginUser : registerUser}
              >
                <Text style={styles.actionButtonText}>{mode === 'login' ? t.loginButton : t.registerButton}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}>
                <Text style={styles.linkText}>{mode === 'login' ? t.chooseRegister : t.chooseAccount}</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
      <StatusBar style="light" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 40, 20, 0.42)',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  logoText: {
    color: '#E8F6E8',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: 1,
  },
  logoSubtitle: {
    marginTop: 6,
    color: '#D6EFD6',
    fontSize: 14,
    maxWidth: 260,
  },
  languageRow: {
    alignItems: 'flex-end',
  },
  languageLabel: {
    color: '#D6EFD6',
    marginBottom: 8,
    fontSize: 12,
    textTransform: 'uppercase',
  },
  langButton: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 6,
  },
  langButtonActive: {
    backgroundColor: '#B6E6B2',
    borderColor: '#D7F0D4',
  },
  langButtonText: {
    color: '#F3F9F2',
    fontSize: 12,
  },
  langButtonTextActive: {
    color: '#083A13',
    fontWeight: '700',
  },
  pageContent: {
    paddingTop: 24,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 24,
    padding: 24,
    borderColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 6,
  },
  cardTitle: {
    color: '#F5FFF5',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 10,
  },
  cardSubtitle: {
    color: '#E8F6E8',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderRadius: 16,
    color: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
  },
  actionButton: {
    backgroundColor: '#C1F1A6',
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  actionButtonText: {
    color: '#0B450F',
    fontSize: 16,
    fontWeight: '700',
  },
  linkText: {
    color: '#E6F7DD',
    textAlign: 'center',
    marginTop: 6,
    fontSize: 14,
  },
  errorText: {
    color: '#FFD5D5',
    marginBottom: 10,
    fontSize: 13,
  },
  infoRow: {
    marginTop: 12,
  },
  infoLabel: {
    color: '#C7EAC7',
    fontSize: 13,
  },
  infoValue: {
    color: '#F7FFF4',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 2,
  },
  loadingScreen: {
    flex: 1,
    backgroundColor: '#0A1B10',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#EAFCE9',
    fontSize: 16,
  },
});
