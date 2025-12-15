import { ArrowRight, Sparkles, Upload, Loader2, Download, Share2 } from "lucide-react";

export function UserFlowDiagram() {
  const steps = [
    {
      id: 1,
      title: "Landing",
      icon: Sparkles,
      description: "User discovers VIONIX",
      screens: ["Landing Hero"],
      color: "from-[#0057FF] to-[#00D1B2]"
    },
    {
      id: 2,
      title: "Sign Up",
      icon: Sparkles,
      description: "Create account",
      screens: ["Signup/Login", "Onboarding"],
      color: "from-[#00D1B2] to-[#0057FF]"
    },
    {
      id: 3,
      title: "Upload",
      icon: Upload,
      description: "Upload product & prompt",
      screens: ["Upload/Create"],
      color: "from-[#0057FF] to-[#00D1B2]"
    },
    {
      id: 4,
      title: "Generate",
      icon: Loader2,
      description: "AI processes request",
      screens: ["Generation Progress"],
      color: "from-[#FF9F43] to-[#0057FF]"
    },
    {
      id: 5,
      title: "Preview",
      icon: Download,
      description: "Review & download",
      screens: ["Result Preview"],
      color: "from-[#00D1B2] to-[#0057FF]"
    },
    {
      id: 6,
      title: "Manage",
      icon: Share2,
      description: "Post & manage",
      screens: ["Dashboard", "Project View"],
      color: "from-[#0057FF] to-[#00D1B2]"
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl mb-4">User Flow & Screen Navigation</h1>
        <p className="text-muted-foreground text-lg">
          Complete journey from discovery to content management
        </p>
      </div>

      {/* Main Flow */}
      <div className="bg-white rounded-2xl border border-border p-8 mb-12">
        <h2 className="text-2xl mb-8">Primary User Journey</h2>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            
            return (
              <div key={step.id} className="flex items-center gap-6">
                <div className="flex flex-col items-center">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-3 shadow-lg`}>
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="text-center">
                    <h3 className="mb-1">{step.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{step.description}</p>
                    <div className="space-y-1">
                      {step.screens.map((screen, sidx) => (
                        <div key={sidx} className="text-xs bg-muted px-2 py-1 rounded">
                          {screen}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {idx < steps.length - 1 && (
                  <ArrowRight className="hidden lg:block h-8 w-8 text-muted-foreground flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Automation Flow */}
      <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#00D1B2]/10 rounded-2xl border border-[#00D1B2]/20 p-8 mb-12">
        <h2 className="text-2xl mb-6">Automation Flow (n8n Integration)</h2>
        
        <div className="grid md:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center mx-auto mb-3">
              <span className="text-white">1</span>
            </div>
            <h4 className="text-sm mb-2">Trigger</h4>
            <p className="text-xs text-muted-foreground">User uploads product & prompt via API</p>
          </div>

          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00D1B2] to-[#0057FF] flex items-center justify-center mx-auto mb-3">
              <span className="text-white">2</span>
            </div>
            <h4 className="text-sm mb-2">Enhance</h4>
            <p className="text-xs text-muted-foreground">AI enhances prompt for optimal results</p>
          </div>

          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#FF9F43] to-[#0057FF] flex items-center justify-center mx-auto mb-3">
              <span className="text-white">3</span>
            </div>
            <h4 className="text-sm mb-2">Render</h4>
            <p className="text-xs text-muted-foreground">Generate UGC video variations</p>
          </div>

          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center mx-auto mb-3">
              <span className="text-white">4</span>
            </div>
            <h4 className="text-sm mb-2">Store</h4>
            <p className="text-xs text-muted-foreground">Save to project library</p>
          </div>

          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00D1B2] to-[#0057FF] flex items-center justify-center mx-auto mb-3">
              <span className="text-white">5</span>
            </div>
            <h4 className="text-sm mb-2">Notify</h4>
            <p className="text-xs text-muted-foreground">Webhook notification sent</p>
          </div>
        </div>
      </div>

      {/* All Screens Overview */}
      <div className="bg-white rounded-2xl border border-border p-8">
        <h2 className="text-2xl mb-6">Complete Screen Inventory (12 Artboards)</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  01
                </div>
                <h3 className="text-sm">Landing Hero</h3>
              </div>
              <p className="text-xs text-muted-foreground">Hero section, features, pricing teaser</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  02
                </div>
                <h3 className="text-sm">Signup/Login</h3>
              </div>
              <p className="text-xs text-muted-foreground">Email/Social authentication</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  03
                </div>
                <h3 className="text-sm">Onboarding Welcome</h3>
              </div>
              <p className="text-xs text-muted-foreground">Use case selection</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  04
                </div>
                <h3 className="text-sm">Dashboard</h3>
              </div>
              <p className="text-xs text-muted-foreground">Project grid, stats, search</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  05
                </div>
                <h3 className="text-sm">Project View</h3>
              </div>
              <p className="text-xs text-muted-foreground">Detail view, variations, analytics</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  06
                </div>
                <h3 className="text-sm">Upload/Create</h3>
              </div>
              <p className="text-xs text-muted-foreground">Upload, prompt, templates, settings</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  07
                </div>
                <h3 className="text-sm">Generation Progress</h3>
              </div>
              <p className="text-xs text-muted-foreground">Stepper, progress bar, time estimate</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  08
                </div>
                <h3 className="text-sm">Result Preview</h3>
              </div>
              <p className="text-xs text-muted-foreground">Video player, variations, social posting</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  09
                </div>
                <h3 className="text-sm">Billing/Pricing</h3>
              </div>
              <p className="text-xs text-muted-foreground">Plans, credit top-up, usage</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  10
                </div>
                <h3 className="text-sm">Settings/Profile</h3>
              </div>
              <p className="text-xs text-muted-foreground">User info, API, connected accounts</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  11
                </div>
                <h3 className="text-sm">Admin Requests</h3>
              </div>
              <p className="text-xs text-muted-foreground">Request logs, queue status, admin panel</p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
                  12
                </div>
                <h3 className="text-sm">Mobile Adaptive</h3>
              </div>
              <p className="text-xs text-muted-foreground">Mobile dashboard & create screens</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
