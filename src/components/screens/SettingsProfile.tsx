import { User, Key, Link2, CreditCard, Bell, Shield } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { useNavigate } from "react-router-dom";

export function SettingsProfile() {
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="api">API</TabsTrigger>
          <TabsTrigger value="connected">Connected</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <div className="bg-white rounded-xl border border-border p-6">
            <h3 className="mb-6">Profile Information</h3>

            <div className="flex items-center gap-6 mb-6">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-gradient-to-br from-[#0057FF] to-[#00D1B2] text-white text-2xl">
                  JD
                </AvatarFallback>
              </Avatar>
              <div>
                <Button variant="outline" size="sm" className="mb-2">
                  Change Avatar
                </Button>
                <p className="text-xs text-muted-foreground">JPG, PNG or GIF • Max 5MB</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <Label>First Name</Label>
                <Input defaultValue="John" />
              </div>
              <div className="space-y-2">
                <Label>Last Name</Label>
                <Input defaultValue="Doe" />
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <Label>Email</Label>
              <Input type="email" defaultValue="john.doe@example.com" />
            </div>

            <div className="space-y-2 mb-6">
              <Label>Company</Label>
              <Input defaultValue="ACME Inc." />
            </div>

            <Button className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white">
              Save Changes
            </Button>
          </div>

          <div className="bg-white rounded-xl border border-border p-6">
            <h3 className="mb-4">Change Password</h3>
            <div className="space-y-4 max-w-md">
              <div className="space-y-2">
                <Label>Current Password</Label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <Label>Confirm New Password</Label>
                <Input type="password" />
              </div>
              <Button variant="outline">Update Password</Button>
            </div>
          </div>
        </TabsContent>

        {/* API Tab */}
        <TabsContent value="api" className="space-y-6">
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center">
                <Key className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2">API Key</h3>
                <p className="text-sm text-muted-foreground">
                  Use this key to integrate VIONIX with your n8n workflows and external applications
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Your API Key</Label>
                <div className="flex gap-2">
                  <Input 
                    type="password" 
                    defaultValue="vionix_sk_1234567890abcdef" 
                    readOnly 
                    className="font-mono"
                  />
                  <Button variant="outline">Copy</Button>
                  <Button variant="outline">Regenerate</Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Keep your API key secure. Do not share it publicly.
                </p>
              </div>

              <Separator className="my-6" />

              <div className="space-y-2">
                <Label>Webhook URL (n8n Integration)</Label>
                <Input 
                  placeholder="https://your-n8n-instance.com/webhook/vionix" 
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  VIONIX will send generation completed events to this webhook
                </p>
              </div>

              <Button className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white">
                Save Webhook
              </Button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#00D1B2]/10 rounded-xl border border-[#00D1B2]/20 p-6">
            <h4 className="mb-2">API Documentation</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Learn how to integrate VIONIX into your workflow with our comprehensive API docs
            </p>
            <Button variant="outline" onClick={() => navigate('/docs')}>
              View Documentation
            </Button>
          </div>
        </TabsContent>

        {/* Connected Accounts Tab */}
        <TabsContent value="connected" className="space-y-6">
          {/* ... (Connected accounts content remains unchanged) */}
        </TabsContent>

        {/* Billing Tab */}
        <TabsContent value="billing" className="space-y-6">
          {/* ... (Billing tab content remains unchanged) */}
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          {/* ... (Notifications tab content remains unchanged) */}
        </TabsContent>
      </Tabs>
    </div>
  );
}
