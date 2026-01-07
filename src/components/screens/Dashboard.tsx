import { useEffect, useState } from "react";
import { Plus, Search, Filter, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ProjectCard } from "../ProjectCard";
import { useNavigate } from "react-router-dom";
import { profileApi } from "../../api/profileApi";
import { adsApi } from "../../api/adsApi";
import type { AdItem } from "../../api/types";

export function Dashboard() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState<{
    id: string;
    name: string;
    email: string;
    credits: number;
    createdAt: string;
  } | null>(null);

  const [ads, setAds] = useState<AdItem[]>([]);
  const [loading, setLoading] = useState(true);

  const mapAdStatusToUI = (
    status: "queued" | "processing" | "completed" | "failed"
  ): "completed" | "failed" | "generating" => {
    if (status === "completed") return "completed";
    if (status === "failed") return "failed";
    return "generating"; // queued & processing
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const [profileRes, adsRes] = await Promise.all([
          profileApi.getProfile(),
          adsApi.getAds(),
        ]);

        setProfile(profileRes.data.user);
        setAds(adsRes.data.ads);
      } catch (err) {
        console.error("Dashboard fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Manage and create your UGC ad campaigns
        </p>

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

      {/* Stats Cards (API driven) */}
       <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
          <span className="text-sm text-muted-foreground">Total Ads</span>
          <div className="text-2xl font-semibold">{ads.length}</div>
        </div>

        {/* <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
          <span className="text-sm text-muted-foreground">Credits Used</span>
          <div className="text-2xl font-semibold">
            {ads.reduce((sum, ad) => sum + ad.creditCost, 0)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {profile?.credits} remaining
          </p>
        </div> */}

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
          <span className="text-sm text-muted-foreground">Completed Ads</span>
          <div className="text-2xl font-semibold">
            {ads.filter((ad) => ad.status === "completed").length}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
          <span className="text-sm text-muted-foreground">Failed Ads</span>
          <div className="text-2xl font-semibold">
            {ads.filter((ad) => ad.status === "failed").length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search ads..." className="pl-10 bg-white" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </div>

      {/* Ads Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {ads.map((ad) => (
          <ProjectCard
            key={ad.jobId}
            title={ad.prompt}
            thumbnail={ad.videoUrl ?? ""}
            status={mapAdStatusToUI(ad.status)}
            date={new Date(ad.createdAt).toLocaleDateString()}
            onClick={() => navigate(`/app/project/${ad.jobId}`)}
          />
        ))}
      </div>
    </div>
  );
}
