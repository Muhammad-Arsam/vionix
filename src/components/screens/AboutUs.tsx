import { Sparkles, Zap, Globe, Workflow, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { LandingHeader } from "./LandingHeader";

export function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] via-white to-[#F5F7FA]">
      <LandingHeader />

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0057FF]/10 to-[#00D1B2]/10 rounded-full mb-6">
            <Sparkles className="h-4 w-4 text-[#0057FF]" />
            <span className="text-sm text-[#0B1E3C]">About VIONIX</span>
          </div>

          <h1 className="text-5xl md:text-6xl mb-6 bg-gradient-to-r from-[#0B1E3C] via-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">
            We Automate UGC Ad Creation
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed">
            VIONIX is an AI-powered UGC video and image SaaS platform designed
            to remove friction from ad creation — from idea to publish-ready
            ads.
          </p>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid md:grid-cols-2 gap-16 items-center relative">
          {/* Problem Text */}
          <div className="space-y-6">
            <h2 className="text-4xl font-semibold mb-4 bg-gradient-to-r from-[#0B1E3C] via-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">
              The Problem
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Creating UGC ads today is slow and expensive. Brands juggle
              creators, scripts, editors, and multiple tools just to produce
              seconds-long content.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AI tools help generate assets, but fail to automate the entire
              workflow, leaving execution as the biggest bottleneck.
            </p>
          </div>

          {/* Modern Bottleneck Card */}
          <div className="relative max-w-sm">
            {/* Floating gradient behind card */}
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-tr from-[#0057FF]/20 to-[#00D1B2]/20 rounded-full blur-3xl"></div>

            {/* Card with Feature-style hover */}
            <div className="bg-white rounded-2xl border p-8 shadow transition-shadow hover:shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white mb-4">
                <Zap className="h-6 w-6" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The bottleneck is not creativity — it's execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISUAL BREATHING SPACE */}
      <div className="h-24 md:h-32" />

      {/* SOLUTION */}
      <section className="max-w-5xl mx-auto px-6 py-32 text-center relative">
        {/* Floating gradient shapes for depth */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-tr from-[#00D1B2]/20 to-[#0057FF]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-16 -right-16 w-40 h-40 bg-gradient-to-tr from-[#0057FF]/20 to-[#00D1B2]/20 rounded-full blur-3xl"></div>

        {/* Highlight card */}
        <div className="relative bg-white/70 backdrop-blur-md rounded-3xl p-12 shadow-xl inline-block">
          <h2 className="text-4xl md:text-5xl font-semibold mb-8 bg-gradient-to-r from-[#0B1E3C] via-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">
            Our Solution
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            VIONIX transforms a product image and a short prompt into a
            ready-to-use UGC ad using n8n-powered automation.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We coordinate prompt enhancement, AI video generation, and asset
            delivery — all in one click, delivering professional,
            platform-optimized content in seconds.
          </p>
        </div>
      </section>

      {/* VISUAL BREATHING SPACE */}
      <div className="h-24 md:h-32" />

      {/* FEATURES INTRO */}
      <section className="max-w-5xl mx-auto px-6 text-center mb-32 relative">
        {/* Floating gradient accents */}
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-gradient-to-tr from-[#0057FF]/20 to-[#00D1B2]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-tr from-[#00D1B2]/20 to-[#0057FF]/20 rounded-full blur-3xl"></div>

        {/* Section Intro */}
        <div className="space-y-4">
          <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
            What Makes VIONIX Different
          </h3>
          <h2 className="text-4xl md:text-5xl font-semibold bg-gradient-to-r from-[#0B1E3C] via-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">
            Built for Speed, Scale, and Simplicity
          </h2>
        </div>
      </section>

      {/* VISUAL BREATHING SPACE */}
      <div className="h-24 md:h-32" />

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid md:grid-cols-3 gap-8">
          <Feature
            icon={<Workflow className="h-6 w-6 text-white" />}
            title="End-to-End Automation"
            text="Fully automated workflows from idea to final ad using n8n."
          />
          <Feature
            icon={<Sparkles className="h-6 w-6 text-white" />}
            title="AI-Powered Ads"
            text="Generate short-form UGC videos optimized for performance."
          />
          <Feature
            icon={<Globe className="h-6 w-6 text-white" />}
            title="Platform Ready"
            text="Content formatted for TikTok, Instagram, and YouTube Shorts."
          />
        </div>
      </section>

      {/* VISUAL BREATHING SPACE */}
      <div className="h-24 md:h-32" />
    </div>
  );
}

function Feature({ icon, title, text }: any) {
  return (
    <div className="bg-white rounded-2xl border p-8 hover:shadow-lg transition-shadow">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
