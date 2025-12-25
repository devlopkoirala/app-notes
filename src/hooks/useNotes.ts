import { useState, useEffect, useCallback } from 'react';
import { Note, CreateNoteInput, UpdateNoteInput, NoteSortBy } from '../types/note';
import { noteService } from '../services/noteService';

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<NoteSortBy>(NoteSortBy.DATE_DESC);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedNotes = await noteService.getAllNotes();
      const sortedNotes = await noteService.sortNotes(fetchedNotes, sortBy);
      setNotes(sortedNotes);
    } catch (err) {
      setError('Failed to load notes');
      console.error('Error loading notes:', err);
    } finally {
      setLoading(false);
    }
  };

  const createNote = useCallback(async (input: CreateNoteInput): Promise<Note | null> => {
    try {
      setError(null);
      const newNote = await noteService.createNote(input);
      await loadNotes();
      return newNote;
    } catch (err) {
      setError('Failed to create note');
      console.error('Error creating note:', err);
      return null;
    }
  }, [sortBy]);

  const updateNote = useCallback(async (id: string, updates: UpdateNoteInput): Promise<Note | null> => {
    try {
      setError(null);
      const updatedNote = await noteService.updateNote(id, updates);
      if (updatedNote) {
        await loadNotes();
      }
      return updatedNote;
    } catch (err) {
      setError('Failed to update note');
      console.error('Error updating note:', err);
      return null;
    }
  }, [sortBy]);

  const deleteNote = useCallback(async (id: string): Promise<boolean> => {
    try {
      setError(null);
      const success = await noteService.deleteNote(id);
      if (success) {
        await loadNotes();
      }
      return success;
    } catch (err) {
      setError('Failed to delete note');
      console.error('Error deleting note:', err);
      return false;
    }
  }, [sortBy]);

  const toggleFavorite = useCallback(async (id: string): Promise<Note | null> => {
    try {
      setError(null);
      const updatedNote = await noteService.toggleFavorite(id);
      if (updatedNote) {
        await loadNotes();
      }
      return updatedNote;
    } catch (err) {
      setError('Failed to toggle favorite');
      console.error('Error toggling favorite:', err);
      return null;
    }
  }, [sortBy]);

  const toggleArchive = useCallback(async (id: string): Promise<Note | null> => {
    try {
      setError(null);
      const updatedNote = await noteService.toggleArchive(id);
      if (updatedNote) {
        await loadNotes();
      }
      return updatedNote;
    } catch (err) {
      setError('Failed to toggle archive');
      console.error('Error toggling archive:', err);
      return null;
    }
  }, [sortBy]);

  const togglePin = useCallback(async (id: string): Promise<Note | null> => {
    try {
      setError(null);
      const updatedNote = await noteService.togglePin(id);
      if (updatedNote) {
        await loadNotes();
      }
      return updatedNote;
    } catch (err) {
      setError('Failed to toggle pin');
      console.error('Error toggling pin:', err);
      return null;
    }
  }, [sortBy]);

  const searchNotes = useCallback(async (query: string): Promise<Note[]> => {
    try {
      setError(null);
      const results = await noteService.searchNotes(query);
      return await noteService.sortNotes(results, sortBy);
    } catch (err) {
      setError('Failed to search notes');
      console.error('Error searching notes:', err);
      return [];
    }
  }, [sortBy]);

  const changeSortOrder = useCallback(async (newSortBy: NoteSortBy) => {
    setSortBy(newSortBy);
    const sortedNotes = await noteService.sortNotes(notes, newSortBy);
    setNotes(sortedNotes);
  }, [notes]);

  const clearAllNotes = useCallback(async (): Promise<boolean> => {
    try {
      setError(null);
      const success = await noteService.clearAllNotes();
      if (success) {
        await loadNotes();
      }
      return success;
    } catch (err) {
      setError('Failed to clear notes');
      console.error('Error clearing notes:', err);
      return false;
    }
  }, []);

  const refreshNotes = useCallback(() => {
    loadNotes();
  }, [sortBy]);

  const activeNotes = notes.filter((note) => !note.isArchived);
  const favoriteNotes = notes.filter((note) => note.isFavorite && !note.isArchived);
  const archivedNotes = notes.filter((note) => note.isArchived);
  const pinnedNotes = activeNotes.filter((note) => note.isPinned);

  return {
    notes,
    activeNotes,
    favoriteNotes,
    archivedNotes,
    pinnedNotes,
    loading,
    error,
    sortBy,
    createNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    toggleArchive,
    togglePin,
    searchNotes,
    changeSortOrder,
    clearAllNotes,
    refreshNotes,
  };
};
