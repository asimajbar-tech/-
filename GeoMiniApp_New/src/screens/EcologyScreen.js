import { ScrollView, StyleSheet, Text, View, SafeAreaView, ImageBackground, TouchableOpacity } from 'react-native';
import { TRANSLATIONS } from '../translations';
import { ecologyData, volunteerProjects } from '../data/content';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect } from 'react';

const ecologicalImages = [
  {
    uri: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    caption: 'Лесные зоны и водные ресурсы',
  },
  {
    uri: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    caption: 'Туристические коридоры открытой природы',
  },
];

export const EcologyScreen = ({ language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;

  const [favorites, setFavorites] = useState([]);
  const STORAGE_KEY_FAVORITES = 'favorites';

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
      const getProp = (base) => project[`${base}${language.charAt(0).toUpperCase() + language.slice(1)}`] || project[`${base}Ru`];
      const favItem = {
        id: project.id,
        source: 'ecology',
        name: getProp('title'),
        description: getProp('description'),
        image: project.image,
      };
      updated = [...favorites, favItem];
    }
    setFavorites(updated);
    await AsyncStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(updated));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200' }}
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
          {ecologicalImages.map((item, idx) => (
            <ImageBackground key={idx} source={{ uri: item.uri }} style={styles.largeEcoImage} imageStyle={styles.imageStyle}>
              <View style={styles.imageOverlayGradient} />
              <Text style={styles.largeImageCaption}>{item.caption}</Text>
            </ImageBackground>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.problemsAstana} vs {t.problemsAkkol}</Text>
          <View style={styles.comparisonTable}>
            <View style={styles.tableHeaderRow}>
               <Text style={styles.tableHeaderCell}>{t.astanaLabel}</Text>
               <Text style={styles.tableHeaderCell}>{t.akkolLabel}</Text>
            </View>
            {ecologyData.astanaProblems.map((astanaProb, idx) => {
              const akkolProb = ecologyData.akkolProblems[idx] || {};
              // fake a stat percentage for visual graphs
              const astanaPct = [85, 75, 90][idx] || 50; 
              const akkolPct = [30, 45, 20][idx] || 30;
              return (
                <View key={idx} style={styles.tableRow}>
                  {/* Left Column: Astana */}
                  <View style={styles.tableCol}>
                    <Text style={styles.probTitle}>{astanaProb.title}</Text>
                    <Text style={styles.probDesc}>{astanaProb.description}</Text>
                    
                    <View style={styles.visualStatRow}>
                      <View style={styles.statBarBg}>
                        <View style={[styles.statBarFill, { width: `${astanaPct}%`, backgroundColor: '#CF5C5C' }]} />
                      </View>
                      <Text style={styles.statPct}>{astanaPct}%</Text>
                    </View>
                    <Text style={styles.probStatText}>{astanaProb.stats}</Text>
                  </View>
                  
                  <View style={styles.tableDivider} />

                  {/* Right Column: Akkol */}
                  <View style={styles.tableCol}>
                    <Text style={styles.probTitle}>{akkolProb.title}</Text>
                    <Text style={styles.probDesc}>{akkolProb.description}</Text>

                    <View style={styles.visualStatRow}>
                      <View style={styles.statBarBg}>
                        <View style={[styles.statBarFill, { width: `${akkolPct}%`, backgroundColor: '#4CAF50' }]} />
                      </View>
                      <Text style={styles.statPct}>{akkolPct}%</Text>
                    </View>
                    <Text style={styles.probStatText}>{akkolProb.stats}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>


        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.globalFacts}</Text>
          <View style={styles.factsContainer}>
            {ecologyData.globalFacts.map((factItem, idx) => (
              <View key={idx} style={styles.factCard}>
                <Text style={styles.fact}>{factItem.fact}</Text>
                <Text style={styles.region}>{factItem.region}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.chartPanel}>
          <Text style={styles.chartTitle}>{t.environmentalOverview || 'Показатели состояния природы'}</Text>
          <View style={styles.chartRow}>
            <Text style={styles.chartLabel}>{t.airQuality}</Text>
            <View style={styles.chartBarBackground}>
              <View style={[styles.chartBar, { width: '68%' }]} />
            </View>
            <Text style={styles.chartValue}>68%</Text>
          </View>
          <View style={styles.chartRow}>
            <Text style={styles.chartLabel}>{t.waterResources}</Text>
            <View style={styles.chartBarBackground}>
              <View style={[styles.chartBar, { width: '54%' }]} />
            </View>
            <Text style={styles.chartValue}>54%</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.publicProjects}</Text>
          {volunteerProjects.map((project) => {
             const getProp = (base) => project[`${base}${language.charAt(0).toUpperCase() + language.slice(1)}`] || project[`${base}Ru`];
             return (
               <View key={project.id} style={styles.volunteerCard}>
                 <ImageBackground source={{ uri: project.image }} style={styles.volunteerImg} imageStyle={styles.volunteerImgRadius}>
                   <View style={styles.volunteerImgOverlay} />
                   <View style={styles.volunteerBadge}>
                      <Ionicons name="leaf" size={12} color="#FFF" />
                      <Text style={styles.volunteerBadgeTxt}>Volunteers</Text>
                   </View>
                 </ImageBackground>
                 <View style={styles.volunteerContent}>
                    <View style={styles.volunteerHeader}>
                      <Text style={styles.volunteerTitle}>{getProp('title')}</Text>
                      <TouchableOpacity onPress={() => toggleFavorite(project)} style={styles.favBtn}>
                        <Ionicons 
                          name={favorites.some(fav => fav.id === project.id && fav.source === 'ecology') ? "heart" : "heart-outline"} 
                          size={24} 
                          color={favorites.some(fav => fav.id === project.id && fav.source === 'ecology') ? "#f44336" : "#666"} 
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.volunteerDesc}>{getProp('description')}</Text>
                    
                    <View style={styles.volunteerFactBox}>
                       <Text style={styles.volunteerEffLabel}>{getProp('effText')}</Text>
                       <Text style={styles.volunteerEffValue}>{project.effectiveness}%</Text>
                    </View>
                 </View>
               </View>
             );
          })}
        </View>

        <View style={styles.callToAction}>
          <Text style={styles.ctaTitle}>{t.ctaTitle}</Text>
          <Text style={styles.ctaText}>{t.ctaText}</Text>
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
