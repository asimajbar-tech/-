import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View, SafeAreaView, Image, TouchableOpacity, ImageBackground, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TRANSLATIONS } from '../translations';
import { touristPlaces, tourismCategories } from '../data/content';

export const TourismScreen = ({ language, theme }) => {
  const currentLanguage = language ?? 'kz';
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.kz;

  const [ratings, setRatings] = useState({});
  const [favorites, setFavorites] = useState([]);
  const [imageErrors, setImageErrors] = useState({});
  const [retryErrors, setRetryErrors] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('attractions');

  const STORAGE_KEY_FAVORITES = 'favorites';
  const getCategoryKeyword = (cat) => {
    const keywords = {
      attractions: 'landmark,monument',
      hotels: 'hotel,room',
      restaurants: 'restaurant,food',
      cafes: 'cafe,coffee',
      parks: 'park,nature',
      hostels: 'hostel,dorm',
    };
    return keywords[cat] || 'nature';
  };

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

  const toggleFavorite = async (place) => {
    const isFav = favorites.some(fav => fav.id === place.id && fav.source === 'tourism');
    let updated;
    if (isFav) {
      updated = favorites.filter(fav => !(fav.id === place.id && fav.source === 'tourism'));
    } else {
      const favItem = {
        id: place.id,
        source: 'tourism',
        name: getProp(place, 'name'),
        description: getProp(place, 'description'),
        image: place.image,
      };
      updated = [...favorites, favItem];
    }
    setFavorites(updated);
    await AsyncStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(updated));
  };

  const handleRate = (id, star) => {
    setRatings(prev => ({ ...prev, [id]: star }));
  };

  const getProp = (item, propBase) => {
    const langKey = `${currentLanguage?.charAt(0)?.toUpperCase() || 'K'}${currentLanguage?.slice(1) || 'z'}`;
    return item[`${propBase}${langKey}`] || item[`${propBase}Ru`];
  };

  const openLink = async (url) => {
    try {
      if (url && url.startsWith('http')) {
        await Linking.openURL(url);
      } else {
        Alert.alert(t.alertLinkError, t.errorGeneric);
      }
    } catch (error) {
      console.warn('Error opening link:', error);
      Alert.alert(t.errorGeneric, t.errorGeneric);
    }
  };

  const openPhone = (phone) => {
    if (phone) {
      const phoneNumber = phone.split(' ')[0].replace(/[^\d+]/g, '');
      Linking.openURL(`tel:${phoneNumber}`).catch(err => 
        Alert.alert(t.errorGeneric, t.alertCallError)
      );
    }
  };

  // Переводы категорий
  const categoryLabels = {
    attractions: t.catAttractions,
    hotels: t.catHotels,
    restaurants: t.catRestaurants,
    cafes: t.catCafes,
    parks: t.catParks,
    hostels: t.catHostels,
  };

  // Фильтруем места по выбранной категории
  const filteredPlaces = touristPlaces.filter(place => place.category === selectedCategory);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}> 
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=1200' }}
          style={styles.headerBackground}
          imageStyle={styles.headerBgImage}
        >
          <View style={styles.headerOverlay} />
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>{t.tourismScreenTitle}</Text>
            <Text style={styles.headerSubtitle}>{t.tourismScreenDesc}</Text>
          </View>
        </ImageBackground>

        <View style={[styles.contentBody, { backgroundColor: theme.colors.surface }]}> 
          {/* КАТЕГОРИИ ВКЛАДОК */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
          >
            {Object.entries(tourismCategories).map(([key, value]) => (
              <TouchableOpacity
                key={key}
                style={[
                  styles.categoryButton,
                  selectedCategory === value && [
                    styles.categoryButtonActive,
                    { backgroundColor: theme.colors.primary }
                  ],
                  { borderColor: theme.colors.border }
                ]}
                onPress={() => setSelectedCategory(value)}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedCategory === value 
                      ? { color: '#FFF', fontWeight: '700' }
                      : { color: theme.colors.textSecondary }
                  ]}
                >
                  {categoryLabels[key]}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* ИНФОРМАЦИОННЫЙ БЛОК */}
          <View style={[styles.infoBox, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}> 
            <Text style={[styles.infoBoxTitle, { color: theme.colors.text }]}>{t.touristInfo}</Text>
            <Text style={[styles.infoBoxText, { color: theme.colors.textSecondary }]}>🚕 {t.taxiText}</Text>
            <Text style={[styles.infoBoxText, { color: theme.colors.textSecondary }]}>🏥 {t.medText}</Text>
            <Text style={[styles.infoBoxText, { color: theme.colors.textSecondary }]}>ℹ️ {t.infoCenter}</Text>
          </View>

          {/* КАРТОЧКИ МЕСТ */}
          {filteredPlaces.length > 0 ? (
            filteredPlaces.map((place) => {
              const currentRating = ratings[place.id] || place.rating;
              const searchQuery = place.nameEn ? place.nameEn.replace(/ /g, ',') : getCategoryKeyword(place.category);
              const fallbackUnsplash = `https://images.unsplash.com/featured/?${searchQuery}&sig=${place.id}`;
              const fallbackPicsum = `https://picsum.photos/seed/${place.id + 100}/800/600`;
              
              let currentUrl = place.image;
              if (imageErrors[place.id]) currentUrl = fallbackUnsplash;
              if (retryErrors[place.id]) currentUrl = fallbackPicsum;
              
              return (
                <TouchableOpacity 
                  key={place.id} 
                  style={[styles.placeCard, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}
                  activeOpacity={0.9}
                  onPress={() => place.website && openLink(place.website)}
                >
                    <View style={styles.imageContainer}>
                      <Image 
                        key={`${place.id}_${imageErrors[place.id] ? 'e1' : 'o'}_${retryErrors[place.id] ? 'e2' : 'o'}`}
                        source={{ uri: currentUrl }} 
                        style={styles.placeImage}
                        resizeMode="cover"
                        onError={() => {
                          if (!imageErrors[place.id]) {
                            setImageErrors(prev => ({ ...prev, [place.id]: true }));
                          } else if (!retryErrors[place.id]) {
                            setRetryErrors(prev => ({ ...prev, [place.id]: true }));
                          }
                        }}
                      />
                    </View>
                  <View style={styles.placeInfo}>
                    <View>
                      {/* НАЗВАНИЕ И ИЗБРАННОЕ */}
                      <View style={styles.placeHeader}>
                        <Text style={[styles.placeName, { color: theme.colors.text }]} numberOfLines={2}>
                          {getProp(place, 'name')}
                        </Text>
                        <TouchableOpacity onPress={() => toggleFavorite(place)} style={styles.favBtn}>
                          <Ionicons 
                            name={favorites.some(fav => fav.id === place.id && fav.source === 'tourism') ? "heart" : "heart-outline"} 
                            size={24} 
                            color={favorites.some(fav => fav.id === place.id && fav.source === 'tourism') ? "#f44336" : "#666"} 
                          />
                        </TouchableOpacity>
                      </View>

                      {/* ОПИСАНИЕ */}
                      <Text style={[styles.placeDesc, { color: theme.colors.textSecondary }]} numberOfLines={2}>
                        {getProp(place, 'description')}
                      </Text>

                      {/* ИНФОРМАЦИОННЫЕ СТРОКИ */}
                      {getProp(place, 'address') && (
                        <TouchableOpacity style={styles.infoLine} onPress={() => openLink(place.website)}>
                          <Ionicons name="location" size={14} color="#0B450F" style={styles.infoIcon} />
                          <Text style={[styles.infoText, { color: theme.colors.text }]} numberOfLines={1}>
                            {getProp(place, 'address')}
                          </Text>
                        </TouchableOpacity>
                      )}

                      {place.phone && (
                        <TouchableOpacity style={styles.infoLine} onPress={() => openPhone(place.phone)}>
                          <Ionicons name="call" size={14} color="#0B450F" style={styles.infoIcon} />
                          <Text style={[styles.infoText, { color: theme.colors.text }]} numberOfLines={1}>
                            {place.phone}
                          </Text>
                        </TouchableOpacity>
                      )}

                      {place.hours && (
                        <View style={styles.infoLine}>
                          <Ionicons name="time" size={14} color="#0B450F" style={styles.infoIcon} />
                          <Text style={[styles.infoText, { color: theme.colors.text }]} numberOfLines={1}>
                            {place.hours}
                          </Text>
                        </View>
                      )}

                      {place.price && (
                        <View style={styles.infoLine}>
                          <Ionicons name="pricetag" size={14} color="#0B450F" style={styles.infoIcon} />
                          <Text style={[styles.infoText, { color: theme.colors.text }]} numberOfLines={1}>
                            {place.price}
                          </Text>
                        </View>
                      )}
                    </View>
                    
                    {/* РЕЙТИНГ */}
                    <View style={styles.ratingContainer}>
                      <View style={styles.ratingRow}>
                         {[1, 2, 3, 4, 5].map((star) => (
                           <TouchableOpacity key={star} onPress={() => handleRate(place.id, star)}>
                             <Ionicons 
                                name={star <= currentRating ? "star" : "star-outline"} 
                                size={18} 
                                color={star <= currentRating ? "#FFB300" : "#C8E6C9"} 
                             />
                           </TouchableOpacity>
                         ))}
                      </View>
                      <Text style={[styles.globalRatingText, { color: theme.colors.textSecondary }]}>
                        ({place.rating}/5) • {place.reviews} {t.reviewsLabel}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search" size={48} color={theme.colors.textSecondary} />
              <Text style={[styles.emptyStateText, { color: theme.colors.textSecondary }]}>
                {t.noPlaces}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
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
  headerBackground: {
    paddingHorizontal: 20,
    paddingTop: 110,
    paddingBottom: 24,
    justifyContent: 'flex-end',
  },
  headerBgImage: {
    opacity: 0.9,
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 30, 20, 0.45)',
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
  contentBody: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  // КАТЕГОРИИ
  categoriesContainer: {
    marginBottom: 16,
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  categoryButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1.5,
    justifyContent: 'center',
  },
  categoryButtonActive: {
    borderColor: '#0B450F',
  },
  categoryButtonText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  // ИНФОРМАЦИОННЫЙ БЛОК
  infoBox: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#C8E6C9',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#1B4D24',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  infoBoxTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B450F',
    marginBottom: 8,
  },
  infoBoxText: {
    fontSize: 14,
    color: '#2D6D30',
    lineHeight: 24,
    fontWeight: '500',
  },
  // КАРТОЧКА МЕСТА
  placeCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#0B450F',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 4,
    minHeight: 200,
  },
  imageContainer: {
    width: '100%',
    height: 180,
    backgroundColor: '#E7F1E9',
    overflow: 'hidden',
  },
  placeImage: {
    width: '100%',
    height: '100%',
  },
  placeInfo: {
    flex: 1,
    padding: 14,
    justifyContent: 'space-between',
  },
  placeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  favBtn: {
    padding: 5,
  },
  placeName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0B450F',
    lineHeight: 20,
    flex: 1,
    marginRight: 8,
  },
  placeDesc: {
    fontSize: 12,
    color: '#4B7751',
    lineHeight: 16,
    marginBottom: 6,
  },
  // ИНФОРМАЦИОННЫЕ СТРОКИ
  infoLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  infoIcon: {
    marginRight: 6,
    width: 16,
  },
  infoText: {
    fontSize: 11,
    color: '#0B450F',
    flex: 1,
  },
  // РЕЙТИНГ
  ratingContainer: {
    marginTop: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    gap: 3,
    marginBottom: 3,
  },
  globalRatingText: {
    fontSize: 10,
    color: '#4B7751',
    fontWeight: '600',
  },
  // ПУСТАЯ СОСТОЯНИЕ
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 14,
    marginTop: 10,
    fontWeight: '500',
  },
});
