import React, { useState } from 'react';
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
  const currentLanguage = language ?? 'kz';
  const t = (TRANSLATIONS?.[currentLanguage] || TRANSLATIONS?.kz) || {};
  const [imageErrors, setImageErrors] = useState({});
  const [retryErrors, setRetryErrors] = useState({});

  const DIVERSE_FALLBACKS = [
    'https://images.unsplash.com/featured/?nature,forest',
    'https://images.unsplash.com/featured/?travel,landscape',
    'https://images.unsplash.com/featured/?mountains',
    'https://images.unsplash.com/featured/?river,lake',
    'https://images.unsplash.com/featured/?city,architecture',
    'https://images.unsplash.com/featured/?park,garden',
  ];

  function openArticle(url) {
    Linking.canOpenURL(url).then((supported) => {
      if (supported) Linking.openURL(url);
    });
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&q=80&w=1200' }}
          style={styles.heroSection}
          imageStyle={styles.heroImage}
        >
          <View style={[styles.heroOverlay, { backgroundColor: theme.colors.overlay }]} />
          <View style={styles.heroContent}>
            <Text style={[styles.heroTitle, { color: theme.colors.text }]}>{t.welcome}</Text>
            <Text style={[styles.heroSubtitle, { color: theme.colors.text }]}>{t.missionText}</Text>
          </View>
        </ImageBackground>

        <View style={[styles.contentBody, { backgroundColor: theme.colors.surface }] }>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t.tourismHighlights}</Text>
            <Text style={[styles.sectionDescription, { color: theme.colors.textSecondary }]}>{t.tourismIntro}</Text>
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
            {touristAttractions.map((attraction) => {
              const langKey = `${currentLanguage?.charAt(0)?.toUpperCase() || 'K'}${currentLanguage?.slice(1) || 'z'}`;
              const getDisp = (obj, base) => obj[`${base}${langKey}`] || obj[`${base}Ru`];
              return (
                <View key={attraction.id} style={[styles.attractionCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }] }>
                  <Image 
                    key={`${attraction.id}_${imageErrors[attraction.id] ? 'e1' : 'o'}_${retryErrors[attraction.id] ? 'e2' : 'o'}`}
                    source={{ uri: retryErrors[attraction.id] ? `https://picsum.photos/seed/${attraction.id+200}/800/600` : (imageErrors[attraction.id] ? `https://images.unsplash.com/featured/?nature,landmark&sig=${attraction.id}` : attraction.photo) }} 
                    style={styles.attractionImage}
                    onError={() => {
                      if (!imageErrors[attraction.id]) {
                        setImageErrors(prev => ({ ...prev, [attraction.id]: true }));
                      } else if (!retryErrors[attraction.id]) {
                        setRetryErrors(prev => ({ ...prev, [attraction.id]: true }));
                      }
                    }}
                  />
                  <View style={styles.attractionContent}>
                    <Text style={[styles.attractionName, { color: theme.colors.text }]}>{getDisp(attraction, 'name')}</Text>
                    <Text style={[styles.attractionDesc, { color: theme.colors.textSecondary }]} numberOfLines={3}>
                      {getDisp(attraction, 'description')}
                    </Text>
                    <View style={styles.attractionMeta}>
                      <Text style={styles.metaBadge}>{attraction.distance}</Text>
                      <Text style={[styles.metaBadge, styles.difficultyBadge]}>{attraction.difficulty}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t.interestingFacts}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
              {(akkolFacts?.[currentLanguage] || akkolFacts?.kz || []).map((fact) => (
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
             <Text style={styles.sectionTitle}>{t.mediaAndVideo}</Text>
             <View style={styles.mediaGrid}>
               {(mediaLinks || []).map((media) => {
                 const getTitle = () => {
                   const langKey = `${currentLanguage?.charAt(0)?.toUpperCase() || 'K'}${currentLanguage?.slice(1) || 'z'}`;
                   return media[`title${langKey}`] || media.titleRu;
                 };
                 return (
                   <TouchableOpacity key={media.id} style={[styles.mediaCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]} onPress={() => openArticle(media.url)}>
                     <ImageBackground 
                       key={`media_${media.id}_${imageErrors[`media_${media.id}`] ? 'error' : 'ok'}`}
                       source={{ uri: imageErrors[`media_${media.id}`] ? `https://images.unsplash.com/featured/?video,media&sig=${media.id}` : media.thumbnail }} 
                       style={styles.mediaImg} 
                       onError={() => setImageErrors(prev => ({ ...prev, [`media_${media.id}`]: true }))}
                     >
                       <View style={styles.mediaOverlay} />
                       <View style={styles.mediaIconWrapper}>
                         <Ionicons name={media.type === 'Видео' ? 'play-circle' : 'browsers-outline'} size={40} color="#FFF" />
                       </View>
                     </ImageBackground>
                     <View style={styles.mediaDetails}>
                       <Text style={[styles.mediaType, { color: theme.colors.secondary }]}>{media.type}</Text>
                       <Text style={[styles.mediaTitle, { color: theme.colors.text }]} numberOfLines={2}>{getTitle()}</Text>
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
                <TouchableOpacity key={item.id} style={[styles.articleCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]} onPress={() => openArticle(item.url)}>
                  <Text style={[styles.articleTitle, { color: theme.colors.text }]}>{item.title}</Text>
                  <Text style={[styles.articleDescription, { color: theme.colors.textSecondary }]}>{item.description}</Text>
                  <Text style={[styles.articleLink, { color: theme.colors.primary }]}>{t.articleRead}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={[styles.cleanupCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }] }>
            <Text style={[styles.cleanupTitle, { color: theme.colors.text }]}>{t.cleanupMessage}</Text>
            <Text style={[styles.cleanupTip, { color: theme.colors.textSecondary }]}>{t.conservationTip}</Text>
          </View>

          <TouchableOpacity style={[styles.exploreButton, { backgroundColor: theme.colors.primary }]} onPress={() => openArticle('https://www.google.com/search?q=Akkol+tourism+Kazakhstan')}>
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
