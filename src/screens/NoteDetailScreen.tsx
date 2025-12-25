import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';
import { Header } from '../components/Header';
import { Loader } from '../components/Loader';
import { Note } from '../types/note';
import { noteService } from '../services/noteService';
import { formatDateTime } from '../utils/helpers';
import { Feather } from '@expo/vector-icons';

type RootStackParamList = { NoteDetail: { noteId: string } };
type NoteDetailScreenRouteProp = RouteProp<RootStackParamList, 'NoteDetail'>;

export const NoteDetailScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const route = useRoute<NoteDetailScreenRouteProp>();
  const { deleteNote, toggleFavorite, toggleArchive } = useNotes();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNote = async () => {
      const n = await noteService.getNoteById(route.params.noteId);
      setNote(n);
      setLoading(false);
    };
    loadNote();
  }, [route.params.noteId]);

  if (loading || !note) return <Loader />;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Note" showBack onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{note.title || 'Untitled'}</Text>
        <Text style={[styles.date, { color: theme.colors.textSecondary }]}>{formatDateTime(note.updatedAt)}</Text>
        <Text style={[styles.contentText, { color: theme.colors.text }]}>{note.content}</Text>
      </ScrollView>
      <View style={[styles.actions, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }]}>
        <TouchableOpacity style={styles.actionButton} onPress={() => { toggleFavorite(route.params.noteId); }} activeOpacity={0.7}>
          <Feather name="heart" size={24} color={note.isFavorite ? theme.colors.error : theme.colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => { toggleArchive(route.params.noteId); navigation.goBack(); }} activeOpacity={0.7}>
          <Feather name="archive" size={24} color={theme.colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => { Alert.alert('Delete?', 'Sure?', [{ text: 'Cancel' }, { text: 'Delete', style: 'destructive', onPress: async () => { await deleteNote(route.params.noteId); navigation.goBack(); } }]); }} activeOpacity={0.7}>
          <Feather name="trash-2" size={24} color={theme.colors.error} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 16 },
  scrollContent: { paddingBottom: 32 },
  title: { fontSize: 32, fontWeight: '700', marginBottom: 12 },
  date: { fontSize: 14, marginBottom: 24 },
  contentText: { fontSize: 16, lineHeight: 24 },
  actions: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 16, borderTopWidth: 1 },
  actionButton: { alignItems: 'center', gap: 4 },
});
