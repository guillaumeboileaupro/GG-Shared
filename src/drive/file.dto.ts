export interface FileItemDto {
  id: string;
  ownerId: string;
  folderId?: string;
  name: string;
  mimeType: string;
  size: number;
  storageKey: string;
  volumeId?: string;
  volumeLabel?: string;
  checksum?: string;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
  isFolder: boolean;
  // Legacy aliases kept for wire compatibility: mirror folderId/mimeType.
  parentId?: string;
  type?: string;
}

export type StorageBackendType = "localfs" | "s3" | "webdav";
