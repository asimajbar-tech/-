import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { TRANSLATIONS } from '../translations';

export const ProfileScreen = ({ currentUser, language, onLogout }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;
  const initials = currentUser.name ? currentUser.name.trim().charAt(0).toUpperCase() : 'A';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={styles.name}>{currentUser.name}</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>{t.email}</Text>
          <Text style={styles.value}>{currentUser.email}</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutButtonText}>{t.logoutButton}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFF8EE',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 26,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#D8EFD6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  avatarText: {
    fontSize: 36,
    color: '#1D4F27',
    fontWeight: '800',
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0B450F',
    marginBottom: 18,
  },
  infoRow: {
    width: '100%',
    backgroundColor: '#F5FFF5',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 24,
  },
  label: {
    color: '#2F6A34',
    fontSize: 12,
    fontWeight: '700',
  },
  value: {
    color: '#0B450F',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 6,
  },
  logoutButton: {
    backgroundColor: '#C03D3D',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 36,
  },
  logoutButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
