import React, { useState, useEffect } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { Loader } from '../components/Loader';
import { validators } from '../utils/validators';
import { noteService } from '../services/noteService';

type RootStackParamList = { EditNote: { noteId: string } };
type EditNoteScreenRouteProp = RouteProp<RootStackParamList, 'EditNote'>;

export const EditNoteScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const route = useRoute<EditNoteScreenRouteProp>();
  const { updateNote } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNote = async () => {
      const note = await noteService.getNoteById(route.params.noteId);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
      }
      setLoading(false);
    };
    loadNote();
  }, [route.params.noteId]);

  const handleSave = async () => {
    if (validators.isEmptyNote(title, content)) {
      Alert.alert('Empty Note', 'Please add content.');
      return;
    }
    await updateNote(route.params.noteId, { title: validators.sanitizeText(title), content: validators.sanitizeText(content) });
    navigation.goBack();
  };

  if (loading) return <Loader />;

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: theme.colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Header title="Edit Note" showBack onBackPress={() => navigation.goBack()} rightAction={{ icon: 'check', onPress: handleSave }} />
      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Input variant="title" placeholder="Title" value={title} onChangeText={setTitle} maxLength={100} autoFocus />
        <Input variant="content" placeholder="Start writing..." value={content} onChangeText={setContent} multiline style={styles.contentInput} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 16 },
  scrollContent: { paddingBottom: 32 },
  contentInput: { minHeight: 400 },
});
