import { LayoutDashboard, FolderOpen, Upload, CreditCard, Settings, Users, BarChart3, Palette } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "./ui/utils";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/app/dashboard" },
  // { id: "projects", label: "Projects", icon: FolderOpen, path: "/app/projects" },
  { id: "create", label: "Create Ad", icon: Upload, path: "/app/create" },
  { id: "billing", label: "Billing", icon: CreditCard, path: "/app/billing" },
  // { id: "analytics", label: "Analytics", icon: BarChart3, path: "/app/analytics" },
  { id: "settings", label: "Settings", icon: Settings, path: "/app/settings" },
  // { id: "admin", label: "Admin", icon: Users, path: "/app/admin" },
  // { id: "components", label: "UI Library", icon: Palette, path: "/app/components" },
];

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-64 border-r border-border bg-card h-full flex flex-col">
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all",
                isActive 
                  ? "bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white shadow-md" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* <div className="p-4 border-t border-border">
        <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#00D1B2]/10 rounded-lg p-4 space-y-2">
          <h4 className="text-sm">Upgrade to Pro</h4>
          <p className="text-xs text-muted-foreground">Unlock unlimited credits and advanced features</p>
          <button className="w-full bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white px-4 py-2 rounded-lg text-sm mt-2">
            Upgrade Now
          </button>
        </div>
      </div> */}
    </aside>
  );
}
