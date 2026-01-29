export type ShareTargetType = "file" | "album" | "cv";

export interface CreateShareRequestDto {
  targetType: ShareTargetType;
  targetId: string;
  isPublic: boolean;
  expiresAt?: string;
  password?: string;
}

export interface ShareLinkDto {
  id: string;
  ownerId: string;
  token: string;
  targetType: ShareTargetType;
  targetId: string;
  isPublic: boolean;
  expiresAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ResolveShareResponseDto {
  type: ShareTargetType;
  file?: import("../drive/file.dto").FileItemDto;
  album?: import("../albums/album.dto").AlbumDto;
  items?: import("../drive/file.dto").FileItemDto[];
  cv?: import("../cv/cv.dto").CvDto;
}

export interface ShareStatsDto {
  token: string;
  views: number;
  downloads: number;
  lastAccessAt?: string;
}
