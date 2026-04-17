import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View, SafeAreaView, TouchableOpacity, TextInput, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { TRANSLATIONS } from '../translations';

const STORAGE_KEYS = {
  FAVORITES: 'favorites',
  NOTES: 'notes',
};

export const CartScreen = ({ language, theme }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.kz;
  const [favorites, setFavorites] = useState([]);
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const favData = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
      if (favData) setFavorites(JSON.parse(favData));

      const notesData = await AsyncStorage.getItem(STORAGE_KEYS.NOTES);
      if (notesData) setNotes(JSON.parse(notesData));
    } catch (e) {
      console.warn('Load data error', e);
    }
  };

  const removeFavorite = async (id) => {
    const updated = favorites.filter(fav => fav.id !== id);
    setFavorites(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
  };

  const addNote = async () => {
    if (newNote.trim()) {
      const note = { id: Date.now(), text: newNote, date: new Date().toISOString() };
      const updated = [...notes, note];
      setNotes(updated);
      setNewNote('');
      await AsyncStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(updated));
    }
  };

  const removeNote = async (id) => {
    const updated = notes.filter(note => note.id !== id);
    setNotes(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(updated));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{t.cart}</Text>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.primary }]}>{t.cart}</Text>
          {favorites.length === 0 ? (
            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>{t.noFavorites}</Text>
          ) : (
            favorites.map((fav) => (
              <View key={fav.id} style={[styles.favItem, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}>
                <Text style={[styles.favName, { color: theme.colors.text }]}>{fav.name}</Text>
                <Text style={[styles.favDesc, { color: theme.colors.textSecondary }]}>{fav.description}</Text>
                <TouchableOpacity onPress={() => removeFavorite(fav.id)} style={[styles.removeBtn, { backgroundColor: '#f44336' }]}>
                  <Ionicons name="trash" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.primary }]}>{t.notebook}</Text>
          <View style={styles.noteInputContainer}>
            <TextInput
              style={[styles.noteInput, { backgroundColor: theme.colors.surface, color: theme.colors.text, borderColor: theme.colors.border }]}
              placeholder={t.addNote + "..."}
              placeholderTextColor={theme.colors.textSecondary}
              value={newNote}
              onChangeText={setNewNote}
              multiline
            />
            <TouchableOpacity onPress={addNote} style={[styles.addNoteBtn, { backgroundColor: theme.colors.primary }]}>
              <Ionicons name="add" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
          {notes.map((note) => (
            <View key={note.id} style={[styles.noteItem, { backgroundColor: theme.colors.cardBackground, borderColor: theme.colors.border }]}>
              <Text style={[styles.noteText, { color: theme.colors.text }]}>{note.text}</Text>
              <Text style={[styles.noteDate, { color: theme.colors.textSecondary }]}>{new Date(note.date).toLocaleDateString()}</Text>
              <TouchableOpacity onPress={() => removeNote(note.id)} style={[styles.removeBtn, { backgroundColor: '#f44336' }]}>
                <Ionicons name="trash" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  favItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  favName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  favDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  removeBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#f44336',
    borderRadius: 20,
    padding: 5,
  },
  noteInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  noteInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    minHeight: 60,
    backgroundColor: '#fff',
    marginRight: 10,
  },
  addNoteBtn: {
    backgroundColor: '#4CAF50',
    borderRadius: 25,
    padding: 10,
  },
  noteItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noteText: {
    fontSize: 16,
    color: '#333',
  },
  noteDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
});
