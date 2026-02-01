export type NotePageState = "active" | "archived" | "trash";
export type NotePageSort = "updatedAt" | "title";

export interface NotePageDto {
  id: string;
  parentId?: string | null;
  title: string;
  icon?: string | null;
  coverUrl?: string | null;
  isFavorite?: boolean;
  isArchived?: boolean;
  deletedAt?: string | null;
  lastOpenedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateNotePageRequestDto {
  title?: string;
  parentId?: string;
  icon?: string;
  templateId?: string;
}

export interface UpdateNotePageRequestDto {
  title?: string;
  icon?: string | null;
  coverUrl?: string | null;
  parentId?: string | null;
  isFavorite?: boolean;
  isArchived?: boolean;
}

export interface NotePageListResponseDto {
  items: NotePageDto[];
  page: number;
  pageSize: number;
  total: number;
}
