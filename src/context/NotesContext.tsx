import React, { createContext, ReactNode } from 'react';
import { useNotes as useNotesHook } from '../hooks/useNotes';
import { Note, CreateNoteInput, UpdateNoteInput, NoteSortBy } from '../types/note';

interface NotesContextType {
  notes: Note[];
  activeNotes: Note[];
  favoriteNotes: Note[];
  archivedNotes: Note[];
  pinnedNotes: Note[];
  loading: boolean;
  error: string | null;
  sortBy: NoteSortBy;
  createNote: (input: CreateNoteInput) => Promise<Note | null>;
  updateNote: (id: string, updates: UpdateNoteInput) => Promise<Note | null>;
  deleteNote: (id: string) => Promise<boolean>;
  toggleFavorite: (id: string) => Promise<Note | null>;
  toggleArchive: (id: string) => Promise<Note | null>;
  togglePin: (id: string) => Promise<Note | null>;
  searchNotes: (query: string) => Promise<Note[]>;
  changeSortOrder: (sortBy: NoteSortBy) => Promise<void>;
  clearAllNotes: () => Promise<boolean>;
  refreshNotes: () => void;
}

export const NotesContext = createContext<NotesContextType | undefined>(undefined);

interface NotesProviderProps {
  children: ReactNode;
}

export const NotesProvider: React.FC<NotesProviderProps> = ({ children }) => {
  const notesValue = useNotesHook();

  return (
    <NotesContext.Provider value={notesValue}>{children}</NotesContext.Provider>
  );
};

export const useNotes = () => {
  const context = React.useContext(NotesContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};
