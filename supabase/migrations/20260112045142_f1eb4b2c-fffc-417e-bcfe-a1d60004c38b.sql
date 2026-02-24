-- Drop existing policies and recreate with explicit authenticated role requirement
-- This ensures anonymous users can never access these tables

-- =====================
-- PROFILES TABLE
-- =====================

-- Drop existing policies
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;

-- Recreate with explicit 'authenticated' role requirement
CREATE POLICY "Admins can view all profiles" 
ON public.profiles 
FOR SELECT 
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Users can insert own profile" 
ON public.profiles 
FOR INSERT 
TO authenticated
WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
ON public.profiles 
FOR UPDATE 
TO authenticated
USING (auth.uid() = id);

CREATE POLICY "Users can view own profile" 
ON public.profiles 
FOR SELECT 
TO authenticated
USING (auth.uid() = id);

-- =====================
-- TEST_RESULTS TABLE
-- =====================

-- Drop existing policies
DROP POLICY IF EXISTS "Admins can view all results" ON public.test_results;
DROP POLICY IF EXISTS "Users can insert own results" ON public.test_results;
DROP POLICY IF EXISTS "Users can view own results" ON public.test_results;

-- Recreate with explicit 'authenticated' role requirement
CREATE POLICY "Admins can view all results" 
ON public.test_results 
FOR SELECT 
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Users can insert own results" 
ON public.test_results 
FOR INSERT 
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own results" 
ON public.test_results 
FOR SELECT 
TO authenticated
USING (auth.uid() = user_id);

-- =====================
-- SAVED_CAREERS TABLE (also securing this)
-- =====================

DROP POLICY IF EXISTS "Users can manage own saved careers" ON public.saved_careers;

CREATE POLICY "Users can manage own saved careers" 
ON public.saved_careers 
FOR ALL 
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- =====================
-- VIDEO_BOOKMARKS TABLE (also securing this)
-- =====================

DROP POLICY IF EXISTS "Users can add bookmarks" ON public.video_bookmarks;
DROP POLICY IF EXISTS "Users can delete own bookmarks" ON public.video_bookmarks;
DROP POLICY IF EXISTS "Users can view own bookmarks" ON public.video_bookmarks;

CREATE POLICY "Users can add bookmarks" 
ON public.video_bookmarks 
FOR INSERT 
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own bookmarks" 
ON public.video_bookmarks 
FOR DELETE 
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can view own bookmarks" 
ON public.video_bookmarks 
FOR SELECT 
TO authenticated
USING (auth.uid() = user_id);