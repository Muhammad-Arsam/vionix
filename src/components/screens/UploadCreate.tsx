import { Wand2, Sparkles, Image as ImageIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { UploadZone } from "../UploadZone";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Slider } from "../ui/slider";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAdGeneration } from "../../api/useAdGeneration";

export function UploadCreate() {
  const navigate = useNavigate();

  const { createAd, loading } = useAdGeneration();

  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [creditsRemaining, setCreditsRemaining] = useState<number | null>(null);
  const CREDIT_COST = 15;

  const handleGenerate = async () => {
    if (!image) {
      alert("Please upload a product image.");
      return;
    }

    if (!prompt.trim()) {
      alert("Please enter a prompt for your ad.");
      return;
    }

    try {
      const result = await createAd(prompt, image);

      if (result?.jobId) {
        setCreditsRemaining(result.creditsRemaining);
        navigate("/progress", { state: { jobId: result.jobId } });
      }
    } catch (err) {
      console.error(err);
      alert("Failed to create ad. Please try again.");
    }
  };

  const templates = [
    { id: "unboxing", name: "Unboxing", emoji: "📦", popular: true },
    { id: "lifestyle", name: "Lifestyle", emoji: "✨", popular: true },
    { id: "demo", name: "Product Demo", emoji: "🎯", popular: false },
    { id: "before-after", name: "Before/After", emoji: "⚡", popular: true },
  ];

  const aspectRatios = [
    {
      id: "9:16",
      name: "Stories/Reels",
      width: "9:16",
      platform: "TikTok, IG",
    },
    { id: "1:1", name: "Square", width: "1:1", platform: "Feed" },
    { id: "16:9", name: "Landscape", width: "16:9", platform: "YouTube" },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">Create New Ad</h1>
        <p className="text-muted-foreground">
          Upload your product and let AI create engaging UGC content
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upload Section */}
          <div className="bg-white rounded-xl border border-border p-6">
            <Label className="mb-3 block">Product Image</Label>
            <UploadZone onFileSelect={setImage} />
          </div>

          {/* Prompt Section */}
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-3">
              <Label>Describe Your Ad</Label>
              {/* <Button variant="ghost" size="sm" className="gap-2">
                <Wand2 className="h-4 w-4" />
                AI Enhance
              </Button> */}
            </div>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Example: Energetic 8s ad — close-up product, smiling user, upbeat music, CTA to buy"
              className="min-h-[120px] resize-none"
            />

            {/* <div className="flex flex-wrap gap-2 mt-3">
              <Badge
                variant="outline"
                className="cursor-pointer hover:bg-muted"
              >
                + Energetic vibe
              </Badge>
              <Badge
                variant="outline"
                className="cursor-pointer hover:bg-muted"
              >
                + Close-up shots
              </Badge>
              <Badge
                variant="outline"
                className="cursor-pointer hover:bg-muted"
              >
                + Upbeat music
              </Badge>
              <Badge
                variant="outline"
                className="cursor-pointer hover:bg-muted"
              >
                + CTA overlay
              </Badge>
            </div> */}
          </div>

          {/* Template Picker */}
          {/* <div className="bg-white rounded-xl border border-border p-6">
            <Label className="mb-3 block">Choose Template</Label>
            <div className="grid grid-cols-4 gap-3">
              {templates.map((template) => (
                <button
                  key={template.id}
                  className="relative p-4 rounded-lg border-2 border-border hover:border-[#0057FF] transition-all text-center"
                >
                  {template.popular && (
                    <Badge className="absolute -top-2 -right-2 bg-[#FF9F43] text-white text-xs">
                      Popular
                    </Badge>
                  )}
                  <div className="text-3xl mb-2">{template.emoji}</div>
                  <div className="text-xs">{template.name}</div>
                </button>
              ))}
            </div>
          </div> */}

          {/* Advanced Options */}
          {/* <div className="bg-white rounded-xl border border-border p-6"> */}
          {/* <Label className="mb-4 block">Advanced Options</Label> */}

          {/* <div className="space-y-6"> */}
          {/* Aspect Ratio */}
          {/* <div>
                <Label className="text-sm mb-2 block">Aspect Ratio</Label>
                <div className="grid grid-cols-3 gap-3">
                  {aspectRatios.map((ratio) => (
                    <button
                      key={ratio.id}
                      className="p-3 rounded-lg border-2 border-[#0057FF] bg-[#0057FF]/5 text-left hover:bg-[#0057FF]/10 transition-all"
                    >
                      <div className="text-sm mb-1">{ratio.width}</div>
                      <div className="text-xs text-muted-foreground">
                        {ratio.platform}
                      </div>
                    </button>
                  ))}
                </div>
              </div> */}

          {/* Duration */}
          {/* <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-sm">Duration</Label>
                  <span className="text-sm text-muted-foreground">
                    8 seconds
                  </span>
                </div>
                <Slider defaultValue={[8]} max={15} min={5} step={1} />
              </div> */}

          {/* Brand Logo */}
          {/* <div>
                <Label className="text-sm mb-2 block">
                  Brand Logo (Optional)
                </Label>
                <div className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-[#0057FF]/50 cursor-pointer transition-colors">
                  <ImageIcon className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    Upload logo overlay
                  </p>
                </div>
              </div> */}

          {/* CTA Text */}
          {/* <div>
                <Label className="text-sm mb-2 block">
                  Call-to-Action Text
                </Label>
                <Input placeholder="Shop Now, Learn More, etc." />
              </div> */}
          {/* </div>
          </div> */}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Credit Cost */}
          <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#00D1B2]/10 rounded-xl border border-[#00D1B2]/20 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Credit Cost</span>
              <Sparkles className="h-4 w-4 text-[#0057FF]" />
            </div>

            <div className="text-3xl mb-1">{CREDIT_COST}</div>

            <p className="text-xs text-muted-foreground mb-4">
              {creditsRemaining !== null
                ? `${creditsRemaining} credits remaining`
                : "Credits will be deducted after generation"}
            </p>

            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#0057FF] to-[#00D1B2]"
                style={{
                  width:
                    creditsRemaining !== null
                      ? `${Math.min(
                          100,
                          (creditsRemaining /
                            (creditsRemaining + CREDIT_COST)) *
                            100
                        )}%`
                      : "100%",
                }}
              />
            </div>
          </div>

          {/* Preset Prompts */}
          {/* <div className="bg-white rounded-xl border border-border p-6">
            <h3 className="mb-3">Preset Prompts</h3>
            <div className="space-y-2">
              {[
                "Unboxing excitement reveal",
                "Lifestyle product in use",
                "Before & after transformation",
                "Product demo close-up",
              ].map((preset, idx) => (
                <button
                  key={idx}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm border border-border hover:border-[#0057FF] hover:bg-[#0057FF]/5 transition-all"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div> */}

          {/* Generate Button */}
          <Button
            disabled={loading || !image || !prompt.trim()}
            aria-disabled={loading || !image || !prompt.trim()}
            className="w-full bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white py-6"
            onClick={handleGenerate}
          >
            <Wand2 className="h-5 w-5 mr-2" />
            {loading ? "Generating..." : "Generate Ad"}
          </Button>

          {/* Info */}
          <div className="bg-muted/30 rounded-lg p-4 text-xs text-muted-foreground">
            <p className="mb-2">💡 Pro Tip:</p>
            <p>
              Be specific with emotions, angles, and music style for best
              results. Average generation time: 2-5 minutes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
