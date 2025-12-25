import { Note, CreateNoteInput, UpdateNoteInput, NoteSortBy } from '../types/note';
import { storage, STORAGE_KEYS } from './storage';

const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const noteService = {
  async getAllNotes(): Promise<Note[]> {
    const notes = await storage.getItem<Note[]>(STORAGE_KEYS.NOTES);
    return notes || [];
  },

  async getNoteById(id: string): Promise<Note | null> {
    const notes = await this.getAllNotes();
    return notes.find((note) => note.id === id) || null;
  },

  async createNote(input: CreateNoteInput): Promise<Note> {
    const notes = await this.getAllNotes();
    const newNote: Note = {
      ...input,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isFavorite: false,
      isArchived: false,
      isPinned: false,
    };
    notes.unshift(newNote);
    await storage.setItem(STORAGE_KEYS.NOTES, notes);
    return newNote;
  },

  async updateNote(id: string, updates: UpdateNoteInput): Promise<Note | null> {
    const notes = await this.getAllNotes();
    const index = notes.findIndex((note) => note.id === id);

    if (index === -1) {
      return null;
    }

    const updatedNote: Note = {
      ...notes[index],
      ...updates,
      updatedAt: Date.now(),
    };

    notes[index] = updatedNote;
    await storage.setItem(STORAGE_KEYS.NOTES, notes);
    return updatedNote;
  },

  async deleteNote(id: string): Promise<boolean> {
    const notes = await this.getAllNotes();
    const filteredNotes = notes.filter((note) => note.id !== id);

    if (filteredNotes.length === notes.length) {
      return false;
    }

    await storage.setItem(STORAGE_KEYS.NOTES, filteredNotes);
    return true;
  },

  async toggleFavorite(id: string): Promise<Note | null> {
    const note = await this.getNoteById(id);
    if (!note) return null;

    return this.updateNote(id, { isFavorite: !note.isFavorite });
  },

  async toggleArchive(id: string): Promise<Note | null> {
    const note = await this.getNoteById(id);
    if (!note) return null;

    return this.updateNote(id, { isArchived: !note.isArchived });
  },

  async togglePin(id: string): Promise<Note | null> {
    const note = await this.getNoteById(id);
    if (!note) return null;

    return this.updateNote(id, { isPinned: !note.isPinned });
  },

  async searchNotes(query: string): Promise<Note[]> {
    const notes = await this.getAllNotes();
    const lowercaseQuery = query.toLowerCase().trim();

    if (!lowercaseQuery) {
      return notes;
    }

    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(lowercaseQuery) ||
        note.content.toLowerCase().includes(lowercaseQuery)
    );
  },

  async sortNotes(notes: Note[], sortBy: NoteSortBy): Promise<Note[]> {
    const sorted = [...notes];

    switch (sortBy) {
      case NoteSortBy.DATE_DESC:
        return sorted.sort((a, b) => b.updatedAt - a.updatedAt);
      case NoteSortBy.DATE_ASC:
        return sorted.sort((a, b) => a.updatedAt - b.updatedAt);
      case NoteSortBy.TITLE_ASC:
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case NoteSortBy.TITLE_DESC:
        return sorted.sort((a, b) => b.title.localeCompare(a.title));
      default:
        return sorted;
    }
  },

  async clearAllNotes(): Promise<boolean> {
    return storage.setItem(STORAGE_KEYS.NOTES, []);
  },
};
