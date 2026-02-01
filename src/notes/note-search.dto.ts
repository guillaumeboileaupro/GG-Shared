export interface NoteSearchResponseDto {
  pages: { pageId: string; title: string; icon?: string | null; updatedAt?: string }[];
  blocks: { pageId: string; blockId: string; snippet: string }[];
}
