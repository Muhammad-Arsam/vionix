import { useEffect, useState } from "react";
import { Plus, Search, Filter, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ProjectCard } from "../ProjectCard";
import { useNavigate } from "react-router-dom";
import { profileApi } from "../../api/profileApi";

export function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<{
    id: string;
    name: string;
    email: string;
    credits: number;
    createdAt: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const projects = [
    {
      id: 1,
      title: "Skincare Unboxing Ad",
      thumbnail:
        "https://images.unsplash.com/photo-1631687758719-a9e02648e009?w=800",
      status: "completed" as const,
      date: "2 hours ago",
    },
    {
      id: 2,
      title: "Fitness Product Demo",
      thumbnail:
        "https://images.unsplash.com/photo-1758526213756-9aecbea6bcfc?w=800",
      status: "generating" as const,
      date: "Just now",
    },
    {
      id: 3,
      title: "Coffee Lifestyle Ad",
      thumbnail:
        "https://images.unsplash.com/photo-1689443111070-2c1a1110fe82?w=800",
      status: "completed" as const,
      date: "Yesterday",
    },
    {
      id: 4,
      title: "Tech Gadget Review",
      thumbnail:
        "https://images.unsplash.com/photo-1631687758719-a9e02648e009?w=800",
      status: "completed" as const,
      date: "3 days ago",
    },
    {
      id: 5,
      title: "Fashion Haul Video",
      thumbnail:
        "https://images.unsplash.com/photo-1758526213756-9aecbea6bcfc?w=800",
      status: "completed" as const,
      date: "1 week ago",
    },
    {
      id: 6,
      title: "Food Product Showcase",
      thumbnail:
        "https://images.unsplash.com/photo-1689443111070-2c1a1110fe82?w=800",
      status: "completed" as const,
      date: "1 week ago",
    },
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await profileApi.getProfile();
        setProfile(res.data.user);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground">
            Manage and create your UGC ad campaigns
          </p>
        </div>
        <Button
          className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white"
          onClick={() => navigate("/app/create")}
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Ad
        </Button>
      </div>

      {/* Profile Card */}
      {profile && (
        <div className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              Welcome back, {profile.name}!
            </h2>
            <p className="text-sm opacity-80 mt-1">
              Member since {new Date(profile.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="hidden md:flex items-center">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
              {profile.name[0].toUpperCase()}
            </div>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Total Ads</span>
            <TrendingUp className="h-4 w-4 text-[#00D1B2]" />
          </div>
          <div className="text-2xl">48</div>
          <p className="text-xs text-[#00D1B2] mt-1">+12% this month</p>
        </div>

        <div className="bg-white rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Credits Used</span>
          </div>
          <div className="text-2xl">750</div>
          <p className="text-xs text-muted-foreground mt-1">250 remaining</p>
        </div>

        <div className="bg-white rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              Avg. Generation
            </span>
          </div>
          <div className="text-2xl">28s</div>
          <p className="text-xs text-muted-foreground mt-1">Per video</p>
        </div>

        <div className="bg-white rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Success Rate</span>
          </div>
          <div className="text-2xl">98%</div>
          <p className="text-xs text-[#00D1B2] mt-1">Excellent</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search projects..." className="pl-10 bg-white" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            {...project}
            onClick={() => navigate(`/app/project/${project.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
