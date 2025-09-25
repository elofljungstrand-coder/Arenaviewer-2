-- Remove coordinate columns from Sektioner table
ALTER TABLE public.Sektioner 
DROP COLUMN IF EXISTS x,
DROP COLUMN IF EXISTS y;