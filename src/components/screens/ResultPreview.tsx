import {
  Download,
  Share2,
  RefreshCw,
  Play,
  Edit,
  CheckCircle2,
  Wand2,
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Textarea } from "../ui/textarea";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

// 🔹 TypeScript interfaces
interface Variation {
  thumbnail: string;
  label?: string;
}

interface Ad {
  videoUrl: string;
  variations?: Variation[];
  caption?: string;
  duration?: number;
  creditsUsed?: number;
  generationTime?: number;
}

export function ResultPreview() {
  const navigate = useNavigate();
  const location = useLocation();
  const ad = location.state?.ad as Ad | undefined;
  const error = location.state?.error as string | undefined;

  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Redirect if no ad or error
  useEffect(() => {
    if (!ad && !error) {
      navigate("/app/create");
    }
  }, [ad, error, navigate]);

  if (error)
    return (
      <div className="p-6 text-center">
        <p className="text-red-500 mb-4">Failed to generate ad: {error}</p>
        <Button onClick={() => navigate("/app/create")}>Try Again</Button>
      </div>
    );

  const videoUrl = ad?.videoUrl || "";
  const variations = ad?.variations || [];
  const caption = ad?.caption || "";
  const duration = ad?.duration || 8;
  const creditsUsed = ad?.creditsUsed || 15;

  const handlePlayClick = () => {
    setIsPlaying(true);
    // Autoplay video
    videoRef.current?.play().catch((e) => console.error("Play error", e));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Success Banner */}
      <div className="bg-gradient-to-r from-[#00D1B2]/10 to-[#0057FF]/10 border border-[#00D1B2]/30 rounded-xl p-4 mb-6 flex items-center gap-3">
        <CheckCircle2 className="h-6 w-6 text-[#00D1B2]" />
        <div>
          <h3 className="text-sm">Your ad is ready!</h3>
          <p className="text-xs text-muted-foreground">
            Generated in {ad?.generationTime || "2"} minutes • {creditsUsed}{" "}
            credits used
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Preview */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video Player */}
          <div className="bg-white rounded-xl border border-border overflow-hidden relative">
            <div className="aspect-video bg-black relative flex items-center justify-center">
              {!isPlaying ? (
                <>
                  {/* Thumbnail */}
                  <ImageWithFallback
                    src={ad?.variations?.[0]?.thumbnail || ""}
                    alt="Video preview"
                    className="w-full h-full object-cover"
                  />

                  {/* Play overlay */}
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <Button
                      size="icon"
                      className="w-16 h-16 rounded-full bg-white/90 hover:bg-white text-[#0057FF]"
                      onClick={handlePlayClick}
                    >
                      <Play className="h-8 w-8 ml-1" />
                    </Button>
                  </div>
                </>
              ) : (
                <video
                  ref={videoRef}
                  src={videoUrl}
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  muted
                  playsInline
                  onError={(e) => console.error("Video error", e)}
                />
              )}

              {/* <Badge className="absolute top-4 right-4 bg-[#00D1B2] text-white">
                {duration} seconds
              </Badge> */}
            </div>

            {/* Controls */}
            {/* <div className="p-4 border-t border-border flex justify-between items-center gap-2 flex-wrap"> */}
              {/* <div className="flex gap-2 flex-wrap">
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Edit className="h-4 w-4" />
                  Edit
                </Button>
              </div> */}
              {/* <Button
                variant="ghost"
                size="sm"
                className="gap-2 text-[#0057FF]"
                onClick={() => navigate("/app/create")}
              >
                <RefreshCw className="h-4 w-4" />
                Regenerate
              </Button> */}
            {/* </div> */}
          </div>

          {/* Variations */}
          {variations.length > 0 && (
            <div className="bg-white rounded-xl border border-border p-6">
              <h3 className="mb-4">Generated Variations</h3>
              <div className="grid grid-cols-3 gap-4">
                {variations.map((variation: Variation, idx: number) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-[#0057FF] mb-2">
                      <ImageWithFallback
                        src={variation.thumbnail}
                        alt={variation.label || `Variant ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <Play className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <p className="text-xs text-center text-muted-foreground">
                      {variation.label || `Variant ${idx + 1}`}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Caption Generator */}
          {/* <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>AI-Generated Caption</h3>
              <Button variant="ghost" size="sm" className="gap-2">
                <Wand2 className="h-4 w-4" />
                Regenerate
              </Button>
            </div>
            <Textarea defaultValue={caption} className="min-h-[100px]" />
            <p className="text-xs text-muted-foreground mt-2">
              Characters: {caption.length} • Hashtags:{" "}
              {(caption.match(/#/g) || []).length}
            </p>
          </div> */}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={() => navigate("/app/create")}
            >
              <RefreshCw className="h-4 w-4" />
              Create Another Ad
            </Button>
            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={() => navigate("/app/dashboard")}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
