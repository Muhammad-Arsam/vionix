import { ArrowLeft, Download, Share2, Play, Plus, BarChart3, Eye } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useNavigate } from "react-router-dom";

export function ProjectView() {
  const navigate = useNavigate();

  const variations = [
    { id: 1, thumbnail: "https://images.unsplash.com/photo-1631687758719-a9e02648e009?w=800", variant: "Original" },
    { id: 2, thumbnail: "https://images.unsplash.com/photo-1758526213756-9aecbea6bcfc?w=800", variant: "Variant A" },
    { id: 3, thumbnail: "https://images.unsplash.com/photo-1689443111070-2c1a1110fe82?w=800", variant: "Variant B" },
    { id: 4, thumbnail: "https://images.unsplash.com/photo-1631687758719-a9e02648e009?w=800", variant: "Variant C" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/app/dashboard')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl mb-1">Skincare Unboxing Ad</h1>
            <p className="text-sm text-muted-foreground">Created 2 hours ago • 4 variations</p>
          </div>
          <Badge className="bg-[#00D1B2] text-white">Completed</Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Download All
          </Button>
          <Button variant="outline" className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button 
            className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white gap-2"
            onClick={() => navigate('/app/create')}
          >
            <Plus className="h-4 w-4" />
            New Variation
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Variations Grid */}
          <div className="bg-white rounded-xl border border-border p-6">
            <h3 className="mb-4">Generated Creatives</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {variations.map((variation) => (
                <div 
                  key={variation.id}
                  className="relative group rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate('/app/preview')}
                >
                  <div className="aspect-video bg-muted relative overflow-hidden">
                    <ImageWithFallback 
                      src={variation.thumbnail}
                      alt={variation.variant}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button size="icon" variant="secondary" className="rounded-full">
                        <Play className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-3 bg-white">
                    <p className="text-sm">{variation.variant}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Analytics Preview */}
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Performance Analytics</h3>
              <Button variant="ghost" size="sm" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                View Details
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Views</span>
                </div>
                <div className="text-2xl">12.4K</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Play className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Engagement</span>
                </div>
                <div className="text-2xl">8.2%</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Download className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">CTR</span>
                </div>
                <div className="text-2xl">3.1%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Project Details */}
          <div className="bg-white rounded-xl border border-border p-6">
            <h3 className="mb-4">Project Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-muted-foreground">Prompt:</span>
                <p className="mt-1">"Energetic 8s unboxing - close-up product reveal, excited user reaction, upbeat music"</p>
              </div>
              <div>
                <span className="text-muted-foreground">Format:</span>
                <p className="mt-1">9:16 Vertical (TikTok/Reels)</p>
              </div>
              <div>
                <span className="text-muted-foreground">Duration:</span>
                <p className="mt-1">8 seconds</p>
              </div>
              <div>
                <span className="text-muted-foreground">Credits Used:</span>
                <p className="mt-1">15 credits</p>
              </div>
            </div>
          </div>

          {/* Template Used */}
          <div className="bg-gradient-to-br from-[#0057FF]/5 to-[#00D1B2]/5 rounded-xl border border-[#00D1B2]/20 p-6">
            <h3 className="mb-2">Template Used</h3>
            <p className="text-sm text-muted-foreground mb-3">Unboxing Experience</p>
            <Badge className="bg-[#00D1B2] text-white">Trending</Badge>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-border p-6">
            <h3 className="mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Download className="h-4 w-4" />
                Download Project
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Share2 className="h-4 w-4" />
                Share with Team
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start gap-2"
                onClick={() => navigate('/app/create')}
              >
                <Plus className="h-4 w-4" />
                Duplicate Project
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
