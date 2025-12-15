import { Download, Share2, RefreshCw, Instagram, Youtube, Play, Edit, CheckCircle2, Wand2 } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { useNavigate } from "react-router-dom";

export function ResultPreview() {
  const navigate = useNavigate();

  const variations = [
    { id: 1, thumbnail: "https://images.unsplash.com/photo-1631687758719-a9e02648e009?w=400", label: "Original" },
    { id: 2, thumbnail: "https://images.unsplash.com/photo-1758526213756-9aecbea6bcfc?w=400", label: "Variant A" },
    { id: 3, thumbnail: "https://images.unsplash.com/photo-1689443111070-2c1a1110fe82?w=400", label: "Variant B" },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Success Banner */}
      <div className="bg-gradient-to-r from-[#00D1B2]/10 to-[#0057FF]/10 border border-[#00D1B2]/30 rounded-xl p-4 mb-6 flex items-center gap-3">
        <CheckCircle2 className="h-6 w-6 text-[#00D1B2]" />
        <div>
          <h3 className="text-sm">Your ad is ready!</h3>
          <p className="text-xs text-muted-foreground">Generated in 28 seconds • 15 credits used</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Preview */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video Player */}
          <div className="bg-white rounded-xl border border-border overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-[#0B1E3C] to-[#0057FF] relative flex items-center justify-center">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1631687758719-a9e02648e009?w=800"
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <Button size="icon" className="w-16 h-16 rounded-full bg-white/90 hover:bg-white text-[#0057FF]">
                  <Play className="h-8 w-8 ml-1" />
                </Button>
              </div>
              <Badge className="absolute top-4 right-4 bg-[#00D1B2] text-white">8 seconds</Badge>
            </div>

            {/* Controls */}
            <div className="p-4 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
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
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="gap-2 text-[#0057FF]"
                  onClick={() => navigate('/create')}
                >
                  <RefreshCw className="h-4 w-4" />
                  Regenerate
                </Button>
              </div>
            </div>
          </div>

          {/* Variations */}
          <div className="bg-white rounded-xl border border-border p-6">
            <h3 className="mb-4">Generated Variations</h3>
            <div className="grid grid-cols-3 gap-4">
              {variations.map((variation) => (
                <div key={variation.id} className="group cursor-pointer">
                  <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-[#0057FF] mb-2">
                    <ImageWithFallback 
                      src={variation.thumbnail}
                      alt={variation.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <Play className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p className="text-xs text-center text-muted-foreground">{variation.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Caption Generator */}
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>AI-Generated Caption</h3>
              <Button variant="ghost" size="sm" className="gap-2">
                <Wand2 className="h-4 w-4" />
                Regenerate
              </Button>
            </div>
            <Textarea 
              defaultValue="✨ Unboxing my new favorite skincare product! The glow is REAL 😍 #skincare #beauty #ugc #productreview"
              className="min-h-[100px]"
            />
            <p className="text-xs text-muted-foreground mt-2">Characters: 89 • Hashtags: 4</p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Post to Social */}
          <div className="bg-white rounded-xl border border-border p-6">
            <h3 className="mb-4">Post to Social Media</h3>
            {/* ... social switches omitted for brevity */}
            <Button className="w-full mt-4 bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white">
              Schedule Post
            </Button>
          </div>

          {/* Credit Summary */}
          <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#00D1B2]/10 rounded-xl border border-[#00D1B2]/20 p-6">
            <h3 className="mb-4">Credit Summary</h3>
            <div className="space-y-2 text-sm">
              {/* ... credit items */}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Button 
              variant="outline" 
              className="w-full gap-2"
              onClick={() => navigate('/create')}
            >
              <RefreshCw className="h-4 w-4" />
              Create Another Ad
            </Button>
            <Button 
              variant="outline" 
              className="w-full gap-2"
              onClick={() => navigate('/dashboard')}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
