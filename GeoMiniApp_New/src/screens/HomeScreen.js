import { ScrollView, StyleSheet, Text, View, ImageBackground, Image, TouchableOpacity, SafeAreaView, Linking } from 'react-native';
import { TRANSLATIONS } from '../translations';
import { touristAttractions, tipsForTourists, akkolFacts, mediaLinks } from '../data/content';
import { Ionicons } from '@expo/vector-icons';

const getArticles = (t) => [
  {
    id: 1,
    title: t.article1Title,
    description: t.article1Desc,
    url: 'https://en.wikipedia.org/wiki/Tourism_in_Kazakhstan',
  },
  {
    id: 2,
    title: t.article2Title,
    description: t.article2Desc,
    url: 'https://www.worldbank.org/en/country/kazakhstan/overview',
  },
];

export const HomeScreen = ({ language, theme }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;

  function openArticle(url) {
    Linking.canOpenURL(url).then((supported) => {
      if (supported) Linking.openURL(url);
    });
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1200' }}
          style={styles.heroSection}
          imageStyle={styles.heroImage}
        >
          <View style={[styles.heroOverlay, { backgroundColor: theme.colors.overlay }]} />
          <View style={styles.heroContent}>
            <Text style={[styles.heroTitle, { color: theme.colors.text }]}>{t.welcome}</Text>
            <Text style={[styles.heroSubtitle, { color: theme.colors.text }]}>{t.missionText}</Text>
          </View>
        </ImageBackground>

        <View style={styles.contentBody}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t.tourismHighlights}</Text>
            <Text style={styles.sectionDescription}>{t.tourismIntro}</Text>
            <View style={styles.chipRow}>
              {[{label: t.hiking, color: '#388E3C'}, {label: t.lakes, color: '#1976D2'}, {label: t.photography, color: '#F57C00'}].map((chip, i) => (
                <View key={i} style={[styles.chip, { borderColor: chip.color }]}>
                  <Text style={[styles.chipText, { color: chip.color }]}>{chip.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}> 
            <Text style={styles.sectionTitle}>{t.attractions}</Text>
            {touristAttractions.map((attraction) => (
              <View key={attraction.id} style={styles.attractionCard}>
                <Image source={{ uri: attraction.photo }} style={styles.attractionImage} />
                <View style={styles.attractionContent}>
                  <Text style={styles.attractionName}>{language === 'en' ? attraction.nameEn : attraction.name}</Text>
                  <Text style={styles.attractionDesc} numberOfLines={3}>
                    {language === 'ru' ? attraction.description : language === 'en' ? attraction.descriptionEn : attraction.descriptionKz}
                  </Text>
                  <View style={styles.attractionMeta}>
                    <Text style={styles.metaBadge}>{attraction.distance}</Text>
                    <Text style={[styles.metaBadge, styles.difficultyBadge]}>{attraction.difficulty}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{language === 'ru' ? 'Ақкөл: Интересные Факты' : language === 'en' ? 'Akkol: Fun Facts' : 'Ақкөл: Қызықты Деректер'}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
              {(akkolFacts[language] || akkolFacts.kz).map((fact) => (
                <View key={fact.id} style={styles.factCard}>
                  <View style={styles.factIconBox}>
                    <Ionicons name="information" size={24} color="#FFF" />
                  </View>
                  <Text style={styles.factTitle}>{fact.title}</Text>
                  <Text style={styles.factText}>{fact.text}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
             <Text style={styles.sectionTitle}>{language === 'ru' ? 'Медиа и Видео' : language === 'en' ? 'Media & Videos' : 'Медиа және Бейне'}</Text>
             <View style={styles.mediaGrid}>
               {mediaLinks.map((media) => {
                 const getTitle = () => media[`title${language.charAt(0).toUpperCase() + language.slice(1)}`] || media.titleRu;
                 return (
                   <TouchableOpacity key={media.id} style={styles.mediaCard} onPress={() => openArticle(media.url)}>
                     <ImageBackground source={{ uri: media.thumbnail }} style={styles.mediaImg}>
                       <View style={styles.mediaOverlay} />
                       <View style={styles.mediaIconWrapper}>
                         <Ionicons name={media.type === 'Видео' ? 'play-circle' : 'browsers-outline'} size={40} color="#FFF" />
                       </View>
                     </ImageBackground>
                     <View style={styles.mediaDetails}>
                       <Text style={styles.mediaType}>{media.type}</Text>
                       <Text style={styles.mediaTitle} numberOfLines={2}>{getTitle()}</Text>
                     </View>
                   </TouchableOpacity>
                 );
               })}
             </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t.articles}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
              {getArticles(t).map((item) => (
                <TouchableOpacity key={item.id} style={styles.articleCard} onPress={() => openArticle(item.url)}>
                  <Text style={styles.articleTitle}>{item.title}</Text>
                  <Text style={styles.articleDescription}>{item.description}</Text>
                  <Text style={styles.articleLink}>{t.articleRead}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.cleanupCard}>
            <Text style={styles.cleanupTitle}>{t.cleanupMessage || "Stay Green"}</Text>
            <Text style={styles.cleanupTip}>{t.conservationTip}</Text>
          </View>

          <TouchableOpacity style={styles.exploreButton} onPress={() => openArticle('https://en.wikipedia.org/wiki/Tourism_in_Kazakhstan')}>
            <Text style={styles.exploreButtonText}>{t.exploreNature}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FCF6',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroSection: {
    height: 380, // Taller to accommodate transparent header
    justifyContent: 'flex-end',
    paddingTop: 100, // Make sure top content under header is padded
  },
  heroImage: {
    opacity: 1, // Full opacity
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 30, 10, 0.45)', // Slightly dark for legibility
  },
  heroContent: {
    paddingHorizontal: 28,
    paddingBottom: 36,
  },
  heroTitle: {
    color: '#FFF',
    fontSize: 36,
    fontWeight: '900',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  heroSubtitle: {
    color: '#E1EFE0',
    fontSize: 16,
    lineHeight: 24,
    maxWidth: '90%',
    fontWeight: '500',
  },
  contentBody: {
    marginTop: -24,
    backgroundColor: '#F7FCF6',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 24,
  },
  section: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A3C23',
    marginBottom: 10,
  },
  sectionDescription: {
    color: '#4B6E52',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 18,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  chip: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1.5,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '800',
  },
  attractionCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
    // Modern shadow
    shadowColor: '#1A3C23',
    shadowOpacity: 0.06,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  attractionImage: {
    width: '100%',
    height: 180,
  },
  attractionContent: {
    padding: 20,
  },
  attractionName: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0B3814',
    marginBottom: 8,
  },
  attractionDesc: {
    fontSize: 14,
    color: '#557A5A',
    lineHeight: 22,
    marginBottom: 16,
  },
  attractionMeta: {
    flexDirection: 'row',
    gap: 10,
  },
  metaBadge: {
    backgroundColor: '#EEF6EC',
    color: '#286A32',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: '700',
    overflow: 'hidden',
  },
  difficultyBadge: {
    backgroundColor: '#FDF3E1',
    color: '#C67A12',
  },
  horizontalScroll: {
    gap: 16,
    paddingRight: 24,
  },
  articleCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 20,
    width: 260,
    marginRight: 16, // For iOS inner margin
    shadowColor: '#1A3C23',
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
  },
  articleTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#16421F',
    marginBottom: 10,
    lineHeight: 22,
  },
  articleDescription: {
    fontSize: 14,
    color: '#5B7A5F',
    lineHeight: 20,
    marginBottom: 14,
  },
  articleLink: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2A7A38',
  },
  cleanupCard: {
    marginHorizontal: 24,
    marginTop: 10,
    marginBottom: 24,
    backgroundColor: '#E6F4E4',
    borderRadius: 24,
    padding: 24,
  },
  cleanupTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1B5324',
    marginBottom: 8,
  },
  cleanupTip: {
    fontSize: 14,
    color: '#346C3E',
    lineHeight: 22,
  },
  exploreButton: {
    marginHorizontal: 24,
    backgroundColor: '#1E6E2D',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#1E6E2D',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    marginBottom: 10,
  },
  exploreButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  factCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    width: 240,
    padding: 20,
    marginRight: 16,
    shadowColor: '#1A3C23',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    borderTopWidth: 4,
    borderTopColor: '#4CAF50',
  },
  factIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  factTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B3814',
    marginBottom: 8,
  },
  factText: {
    fontSize: 13,
    color: '#557A5A',
    lineHeight: 20,
  },
  mediaGrid: {
    gap: 16,
  },
  mediaCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#1A3C23',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  mediaImg: {
    width: 120,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mediaOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  mediaIconWrapper: {
    zIndex: 2,
  },
  mediaDetails: {
    padding: 16,
    flex: 1,
  },
  mediaType: {
    fontSize: 11,
    color: '#388E3C',
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  mediaTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#16421F',
    lineHeight: 20,
  }
});
