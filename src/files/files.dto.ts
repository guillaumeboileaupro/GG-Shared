export type FileType = 'file' | 'folder';

export interface FileItem {
  name: string;
  path: string;
  type: FileType;
  size?: number;
  updatedAt?: string;
}

export interface FileListResponse {
  path: string;
  items: FileItem[];
}

export interface UploadResponse {
  ok: true;
  path: string;
}

export interface MoveFileRequest {
  from: string;
  to: string;
}

export type UserFileType = FileType;

export interface UserFileItemDto extends FileItem {}

export interface ListUserFilesResponseDto extends FileListResponse {
  path: string;
  items: UserFileItemDto[];
}

export interface UploadUserFileRequestDto {
  path?: string;
}

export interface CreateUserFolderRequestDto {
  path: string;
}

export interface DeleteUserFileRequestDto {
  path: string;
}

export interface MoveUserFileRequestDto {
  from?: string;
  to?: string;
  fromPath?: string;
  toPath?: string;
}

export interface UserFileMutationResponseDto extends UploadResponse {}
