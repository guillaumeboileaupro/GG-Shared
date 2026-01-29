export type ResourceType =
  | "file"
  | "folder"
  | "album"
  | "photo"
  | "cv"
  | "calendar"
  | "mail";

export type Permission = "read" | "write" | "admin";

export type AclSubjectType = "user" | "group" | "public";

export interface AclEntryDto {
  id: string;
  resourceType: ResourceType;
  resourceId: string;
  subjectType: AclSubjectType;
  subjectId?: string;
  permission: Permission;
  createdAt?: string;
}
