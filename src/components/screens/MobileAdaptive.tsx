import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, MoreVertical, Play, Upload, Menu } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";

export function MobileAdaptive() {
  const [view, setView] = useState<'dashboard' | 'create'>('dashboard');
  const navigate = useNavigate();

  const projects = [
    {
      id: 1,
      title: "Skincare Unboxing",
      thumbnail: "https://images.unsplash.com/photo-1631687758719-a9e02648e009?w=400",
      status: "completed" as const,
      date: "2h ago"
    },
    {
      id: 2,
      title: "Product Demo",
      thumbnail: "https://images.unsplash.com/photo-1758526213756-9aecbea6bcfc?w=400",
      status: "generating" as const,
      date: "Now"
    },
  ];

  if (view === 'create') {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-white border-b border-border px-4 py-3">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => setView('dashboard')}>
              Cancel
            </Button>
            <h2>Create Ad</h2>
            <Button 
              size="sm" 
              className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white"
              onClick={() => navigate('/progress')}
            >
              Generate
            </Button>
          </div>
        </header>

        <div className="p-4 space-y-4">
          {/* Upload */}
          <div className="bg-white rounded-xl border border-border p-4">
            <h3 className="text-sm mb-3">Product Image</h3>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">Tap to upload</p>
              <input type="file" accept="image/*" className="hidden" />
            </div>
          </div>

          {/* Prompt */}
          <div className="bg-white rounded-xl border border-border p-4">
            <h3 className="text-sm mb-3">Describe Your Ad</h3>
            <Textarea 
              placeholder="Example: Energetic 8s ad with close-up product..."
              className="min-h-[100px]"
            />
          </div>

          {/* Templates */}
          <div className="bg-white rounded-xl border border-border p-4">
            <h3 className="text-sm mb-3">Template</h3>
            <div className="grid grid-cols-4 gap-2">
              {['📦 Unbox', '✨ Life', '🎯 Demo', '⚡ B/A'].map((template, idx) => (
                <button 
                  key={idx}
                  className="p-3 rounded-lg border-2 border-border text-xs text-center hover:border-[#0057FF]"
                >
                  {template}
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Ratio */}
          <div className="bg-white rounded-xl border border-border p-4">
            <h3 className="text-sm mb-3">Format</h3>
            <div className="grid grid-cols-3 gap-2">
              <button className="p-3 rounded-lg border-2 border-[#0057FF] bg-[#0057FF]/5 text-xs">
                9:16<br/>Reels
              </button>
              <button className="p-3 rounded-lg border-2 border-border text-xs">
                1:1<br/>Feed
              </button>
              <button className="p-3 rounded-lg border-2 border-border text-xs">
                16:9<br/>YT
              </button>
            </div>
          </div>

          {/* Credit Cost */}
          <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#00D1B2]/10 rounded-xl border border-[#00D1B2]/20 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Credit Cost</span>
              <span className="text-xl">15</span>
            </div>
            <p className="text-xs text-muted-foreground">250 credits remaining</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center">
                <span className="text-white text-xs">V</span>
              </div>
              <span className="text-sm bg-gradient-to-r from-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">VIONIX</span>
            </div>
          </div>
          <div className="flex items-center gap-2 px-2 py-1 bg-gradient-to-r from-[#0057FF] to-[#00D1B2] rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="text-white text-xs">250</span>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search projects..." className="pl-10 bg-muted/30" />
        </div>
      </header>

      {/* Stats */}
      <div className="px-4 py-4 grid grid-cols-3 gap-3">
        <div className="bg-white rounded-lg border border-border p-3 text-center">
          <div className="text-xl mb-1">48</div>
          <p className="text-xs text-muted-foreground">Total Ads</p>
        </div>
        <div className="bg-white rounded-lg border border-border p-3 text-center">
          <div className="text-xl mb-1">750</div>
          <p className="text-xs text-muted-foreground">Credits</p>
        </div>
        <div className="bg-white rounded-lg border border-border p-3 text-center">
          <div className="text-xl mb-1">28s</div>
          <p className="text-xs text-muted-foreground">Avg Time</p>
        </div>
      </div>

      {/* Projects */}
      <div className="px-4 pb-24">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg">Recent Projects</h2>
        </div>
        
        <div className="space-y-3">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="bg-white rounded-xl border border-border overflow-hidden"
              onClick={() => navigate('/project')}
            >
              <div className="flex gap-3 p-3">
                <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <Play className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm truncate">{project.title}</h3>
                    <Button variant="ghost" size="icon" className="h-6 w-6 -mt-1">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{project.date}</p>
                  <Badge 
                    className={project.status === 'completed' 
                      ? 'bg-[#00D1B2] text-white text-xs' 
                      : 'bg-[#FF9F43] text-white text-xs'
                    }
                  >
                    {project.status === 'completed' ? 'Completed' : 'Generating'}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button 
          size="lg"
          className="h-14 w-14 rounded-full bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white shadow-lg"
          onClick={() => setView('create')}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
