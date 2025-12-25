import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface InputProps extends TextInputProps {
  variant?: 'title' | 'content';
}

export const Input: React.FC<InputProps> = ({ variant = 'content', style, ...props }) => {
  const { theme } = useTheme();

  const inputStyles = [
    styles.base,
    variant === 'title' ? styles.title : styles.content,
    { color: theme.colors.text },
    style,
  ];

  return (
    <TextInput
      style={inputStyles}
      placeholderTextColor={theme.colors.textSecondary}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  base: {
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    paddingVertical: 12,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    textAlignVertical: 'top',
  },
});
