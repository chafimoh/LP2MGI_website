-- =============================================================================
-- LP2MGI Lab Website — Supabase Schema
-- Run this entire script once in your Supabase SQL Editor.
-- =============================================================================

-- ─── Core tables ─────────────────────────────────────────────────────────────

CREATE TABLE teams (
  id           BIGSERIAL PRIMARY KEY,
  slug         TEXT        UNIQUE NOT NULL,
  title        TEXT        NOT NULL,
  short_name   TEXT        NOT NULL DEFAULT '',
  tags         TEXT[]      NOT NULL DEFAULT '{}',
  lead_name    TEXT        NOT NULL DEFAULT '',
  focus        TEXT        NOT NULL DEFAULT '',
  domain       TEXT        NOT NULL DEFAULT '',
  overview     TEXT        NOT NULL DEFAULT '',
  "order"      INTEGER     NOT NULL DEFAULT 0,
  is_active    BOOLEAN     NOT NULL DEFAULT TRUE
);

CREATE TABLE team_members (
  id                  BIGSERIAL PRIMARY KEY,
  team_id             BIGINT      NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  full_name           TEXT        NOT NULL,
  role                TEXT        NOT NULL DEFAULT '',
  expertise           TEXT        NOT NULL DEFAULT '',
  email               TEXT        NOT NULL DEFAULT '',
  photo_url           TEXT        NOT NULL DEFAULT '',
  biography           TEXT,
  highlight_quote     TEXT,
  research_interests  TEXT[],
  milestones          JSONB,        -- [{ date, label, value }]
  researchgate_url    TEXT,
  google_scholar_url  TEXT,
  orcid_url           TEXT,
  is_active           BOOLEAN     NOT NULL DEFAULT TRUE,
  is_leader           BOOLEAN     NOT NULL DEFAULT FALSE,
  "order"             INTEGER     NOT NULL DEFAULT 0
);

CREATE TABLE news (
  id              BIGSERIAL PRIMARY KEY,
  title           TEXT        NOT NULL,
  slug            TEXT        UNIQUE NOT NULL,
  excerpt         TEXT        NOT NULL DEFAULT '',
  body            TEXT        NOT NULL DEFAULT '',
  cover_image_url TEXT        NOT NULL DEFAULT '',
  category        TEXT,
  tags            TEXT[]      NOT NULL DEFAULT '{}',
  published_at    TIMESTAMPTZ,
  is_published    BOOLEAN     NOT NULL DEFAULT FALSE,
  is_featured     BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Junction: which team_members authored a news item
CREATE TABLE news_authors (
  news_id     BIGINT NOT NULL REFERENCES news(id) ON DELETE CASCADE,
  member_id   BIGINT NOT NULL REFERENCES team_members(id) ON DELETE CASCADE,
  PRIMARY KEY (news_id, member_id)
);

CREATE TABLE publications (
  id               BIGSERIAL PRIMARY KEY,
  slug             TEXT        UNIQUE NOT NULL,
  title            TEXT        NOT NULL,
  publication_type TEXT        NOT NULL DEFAULT '',
  year             INTEGER,
  abstract         TEXT        NOT NULL DEFAULT '',
  file_pdf_url     TEXT        NOT NULL DEFAULT '',
  team_slug        TEXT,
  is_published     BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Junction: which team_members authored a publication (ordered)
CREATE TABLE publication_authors (
  publication_id BIGINT  NOT NULL REFERENCES publications(id) ON DELETE CASCADE,
  member_id      BIGINT  NOT NULL REFERENCES team_members(id) ON DELETE CASCADE,
  "order"        INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (publication_id, member_id)
);

CREATE TABLE projects (
  id          BIGSERIAL PRIMARY KEY,
  slug        TEXT    UNIQUE NOT NULL,
  title       TEXT    NOT NULL,
  description TEXT    NOT NULL DEFAULT '',
  date_start  DATE,
  date_end    DATE,
  status      TEXT    NOT NULL DEFAULT 'active',
  team_slug   TEXT    NOT NULL DEFAULT '',
  is_active   BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE events (
  id           BIGSERIAL PRIMARY KEY,
  slug         TEXT        UNIQUE NOT NULL,
  title        TEXT        NOT NULL,
  event_date   DATE,
  location     TEXT        NOT NULL DEFAULT '',
  description  TEXT        NOT NULL DEFAULT '',
  is_published BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE content_pages (
  id           BIGSERIAL PRIMARY KEY,
  slug         TEXT        UNIQUE NOT NULL,
  title        TEXT        NOT NULL,
  content      TEXT        NOT NULL DEFAULT '',
  is_published BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE galleries (
  id           BIGSERIAL PRIMARY KEY,
  slug         TEXT        UNIQUE NOT NULL,
  title        TEXT        NOT NULL,
  description  TEXT        NOT NULL DEFAULT '',
  is_published BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE gallery_images (
  id         BIGSERIAL PRIMARY KEY,
  gallery_id BIGINT  NOT NULL REFERENCES galleries(id) ON DELETE CASCADE,
  image_url  TEXT    NOT NULL DEFAULT '',
  caption    TEXT    NOT NULL DEFAULT '',
  "order"    INTEGER NOT NULL DEFAULT 0,
  is_active  BOOLEAN NOT NULL DEFAULT TRUE
);

-- ─── Home page composite content ─────────────────────────────────────────────

CREATE TABLE hero_slides (
  id                          BIGSERIAL PRIMARY KEY,
  small_label                 TEXT    NOT NULL DEFAULT '',
  big_title                   TEXT    NOT NULL DEFAULT '',
  short_description           TEXT    NOT NULL DEFAULT '',
  media_type                  TEXT    NOT NULL DEFAULT 'none',   -- 'illustration' | 'video' | 'none'
  illustration_url            TEXT    NOT NULL DEFAULT '',
  video_file_url              TEXT    NOT NULL DEFAULT '',
  use_abstract_background     BOOLEAN NOT NULL DEFAULT FALSE,
  primary_button_label        TEXT    NOT NULL DEFAULT '',
  primary_button_target_type  TEXT    NOT NULL DEFAULT 'url',   -- 'url' | 'file'
  primary_button_url          TEXT    NOT NULL DEFAULT '',
  primary_button_file_url     TEXT    NOT NULL DEFAULT '',
  secondary_button_label      TEXT    NOT NULL DEFAULT '',
  secondary_button_target_type TEXT   NOT NULL DEFAULT 'url',
  secondary_button_url        TEXT    NOT NULL DEFAULT '',
  secondary_button_file_url   TEXT    NOT NULL DEFAULT '',
  "order"                     INTEGER NOT NULL DEFAULT 0,
  is_active                   BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE metrics (
  id        BIGSERIAL PRIMARY KEY,
  label     TEXT    NOT NULL,
  value     TEXT    NOT NULL,
  "order"   INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- ─── Singleton tables (one active row each) ──────────────────────────────────

CREATE TABLE overview_content (
  id                  BIGSERIAL PRIMARY KEY,
  header_subtitle     TEXT        NOT NULL DEFAULT '',
  header_title        TEXT        NOT NULL DEFAULT '',
  header_description  TEXT        NOT NULL DEFAULT '',
  director_name       TEXT        NOT NULL DEFAULT '',
  director_role       TEXT        NOT NULL DEFAULT '',
  director_photo_url  TEXT        NOT NULL DEFAULT '',
  director_intro      TEXT        NOT NULL DEFAULT '',
  director_quote      TEXT        NOT NULL DEFAULT '',
  director_body       TEXT        NOT NULL DEFAULT '',
  mission_title       TEXT        NOT NULL DEFAULT '',
  mission_description TEXT        NOT NULL DEFAULT '',
  mission_points      TEXT[]      NOT NULL DEFAULT '{}',
  vision_title        TEXT        NOT NULL DEFAULT '',
  vision_description  TEXT        NOT NULL DEFAULT '',
  vision_points       TEXT[]      NOT NULL DEFAULT '{}',
  is_active           BOOLEAN     NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE site_settings (
  id              BIGSERIAL PRIMARY KEY,
  navbar_title    TEXT        NOT NULL DEFAULT 'LP2MGI Laboratory',
  navbar_logo_url TEXT        NOT NULL DEFAULT '',
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert a default site_settings row so getSiteSettings() never 404s
INSERT INTO site_settings (navbar_title) VALUES ('LP2MGI Laboratory');

-- ─── Contact form submissions ─────────────────────────────────────────────────

CREATE TABLE contact_messages (
  id         BIGSERIAL PRIMARY KEY,
  full_name  TEXT        NOT NULL,
  email      TEXT        NOT NULL,
  subject    TEXT        NOT NULL,
  message    TEXT        NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- Row Level Security
-- All tables: public SELECT (anon role).
-- contact_messages: public INSERT only (no public reads of submissions).
-- =============================================================================

ALTER TABLE teams              ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members       ENABLE ROW LEVEL SECURITY;
ALTER TABLE news               ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_authors       ENABLE ROW LEVEL SECURITY;
ALTER TABLE publications       ENABLE ROW LEVEL SECURITY;
ALTER TABLE publication_authors ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects           ENABLE ROW LEVEL SECURITY;
ALTER TABLE events             ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_pages      ENABLE ROW LEVEL SECURITY;
ALTER TABLE galleries          ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images     ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_slides        ENABLE ROW LEVEL SECURITY;
ALTER TABLE metrics            ENABLE ROW LEVEL SECURITY;
ALTER TABLE overview_content   ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings      ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages   ENABLE ROW LEVEL SECURITY;

-- Public read (everyone can see content)
CREATE POLICY "Public read" ON teams              FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON team_members       FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON news               FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON news_authors       FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON publications       FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON publication_authors FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON projects           FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON events             FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON content_pages      FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON galleries          FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON gallery_images     FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON hero_slides        FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON metrics            FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON overview_content   FOR SELECT TO anon USING (TRUE);
CREATE POLICY "Public read" ON site_settings      FOR SELECT TO anon USING (TRUE);

-- Contact form: anyone can submit, no one can read via anon key
CREATE POLICY "Public insert" ON contact_messages FOR INSERT TO anon WITH CHECK (TRUE);

-- =============================================================================
-- Supabase Storage bucket for media files (run separately if needed)
-- In the Supabase dashboard: Storage → New bucket → name "media", Public = ON
-- Or uncomment and run via SQL:
-- =============================================================================
-- INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', TRUE);
-- CREATE POLICY "Public read media" ON storage.objects FOR SELECT TO anon USING (bucket_id = 'media');
-- CREATE POLICY "Auth upload media" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');
