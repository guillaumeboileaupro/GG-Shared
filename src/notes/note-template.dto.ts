export interface NoteTemplateDto {
  id: string;
  name: string;
  pageSkeleton: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateNoteTemplateRequestDto {
  name: string;
  pageSkeleton: Record<string, unknown>;
}

export interface CreatePageFromTemplateRequestDto {
  parentId?: string;
}
