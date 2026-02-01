export type ShareTargetType = "asset" | "album" | "note" | "note_page" | "cv" | "calendar_event";
export type ShareVisibility = "link" | "private";
export type ShareState = "active" | "expired" | "revoked";

export interface CreateShareRequestDto {
  targetType: ShareTargetType;
  targetId: string;
  expiresAt?: string;
  visibility?: ShareVisibility;
  allowDownload?: boolean;
  allowPreview?: boolean;
}

export interface PatchShareRequestDto {
  expiresAt?: string | null;
  visibility?: ShareVisibility;
  allowDownload?: boolean;
  allowPreview?: boolean;
}

export interface ShareLinkDto {
  id: string;
  ownerUserId: string;
  token: string;
  targetType: ShareTargetType;
  targetId: string;
  visibility: ShareVisibility;
  allowDownload: boolean;
  allowPreview: boolean;
  publicUrl: string;
  targetTitle?: string;
  expiresAt?: string;
  revokedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ShareListResponseDto {
  items: ShareLinkDto[];
  page: number;
  pageSize: number;
  total: number;
}

export interface ShareAssetPayloadDto {
  assetId: string;
  filename: string;
  mimeType: string;
  size: number;
  previewUrl?: string;
  downloadUrl?: string;
}

export interface ShareAlbumPayloadDto {
  title: string;
  items: { assetId: string; previewUrl?: string }[];
  count: number;
}

export interface ShareNotePagePayloadDto {
  title: string;
  icon?: string | null;
  blocks: { id: string; type: string; order: number; parentBlockId?: string | null; props: Record<string, unknown> }[];
}

export interface ResolveShareResponseDto {
  targetType: ShareTargetType;
  target?:
    | ShareAssetPayloadDto
    | ShareAlbumPayloadDto
    | ShareNotePagePayloadDto
    | import("../notes/note.dto").NoteDto
    | import("../cv/cv.dto").CvDto
    | import("../calendar/calendar-event.dto").CalendarEventDto;
  allowDownload: boolean;
  allowPreview: boolean;
  expiresAt?: string;
}
