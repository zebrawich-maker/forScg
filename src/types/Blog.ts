export interface Blog {
  id: number;
  slug: string;
  title: string;
  excerpt?: string;
  content?: EditorContent;
  image?: string;
  date?: string; // ISO string
  category: string;
  readTime: number;
  icon?: string;
  tags: string[];
  type: string;
}

export interface ArticleDetail extends Blog {
  content: EditorContent; // Editor.js blocks
}

export interface EditorContent {
  time: number;
  version: string;
  blocks: EditorBlock[];
}

/* ===== Blocks Union ===== */

export type EditorBlock =
  | HeaderBlock
  | ParagraphBlock
  | ImageBlock
  | QuoteBlock
  | ListBlock
  | CalloutBlock;

export interface BaseBlock {
  id: string;
  type: string;
}

export interface HeaderBlock extends BaseBlock {
  type: "header";
  data: {
    text: string;
    level: 1 | 2 | 3 | 4;
  };
}

export interface ParagraphBlock extends BaseBlock {
  type: "paragraph";
  data: {
    text: string;
  };
}

export interface ImageBlock extends BaseBlock {
  type: "image";
  data: {
    url: string;
    alt?: string;
    caption?: string;
  };
}

export interface QuoteBlock extends BaseBlock {
  type: "quote";
  data: {
    text: string;
    caption?: string;
    author: string;
  };
}

export interface ListBlock extends BaseBlock {
  type: "list";
  data: {
    style: "ordered" | "unordered";
    items: string[];
  };
}

export interface CalloutBlock extends BaseBlock {
  type: "callout";
  data: {
    text: string;
    tone: "info" | "success" | "warning";
  };
}

export interface PagedResult<T> {
  total: number;
  page: number;
  size: number;
  items: T[];
}
