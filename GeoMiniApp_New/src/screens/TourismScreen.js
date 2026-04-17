import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View, SafeAreaView, Image, TouchableOpacity, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TRANSLATIONS } from '../translations';

const places = [
  {
    id: 1,
    nameKz: 'Ақкөл Орталық Саябағы',
    nameRu: 'Центральный Парк Акколь',
    nameEn: 'Akkol Central Park',
    typeKz: 'Саябақ', typeRu: 'Парк', typeEn: 'Park',
    rating: 4.5,
    totalReviews: 120,
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&q=80&w=800',
    descriptionKz: 'Демалуға және серуендеуге арналған тамаша орын.',
    descriptionRu: 'Отличное место для отдыха и прогулок с семьей.',
    descriptionEn: 'A great place for resting and walking with family.'
  },
  {
    id: 2,
    nameKz: 'Эко-Қонақ үй "Жасыл Орман"',
    nameRu: 'Эко-Отель "Зеленый Лес"',
    nameEn: 'Eco Hotel "Green Forest"',
    typeKz: 'Қонақ үй', typeRu: 'Отель', typeEn: 'Hotel',
    rating: 4.8,
    totalReviews: 315,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    descriptionKz: 'Табиғат аясындағы жайлы қонақ үй. Көлге жақын орналасқан.',
    descriptionRu: 'Уютный отель на лоне природы с видом на лес.',
    descriptionEn: 'Cozy hotel in the lap of nature with a forest view.'
  },
  {
    id: 3,
    nameKz: 'Ақкөл Курорты',
    nameRu: 'Курорт Акколь',
    nameEn: 'Akkol Resort',
    typeKz: 'Курорт', typeRu: 'Курорт', typeEn: 'Resort',
    rating: 4.6,
    totalReviews: 243,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
    descriptionKz: 'Денсаулықты жақсартуға арналған кешен.',
    descriptionRu: 'Комплекс для восстановления здоровья и отдыха.',
    descriptionEn: 'Complex for health recovery and rest.'
  },
  {
    id: 4,
    nameKz: 'Тарихи Өлкетану Мұражайы',
    nameRu: 'Историко-Краеведческий Музей',
    nameEn: 'Local History Museum',
    typeKz: 'Мұражай', typeRu: 'Музей', typeEn: 'Museum',
    rating: 4.2,
    totalReviews: 89,
    image: 'https://images.unsplash.com/photo-1564399580075-5dfe19c205f3?auto=format&fit=crop&q=80&w=800',
    descriptionKz: 'Ақкөл аймағының тарихы мен мәдениеті туралы бай экспозиция.',
    descriptionRu: 'Богатая экспозиция об истории и культуре Аккольского края.',
    descriptionEn: 'Rich exposition about the history and culture of the Akkol region.'
  },
  {
    id: 5,
    nameKz: 'Ғарыш Байланыс Орталығы',
    nameRu: 'Центр Космической Связи',
    nameEn: 'Space Communication Center',
    typeKz: 'Технология', typeRu: 'Технология', typeEn: 'Tech',
    rating: 4.9,
    totalReviews: 412,
    image: 'https://images.unsplash.com/photo-1541888052156-f4ce0cbf59fa?auto=format&fit=crop&q=80&w=800',
    descriptionKz: 'Қазақстанның жерсеріктерін басқаратын стратегиялық нысан.',
    descriptionRu: 'Стратегический объект управления спутниками Казахстана.',
    descriptionEn: 'Strategic facility managing Kazakhstan`s satellites.'
  },
  {
    id: 6,
    nameKz: 'Қарағайлы Орман Соқпағы',
    nameRu: 'Тропа Соснового Бора',
    nameEn: 'Pine Forest Trail',
    typeKz: 'Табиғат', typeRu: 'Природа', typeEn: 'Nature',
    rating: 4.8,
    totalReviews: 530,
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=800',
    descriptionKz: 'Таза ауа және әдемі пейзаждары бар ұзын жаяу жүргіншілер соқпағы.',
    descriptionRu: 'Длинная пешеходная тропа с чистым воздухом и живописными пейзажами.',
    descriptionEn: 'Long hiking trail with fresh air and picturesque landscapes.'
  }
];

export const TourismScreen = ({ language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.kz;

  const [ratings, setRatings] = useState({});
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
    const langKey = language.charAt(0).toUpperCase() + language.slice(1);
    return item[`${propBase}${langKey}`] || item[`${propBase}Ru`];
  }

  return (
    <SafeAreaView style={styles.container}>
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

        <View style={styles.contentBody}>
          <View style={styles.infoBox}>
            <Text style={styles.infoBoxTitle}>{t.touristInfo}</Text>
            <Text style={styles.infoBoxText}>🚕 {t.taxiText}</Text>
            <Text style={styles.infoBoxText}>🏥 {t.medText}</Text>
            <Text style={styles.infoBoxText}>ℹ️ {t.infoCenter}</Text>
          </View>

          {places.map((place) => {
            const currentRating = ratings[place.id] || place.rating;
            return (
              <TouchableOpacity key={place.id} style={styles.placeCard} activeOpacity={0.9}>
                <Image source={{ uri: place.image }} style={styles.placeImage} />
                <View style={styles.placeInfo}>
                  <View>
                    <View style={styles.placeHeader}>
                      <Text style={styles.placeName} numberOfLines={2}>{getProp(place, 'name')}</Text>
                      <TouchableOpacity onPress={() => toggleFavorite(place)} style={styles.favBtn}>
                        <Ionicons 
                          name={favorites.some(fav => fav.id === place.id && fav.source === 'tourism') ? "heart" : "heart-outline"} 
                          size={24} 
                          color={favorites.some(fav => fav.id === place.id && fav.source === 'tourism') ? "#f44336" : "#666"} 
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.placeType}>{getProp(place, 'type')}</Text>
                    <Text style={styles.placeDesc} numberOfLines={3}>{getProp(place, 'description')}</Text>
                  </View>
                  
                  <View style={styles.ratingContainer}>
                    <View style={styles.ratingRow}>
                       {[1, 2, 3, 4, 5].map((star) => (
                         <TouchableOpacity key={star} onPress={() => handleRate(place.id, star)}>
                           <Ionicons 
                             name={star <= (ratings[place.id] || Math.round(place.rating)) ? "star" : "star-outline"} 
                             size={22} 
                             color={star <= (ratings[place.id] || Math.round(place.rating)) ? "#FFB300" : "#C8E6C9"} 
                           />
                         </TouchableOpacity>
                       ))}
                    </View>
                    <Text style={styles.globalRatingText}>
                      {ratings[place.id] 
                        ? `${t.yourRating || 'Оценка:'} ${ratings[place.id]} • ` 
                        : ''}
                      (Общая: {place.rating}/5)
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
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
    paddingTop: 20,
  },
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
  placeCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#0B450F',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 4,
    flexDirection: 'row',
    minHeight: 160,
  },
  placeImage: {
    width: 130,
    height: 'auto',
  },
  placeInfo: {
    flex: 1,
    padding: 16,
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
    fontSize: 16,
    fontWeight: '800',
    color: '#0B450F',
    lineHeight: 20,
  },
  placeType: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2D7A2A',
    marginBottom: 6,
  },
  placeDesc: {
    fontSize: 13,
    color: '#4B7751',
    lineHeight: 18,
    marginBottom: 12,
  },
  ratingContainer: {
    marginTop: 'auto',
  },
  ratingRow: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 4,
  },
  globalRatingText: {
    fontSize: 11,
    color: '#4B7751',
    fontWeight: '600',
  }
});
