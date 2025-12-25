import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { validators } from '../utils/validators';

export const CreateNoteScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const { createNote } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSave = async () => {
    if (validators.isEmptyNote(title, content)) {
      Alert.alert('Empty Note', 'Please add content.');
      return;
    }
    await createNote({ title: validators.sanitizeText(title), content: validators.sanitizeText(content) });
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: theme.colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Header title="New Note" showBack onBackPress={() => navigation.goBack()} rightAction={{ icon: 'check', onPress: handleSave }} />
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
