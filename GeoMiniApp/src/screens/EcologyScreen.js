import { ScrollView, StyleSheet, Text, View, SafeAreaView, ImageBackground, TouchableOpacity } from 'react-native';
import { TRANSLATIONS } from '../translations';
import { ecologyData, volunteerProjects } from '../data/content';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect } from 'react';

const ecologicalImages = [
  {
    uri: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=80',
    caption: 'Лесные зоны и водные ресурсы',
  },
  {
    uri: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80',
    caption: 'Туристические коридоры открытой природы',
  },
];

export const EcologyScreen = ({ language, theme }) => {
  const currentLanguage = language ?? 'kz';
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.kz;

  const [favorites, setFavorites] = useState([]);
  const [imageErrors, setImageErrors] = useState({});
  const STORAGE_KEY_FAVORITES = 'favorites';

  const astanaProblems = ecologyData?.astanaProblems ?? [];
  const akkolProblems = ecologyData?.akkolProblems ?? [];
  const globalFacts = ecologyData?.globalFacts ?? [];
  const volunteerList = volunteerProjects ?? [];

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY_FAVORITES);
      if (data) setFavorites(JSON.parse(data));
    } catch (e) {
      console.warn('Load favorites error', e);
    }
  };

  const toggleFavorite = async (project) => {
    const isFav = favorites.some(fav => fav.id === project.id && fav.source === 'ecology');
    let updated;
    if (isFav) {
      updated = favorites.filter(fav => !(fav.id === project.id && fav.source === 'ecology'));
    } else {
      const langKey = `${currentLanguage?.charAt(0)?.toUpperCase() || 'K'}${currentLanguage?.slice(1) || 'z'}`;
      const getDispLocal = (obj, base) => obj[`${base}${langKey}`] || obj[`${base}Ru`];
      const favItem = {
        id: project.id,
        source: 'ecology',
        name: getDispLocal(project, 'title'),
        description: getDispLocal(project, 'description'),
        image: project.image,
      };
      updated = [...favorites, favItem];
    }
    setFavorites(updated);
    await AsyncStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(updated));
  };

  const langKey = `${currentLanguage?.charAt(0)?.toUpperCase() || 'K'}${currentLanguage?.slice(1) || 'z'}`;
  const getDisp = (obj, base) => obj[`${base}${langKey}`] || obj[`${base}Ru`];

  const ecoGallery = [
    {
      uri: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=80',
      caption: t.waterResources || 'Водные ресурсы',
    },
    {
      uri: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80',
      caption: t.exploreNature || 'Исследовать природу',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}> 
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1200' }}
          style={styles.headerBackground}
          imageStyle={styles.headerBgImage}
        >
          <View style={styles.headerOverlay} />
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>{t.ecologyTitle}</Text>
            <Text style={styles.headerSubtitle}>{t.ecologySubtitle}</Text>
          </View>
        </ImageBackground>

        <View style={styles.imageGallery}>
          {ecoGallery.map((item, idx) => {
            const fallback = `https://images.unsplash.com/featured/?nature,forest&sig=${idx}`;
            return (
              <ImageBackground 
                key={idx} 
                source={{ uri: imageErrors[`eco_${idx}`] ? fallback : item.uri }} 
                style={styles.largeEcoImage} 
                imageStyle={styles.imageStyle}
                onError={() => setImageErrors(prev => ({ ...prev, [`eco_${idx}`]: true }))}
              >
                <View style={styles.imageOverlayGradient} />
                <Text style={styles.largeImageCaption}>{item.caption}</Text>
              </ImageBackground>
            );
          })}
        </View>

        <View style={[styles.section, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}> 
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t.problemsAstana} vs {t.problemsAkkol}</Text>
          <View style={[styles.comparisonTable, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}> 
            <View style={[styles.tableHeaderRow, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}> 
               <Text style={[styles.tableHeaderCell, { color: theme.colors.text }]}>{t.astanaLabel}</Text>
               <Text style={[styles.tableHeaderCell, { color: theme.colors.text }]}>{t.akkolLabel}</Text>
            </View>
            {astanaProblems.map((astanaProb, idx) => {
              const akkolProb = akkolProblems[idx] || {};
              const astanaPct = [85, 75, 90][idx] || 50; 
              const akkolPct = [30, 45, 20][idx] || 30;
              return (
                <View key={idx} style={styles.tableRow}>
                  <View style={styles.tableCol}>
                    <Text style={[styles.probTitle, { color: theme.colors.text }]}>{getDisp(astanaProb, 'title')}</Text>
                    <Text style={[styles.probDesc, { color: theme.colors.textSecondary }]}>{getDisp(astanaProb, 'description')}</Text>
                    
                    <View style={styles.visualStatRow}>
                      <View style={styles.statBarBg}>
                        <View style={[styles.statBarFill, { width: `${astanaPct}%`, backgroundColor: '#CF5C5C' }]} />
                      </View>
                      <Text style={[styles.statPct, { color: theme.colors.textSecondary }]}>{astanaPct}%</Text>
                    </View>
                    <Text style={[styles.probStatText, { color: theme.colors.textSecondary }]}>{getDisp(astanaProb, 'stats')}</Text>
                  </View>
                  
                  <View style={[styles.tableDivider, { backgroundColor: theme.colors.border }]} />

                  <View style={styles.tableCol}>
                    <Text style={[styles.probTitle, { color: theme.colors.text }]}>{getDisp(akkolProb, 'title')}</Text>
                    <Text style={[styles.probDesc, { color: theme.colors.textSecondary }]}>{getDisp(akkolProb, 'description')}</Text>

                    <View style={styles.visualStatRow}>
                      <View style={styles.statBarBg}>
                        <View style={[styles.statBarFill, { width: `${akkolPct}%`, backgroundColor: '#4CAF50' }]} />
                      </View>
                      <Text style={[styles.statPct, { color: theme.colors.textSecondary }]}>{akkolPct}%</Text>
                    </View>
                    <Text style={[styles.probStatText, { color: theme.colors.textSecondary }]}>{getDisp(akkolProb, 'stats')}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t.globalFacts}</Text>
          <View style={styles.factsContainer}>
            {globalFacts.map((factItem, idx) => (
              <View key={idx} style={[styles.factCard, { backgroundColor: theme.colors.cardBackground, borderLeftColor: theme.colors.primary }]}> 
                <Text style={[styles.fact, { color: theme.colors.text }]}>{getDisp(factItem, 'fact')}</Text>
                <Text style={[styles.region, { color: theme.colors.textSecondary }]}>{getDisp(factItem, 'region')}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.chartPanel, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}> 
          <Text style={[styles.chartTitle, { color: theme.colors.text }]}>{t.environmentalOverview || 'Показатели состояния природы'}</Text>
          <View style={styles.chartRow}>
            <Text style={[styles.chartLabel, { color: theme.colors.textSecondary }]}>{t.airQuality}</Text>
            <View style={styles.chartBarBackground}>
              <View style={[styles.chartBar, { width: '68%' }]} />
            </View>
            <Text style={[styles.chartValue, { color: theme.colors.text }]}>68%</Text>
          </View>
          <View style={styles.chartRow}>
            <Text style={[styles.chartLabel, { color: theme.colors.textSecondary }]}>{t.waterResources}</Text>
            <View style={styles.chartBarBackground}>
              <View style={[styles.chartBar, { width: '54%' }]} />
            </View>
            <Text style={[styles.chartValue, { color: theme.colors.text }]}>54%</Text>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}> 
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t.publicProjects}</Text>
          {volunteerList.map((project) => {
             return (
               <View key={project.id} style={[styles.volunteerCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }] }>
                 <ImageBackground 
                   key={`${project.id}_${imageErrors[`proj_${project.id}`] ? 'err' : 'ok'}`}
                   source={{ uri: imageErrors[`proj_${project.id}`] ? `https://images.unsplash.com/featured/?nature,volunteer&sig=${project.id}` : project.image }} 
                   style={styles.volunteerImg} 
                   imageStyle={styles.volunteerImgRadius}
                   onError={() => setImageErrors(prev => ({ ...prev, [`proj_${project.id}`]: true }))}
                 >
                   <View style={styles.volunteerImgOverlay} />
                   <View style={styles.volunteerBadge}>
                      <Ionicons name="leaf" size={12} color="#FFF" />
                      <Text style={styles.volunteerBadgeTxt}>{t.ecologyTitle}</Text>
                   </View>
                 </ImageBackground>
                 <View style={styles.volunteerContent}>
                    <View style={styles.volunteerHeader}>
                      <Text style={[styles.volunteerTitle, { color: theme.colors.text }]}>{getDisp(project, 'title')}</Text>
                      <TouchableOpacity onPress={() => toggleFavorite(project)} style={styles.favBtn}>
                        <Ionicons 
                          name={favorites.some(fav => fav.id === project.id && fav.source === 'ecology') ? "heart" : "heart-outline"} 
                          size={24} 
                          color={favorites.some(fav => fav.id === project.id && fav.source === 'ecology') ? "#f44336" : "#666"} 
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={[styles.volunteerDesc, { color: theme.colors.textSecondary }]}>{getDisp(project, 'description')}</Text>
                    
                    <View style={[styles.volunteerFactBox, { backgroundColor: theme.colors.surface }]}> 
                       <Text style={[styles.volunteerEffLabel, { color: theme.colors.textSecondary }]}>{getDisp(project, 'effText')}</Text>
                       <Text style={[styles.volunteerEffValue, { color: theme.colors.text }]}>{project.effectiveness}%</Text>
                    </View>
                 </View>
               </View>
             );
          })}
        </View>

        <View style={[styles.callToAction, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}> 
          <Text style={[styles.ctaTitle, { color: theme.colors.text }]}>{t.ctaTitle}</Text>
          <Text style={[styles.ctaText, { color: theme.colors.textSecondary }]}>{t.ctaText}</Text>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FFF5',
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
    backgroundColor: 'rgba(5, 30, 20, 0.55)',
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
  headerSubtitle: {
    fontSize: 15,
    color: '#E8F6E8',
    marginTop: 6,
    lineHeight: 22,
    fontWeight: '600',
    maxWidth: '90%',
  },
  imageGallery: {
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 16,
  },
  largeEcoImage: {
    width: '100%',
    height: 200,
    justifyContent: 'flex-end',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  imageStyle: {
    opacity: 0.95,
  },
  imageOverlayGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 25, 10, 0.35)',
  },
  largeImageCaption: {
    color: '#F6FFF7',
    fontSize: 16,
    fontWeight: '800',
    padding: 16,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowRadius: 6,
    textShadowOffset: { width: 0, height: 2 },
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0B450F',
    marginBottom: 12,
  },
  comparisonTable: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#C9E6C0',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#E8F6E8',
    borderBottomWidth: 1,
    borderBottomColor: '#C9E6C0',
  },
  tableHeaderCell: {
    flex: 1,
    padding: 14,
    textAlign: 'center',
    fontWeight: '800',
    fontSize: 14,
    color: '#0B450F',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#EEF8EE',
  },
  tableCol: {
    flex: 1,
    padding: 16,
  },
  tableDivider: {
    width: 1,
    backgroundColor: '#EEF8EE',
  },
  probTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0B450F',
    marginBottom: 6,
  },
  probDesc: {
    fontSize: 12,
    color: '#2D6D30',
    lineHeight: 18,
    marginBottom: 12,
  },
  visualStatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  statBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: '#EAEAEA',
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 8,
  },
  statBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  statPct: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0B450F',
    width: 32,
  },
  probStatText: {
    fontSize: 11,
    color: '#4B7751',
    fontStyle: 'italic',
  },
  factsContainer: {
    gap: 12,
    paddingHorizontal: 20,
  },
  factCard: {
    backgroundColor: '#E8F6E8',
    borderRadius: 14,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#B6E6B2',
  },
  fact: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0B450F',
    lineHeight: 19,
    marginBottom: 6,
  },
  region: {
    fontSize: 11,
    color: '#4A904A',
  },
  chartPanel: {
    backgroundColor: '#F4FCF4',
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#D8E9D4',
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B450F',
    marginBottom: 16,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  chartLabel: {
    flex: 1,
    fontSize: 13,
    color: '#235225',
    fontWeight: '600',
  },
  chartBarBackground: {
    flex: 2,
    height: 10,
    backgroundColor: '#E7F0E7',
    borderRadius: 8,
    overflow: 'hidden',
    marginHorizontal: 12,
  },
  chartBar: {
    height: '100%',
    backgroundColor: '#7CBF74',
  },
  chartValue: {
    width: 36,
    fontSize: 12,
    color: '#2D592B',
    fontWeight: '700',
  },
  callToAction: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
    backgroundColor: '#B6E6B2',
    borderRadius: 16,
    padding: 18,
  },
  ctaTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B450F',
    marginBottom: 10,
  },
  ctaText: {
    fontSize: 13,
    color: '#0B450F',
    lineHeight: 20,
  },
  spacer: {
    height: 20,
  },
  volunteerCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 18,
    shadowColor: '#1A3C23',
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 3,
  },
  volunteerImg: {
    width: '100%',
    height: 140,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    padding: 12,
  },
  volunteerImgRadius: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  volunteerImgOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  volunteerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(11, 69, 15, 0.7)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  volunteerBadgeTxt: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  volunteerContent: {
    padding: 18,
  },
  volunteerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  volunteerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B450F',
    flex: 1,
  },
  favBtn: {
    padding: 5,
  },
  volunteerDesc: {
    fontSize: 13,
    color: '#2D6D30',
    lineHeight: 20,
    marginBottom: 14,
  },
  volunteerFactBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E8F6E8',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  volunteerEffLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B4D24',
  },
  volunteerEffValue: {
    fontSize: 18,
    fontWeight: '900',
    color: '#2D7A2A',
  }
});
