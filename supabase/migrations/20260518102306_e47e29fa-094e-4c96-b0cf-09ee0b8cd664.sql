
-- Profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Profiles are publicly readable" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)));
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Items (user library)
CREATE TABLE public.items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT 'Objeto',
  type TEXT NOT NULL DEFAULT 'misc',
  description TEXT NOT NULL DEFAULT '',
  modifiers JSONB NOT NULL DEFAULT '{}'::jsonb,
  hp_modifier INT NOT NULL DEFAULT 0,
  consumable BOOLEAN NOT NULL DEFAULT false,
  image TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Items: owner select" ON public.items FOR SELECT USING (auth.uid() = owner_id);
CREATE POLICY "Items: owner insert" ON public.items FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Items: owner update" ON public.items FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Items: owner delete" ON public.items FOR DELETE USING (auth.uid() = owner_id);

-- Enemies (user library)
CREATE TABLE public.enemies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT 'Enemigo',
  hp INT NOT NULL DEFAULT 10,
  strength INT NOT NULL DEFAULT 5,
  defense INT NOT NULL DEFAULT 10,
  damage INT NOT NULL DEFAULT 3,
  flee_dc INT NOT NULL DEFAULT 12,
  image TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.enemies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enemies: owner select" ON public.enemies FOR SELECT USING (auth.uid() = owner_id);
CREATE POLICY "Enemies: owner insert" ON public.enemies FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Enemies: owner update" ON public.enemies FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Enemies: owner delete" ON public.enemies FOR DELETE USING (auth.uid() = owner_id);

-- Stories
CREATE TABLE public.stories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT 'Mi aventura',
  meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  nodes JSONB NOT NULL DEFAULT '{}'::jsonb,
  drawflow JSONB,
  is_published BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ,
  rating_sum BIGINT NOT NULL DEFAULT 0,
  rating_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Stories: owner all" ON public.stories FOR ALL USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Stories: public read published" ON public.stories FOR SELECT USING (is_published = true);
CREATE INDEX stories_owner_idx ON public.stories(owner_id);
CREATE INDEX stories_published_idx ON public.stories(is_published, published_at DESC);

-- Story ratings
CREATE TABLE public.story_ratings (
  story_id UUID NOT NULL REFERENCES public.stories(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (story_id, user_id)
);
ALTER TABLE public.story_ratings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Ratings public select" ON public.story_ratings FOR SELECT USING (true);
CREATE POLICY "Ratings: own insert" ON public.story_ratings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Ratings: own update" ON public.story_ratings FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Ratings: own delete" ON public.story_ratings FOR DELETE USING (auth.uid() = user_id);

-- Aggregate trigger
CREATE OR REPLACE FUNCTION public.update_story_rating_aggregates()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.stories SET rating_sum = rating_sum + NEW.rating, rating_count = rating_count + 1 WHERE id = NEW.story_id;
  ELSIF TG_OP = 'UPDATE' THEN
    UPDATE public.stories SET rating_sum = rating_sum - OLD.rating + NEW.rating WHERE id = NEW.story_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.stories SET rating_sum = rating_sum - OLD.rating, rating_count = rating_count - 1 WHERE id = OLD.story_id;
  END IF;
  RETURN NULL;
END;
$$;
CREATE TRIGGER story_ratings_aggregate
  AFTER INSERT OR UPDATE OR DELETE ON public.story_ratings
  FOR EACH ROW EXECUTE FUNCTION public.update_story_rating_aggregates();

-- updated_at triggers
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;
CREATE TRIGGER stories_updated_at BEFORE UPDATE ON public.stories FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER story_ratings_updated_at BEFORE UPDATE ON public.story_ratings FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
