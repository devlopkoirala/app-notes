import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { NoteCard } from '../components/NoteCard';
import { FloatingActionButton } from '../components/FloatingActionButton';
import { EmptyState } from '../components/EmptyState';
import { Loader } from '../components/Loader';
import { Note } from '../types/note';

type RootStackParamList = { Home: undefined; CreateNote: undefined; EditNote: { noteId: string }; NoteDetail: { noteId: string } };
type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { activeNotes, loading, deleteNote } = useNotes();
  const [searchQuery, setSearchQuery] = useState('');

  if (loading) return <Loader />;

  const filteredNotes = searchQuery.trim()
    ? activeNotes.filter(
        (note) =>
          note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          note.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : activeNotes;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Notes" />
      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search notes..."
          />
        </View>

        {filteredNotes.length === 0 ? (
          <EmptyState
            icon={searchQuery.trim() ? 'search' : 'edit-3'}
            title={searchQuery.trim() ? 'No results' : 'No notes yet'}
            description={
              searchQuery.trim()
                ? 'Try different keywords'
                : 'Tap + to create your first note'
            }
          />
        ) : (
          <FlatList
            data={filteredNotes}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <NoteCard
                note={item}
                onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
                onLongPress={() => {
                  Alert.alert('Delete?', 'Are you sure?', [
                    { text: 'Cancel' },
                    { text: 'Delete', style: 'destructive', onPress: () => deleteNote(item.id) },
                  ]);
                }}
                index={index}
              />
            )}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      <FloatingActionButton onPress={() => navigation.navigate('CreateNote')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 16 },
  searchContainer: { marginBottom: 16 },
  listContent: { paddingBottom: 100 },
});
