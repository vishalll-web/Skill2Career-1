-- Create video_bookmarks table
CREATE TABLE public.video_bookmarks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  video_id TEXT NOT NULL,
  video_title TEXT NOT NULL,
  video_url TEXT NOT NULL,
  career_id TEXT,
  career_title TEXT,
  bookmarked_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, video_id)
);

-- Enable RLS
ALTER TABLE public.video_bookmarks ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own bookmarks" 
ON public.video_bookmarks 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can add bookmarks" 
ON public.video_bookmarks 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own bookmarks" 
ON public.video_bookmarks 
FOR DELETE 
USING (auth.uid() = user_id);