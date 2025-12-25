import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { NoteCard } from '../components/NoteCard';
import { EmptyState } from '../components/EmptyState';
import { Loader } from '../components/Loader';

export const FavoritesScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<any>();
  const { favoriteNotes, loading, deleteNote } = useNotes();
  const [searchQuery, setSearchQuery] = useState('');

  if (loading) return <Loader />;

  const filteredNotes = searchQuery.trim()
    ? favoriteNotes.filter((note) => note.title.toLowerCase().includes(searchQuery.toLowerCase()) || note.content.toLowerCase().includes(searchQuery.toLowerCase()))
    : favoriteNotes;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Favorites" />
      <View style={styles.content}>
        {favoriteNotes.length > 0 && <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search favorites..." />}
        {filteredNotes.length === 0 ? (
          <EmptyState icon="heart" title="No favorites" description="Mark notes as favorites to see them here" />
        ) : (
          <FlatList
            data={filteredNotes}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <NoteCard
                note={item}
                onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
                onLongPress={() => { Alert.alert('Delete?', 'Sure?', [{ text: 'Cancel' }, { text: 'Delete', style: 'destructive', onPress: () => deleteNote(item.id) }]); }}
                index={index}
              />
            )}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 16 },
  listContent: { paddingBottom: 32 },
});
