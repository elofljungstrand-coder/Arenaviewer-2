-- Add layout_url column to Sektioner table
ALTER TABLE public."Sektioner" 
ADD COLUMN layout_url text;