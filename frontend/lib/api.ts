import { supabase } from "./supabase";

// ---------------------------------------------------------------------------
// Types (unchanged — kept compatible with existing page components)
// ---------------------------------------------------------------------------

export type TeamListItem = {
  id: number;
  slug: string;
  title: string;
  short_name: string;
  tags: string[];
  lead_name: string;
  focus: string;
  domain: string;
  overview: string;
  order: number;
  is_active: boolean;
  members_count: number;
};

export type TeamMember = {
  id: number;
  full_name: string;
  role: string;
  expertise: string;
  email: string;
  photo_url: string;
  biography?: string;
  highlight_quote?: string;
  research_interests?: string[];
  milestones?: Array<{
    date: string;
    label: string;
    value: string;
  }>;
  researchgate_url?: string;
  google_scholar_url?: string;
  orcid_url?: string;
  is_active: boolean;
  is_leader: boolean;
  order: number;
};

export type TeamDetail = TeamListItem & {
  members: TeamMember[];
};

export type NewsItem = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  cover_image_url: string;
  category: string | null;
  tags: string[];
  authors: Array<{
    id: number;
    full_name: string;
    role: string;
    expertise: string;
    email: string;
    photo_url: string;
    is_active: boolean;
  }>;
  published_at: string | null;
  is_published: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
};

export type HomeContent = {
  hero_slides: Array<{
    id: number;
    small_label: string;
    big_title: string;
    short_description: string;
    media_type: "illustration" | "video" | "none";
    illustration_url: string;
    video_file_url: string;
    use_abstract_background: boolean;
    primary_button_label: string;
    primary_button_target_type: "url" | "file";
    primary_button_url: string;
    primary_button_file_url: string;
    primary_button_href: string;
    secondary_button_label: string;
    secondary_button_target_type: "url" | "file";
    secondary_button_url: string;
    secondary_button_file_url: string;
    secondary_button_href: string;
    order: number;
    is_active: boolean;
  }>;
  metrics: Array<{
    id: number;
    label: string;
    value: string;
    order: number;
    is_active: boolean;
  }>;
  featured_news: NewsItem[];
};

export type OverviewContent = {
  id: number;
  header_subtitle: string;
  header_title: string;
  header_description: string;
  director_name: string;
  director_role: string;
  director_photo_url: string;
  director_intro: string;
  director_quote: string;
  director_body: string;
  mission_title: string;
  mission_description: string;
  mission_points: string[];
  vision_title: string;
  vision_description: string;
  vision_points: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type SiteSettings = {
  navbar_title: string;
  navbar_logo_url: string;
  updated_at: string;
};

export type ContactMessagePayload = {
  full_name: string;
  email: string;
  subject: string;
  message: string;
};

export type PublicationItem = {
  id: number;
  slug: string;
  title: string;
  publication_type: string;
  year: number | null;
  abstract: string;
  file_pdf_url: string;
  team_slug: string | null;
  is_published: boolean;
  authors: Array<{
    id: number;
    full_name: string;
    role: string;
    expertise: string;
    email: string;
    photo_url: string;
    is_active: boolean;
    order: number;
  }>;
  created_at: string;
  updated_at: string;
};

export type ProjectItem = {
  id: number;
  slug: string;
  title: string;
  description: string;
  date_start: string | null;
  date_end: string | null;
  status: string;
  team_slug: string;
  is_active: boolean;
};

export type EventItem = {
  id: number;
  slug: string;
  title: string;
  event_date: string | null;
  location: string;
  description: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type ContentPageItem = {
  id: number;
  slug: string;
  title: string;
  content: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type GalleryItem = {
  id: number;
  slug: string;
  title: string;
  description: string;
  is_published: boolean;
  images: Array<{
    id: number;
    image_url: string;
    caption: string;
    order: number;
    is_active: boolean;
  }>;
  created_at: string;
  updated_at: string;
};

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

/** Flatten the news_authors / publication_authors join-table rows into a plain member array. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function flattenAuthors(rows: Array<{ team_members: any }>): TeamMember[] {
  return rows.map((r) => r.team_members as TeamMember);
}

function throwOnError(error: { message: string } | null, context: string): void {
  if (error) throw new Error(`[Supabase] ${context}: ${error.message}`);
}

// ---------------------------------------------------------------------------
// Public API functions — same signatures as before, now powered by Supabase
// ---------------------------------------------------------------------------

export async function getHomeContent(): Promise<HomeContent> {
  const [slidesRes, metricsRes, newsRes] = await Promise.all([
    supabase
      .from("hero_slides")
      .select("*")
      .eq("is_active", true)
      .order("order"),
    supabase
      .from("metrics")
      .select("*")
      .eq("is_active", true)
      .order("order"),
    supabase
      .from("news")
      .select("*, news_authors(team_members(*))")
      .eq("is_published", true)
      .eq("is_featured", true)
      .order("published_at", { ascending: false })
      .limit(6),
  ]);

  throwOnError(slidesRes.error, "getHomeContent/hero_slides");
  throwOnError(metricsRes.error, "getHomeContent/metrics");
  throwOnError(newsRes.error, "getHomeContent/news");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const hero_slides = (slidesRes.data ?? []).map((slide: any) => ({
    ...slide,
    primary_button_href:
      slide.primary_button_target_type === "file"
        ? slide.primary_button_file_url
        : slide.primary_button_url,
    secondary_button_href:
      slide.secondary_button_target_type === "file"
        ? slide.secondary_button_file_url
        : slide.secondary_button_url,
  }));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const featured_news = (newsRes.data ?? []).map((row: any) => ({
    ...row,
    authors: flattenAuthors(row.news_authors ?? []),
    news_authors: undefined,
  })) as NewsItem[];

  return {
    hero_slides,
    metrics: metricsRes.data ?? [],
    featured_news,
  };
}

export async function getOverviewContent(): Promise<OverviewContent | null> {
  const { data, error } = await supabase
    .from("overview_content")
    .select("*")
    .eq("is_active", true)
    .order("id", { ascending: false })
    .limit(1)
    .maybeSingle();

  throwOnError(error, "getOverviewContent");
  return data as OverviewContent | null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .order("id", { ascending: false })
    .limit(1)
    .single();

  throwOnError(error, "getSiteSettings");
  return data as SiteSettings;
}

export async function getTeams(): Promise<TeamListItem[]> {
  const { data, error } = await supabase
    .from("teams")
    .select("*, team_members(id)")
    .eq("is_active", true)
    .order("order");

  throwOnError(error, "getTeams");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data ?? []).map((row: any) => ({
    ...row,
    members_count: (row.team_members ?? []).length,
    team_members: undefined,
  })) as TeamListItem[];
}

export async function getTeamBySlug(slug: string): Promise<TeamDetail> {
  const { data, error } = await supabase
    .from("teams")
    .select("*, team_members(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  throwOnError(error, `getTeamBySlug(${slug})`);

  const members: TeamMember[] = ((data.team_members ?? []) as TeamMember[]).sort(
    (a, b) => a.order - b.order
  );

  return {
    ...data,
    members_count: members.length,
    members,
  } as TeamDetail;
}

export async function getNews(featured?: boolean): Promise<NewsItem[]> {
  const builder = supabase
    .from("news")
    .select("*, news_authors(team_members(*))")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  const { data, error } = await (featured ? builder.eq("is_featured", true) : builder);

  throwOnError(error, "getNews");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data ?? []).map((row: any) => ({
    ...row,
    authors: flattenAuthors(row.news_authors ?? []),
    news_authors: undefined,
  })) as NewsItem[];
}

export async function getNewsBySlug(slug: string): Promise<NewsItem> {
  const { data, error } = await supabase
    .from("news")
    .select("*, news_authors(team_members(*))")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  throwOnError(error, `getNewsBySlug(${slug})`);

  return {
    ...data,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    authors: flattenAuthors((data as any).news_authors ?? []),
    news_authors: undefined,
  } as NewsItem;
}

export async function createContactMessage(
  payload: ContactMessagePayload
): Promise<{ id: number; message: string }> {
  const { data, error } = await supabase
    .from("contact_messages")
    .insert([payload])
    .select("id")
    .single();

  throwOnError(error, "createContactMessage");
  return { id: (data as { id: number }).id, message: "Message sent successfully." };
}

export async function getPublications(): Promise<PublicationItem[]> {
  const { data, error } = await supabase
    .from("publications")
    .select("*, publication_authors(order, team_members(*))")
    .eq("is_published", true)
    .order("year", { ascending: false });

  throwOnError(error, "getPublications");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data ?? []).map((row: any) => {
    const sorted = [...(row.publication_authors ?? [])].sort(
      (a: { order: number }, b: { order: number }) => a.order - b.order
    );
    return {
      ...row,
      authors: sorted.map((r: { team_members: TeamMember }) => r.team_members),
      publication_authors: undefined,
    };
  }) as PublicationItem[];
}

export async function getProjects(): Promise<ProjectItem[]> {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("is_active", true)
    .order("date_start", { ascending: false });

  throwOnError(error, "getProjects");
  return (data ?? []) as ProjectItem[];
}

export async function getEvents(): Promise<EventItem[]> {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .order("event_date", { ascending: false });

  throwOnError(error, "getEvents");
  return (data ?? []) as EventItem[];
}

export async function getContentPages(): Promise<ContentPageItem[]> {
  const { data, error } = await supabase
    .from("content_pages")
    .select("*")
    .eq("is_published", true)
    .order("id");

  throwOnError(error, "getContentPages");
  return (data ?? []) as ContentPageItem[];
}

export async function getGalleries(): Promise<GalleryItem[]> {
  const { data, error } = await supabase
    .from("galleries")
    .select("*, gallery_images(*)")
    .eq("is_published", true)
    .order("id");

  throwOnError(error, "getGalleries");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data ?? []).map((row: any) => ({
    ...row,
    images: ((row.gallery_images ?? []) as GalleryItem["images"]).sort(
      (a, b) => a.order - b.order
    ),
    gallery_images: undefined,
  })) as GalleryItem[];
}
