export type ShareTargetType = "note" | "file" | "folder" | "image" | "calendar" | "album";

export interface CreateShareRequestDto {
  targetType: ShareTargetType;
  targetId: string;
  expiresAt?: string | null;
}

export interface PatchShareRequestDto {
  expiresAt?: string | null;
}

export interface ShareDto {
  id: string;
  token: string;
  targetType: ShareTargetType;
  targetId: string;
  expiresAt?: string | null;
  revokedAt?: string | null;
  createdAt?: string;
}

export interface ShareListItemDto {
  id: string;
  token: string;
  targetType: ShareTargetType;
  targetId: string;
  targetName?: string;
  expiresAt?: string | null;
  revokedAt?: string | null;
  createdAt?: string;
}

export interface ShareFilePayloadDto {
  name: string;
  mimeType: string;
  size: number;
  downloadUrl: string;
}

export interface ShareFolderPayloadDto {
  name: string;
  items: { id: string; name: string; isFolder: boolean; size?: number }[];
}

export interface ShareImagePayloadDto {
  name: string;
  mimeType: string;
  size: number;
  imageUrl: string;
}

export interface ShareNotePayloadDto {
  title: string;
  content: string;
  contentType?: import("../notes/note.dto").NoteContentType;
  updatedAt?: string;
}

export interface ShareCalendarPayloadDto {
  title: string;
  description?: string;
  startAt: string;
  endAt: string;
  allDay?: boolean;
  location?: string;
}

export interface ShareAlbumPayloadDto {
  name: string;
  description?: string;
  images: { id: string; name: string; thumbnailUrl: string; imageUrl: string }[];
}

export interface ResolveShareResponseDto {
  targetType: ShareTargetType;
  target:
    | ShareFilePayloadDto
    | ShareFolderPayloadDto
    | ShareImagePayloadDto
    | ShareNotePayloadDto
    | ShareCalendarPayloadDto
    | ShareAlbumPayloadDto;
}
