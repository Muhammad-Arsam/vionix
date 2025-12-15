import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Switch } from "../ui/switch";
import { Slider } from "../ui/slider";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Alert, AlertDescription } from "../ui/alert";
import { Upload, Download, Play, Share2, Edit, Trash2, Settings, CheckCircle2, AlertCircle, Info, FileText, Workflow } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { DesignSystemGuide } from "../DesignSystemGuide";
import { UserFlowDiagram } from "../UserFlowDiagram";

export function ComponentLibrary() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-4 mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center">
            <span className="text-white text-xl">V</span>
          </div>
          <span className="text-2xl bg-gradient-to-r from-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">VIONIX</span>
        </div>
        <h1 className="text-4xl">Design System & Documentation</h1>
        <p className="text-muted-foreground text-lg">Complete UI kit, components, and developer handoff</p>
      </div>

      <Tabs defaultValue="components" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="components" className="gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Components
          </TabsTrigger>
          <TabsTrigger value="guide" className="gap-2">
            <FileText className="h-4 w-4" />
            Style Guide
          </TabsTrigger>
          <TabsTrigger value="flow" className="gap-2">
            <Workflow className="h-4 w-4" />
            User Flow
          </TabsTrigger>
        </TabsList>

        <TabsContent value="components" className="space-y-12">
          <ComponentsView />
        </TabsContent>

        <TabsContent value="guide">
          <DesignSystemGuide />
        </TabsContent>

        <TabsContent value="flow">
          <UserFlowDiagram />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ComponentsView() {
  return (
    <div className="space-y-12">

      {/* Color Palette */}
      <section>
        <h2 className="text-2xl mb-6">Color Palette</h2>
        <div className="grid md:grid-cols-5 gap-4">
          <div className="space-y-3">
            <div className="h-24 rounded-xl bg-[#0B1E3C] flex items-center justify-center text-white text-sm">
              Deep Navy
            </div>
            <p className="text-xs text-center text-muted-foreground">#0B1E3C</p>
          </div>
          <div className="space-y-3">
            <div className="h-24 rounded-xl bg-[#0057FF] flex items-center justify-center text-white text-sm">
              Royal Blue
            </div>
            <p className="text-xs text-center text-muted-foreground">#0057FF</p>
          </div>
          <div className="space-y-3">
            <div className="h-24 rounded-xl bg-[#00D1B2] flex items-center justify-center text-white text-sm">
              Aqua Teal
            </div>
            <p className="text-xs text-center text-muted-foreground">#00D1B2</p>
          </div>
          <div className="space-y-3">
            <div className="h-24 rounded-xl bg-[#FF9F43] flex items-center justify-center text-white text-sm">
              Amber
            </div>
            <p className="text-xs text-center text-muted-foreground">#FF9F43</p>
          </div>
          <div className="space-y-3">
            <div className="h-24 rounded-xl bg-gradient-to-r from-[#0057FF] to-[#00D1B2] flex items-center justify-center text-white text-sm">
              Gradient
            </div>
            <p className="text-xs text-center text-muted-foreground">Primary</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="space-y-3">
            <div className="h-20 rounded-xl bg-[#F5F7FA] border border-border flex items-center justify-center text-sm">
              Gray 50
            </div>
            <p className="text-xs text-center text-muted-foreground">#F5F7FA</p>
          </div>
          <div className="space-y-3">
            <div className="h-20 rounded-xl bg-[#E2E6EA] border border-border flex items-center justify-center text-sm">
              Gray 100
            </div>
            <p className="text-xs text-center text-muted-foreground">#E2E6EA</p>
          </div>
          <div className="space-y-3">
            <div className="h-20 rounded-xl bg-[#9BA3B0] flex items-center justify-center text-white text-sm">
              Gray 400
            </div>
            <p className="text-xs text-center text-muted-foreground">#9BA3B0</p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Typography */}
      <section>
        <h2 className="text-2xl mb-6">Typography</h2>
        <div className="space-y-6 bg-white rounded-xl border border-border p-8">
          <div>
            <h1>Heading 1 - Poppins Medium</h1>
            <p className="text-sm text-muted-foreground mt-1">Default H1 styling</p>
          </div>
          <div>
            <h2>Heading 2 - Poppins Medium</h2>
            <p className="text-sm text-muted-foreground mt-1">Default H2 styling</p>
          </div>
          <div>
            <h3>Heading 3 - Poppins Medium</h3>
            <p className="text-sm text-muted-foreground mt-1">Default H3 styling</p>
          </div>
          <div>
            <p>Body text - Poppins Regular</p>
            <p className="text-sm text-muted-foreground mt-1">Default paragraph styling</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Caption text - Small muted foreground</p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Buttons */}
      <section>
        <h2 className="text-2xl mb-6">Buttons</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 bg-white rounded-xl border border-border p-6">
            <h3 className="text-sm text-muted-foreground mb-4">Variants</h3>
            <div className="flex flex-wrap gap-3">
              <Button className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white">
                Primary Gradient
              </Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </div>

          <div className="space-y-4 bg-white rounded-xl border border-border p-6">
            <h3 className="text-sm text-muted-foreground mb-4">Sizes</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button>Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>

          <div className="space-y-4 bg-white rounded-xl border border-border p-6">
            <h3 className="text-sm text-muted-foreground mb-4">With Icons</h3>
            <div className="flex flex-wrap gap-3">
              <Button className="gap-2 bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white">
                <Upload className="h-4 w-4" />
                Upload
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button variant="outline" className="gap-2">
                <Play className="h-4 w-4" />
                Play
              </Button>
            </div>
          </div>

          <div className="space-y-4 bg-white rounded-xl border border-border p-6">
            <h3 className="text-sm text-muted-foreground mb-4">States</h3>
            <div className="flex flex-wrap gap-3">
              <Button>Default</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Form Controls */}
      <section>
        <h2 className="text-2xl mb-6">Form Controls</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-border p-6 space-y-4">
            <div className="space-y-2">
              <Label>Default Input</Label>
              <Input placeholder="Enter text..." />
            </div>
            <div className="space-y-2">
              <Label>With Icon</Label>
              <div className="relative">
                <Upload className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="With icon..." className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Disabled</Label>
              <Input placeholder="Disabled input" disabled />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Checkbox id="check1" />
              <Label htmlFor="check1">Checkbox option</Label>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="switch1">Toggle option</Label>
              <Switch id="switch1" />
            </div>
            <div className="space-y-2">
              <Label>Slider</Label>
              <Slider defaultValue={[50]} />
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Badges & Tags */}
      <section>
        <h2 className="text-2xl mb-6">Badges & Tags</h2>
        <div className="bg-white rounded-xl border border-border p-6">
          <div className="flex flex-wrap gap-3">
            <Badge className="bg-[#00D1B2] text-white">Completed</Badge>
            <Badge className="bg-[#0057FF] text-white">Processing</Badge>
            <Badge className="bg-[#FF9F43] text-white">Pending</Badge>
            <Badge className="bg-red-500 text-white">Failed</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="secondary">Secondary</Badge>
          </div>
        </div>
      </section>

      <Separator />

      {/* Cards */}
      <section>
        <h2 className="text-2xl mb-6">Cards</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Simple Card</CardTitle>
              <CardDescription>Card with title and description</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">Card content goes here with additional information.</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#0057FF]/10 to-[#00D1B2]/10 border-[#00D1B2]/20">
            <CardHeader>
              <CardTitle>Gradient Card</CardTitle>
              <CardDescription>With background gradient</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">Special highlighted card variant.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center mb-3">
                <Upload className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Icon Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">Card with icon decoration.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Icons */}
      <section>
        <h2 className="text-2xl mb-6">Icon Set</h2>
        <div className="bg-white rounded-xl border border-border p-6">
          <div className="grid grid-cols-8 gap-6">
            {[
              { Icon: Upload, label: 'Upload' },
              { Icon: Download, label: 'Download' },
              { Icon: Play, label: 'Play' },
              { Icon: Share2, label: 'Share' },
              { Icon: Edit, label: 'Edit' },
              { Icon: Trash2, label: 'Delete' },
              { Icon: Settings, label: 'Settings' },
              { Icon: CheckCircle2, label: 'Success' },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-lg border border-border flex items-center justify-center">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <span className="text-xs text-center text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* Progress & Loading */}
      <section>
        <h2 className="text-2xl mb-6">Progress & Loading</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-border p-6 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm">Progress Bar</Label>
                <span className="text-sm">75%</span>
              </div>
              <Progress value={75} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm">Different Value</Label>
                <span className="text-sm">40%</span>
              </div>
              <Progress value={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-6 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full border-4 border-[#0057FF] border-t-transparent animate-spin mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">Loading spinner</p>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Alerts */}
      <section>
        <h2 className="text-2xl mb-6">Alerts</h2>
        <div className="space-y-4">
          <Alert className="border-[#00D1B2] bg-[#00D1B2]/10">
            <CheckCircle2 className="h-4 w-4 text-[#00D1B2]" />
            <AlertDescription>
              Success alert message with positive feedback
            </AlertDescription>
          </Alert>

          <Alert className="border-[#0057FF] bg-[#0057FF]/10">
            <Info className="h-4 w-4 text-[#0057FF]" />
            <AlertDescription>
              Informational alert with helpful context
            </AlertDescription>
          </Alert>

          <Alert className="border-[#FF9F43] bg-[#FF9F43]/10">
            <AlertCircle className="h-4 w-4 text-[#FF9F43]" />
            <AlertDescription>
              Warning alert for important information
            </AlertDescription>
          </Alert>
        </div>
      </section>

      <Separator />

      {/* Avatars */}
      <section>
        <h2 className="text-2xl mb-6">Avatars</h2>
        <div className="bg-white rounded-xl border border-border p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-gradient-to-br from-[#0057FF] to-[#00D1B2] text-white">
                JD
              </AvatarFallback>
            </Avatar>
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-gradient-to-br from-[#00D1B2] to-[#0057FF] text-white text-xl">
                AB
              </AvatarFallback>
            </Avatar>
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-gradient-to-br from-[#FF9F43] to-[#0057FF] text-white text-2xl">
                XY
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </section>

      <Separator />

      {/* Spacing Tokens */}
      <section>
        <h2 className="text-2xl mb-6">Spacing Tokens</h2>
        <div className="bg-white rounded-xl border border-border p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <div className="w-24 text-sm text-muted-foreground">8px</div>
              <div className="h-8 bg-[#0057FF]" style={{ width: '8px' }} />
              <span className="text-sm">--spacing-1</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-24 text-sm text-muted-foreground">16px</div>
              <div className="h-8 bg-[#0057FF]" style={{ width: '16px' }} />
              <span className="text-sm">--spacing-2</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-24 text-sm text-muted-foreground">24px</div>
              <div className="h-8 bg-[#0057FF]" style={{ width: '24px' }} />
              <span className="text-sm">--spacing-3</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-24 text-sm text-muted-foreground">32px</div>
              <div className="h-8 bg-[#0057FF]" style={{ width: '32px' }} />
              <span className="text-sm">--spacing-4</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
