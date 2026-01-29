export interface FileItemDto {
  id: string;
  ownerId: string;
  folderId?: string;
  name: string;
  mimeType: string;
  size: number;
  storageKey: string;
  checksum?: string;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
}

export type StorageBackendType = "localfs" | "s3" | "webdav";
