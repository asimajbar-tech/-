import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView, ImageBackground, Switch } from 'react-native';
import { TRANSLATIONS } from '../translations';

export const SettingsScreen = ({ language, onLanguageChange, currentUser, onLogout, theme, toggleTheme }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}> 
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200' }}
          style={styles.headerBackground}
          imageStyle={styles.headerBgImage}
        >
          <View style={styles.headerOverlay} />
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>{t.settings}</Text>
          </View>
        </ImageBackground>

        <View style={styles.contentBody}>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t.language}</Text>
        <View style={styles.languageGrid}>
          {['en', 'ru', 'kz'].map((lang) => (
            <TouchableOpacity
              key={lang}
              style={[styles.langOption, language === lang && styles.langOptionActive]}
              onPress={() => onLanguageChange(lang)}
            >
              <Text style={[styles.langOptionText, language === lang && styles.langOptionTextActive]}>
                {lang === 'en' ? 'English' : lang === 'ru' ? 'Русский' : 'Қазақша'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t.settings}</Text>
        <View style={[styles.infoCard, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}>
          <Text style={[styles.infoLabel, { color: theme.colors.text }]}>{t.darkMode}</Text>
          <Switch
            value={theme.isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: '#C8E6C9', true: '#4CAF50' }}
            thumbColor={theme.isDarkMode ? '#FFFFFF' : '#2E7D32'}
          />
        </View>
        <View style={[styles.infoCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}>
          <Text style={[styles.infoLabel, { color: theme.colors.text }]}>{t.version}</Text>
          <Text style={[styles.infoValue, { color: theme.colors.textSecondary }]}>1.0.0</Text>
        </View>
        <View style={[styles.infoCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}>
          <Text style={[styles.infoLabel, { color: theme.colors.text }]}>{t.app}</Text>
          <Text style={[styles.infoValue, { color: theme.colors.textSecondary }]}>AqTurism</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t.supportSection}</Text>
        <TouchableOpacity style={[styles.helpCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}> 
          <Text style={[styles.helpText, { color: theme.colors.text }]}>{t.contactSupport}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.helpCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}> 
          <Text style={[styles.helpText, { color: theme.colors.text }]}>{t.termsOfUse}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.helpCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}> 
          <Text style={[styles.helpText, { color: theme.colors.text }]}>{t.privacyPolicy}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.helpCard, { marginTop: 24, borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]} onPress={() => onLanguageChange('kz')}>
          <Text style={[styles.helpText, { color: theme.colors.primary }]}>{t.resetDefaults}</Text>
        </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  headerBackground: {
    paddingHorizontal: 20,
    paddingTop: 110, // Make room for CustomHeader
    paddingBottom: 24,
    justifyContent: 'flex-end',
  },
  headerBgImage: {
    opacity: 0.9,
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 30, 20, 0.45)', // Custom slight tint
  },
  headerContent: {
    position: 'relative',
    zIndex: 2,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFF',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowRadius: 8,
    textShadowOffset: { width: 0, height: 2 },
  },
  contentBody: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0B450F',
    marginBottom: 12,
  },
  languageGrid: {
    rowGap: 10,
  },
  langOption: {
    backgroundColor: '#E8F6E8',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  langOptionActive: {
    backgroundColor: '#B6E6B2',
    borderColor: '#83C480',
  },
  langOptionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0B450F',
    textAlign: 'center',
  },
  langOptionTextActive: {
    fontWeight: '800',
  },
  infoCard: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4EEE4',
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D7A2A',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0B450F',
  },
  helpCard: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E4EEE4',
  },
  helpText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0B450F',
  },
});
