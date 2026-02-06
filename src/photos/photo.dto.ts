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
  exif?: Record<string, unknown>;
  width?: number;
  height?: number;
  description?: string;
  locationName?: string;
  locationLat?: number;
  locationLng?: number;
  locationPlaceId?: string;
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
  exif?: Record<string, unknown>;
  width?: number;
  height?: number;
  description?: string;
  locationName?: string;
  locationLat?: number;
  locationLng?: number;
  locationPlaceId?: string;
  isFavorite?: boolean;
}

export interface UpdatePhotoRequestDto {
  description?: string;
  locationName?: string;
  locationLat?: number | null;
  locationLng?: number | null;
  locationPlaceId?: string;
  isFavorite?: boolean;
}

export interface PhotoScanResultDto {
  scanned: number;
  added: number;
  skipped: number;
  volumeCount: number;
  durationMs: number;
}
