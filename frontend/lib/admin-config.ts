export type FieldType = "text" | "textarea" | "boolean" | "number" | "image" | "date" | "richtext";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
}

export interface TableConfig {
  tableName: string;
  label: string;
  primaryKey: string;
  displayField: string;
  fields: FieldConfig[];
}

export const adminConfig: Record<string, TableConfig> = {
  news: {
    tableName: "news",
    label: "News Articles",
    primaryKey: "id",
    displayField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "excerpt", label: "Excerpt", type: "textarea", required: true },
      { name: "body", label: "Body", type: "richtext", required: true },
      { name: "cover_image_url", label: "Cover Image URL", type: "image" },
      { name: "category", label: "Category", type: "text" },
      { name: "is_published", label: "Is Published?", type: "boolean" },
      { name: "is_featured", label: "Is Featured?", type: "boolean" },
      { name: "published_at", label: "Publish Date", type: "date" },
    ],
  },
  teams: {
    tableName: "teams",
    label: "Research Teams",
    primaryKey: "id",
    displayField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "short_name", label: "Short Name", type: "text" },
      { name: "lead_name", label: "Lead Name", type: "text" },
      { name: "focus", label: "Focus", type: "text" },
      { name: "domain", label: "Domain", type: "text" },
      { name: "overview", label: "Overview", type: "textarea" },
      { name: "order", label: "Order", type: "number" },
      { name: "is_active", label: "Is Active?", type: "boolean" },
    ],
  },
  team_members: {
    tableName: "team_members",
    label: "Team Members",
    primaryKey: "id",
    displayField: "full_name",
    fields: [
      { name: "full_name", label: "Full Name", type: "text", required: true },
      { name: "team_id", label: "Team ID", type: "number", required: true },
      { name: "role", label: "Role", type: "text" },
      { name: "expertise", label: "Expertise", type: "text" },
      { name: "email", label: "Email", type: "text" },
      { name: "photo_url", label: "Photo URL", type: "image" },
      { name: "biography", label: "Biography", type: "textarea" },
      { name: "highlight_quote", label: "Highlight Quote", type: "textarea" },
      { name: "researchgate_url", label: "ResearchGate URL", type: "text" },
      { name: "google_scholar_url", label: "Google Scholar URL", type: "text" },
      { name: "orcid_url", label: "ORCID URL", type: "text" },
      { name: "is_leader", label: "Is Leader?", type: "boolean" },
      { name: "is_active", label: "Is Active?", type: "boolean" },
      { name: "order", label: "Order", type: "number" },
    ],
  },
  publications: {
    tableName: "publications",
    label: "Publications",
    primaryKey: "id",
    displayField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "publication_type", label: "Publication Type", type: "text" },
      { name: "year", label: "Year", type: "number" },
      { name: "abstract", label: "Abstract", type: "textarea" },
      { name: "file_pdf_url", label: "PDF URL", type: "text" },
      { name: "team_slug", label: "Team Slug", type: "text" },
      { name: "is_published", label: "Is Published?", type: "boolean" },
    ],
  },
  projects: {
    tableName: "projects",
    label: "Projects",
    primaryKey: "id",
    displayField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "date_start", label: "Start Date", type: "date" },
      { name: "date_end", label: "End Date", type: "date" },
      { name: "status", label: "Status", type: "text" },
      { name: "team_slug", label: "Team Slug", type: "text" },
      { name: "is_active", label: "Is Active?", type: "boolean" },
    ],
  },
  events: {
    tableName: "events",
    label: "Events",
    primaryKey: "id",
    displayField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "event_date", label: "Event Date", type: "date" },
      { name: "location", label: "Location", type: "text" },
      { name: "description", label: "Description", type: "richtext" },
      { name: "is_published", label: "Is Published?", type: "boolean" },
    ],
  },
  content_pages: {
    tableName: "content_pages",
    label: "Content Pages",
    primaryKey: "id",
    displayField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "content", label: "Content", type: "richtext" },
      { name: "is_published", label: "Is Published?", type: "boolean" },
    ],
  },
  galleries: {
    tableName: "galleries",
    label: "Galleries",
    primaryKey: "id",
    displayField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "is_published", label: "Is Published?", type: "boolean" },
    ],
  },
};
