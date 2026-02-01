export type NoteBlockType =
  | "paragraph"
  | "heading1"
  | "heading2"
  | "heading3"
  | "bulleted_list"
  | "numbered_list"
  | "todo"
  | "quote"
  | "code"
  | "divider"
  | "callout"
  | "toggle"
  | "image"
  | "file"
  | "embed";

export type RichText = {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  code?: boolean;
  link?: string;
};

export interface NoteBlockDto {
  id: string;
  pageId: string;
  type: NoteBlockType;
  order: number;
  parentBlockId?: string | null;
  props: Record<string, unknown>;
}

export interface CreateNoteBlockRequestDto {
  type: NoteBlockType;
  props?: Record<string, unknown>;
  order?: number;
  parentBlockId?: string | null;
}

export interface UpdateNoteBlockRequestDto {
  type?: NoteBlockType;
  props?: Record<string, unknown>;
  order?: number;
  parentBlockId?: string | null;
}

export interface ReorderBlocksRequestDto {
  pageId: string;
  moves: { blockId: string; order: number; parentBlockId?: string | null }[];
}
