export interface AlbumDto {
  id: string;
  name: string;
  description?: string;
  coverImageId?: string | null;
  photoCount: number;
  createdAt?: string;
}

export interface AlbumImageDto {
  id: string;
  imageId: string;
  name?: string;
  mimeType?: string;
  size?: number;
}

export interface AlbumDetailDto {
  album: AlbumDto;
  images: AlbumImageDto[];
}

export interface CreateAlbumRequestDto {
  name: string;
  description?: string;
}

export interface UpdateAlbumRequestDto {
  name?: string;
  description?: string;
  coverImageId?: string | null;
}

export interface AddAlbumImagesRequestDto {
  imageIds: string[];
}
