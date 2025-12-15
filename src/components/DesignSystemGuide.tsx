import { Code } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";

export function DesignSystemGuide() {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl">VIONIX Design System Guide</h1>
        <p className="text-muted-foreground text-lg">
          Complete developer handoff documentation for the VIONIX UGC AI Studio
        </p>
      </div>

      <Separator />

      {/* Overview */}
      <section>
        <h2 className="text-2xl mb-4">Overview</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="mb-4">
              The VIONIX design system is built with a modern, clean SaaS aesthetic featuring:
            </p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Blue to teal gradient as primary brand identity</li>
              <li>Geometric shapes and rounded corners (0.75rem default radius)</li>
              <li>Light backgrounds with deep navy typography</li>
              <li>Poppins font family for all text</li>
              <li>Accessible color contrast (WCAG AA compliant)</li>
              <li>Responsive design for desktop (1440px), tablet (768px), and mobile (375px)</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* CSS Variables */}
      <section>
        <h2 className="text-2xl mb-4">CSS Variables</h2>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Code className="h-5 w-5" />
              Color Tokens
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`/* VIONIX Brand Colors */
--vionix-navy: #0B1E3C;
--vionix-blue: #0057FF;
--vionix-teal: #00D1B2;
--vionix-amber: #FF9F43;

/* Neutral Grays */
--gray-50: #F5F7FA;
--gray-100: #E2E6EA;
--gray-400: #9BA3B0;

/* Spacing Tokens */
--spacing-1: 8px;
--spacing-2: 16px;
--spacing-3: 24px;
--spacing-4: 32px;
--spacing-5: 40px;
--spacing-6: 48px;`}
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Typography */}
      <section>
        <h2 className="text-2xl mb-4">Typography System</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="font-semibold">Element</div>
                <div className="font-semibold">Font Weight</div>
                <div className="font-semibold">Line Height</div>
              </div>
              <Separator />
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>H1</div>
                <div>500 (Medium)</div>
                <div>1.5</div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>H2</div>
                <div>500 (Medium)</div>
                <div>1.5</div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>H3</div>
                <div>500 (Medium)</div>
                <div>1.5</div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>Body / P</div>
                <div>400 (Regular)</div>
                <div>1.5</div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>Button</div>
                <div>500 (Medium)</div>
                <div>1.5</div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>Label</div>
                <div>500 (Medium)</div>
                <div>1.5</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Component Variants */}
      <section>
        <h2 className="text-2xl mb-4">Component Variants</h2>
        
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Buttons</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Primary:</strong>
                    <pre className="mt-1 bg-muted p-2 rounded text-xs overflow-x-auto">
{`bg-gradient-to-r from-[#0057FF] to-[#00D1B2]
text-white`}
                    </pre>
                  </div>
                  <div>
                    <strong>Secondary:</strong>
                    <pre className="mt-1 bg-muted p-2 rounded text-xs overflow-x-auto">
{`variant="outline"
border-border`}
                    </pre>
                  </div>
                </div>
                <div>
                  <strong>Ghost:</strong>
                  <pre className="mt-1 bg-muted p-2 rounded text-xs overflow-x-auto">
{`variant="ghost"
hover:bg-muted`}
                  </pre>
                </div>
                <div>
                  <strong>Disabled:</strong>
                  <pre className="mt-1 bg-muted p-2 rounded text-xs overflow-x-auto">
{`disabled={true}
opacity-50 cursor-not-allowed`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Status Badges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div><strong>Completed:</strong> bg-[#00D1B2] text-white</div>
                <div><strong>Processing:</strong> bg-[#0057FF] text-white</div>
                <div><strong>Queued:</strong> bg-[#FF9F43] text-white</div>
                <div><strong>Failed:</strong> bg-red-500 text-white</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Form Controls</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div>
                  <strong>Input (Default):</strong>
                  <pre className="mt-1 bg-muted p-2 rounded text-xs overflow-x-auto">
{`bg-white border-border
focus:ring-[#0057FF]`}
                  </pre>
                </div>
                <div>
                  <strong>Input (Focus):</strong>
                  <pre className="mt-1 bg-muted p-2 rounded text-xs overflow-x-auto">
{`ring-2 ring-[#0057FF]
border-[#0057FF]`}
                  </pre>
                </div>
                <div>
                  <strong>Input (Error):</strong>
                  <pre className="mt-1 bg-muted p-2 rounded text-xs overflow-x-auto">
{`border-red-500
ring-red-500`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Iconography */}
      <section>
        <h2 className="text-2xl mb-4">Iconography</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="mb-4">
              All icons are from <strong>lucide-react</strong> package. Common icons used:
            </p>
            <div className="grid md:grid-cols-2 gap-2 text-sm">
              <div>• Upload - File/image uploads</div>
              <div>• Download - Save/export actions</div>
              <div>• Play - Video preview</div>
              <div>• Share2 - Sharing content</div>
              <div>• Edit - Editing actions</div>
              <div>• Trash2 - Delete actions</div>
              <div>• Settings - Settings/config</div>
              <div>• CheckCircle2 - Success states</div>
              <div>• Sparkles - AI features</div>
              <div>• Wand2 - Magic/AI enhancement</div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Responsive Breakpoints */}
      <section>
        <h2 className="text-2xl mb-4">Responsive Breakpoints</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between p-3 bg-muted rounded">
                <strong>Desktop</strong>
                <code>1440px and above</code>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded">
                <strong>Tablet</strong>
                <code>768px - 1439px</code>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded">
                <strong>Mobile</strong>
                <code>375px - 767px</code>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Use Tailwind's responsive prefixes: <code>md:</code> for tablet and above, <code>lg:</code> for desktop.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Accessibility */}
      <section>
        <h2 className="text-2xl mb-4">Accessibility Guidelines</h2>
        <Card>
          <CardContent className="pt-6">
            <ul className="space-y-2 list-disc list-inside text-sm">
              <li>All color combinations meet WCAG AA contrast requirements (4.5:1 for normal text)</li>
              <li>Focus states are clearly visible with ring-2 ring-[#0057FF]</li>
              <li>Form inputs have associated labels using htmlFor</li>
              <li>Interactive elements are keyboard accessible</li>
              <li>Icon-only buttons include aria-label attributes</li>
              <li>Error states use both color and text to convey meaning</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Export Assets */}
      <section>
        <h2 className="text-2xl mb-4">Exportable Assets</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4 text-sm">
              <div>
                <strong className="block mb-2">Logo:</strong>
                <div className="p-4 bg-muted rounded inline-flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center">
                    <span className="text-white">V</span>
                  </div>
                  <span className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">VIONIX</span>
                </div>
              </div>
              <div>
                <strong>Formats needed:</strong>
                <ul className="list-disc list-inside mt-2 ml-4">
                  <li>SVG for web (scalable)</li>
                  <li>PNG @1x, @2x, @3x for various displays</li>
                  <li>Favicon (16x16, 32x32, 180x180)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Development Notes */}
      <section>
        <h2 className="text-2xl mb-4">Development Notes</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4 text-sm">
              <div>
                <strong>Tech Stack:</strong>
                <ul className="list-disc list-inside mt-2 ml-4">
                  <li>React 18+ with TypeScript</li>
                  <li>Tailwind CSS v4.0</li>
                  <li>Shadcn/ui components</li>
                  <li>Lucide React for icons</li>
                  <li>Poppins font (Google Fonts)</li>
                </ul>
              </div>
              <div>
                <strong>Important:</strong>
                <ul className="list-disc list-inside mt-2 ml-4">
                  <li>Do not use Tailwind font classes (text-2xl, font-bold) - typography is handled in globals.css</li>
                  <li>Primary gradient: from-[#0057FF] to-[#00D1B2]</li>
                  <li>Default border radius: 0.75rem (rounded-xl)</li>
                  <li>Use ImageWithFallback component for all images</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
