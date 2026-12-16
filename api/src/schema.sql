-- Our own data. User data (watches) points at our ids, never at a provider's.
CREATE TABLE IF NOT EXISTS titles (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind        text NOT NULL CHECK (kind IN ('movie', 'series')),
  name        text NOT NULL,
  year        int,
  poster_url  text,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- Which provider id belongs to which of our titles.
CREATE TABLE IF NOT EXISTS title_provider_ids (
  title_id     uuid NOT NULL REFERENCES titles(id) ON DELETE CASCADE,
  provider     text NOT NULL,
  external_id  text NOT NULL,
  PRIMARY KEY (provider, external_id)
);

-- Cached provider content (cast, trailer, overview). Safe to delete any time.
CREATE TABLE IF NOT EXISTS title_cache (
  title_id    uuid NOT NULL REFERENCES titles(id) ON DELETE CASCADE,
  provider    text NOT NULL,
  payload     jsonb NOT NULL,
  fetched_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (title_id, provider)
);

-- One row per time you watched. Dates are ranges; precision says how sure you were.
CREATE TABLE IF NOT EXISTS watches (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_id      uuid NOT NULL REFERENCES titles(id) ON DELETE CASCADE,
  watched_from  date,
  watched_to    date,
  precision     text CHECK (precision IN ('day', 'month', 'year')),
  loved         boolean NOT NULL DEFAULT false,
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS watches_title_idx ON watches(title_id);
-- Whose watch it is: the GoTrue user id (GoTrue keeps accounts in its own database).
ALTER TABLE watches ADD COLUMN IF NOT EXISTS user_id uuid;
CREATE INDEX IF NOT EXISTS watches_user_idx ON watches(user_id);
