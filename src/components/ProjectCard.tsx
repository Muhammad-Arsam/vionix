import { MoreVertical, Play, Download, Share2 } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProjectCardProps {
  title: string;
  thumbnail: string;
  status: "generating" | "completed" | "failed";
  date: string;
  onClick?: () => void;
}

export function ProjectCard({ title, thumbnail, status, date, onClick }: ProjectCardProps) {
  const statusConfig = {
    generating: { label: "Generating", color: "bg-[#FF9F43] text-white" },
    completed: { label: "Completed", color: "bg-[#00D1B2] text-white" },
    failed: { label: "Failed", color: "bg-red-500 text-white" }
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden group hover:shadow-lg transition-shadow cursor-pointer" onClick={onClick}>
      <div className="relative aspect-video bg-muted overflow-hidden">
        <ImageWithFallback 
          src={thumbnail} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button size="icon" variant="secondary" className="rounded-full">
            <Play className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="secondary" className="rounded-full">
            <Download className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="secondary" className="rounded-full">
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
        
        <Badge className={`absolute top-3 right-3 ${statusConfig[status].color}`}>
          {statusConfig[status].label}
        </Badge>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm mb-1">{title}</h3>
            <p className="text-xs text-muted-foreground">{date}</p>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 -mt-1">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
