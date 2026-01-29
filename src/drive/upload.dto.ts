export interface UploadInitRequestDto {
  folderId?: string;
  name: string;
  mimeType: string;
  size: number;
}

export interface UploadInitResponseDto {
  uploadId: string;
  uploadUrl?: string;
  headers?: Record<string, string>;
  storageKey?: string;
}

export interface UploadCompleteRequestDto {
  uploadId: string;
  checksum?: string;
}

export interface UploadCompleteResponseDto {
  file: import("./file.dto").FileItemDto;
}
