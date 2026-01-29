export interface AlbumDto {
  id: string;
  ownerId: string;
  title: string;
  description?: string;
  coverFileId?: string;
  itemIds: string[];
  createdAt?: string;
  updatedAt?: string;
}
