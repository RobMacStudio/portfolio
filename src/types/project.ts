export type ProjectStatus = "active" | "wip" | "archived";

// ── Strapi v5 raw shapes ──────────────────────────────────────────────────
// In Strapi v5, fields are directly on the data object — no `attributes` wrapper.

/** A single media item inside a `media` (Multiple Media) field (Strapi v5). */
export interface StrapiMediaItem {
  id: number;
  documentId?: string;
  url: string;
  alternativeText: string | null;
  width: number;
  height: number;
  formats?: {
    thumbnail?: { url: string };
    small?: { url: string };
    medium?: { url: string };
    large?: { url: string };
  };
}

/** Strapi Blocks rich-text node (recursive). */
export interface BlockNode {
  type: string;
  text?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  code?: boolean;
  url?: string;
  level?: number;
  format?: "ordered" | "unordered";
  children?: BlockNode[];
}

/**
 * Raw project record as returned by Strapi v5.
 * Fields are directly on the object, no `attributes` nesting.
 */
export interface StrapiProject {
  id: number;
  documentId?: string;
  name: string;
  repository: string | null;
  author: string | null;
  description: BlockNode[] | null;
  startedAt: string | null;
  finishedAt: string | null;
  media: StrapiMediaItem[] | null;    // v5: array directly, no data wrapper
  applicationUrl: string | null;
  tags: string[] | null;
  slug: string | null;
  projectStatus: ProjectStatus | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface StrapiListResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// ── Normalised flat shape used in components ──────────────────────────────

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;                    // plain text for cards/previews
  descriptionBlocks: BlockNode[] | null;  // raw Blocks for detail page
  author: string | null;
  techStack: string[];
  repoUrl: string | null;
  liveUrl: string | null;
  status: ProjectStatus;
  year: number | null;
  startedAt: string | null;
  finishedAt: string | null;
  imageUrl: string | null;
  imageAlt: string;
}
