import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

interface BookmarkData {
  videoId: string;
  videoTitle: string;
  videoUrl: string;
  careerId?: string;
  careerTitle?: string;
}

export function useVideoBookmark(videoId: string) {
  const { user } = useAuth();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user && videoId) {
      checkBookmark();
    } else {
      setIsLoading(false);
    }
  }, [user, videoId]);

  const checkBookmark = async () => {
    try {
      const { data } = await supabase
        .from("video_bookmarks")
        .select("id")
        .eq("user_id", user!.id)
        .eq("video_id", videoId)
        .maybeSingle();

      setIsBookmarked(!!data);
    } catch (error) {
      console.error("Error checking bookmark:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleBookmark = async (data: BookmarkData) => {
    if (!user) {
      toast.error("Please log in to bookmark videos");
      return;
    }

    try {
      if (isBookmarked) {
        const { error } = await supabase
          .from("video_bookmarks")
          .delete()
          .eq("user_id", user.id)
          .eq("video_id", data.videoId);

        if (error) throw error;
        setIsBookmarked(false);
        toast.success("Bookmark removed");
      } else {
        const { error } = await supabase.from("video_bookmarks").insert({
          user_id: user.id,
          video_id: data.videoId,
          video_title: data.videoTitle,
          video_url: data.videoUrl,
          career_id: data.careerId || null,
          career_title: data.careerTitle || null,
        });

        if (error) throw error;
        setIsBookmarked(true);
        toast.success("Video bookmarked");
      }
    } catch (error) {
      console.error("Error toggling bookmark:", error);
      toast.error("Failed to update bookmark");
    }
  };

  return { isBookmarked, isLoading, toggleBookmark };
}
