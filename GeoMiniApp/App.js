console.log('App.js: Script execution started');
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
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
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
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

  const loadSettings = async () => {
    try {
      setLoading(true);
      const savedLang = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
      if (savedLang) setLanguage(savedLang);
      
      const userJson = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (userJson) setCurrentUser(JSON.parse(userJson));
    } catch (e) {
      console.error('Settings load error:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    setCurrentUser(null);
  };

  const changeLanguage = async (lang) => {
    setLanguage(lang);
    await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  };

  const t = TRANSLATIONS[language] || TRANSLATIONS['kz'];

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text }}>{t?.loading || '...'}</Text>
      </View>
    );
  }

  const AuthStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login">
        {(props) => <LoginScreen {...props} onLogin={setCurrentUser} language={language} />}
      </Stack.Screen>
      <Stack.Screen name="Register">
        {(props) => <RegisterScreen {...props} onLogin={setCurrentUser} language={language} />}
      </Stack.Screen>
    </Stack.Navigator>
  );

  const MainDrawer = () => (
    <Drawer.Navigator
      drawerContent={(props) => (
        <DrawerContent 
          {...props} 
          onLogout={handleLogout} 
          currentUser={currentUser}
          language={language}
        />
      )}
      screenOptions={{
        header: (props) => <CustomHeader {...props} language={language} />,
        drawerStyle: { backgroundColor: theme.background, width: 280 },
        headerStyle: { backgroundColor: theme.primary },
        headerTintColor: '#fff',
      }}
    >
      <Drawer.Screen name="Home">
        {(props) => <HomeScreen {...props} language={language} currentUser={currentUser} />}
      </Drawer.Screen>
      <Drawer.Screen name="Ecology">
        {(props) => <EcologyScreen {...props} language={language} />}
      </Drawer.Screen>
      <Drawer.Screen name="Tourism">
        {(props) => <TourismScreen {...props} language={language} />}
      </Drawer.Screen>
      <Drawer.Screen name="Cart">
        {(props) => <CartScreen {...props} language={language} />}
      </Drawer.Screen>
      <Drawer.Screen name="Profile">
        {(props) => <ProfileScreen {...props} language={language} currentUser={currentUser} />}
      </Drawer.Screen>
      <Drawer.Screen name="Settings">
        {(props) => (
          <SettingsScreen 
            {...props} 
            language={language} 
            setLanguage={changeLanguage} 
          />
        )}
      </Drawer.Screen>
    </Drawer.Navigator>
  );

  return (
    <NavigationContainer>
      <StatusBar style={theme.dark ? 'light' : 'dark'} />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!currentUser ? (
          <>
            <Stack.Screen name="Intro">
              {(props) => <IntroScreen {...props} language={language} setLanguage={changeLanguage} />}
            </Stack.Screen>
            <Stack.Screen name="Auth" component={AuthStack} />
          </>
        ) : (
          <Stack.Screen name="Main" component={MainDrawer} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
