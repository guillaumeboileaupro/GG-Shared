import type { JsonValue } from "../common/json-value";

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
  props: Record<string, JsonValue>;
}

export interface CreateNoteBlockRequestDto {
  type: NoteBlockType;
  props?: Record<string, JsonValue>;
  order?: number;
  parentBlockId?: string | null;
}

export interface UpdateNoteBlockRequestDto {
  type?: NoteBlockType;
  props?: Record<string, JsonValue>;
  order?: number;
  parentBlockId?: string | null;
}

export interface ReorderBlocksRequestDto {
  pageId: string;
  moves: { blockId: string; order: number; parentBlockId?: string | null }[];
}
