import { Play, Sparkles, Zap, Globe, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useNavigate } from "react-router-dom";

export function LandingHero() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] via-white to-[#F5F7FA]">
      {/* Header */}
      <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center">
              <span className="text-white">V</span>
            </div>
            <span className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">VIONIX</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate('/login')}>Login</Button>
            <Button
              className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white"
              onClick={() => navigate('/signup')}
            >
              Try Free
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0057FF]/10 to-[#00D1B2]/10 rounded-full mb-6">
            <Sparkles className="h-4 w-4 text-[#0057FF]" />
            <span className="text-sm text-[#0B1E3C]">AI-Powered UGC Creation</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl mb-6 bg-gradient-to-r from-[#0B1E3C] via-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">
            Instant UGC Ads, Powered by AI
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Upload your product photo, describe your vision, and watch AI generate scroll-stopping UGC videos in seconds. No filming, no editing, just results.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white px-8"
              onClick={() => navigate('/signup')}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Start Creating Free
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <Play className="h-4 w-4" />
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          <div className="bg-white rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h3 className="mb-2">Lightning Fast</h3>
            <p className="text-sm text-muted-foreground">
              Generate professional UGC ads in under 30 seconds. Scale your content production 10x.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00D1B2] to-[#0057FF] flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h3 className="mb-2">AI-Enhanced</h3>
            <p className="text-sm text-muted-foreground">
              Smart prompt enhancement, auto-captioning, and scene composition powered by advanced AI.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF9F43] to-[#0057FF] flex items-center justify-center mb-4">
              <Globe className="h-6 w-6 text-white" />
            </div>
            <h3 className="mb-2">Multi-Platform</h3>
            <p className="text-sm text-muted-foreground">
              Optimized for TikTok, Instagram Reels, YouTube Shorts, and more. One-click posting.
            </p>
          </div>
        </div>

        {/* Pricing Teaser */}
        {/* <div className="bg-gradient-to-br from-[#0057FF]/5 to-[#00D1B2]/5 rounded-2xl border border-[#00D1B2]/20 p-12 text-center">
          <h2 className="text-3xl mb-4">Start Creating Today</h2>
          <p className="text-muted-foreground mb-6">
            No credit card required • 50 free credits • Cancel anytime
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white"
            onClick={() => navigate('/app/billing')}
          >
            View Pricing
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div> */}
      </section>
    </div>
  );
}
