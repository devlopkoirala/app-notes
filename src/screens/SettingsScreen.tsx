import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';
import { Header } from '../components/Header';

export const SettingsScreen: React.FC = () => {
  const { theme, themeMode, toggleTheme } = useTheme();
  const { clearAllNotes, notes } = useNotes();

  const getThemeIcon = () => {
    switch (themeMode) {
      case 'light': return 'sun';
      case 'dark': return 'moon';
      case 'auto': return 'smartphone';
      default: return 'sun';
    }
  };

  const getThemeLabel = () => {
    switch (themeMode) {
      case 'light': return 'Light';
      case 'dark': return 'Dark';
      case 'auto': return 'Auto';
      default: return 'Light';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Settings" />
      <ScrollView style={styles.content}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Appearance</Text>
        <TouchableOpacity
          style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={toggleTheme}
          activeOpacity={0.7}
        >
          <View style={styles.settingLeft}>
            <Feather name={getThemeIcon()} size={24} color={theme.colors.text} />
            <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Theme</Text>
          </View>
          <Text style={[styles.settingValue, { color: theme.colors.textSecondary }]}>{getThemeLabel()}</Text>
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Data</Text>
        <TouchableOpacity
          style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => { Alert.alert('Clear All?', `Delete all ${notes.length} notes?`, [{ text: 'Cancel' }, { text: 'Delete', style: 'destructive', onPress: async () => { await clearAllNotes(); Alert.alert('Cleared', 'All notes deleted.'); } }]); }}
          activeOpacity={0.7}
        >
          <View style={styles.settingLeft}>
            <Feather name="trash-2" size={24} color={theme.colors.error} />
            <Text style={[styles.settingLabel, { color: theme.colors.error }]}>Clear All Notes</Text>
          </View>
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>About</Text>
        <View style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <View style={styles.settingLeft}>
            <Feather name="info" size={24} color={theme.colors.text} />
            <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Version</Text>
          </View>
          <Text style={[styles.settingValue, { color: theme.colors.textSecondary }]}>1.0.0</Text>
        </View>

        <View style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <View style={styles.settingLeft}>
            <Feather name="file-text" size={24} color={theme.colors.text} />
            <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Total Notes</Text>
          </View>
          <Text style={[styles.settingValue, { color: theme.colors.textSecondary }]}>{notes.length}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '600', textTransform: 'uppercase', marginBottom: 12, marginTop: 24 },
  settingItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  settingLabel: { fontSize: 16, fontWeight: '500' },
  settingValue: { fontSize: 16 },
});
