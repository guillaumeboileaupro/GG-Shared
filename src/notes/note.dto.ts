export type NoteContentType = 'plain' | 'markdown';
export type NoteVisibility = 'private' | 'public' | 'link';

export interface NoteDto {
  id: string;
  title: string;
  content: string;
  contentType?: NoteContentType;
  tags?: string[];
  folderId?: string | null;
  isPinned?: boolean;
  isFavorite?: boolean;
  isArchived?: boolean;
  deletedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateNoteRequestDto = {
  title?: string;
  content?: string;
  contentType?: NoteContentType;
  tags?: string[];
  folderId?: string | null;
};

export type UpdateNoteRequestDto = Partial<CreateNoteRequestDto> & {
  isPinned?: boolean;
  isFavorite?: boolean;
  isArchived?: boolean;
};

export interface NoteFolderDto {
  id: string;
  name: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface NoteTagCountDto {
  tag: string;
  count: number;
}

export interface NoteShareDto {
  id: string;
  noteId: string;
  token: string;
  visibility: NoteVisibility;
  expiresAt?: string | null;
  url?: string;
  createdAt?: string;
}

export interface NoteRevisionDto {
  id: string;
  noteId: string;
  title: string;
  content: string;
  createdAt?: string;
}
