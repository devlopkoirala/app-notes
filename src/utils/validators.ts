export const validators = {
  isValidNoteTitle(title: string): boolean {
    return title.trim().length > 0;
  },

  isValidNoteContent(content: string): boolean {
    return content.trim().length > 0;
  },

  isEmptyNote(title: string, content: string): boolean {
    return !this.isValidNoteTitle(title) && !this.isValidNoteContent(content);
  },

  sanitizeText(text: string): string {
    return text.trim();
  },

  truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) {
      return text;
    }
    return text.substring(0, maxLength) + '...';
  },
};
