import { Play, Sparkles, Zap, Globe } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { LandingHeader } from "./LandingHeader";

export function LandingHero() {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-[#F5F7FA] via-white to-[#F5F7FA]">
      <LandingHeader />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0057FF]/10 to-[#00D1B2]/10 rounded-full mb-6">
            <Sparkles className="h-4 w-4 text-[#0057FF]" />
            <span className="text-sm text-[#0B1E3C]">
              AI-Powered UGC Creation
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl mb-6 bg-gradient-to-r from-[#0B1E3C] via-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">
            Instant UGC Ads, Powered by AI
          </h1>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Upload your product photo, describe your vision, and watch AI
            generate scroll-stopping UGC videos in seconds. No filming, no
            editing, just results.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white px-8"
              onClick={() => navigate("/signup")}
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
        <div className="grid md:grid-cols-3 gap-6 mb-32">
          <Feature
            icon={<Zap className="h-6 w-6 text-white" />}
            title="Lightning Fast"
            text="Generate professional UGC ads in under 30 seconds. Scale your content production 10x."
            gradientFrom="#0057FF"
            gradientTo="#00D1B2"
          />
          <Feature
            icon={<Sparkles className="h-6 w-6 text-white" />}
            title="AI-Enhanced"
            text="Smart prompt enhancement, auto-captioning, and scene composition powered by advanced AI."
            gradientFrom="#00D1B2"
            gradientTo="#0057FF"
          />
          <Feature
            icon={<Globe className="h-6 w-6 text-white" />}
            title="Multi-Platform"
            text="Optimized for TikTok, Instagram Reels, YouTube Shorts, and more. One-click posting."
            gradientFrom="#FF9F43"
            gradientTo="#0057FF"
          />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <h2 className="text-4xl md:text-5xl font-semibold text-center mb-16 bg-gradient-to-r from-[#0B1E3C] via-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-32">
          <Feature
            icon={<Sparkles className="h-6 w-6 text-white" />}
            title="1. Upload Product"
            text="Provide a product image and a short description of your vision."
            gradientFrom="#0057FF"
            gradientTo="#00D1B2"
          />
          <Feature
            icon={<Zap className="h-6 w-6 text-white" />}
            title="2. AI Generation"
            text="Our AI automates ad creation, from prompt enhancement to video rendering."
            gradientFrom="#00D1B2"
            gradientTo="#0057FF"
          />
          <Feature
            icon={<Globe className="h-6 w-6 text-white" />}
            title="3. Instant Delivery"
            text="Receive ready-to-use UGC videos optimized for all major social platforms."
            gradientFrom="#FF9F43"
            gradientTo="#0057FF"
          />
        </div>
      </section>

      {/* VISUAL BREATHING SPACE */}
      <div className="h-24 md:h-32" />

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h2 className="text-4xl md:text-5xl font-semibold mb-8 bg-gradient-to-r from-[#0B1E3C] via-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">
          Ready to Create Your First UGC Ad?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Join VIONIX today and start generating professional, AI-powered UGC
          content in seconds.
        </p>
        <Button
          size="lg"
          className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white px-10"
          onClick={() => navigate("/signup")}
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Start Creating Free
        </Button>
      </section>

      {/* VISUAL BREATHING SPACE */}
      <div className="h-24 md:h-32" />
    </div>
  );
}

// Feature Component
function Feature({ icon, title, text, gradientFrom, gradientTo }: any) {
  return (
    <div className="bg-white rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow text-center">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br from-[${gradientFrom}] to-[${gradientTo}] text-white`}
      >
        {icon}
      </div>
      <h3 className="mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

// Step Component for How It Works
function Step({ icon, title, text, gradientFrom, gradientTo }: any) {
  return (
    <div className="bg-white rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br from-[${gradientFrom}] to-[${gradientTo}] text-white`}
      >
        {icon}
      </div>
      <h3 className="mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
