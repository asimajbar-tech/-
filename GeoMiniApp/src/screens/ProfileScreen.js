import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { TRANSLATIONS } from '../translations';

export const ProfileScreen = ({ currentUser, language, onLogout, theme }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;
  const initials = currentUser.name ? currentUser.name.trim().charAt(0).toUpperCase() : 'A';
  const avatarSource = {
    uri: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=400&q=80',
  };


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}> 
      <View style={[styles.card, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}> 
        <View style={[styles.avatarContainer, { borderColor: theme.colors.border }]}> 
          <Image source={avatarSource} style={styles.avatarImage} />
        </View>
        <Text style={[styles.name, { color: theme.colors.text }]}>{currentUser.name}</Text>
        <Text style={[styles.avatarLabel, { color: theme.colors.textSecondary }]}>{t.profileSubtitle}</Text>
        <View style={[styles.infoRow, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}> 
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>{t.email}</Text>
          <Text style={[styles.value, { color: theme.colors.text }]}>{currentUser.email}</Text>
        </View>
        <TouchableOpacity style={[styles.logoutButton, { backgroundColor: theme.colors.primary }]} onPress={onLogout}>
          <Text style={[styles.logoutButtonText, { color: '#FFF' }]}>{t.logoutButton}</Text>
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
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarLabel: {
    fontSize: 14,
    marginTop: 8,
    marginBottom: 12,
    fontWeight: '600',
    opacity: 0.85,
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
