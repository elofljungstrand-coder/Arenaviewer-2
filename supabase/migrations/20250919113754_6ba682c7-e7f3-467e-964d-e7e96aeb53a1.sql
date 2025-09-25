-- Add coordinate columns to Sektioner table
ALTER TABLE public.Sektioner 
ADD COLUMN x NUMERIC(5,2) CHECK (x >= 0 AND x <= 100),
ADD COLUMN y NUMERIC(5,2) CHECK (y >= 0 AND y <= 100);

-- Add some example coordinates for existing sections (if any)
-- These can be adjusted later through admin interface or manually
UPDATE public.Sektioner SET x = 50, y = 50 WHERE x IS NULL;