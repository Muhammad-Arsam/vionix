import { Bell, User } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";

export function Navbar() {
  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center">
            <span className="text-white font-semibold">V</span>
          </div>
          <span className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent">VIONIX</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-[#0057FF] to-[#00D1B2] rounded-full">
          <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="text-white text-sm">250 Credits</span>
        </div>
        
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF9F43] rounded-full text-[10px] text-white flex items-center justify-center">3</span>
        </Button>
        
        <Avatar className="h-9 w-9 cursor-pointer">
          <AvatarFallback className="bg-gradient-to-br from-[#0057FF] to-[#00D1B2] text-white">JD</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
