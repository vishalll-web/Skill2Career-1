import { useState } from "react";
import { Play, Clock, Eye, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVideoBookmark } from "@/hooks/useVideoBookmark";

interface YouTubePlayerProps {
  videoId: string;
  title: string;
  duration?: string;
  views?: string;
  thumbnail?: string;
  careerId?: string;
  careerTitle?: string;
}

const YouTubePlayer = ({ 
  videoId, 
  title, 
  duration = "10:30",
  views = "1.2K views",
  thumbnail,
  careerId,
  careerTitle
}: YouTubePlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { isBookmarked, toggleBookmark } = useVideoBookmark(videoId);

  const thumbnailUrl = thumbnail || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  const handleBookmark = () => {
    toggleBookmark({
      videoId,
      videoTitle: title,
      videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
      careerId,
      careerTitle,
    });
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-card border border-border shadow-card">
      {/* Video Area */}
      <div className="relative aspect-video bg-foreground/5">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <>
            <img
              src={thumbnailUrl}
              alt={title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
              }}
            />
            {/* Play Button Overlay */}
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center bg-foreground/20 hover:bg-foreground/30 transition-colors group"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                <Play className="w-7 h-7 md:w-8 md:h-8 text-primary-foreground ml-1" fill="currentColor" />
              </div>
            </button>
            {/* Duration Badge */}
            <div className="absolute bottom-3 right-3 px-2 py-1 bg-foreground/80 text-background text-xs font-medium rounded">
              {duration}
            </div>
          </>
        )}
      </div>

      {/* Video Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-foreground line-clamp-2">{title}</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBookmark}
            className={`h-8 w-8 flex-shrink-0 ${isBookmarked ? "text-primary" : "text-muted-foreground"}`}
          >
            <Bookmark className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} />
          </Button>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            {views}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {duration}
          </span>
        </div>
      </div>
    </div>
  );
};

interface VideoListItemProps {
  videoId: string;
  title: string;
  duration: string;
  isActive?: boolean;
  onClick: () => void;
}

export const VideoListItem = ({ videoId, title, duration, isActive, onClick }: VideoListItemProps) => {
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 p-3 rounded-xl border transition-all text-left ${
        isActive 
          ? "border-primary bg-primary/5" 
          : "border-border hover:border-primary/30 hover:bg-primary/5"
      }`}
    >
      <div className="relative w-28 h-16 flex-shrink-0 rounded-lg overflow-hidden">
        <img
          src={thumbnailUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-foreground/80 text-background text-xs rounded">
          {duration}
        </div>
        {isActive && (
          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
            <Play className="w-6 h-6 text-primary" fill="currentColor" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`font-medium line-clamp-2 text-sm ${isActive ? "text-primary" : "text-foreground"}`}>
          {title}
        </p>
      </div>
    </button>
  );
};

export default YouTubePlayer;