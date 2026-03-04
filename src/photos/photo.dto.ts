import type { JsonValue } from "../common/json-value";

export interface PhotoDto {
  id: string;
  ownerId: string;
  fileId: string;
  filename?: string;
  originalName?: string;
  mimeType?: string;
  size?: number;
  path?: string;
  takenAt?: string;
  exif?: Record<string, JsonValue>;
  width?: number;
  height?: number;
  description?: string;
  locationName?: string;
  locationCity?: string;
  locationCountry?: string;
  locationLat?: number;
  locationLng?: number;
  locationPlaceId?: string;
  manualKeywords?: string[];
  isFavorite?: boolean;
  diskId?: string;
  diskLabel?: string;
  storageType?: "nas" | "ftp" | "local";
  fileUrl?: string;
  thumbnailUrl?: string;
  createdAt?: string;
}

export interface CreatePhotoRequestDto {
  fileId: string;
  takenAt?: string;
  exif?: Record<string, JsonValue>;
  width?: number;
  height?: number;
  description?: string;
  locationName?: string;
  locationCity?: string;
  locationCountry?: string;
  locationLat?: number;
  locationLng?: number;
  locationPlaceId?: string;
  manualKeywords?: string[];
  isFavorite?: boolean;
}

export interface UpdatePhotoRequestDto {
  description?: string;
  locationName?: string;
  locationCity?: string;
  locationCountry?: string;
  locationLat?: number | null;
  locationLng?: number | null;
  locationPlaceId?: string;
  manualKeywords?: string[];
  isFavorite?: boolean;
}

export interface PhotoScanResultDto {
  scanned: number;
  added: number;
  skipped: number;
  volumeCount: number;
  durationMs: number;
}
