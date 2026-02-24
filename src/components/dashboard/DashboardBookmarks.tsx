import { useEffect, useState } from "react";
import { Bookmark, Play, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Link } from "react-router-dom";

interface VideoBookmark {
  id: string;
  video_id: string;
  video_title: string;
  video_url: string;
  career_id: string | null;
  career_title: string | null;
  bookmarked_at: string;
}

export function DashboardBookmarks() {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState<VideoBookmark[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchBookmarks();
    }
  }, [user]);

  const fetchBookmarks = async () => {
    try {
      const { data, error } = await supabase
        .from("video_bookmarks")
        .select("*")
        .eq("user_id", user!.id)
        .order("bookmarked_at", { ascending: false });

      if (error) throw error;
      setBookmarks(data || []);
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
      toast.error("Failed to load bookmarks");
    } finally {
      setIsLoading(false);
    }
  };

  const removeBookmark = async (id: string) => {
    try {
      const { error } = await supabase
        .from("video_bookmarks")
        .delete()
        .eq("id", id);

      if (error) throw error;

      setBookmarks(bookmarks.filter((b) => b.id !== id));
      toast.success("Bookmark removed");
    } catch (error) {
      console.error("Error removing bookmark:", error);
      toast.error("Failed to remove bookmark");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (bookmarks.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Bookmark className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No Bookmarks Yet</h3>
          <p className="text-muted-foreground text-center mb-4">
            Start exploring careers and bookmark videos to watch later
          </p>
          <Button asChild>
            <Link to="/careers">Explore Careers</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          {bookmarks.length} bookmarked video{bookmarks.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bookmarks.map((bookmark) => (
          <Card key={bookmark.id} className="overflow-hidden group">
            <div className="relative aspect-video">
              <img
                src={`https://img.youtube.com/vi/${bookmark.video_id}/mqdefault.jpg`}
                alt={bookmark.video_title}
                className="w-full h-full object-cover"
              />
              <a
                href={bookmark.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center bg-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <Play className="w-5 h-5 text-primary-foreground ml-0.5" fill="currentColor" />
                </div>
              </a>
            </div>
            <CardContent className="p-4">
              <h4 className="font-medium text-foreground line-clamp-2 mb-2">
                {bookmark.video_title}
              </h4>
              {bookmark.career_title && (
                <Link
                  to={`/careers/${bookmark.career_id}`}
                  className="text-sm text-primary hover:underline flex items-center gap-1 mb-2"
                >
                  {bookmark.career_title}
                  <ExternalLink className="w-3 h-3" />
                </Link>
              )}
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {new Date(bookmark.bookmarked_at).toLocaleDateString()}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeBookmark(bookmark.id)}
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
