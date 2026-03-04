import type { JsonValue } from "../common/json-value";

export interface NoteTemplateDto {
  id: string;
  name: string;
  pageSkeleton: Record<string, JsonValue>;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateNoteTemplateRequestDto {
  name: string;
  pageSkeleton: Record<string, JsonValue>;
}

export interface CreatePageFromTemplateRequestDto {
  parentId?: string;
}
