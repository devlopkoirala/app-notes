export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  isFavorite: boolean;
  isArchived: boolean;
  isPinned: boolean;
  color?: string;
}

export type CreateNoteInput = Omit<
  Note,
  'id' | 'createdAt' | 'updatedAt' | 'isFavorite' | 'isArchived' | 'isPinned'
>;

export type UpdateNoteInput = Partial<Omit<Note, 'id' | 'createdAt'>>;

export enum NoteFilter {
  ALL = 'all',
  FAVORITES = 'favorites',
  ARCHIVED = 'archived',
}

export enum NoteSortBy {
  DATE_DESC = 'date_desc',
  DATE_ASC = 'date_asc',
  TITLE_ASC = 'title_asc',
  TITLE_DESC = 'title_desc',
}
