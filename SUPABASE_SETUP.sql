
-- ==========================================
-- MUSTAFA HANIF TRUST - SCHEMA UPDATE
-- ==========================================

-- Add is_urgent column if it doesn't exist
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='campaigns' AND COLUMN_NAME='is_urgent') THEN
        ALTER TABLE public.campaigns ADD COLUMN is_urgent BOOLEAN DEFAULT false;
    END IF;
END $$;

-- Update indexing for performance on Home Page query
CREATE INDEX IF NOT EXISTS campaigns_is_urgent_idx ON public.campaigns (is_urgent);

-- Ensure policies are correct
DROP POLICY IF EXISTS "Public Read Campaigns" ON public.campaigns;
CREATE POLICY "Public Read Campaigns" ON public.campaigns FOR SELECT USING (true);
DROP POLICY IF EXISTS "Staff Manage Campaigns" ON public.campaigns;
CREATE POLICY "Staff Manage Campaigns" ON public.campaigns FOR ALL TO authenticated USING (public.is_admin());
