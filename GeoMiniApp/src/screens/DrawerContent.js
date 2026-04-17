import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TRANSLATIONS } from '../translations';
import { Logo } from '../components/Logo';

export const DrawerContent = ({ navigation, currentUser, language, onLogout, theme }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;

  const menuItems = [
    { label: t.home, routeName: 'Home', icon: 'home-outline' },
    { label: t.ecology, routeName: 'Ecology', icon: 'leaf-outline' },
    { label: t.tourism, routeName: 'Tourism', icon: 'map-outline' },
    { label: t.cart, routeName: 'Cart', icon: 'heart-outline' },
  ];

  if (currentUser) {
    menuItems.push({ label: t.profile, routeName: 'Profile', icon: 'person-outline' });
  }
  menuItems.push({ label: t.settings, routeName: 'Settings', icon: 'settings-outline' });

  const handleNavigation = (routeName) => {
    navigation.navigate(routeName);
  };

  const handleLogout = () => {
    onLogout();
    navigation.closeDrawer();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.secondary }]}>
        <Logo size="small" includeText={true} />
        <Text style={[styles.headerSubtitle, { color: theme.colors.text }]}>{t.appTagline}</Text>
      </View>

      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        {menuItems.map((item, idx) => (
          <TouchableOpacity
            key={idx}
            style={[styles.menuItem, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}
            onPress={() => handleNavigation(item.routeName)}
          >
            <Ionicons name={item.icon} size={22} color={theme.colors.primary} style={styles.menuIcon} />
            <Text style={[styles.menuLabel, { color: theme.colors.text }]}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

        <View style={[styles.footer, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }]}>
        {currentUser ? (
          <>
            <View style={styles.userInfo}>
              <Text style={[styles.userGreeting, { color: theme.colors.text }]}>{t.helloUser || 'Hello'}, {currentUser.name}</Text>
              <Text style={[styles.userEmail, { color: theme.colors.textSecondary }]}>{currentUser.email}</Text>
            </View>
            <TouchableOpacity style={[styles.logoutBtn, { backgroundColor: theme.colors.primary }]} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={20} color="#FFF" style={{marginRight: 6}} />
              <Text style={styles.logoutText}>{t.logout}</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.guestInfo}>
            <Text style={[styles.guestText, { color: theme.colors.textSecondary }]}>{t.guestPrompt}</Text>
            <TouchableOpacity style={[styles.authBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('Register')}>
              <Text style={styles.authBtnText}>{t.registerButton || "Register"}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FCF8',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: '#E8F5E8',
    borderBottomWidth: 1,
    borderBottomColor: '#D3ECD3',
  },
  headerSubtitle: {
    color: '#4C7A53',
    marginTop: 12,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  menuContainer: {
    flex: 1,
    paddingVertical: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#EBF4EA',
    shadowColor: '#1B4D24',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  menuIcon: {
    marginRight: 16,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#15401D',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#E6EFE6',
    paddingHorizontal: 24,
    paddingVertical: 24,
    backgroundColor: '#F8FCF8',
  },
  userInfo: {
    marginBottom: 16,
  },
  userGreeting: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0D3814',
  },
  userEmail: {
    fontSize: 13,
    color: '#4B7751',
    marginTop: 4,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D15858',
    borderRadius: 16,
    paddingVertical: 14,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFF',
  },
  guestInfo: {
    alignItems: 'center',
  },
  guestText: {
    fontSize: 14,
    color: '#4B7751',
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '500',
    lineHeight: 20,
  },
  authBtn: {
    backgroundColor: '#2E8B3D',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  authBtnText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 15,
  }
});
