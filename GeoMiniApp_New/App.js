import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TRANSLATIONS, STORAGE_KEYS } from './src/translations';
import { ThemeProvider, useTheme } from './src/ThemeContext';

// Screens
import { IntroScreen } from './src/screens/IntroScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { EcologyScreen } from './src/screens/EcologyScreen';
import { TourismScreen } from './src/screens/TourismScreen';
import { CartScreen } from './src/screens/CartScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';

// Components
import { DrawerContent } from './src/screens/DrawerContent';
import { CustomHeader } from './src/components/CustomHeader';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const { theme, toggleTheme } = useTheme();
  const [language, setLanguage] = useState('kz');
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      let savedLanguage = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
      if (!savedLanguage || savedLanguage === 'ru') {
        savedLanguage = 'kz';
        await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, 'kz');
      }
      setLanguage(savedLanguage);

      const savedSession = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (savedSession) setCurrentUser(JSON.parse(savedSession));
    } catch (e) {
      console.warn('Load settings error', e);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(user, lang) {
    setCurrentUser(user);
    setLanguage(lang);
  }

  async function handleLogout() {
    setCurrentUser(null);
    await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }

  async function handleLanguageChange(newLanguage) {
    setLanguage(newLanguage);
    await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, newLanguage);
    if (currentUser) {
      const updated = { ...currentUser, language: newLanguage };
      setCurrentUser(updated);
      const usersJSON = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      const users = usersJSON ? JSON.parse(usersJSON) : [];
      const updatedUsers = users.map((user) =>
        user.email === currentUser.email ? updated : user
      );
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updatedUsers));
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingScreen}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const t = TRANSLATIONS[language] || TRANSLATIONS.kz;
  
  // Custom Header wrapper to inject props
  const HeaderWithProps = (props) => (
    <CustomHeader {...props} currentUser={currentUser} language={language} />
  );

  function DrawerNavigator() {
    return (
      <Drawer.Navigator
        drawerContent={(props) => (
          <DrawerContent
            {...props}
            currentUser={currentUser}
            language={language}
            onLogout={handleLogout}
            theme={theme}
          />
        )}
        screenOptions={{
          header: HeaderWithProps,
          headerTransparent: true,
          drawerActiveBackgroundColor: theme.colors.secondary,
          drawerActiveTintColor: theme.colors.primary,
          drawerInactiveTintColor: theme.colors.secondary,
          drawerStyle: { backgroundColor: theme.colors.surface, width: 250 },
        }}
      >
        <Drawer.Screen name="Home" options={{ title: t.home }}>
          {() => <HomeScreen language={language} theme={theme} />}
        </Drawer.Screen>

        <Drawer.Screen name="Ecology" options={{ title: t.ecology }}>
          {() => <EcologyScreen language={language} theme={theme} />}
        </Drawer.Screen>

        <Drawer.Screen name="Tourism" options={{ title: t.tourism }}>
          {() => <TourismScreen language={language} theme={theme} />}
        </Drawer.Screen>

        <Drawer.Screen name="Cart" options={{ title: t.cart }}>
          {() => <CartScreen language={language} theme={theme} />}
        </Drawer.Screen>

        {currentUser && (
          <Drawer.Screen name="Profile" options={{ title: t.profile }}>
            {() => (
              <ProfileScreen
                currentUser={currentUser}
                language={language}
                onLogout={handleLogout}
                theme={theme}
              />
            )}
          </Drawer.Screen>
        )}

        <Drawer.Screen name="Settings" options={{ title: t.settings }}>
          {() => (
            <SettingsScreen
              language={language}
              onLanguageChange={handleLanguageChange}
              currentUser={currentUser}
              onLogout={handleLogout}
              theme={theme}
              toggleTheme={toggleTheme}
            />
          )}
        </Drawer.Screen>
      </Drawer.Navigator>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Intro">
        <Stack.Screen name="Intro" component={IntroScreen} />
        
        <Stack.Screen name="MainDrawer" component={DrawerNavigator} />
        
        {/* Auth Group */}
        <Stack.Group screenOptions={{ presentation: 'modal', animation: 'slide_from_bottom' }}>
          <Stack.Screen name="Login">
            {(props) => <LoginScreen {...props} onLoginSuccess={handleLogin} />}
          </Stack.Screen>
          <Stack.Screen name="Register">
            {(props) => <RegisterScreen {...props} onLoginSuccess={handleLogin} />}
          </Stack.Screen>
        </Stack.Group>
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    backgroundColor: '#051408',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#D4EBD1',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
