import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Note } from '../types/note';
import { useTheme } from '../context/ThemeContext';
import { formatDate, generatePreview } from '../utils/helpers';

interface NoteCardProps {
  note: Note;
  onPress: () => void;
  onLongPress?: () => void;
  index: number;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  onPress,
  onLongPress,
  index,
}) => {
  const { theme } = useTheme();

  return (
    <AnimatedTouchable
      entering={FadeInDown.delay(index * 50)
        .duration(300)
        .springify()}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
        theme.shadows.sm,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {note.isPinned && (
            <Feather name="star" size={16} color={theme.colors.accent} />
          )}
          {note.isFavorite && (
            <Feather name="heart" size={16} color={theme.colors.error} />
          )}
        </View>
        <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
          {formatDate(note.updatedAt)}
        </Text>
      </View>

      <Text
        style={[styles.title, { color: theme.colors.text }]}
        numberOfLines={2}
      >
        {note.title || 'Untitled'}
      </Text>

      {note.content && (
        <Text
          style={[styles.preview, { color: theme.colors.textSecondary }]}
          numberOfLines={3}
        >
          {generatePreview(note.content, 150)}
        </Text>
      )}
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    gap: 8,
  },
  date: {
    fontSize: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  preview: {
    fontSize: 14,
    lineHeight: 20,
  },
});
