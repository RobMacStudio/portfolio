import type {
  Project,
  StrapiListResponse,
  StrapiProject,
  StrapiMediaItem,
  BlockNode,
} from "@/types/project";

const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";
const API_TOKEN = process.env.STRAPI_API_TOKEN ?? "";

function strapiHeaders(): HeadersInit {
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (API_TOKEN) headers["Authorization"] = `Bearer ${API_TOKEN}`;
  return headers;
}

/** Resolve a Strapi media URL to an absolute URL. */
function resolveImageUrl(url: string): string {
  if (url.startsWith("http")) return url;
  return `${BASE_URL}${url}`;
}

/** Treat the string "null" (Strapi bug) as actual null. */
function nullish(v: string | null | undefined): string | null {
  if (!v || v === "null") return null;
  return v;
}

/** Extract plain text from Strapi Blocks for use in previews/cards. */
export function blocksToPlainText(nodes: BlockNode[] | null | undefined): string {
  if (!nodes) return "";
  function walk(node: BlockNode): string {
    if (node.text) return node.text;
    if (node.children) return node.children.map(walk).join("");
    return "";
  }
  return nodes.map(walk).join("\n").trim();
}

/** Slugify a string — fallback when no slug field is present in Strapi. */
function toSlug(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Pick the best URL from a Strapi v5 media item. */
function resolveMedia(item: StrapiMediaItem): string {
  return resolveImageUrl(
    item.formats?.medium?.url ?? item.formats?.small?.url ?? item.url
  );
}

/**
 * Normalise a raw Strapi v5 project record to the flat Project shape.
 * In Strapi v5, fields sit directly on the object — no `attributes` wrapper.
 */
function normaliseProject(raw: StrapiProject): Project {
  const media = raw.media ?? [];
  const firstMedia = media[0] ?? null;
  const imgUrl = firstMedia ? resolveMedia(firstMedia) : null;

  const slug = raw.slug ?? toSlug(raw.name);
  const year = raw.startedAt ? new Date(raw.startedAt).getFullYear() : null;

  return {
    id: raw.id,
    title: raw.name,
    slug,
    description: blocksToPlainText(raw.description),
    descriptionBlocks: raw.description ?? null,
    author: raw.author ?? null,
    techStack: Array.isArray(raw.tags) ? raw.tags : [],
    repoUrl: raw.repository ?? null,
    liveUrl: raw.applicationUrl ?? null,
    status: raw.projectStatus ?? "active",
    year,
    startedAt: raw.startedAt ?? null,
    finishedAt: raw.finishedAt ?? null,
    imageUrl: imgUrl,
    imageAlt: firstMedia?.alternativeText ?? raw.name,
  };
}

// ── Portfolio Profile (Single Type) ──────────────────────────────────────

/**
 * Shape of the `metadata` JSON field on portfolio-profile.
 * Store as a single JSON field in Strapi — fully optional, each key falls back gracefully.
 *
 * Example value:
 * {
 *   "skills":     [{ "name": "React / Next.js", "value": 92 }],
 *   "techNodes":  [{ "name": "TypeScript", "icon": "terminal", "proficiency": 90 }],
 *   "workedWith": ["TypeScript", "PHP 7", "PHP 8", "Node.js 20", "Tailwind", "shadcn/ui"],
 *   "softSkills": ["Confident", "Team Player", "Detail-oriented", "Fast learner"],
 *   "stats":      [{ "label": "Years Active", "value": "5+" }],
 *   "careerLog":  [{ "timestamp": "2019.10.01 09:00", "message": "...", "variant": "default" }]
 * }
 */
export interface ProfileMetadata {
  skills?:     { name: string; value: number }[];
  techNodes?:  { name: string; icon: string; proficiency?: number }[];
  workedWith?: string[];
  softSkills?: string[];
  stats?:      { label: string; value: string }[];
  careerLog?:  { timestamp: string; message: string; variant?: "default" | "critical" }[];
}

export interface PortfolioProfileData {
  displayName: string | null;
  role: string | null;
  bio: BlockNode[] | null;
  email: string | null;
  github: string | null;
  linkedin: string | null;
  avatarUrl: string | null;
  metadata: ProfileMetadata | null;
}

export async function getPortfolioProfile(): Promise<PortfolioProfileData | null> {
  const url = `${BASE_URL}/api/portfolio-profile?populate=*`;
  try {
    const res = await fetch(url, {
      headers: strapiHeaders(),
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const json = await res.json();

    // Strapi v5: fields are directly on data, no attributes wrapper
    const a = json?.data;
    if (!a) return null;

    // Avatar: v5 returns the media object directly (not wrapped in {data:{attributes:{}}})
    const avatar = a.avatar;
    const avatarUrl = avatar?.url
      ? resolveImageUrl(avatar.formats?.medium?.url ?? avatar.url)
      : null;

    const metadata: ProfileMetadata | null =
      a.metadata && typeof a.metadata === "object" ? a.metadata : null;

    return {
      displayName: a.displayName ?? null,
      role: a.role ?? null,
      bio: a.bio ?? null,
      email: nullish(a.email),
      github: nullish(a.github),
      linkedin: nullish(a.linkedin),
      avatarUrl,
      metadata,
    };
  } catch {
    return null;
  }
}

// ── StrapiStatus ──────────────────────────────────────────────────────────

export interface StrapiStatus {
  ok: boolean;
  httpStatus: number | null;
  projectCount: number;
  url: string;
  tokenConfigured: boolean;
  error?: string;
}

/** Fetch a single project by slug (fetches all, filters client-side). */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const { projects } = await getProjectsWithStatus();
  return projects.find((p) => p.slug === slug) ?? null;
}

/** Fetch all published projects, ordered by creation date descending. */
export async function getProjects(): Promise<Project[]> {
  const { projects } = await getProjectsWithStatus();
  return projects;
}

/** Fetch projects and return connection status alongside them. */
export async function getProjectsWithStatus(): Promise<{
  projects: Project[];
  status: StrapiStatus;
}> {
  const url = `${BASE_URL}/api/portfolio-projects?populate=*&sort=createdAt:desc&pagination[pageSize]=100`;
  const tokenConfigured = !!API_TOKEN;

  try {
    const res = await fetch(url, {
      headers: strapiHeaders(),
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.error(`[strapi] GET ${url} → ${res.status} ${res.statusText}`);
      return {
        projects: [],
        status: { ok: false, httpStatus: res.status, projectCount: 0, url: BASE_URL, tokenConfigured, error: `HTTP ${res.status} ${res.statusText}` },
      };
    }

    const json: StrapiListResponse<StrapiProject> = await res.json();
    const projects = json.data.map(normaliseProject);
    return {
      projects,
      status: { ok: true, httpStatus: 200, projectCount: projects.length, url: BASE_URL, tokenConfigured },
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[strapi] fetch failed:", msg);
    return {
      projects: [],
      status: { ok: false, httpStatus: null, projectCount: 0, url: BASE_URL, tokenConfigured, error: msg },
    };
  }
}
