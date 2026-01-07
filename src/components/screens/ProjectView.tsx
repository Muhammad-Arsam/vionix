import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Download,
  Share2,
  Play,
  Plus,
  BarChart3,
  Eye,
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useNavigate, useParams } from "react-router-dom";
import { adsApi } from "../../api/adsApi";
import type { AdStatusResponse } from "../../api/types";

export function ProjectView() {
  const navigate = useNavigate();
  const { jobId } = useParams<{ jobId: string }>();

  const [ad, setAd] = useState<AdStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAd = async () => {
      if (!jobId) return;

      try {
        setLoading(true);
        const res = await adsApi.getAdStatus(jobId);
        setAd(res.data);
      } catch (err) {
        console.error("Failed to fetch ad:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAd();
  }, [jobId]);

  if (loading) return <div className="p-6 text-center text-lg">Loading project...</div>;
  if (!ad) return <div className="p-6 text-center text-lg">Project not found</div>;

  const statusColor =
    ad.status === "completed"
      ? "bg-[#00D1B2]"
      : ad.status === "failed"
      ? "bg-red-500"
      : "bg-yellow-500";

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-gray-100"
            onClick={() => navigate("/app/dashboard")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-semibold mb-1">{ad.prompt}</h1>
            <p className="text-sm text-muted-foreground">
              Created {new Date(ad.createdAt).toLocaleString()}
            </p>
          </div>
          <Badge className={`${statusColor} text-white capitalize ml-3`}>
            {ad.status}
          </Badge>
        </div>
        {/* <div className="flex gap-2 mt-4 md:mt-0">
          <Button variant="outline" className="gap-2 hover:bg-gray-50">
            <Download className="h-4 w-4" /> Download
          </Button>
          <Button variant="outline" className="gap-2 hover:bg-gray-50">
            <Share2 className="h-4 w-4" /> Share
          </Button>
          <Button
            className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white gap-2 hover:from-[#0040CC] hover:to-[#00B399]"
            onClick={() => navigate("/app/create")}
          >
            <Plus className="h-4 w-4" /> New Variation
          </Button>
        </div> */}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Generated Video */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-xl font-semibold mb-4">Generated Creative</h3>
            {ad.videoUrl ? (
              <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-200">
                <video
                  src={ad.videoUrl}
                  controls
                  className="w-full rounded-xl object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/20">
                  <Button size="icon" variant="secondary" className="rounded-full">
                    <Play className="h-6 w-6" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-muted-foreground text-center py-20">
                Video not available yet
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Project Details */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-3">
            <h3 className="text-lg font-semibold mb-2">Project Details</h3>
            <div className="text-sm space-y-2">
              <div>
                <span className="text-muted-foreground font-medium">Prompt:</span>
                <p className="mt-1">{ad.prompt}</p>
              </div>
              <div>
                <span className="text-muted-foreground font-medium">Credits Used:</span>
                <p className="mt-1">{ad.creditCost} 15</p>
              </div>
              <div>
                <span className="text-muted-foreground font-medium">Status:</span>
                <p className="mt-1 capitalize">{ad.status}</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          {/* <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-3">
            <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
            <div className="flex flex-col gap-2">
              <Button variant="outline" className="w-full justify-start gap-2 hover:bg-gray-50">
                <Download className="h-4 w-4" /> Download Project
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 hover:bg-gray-50">
                <Share2 className="h-4 w-4" /> Share with Team
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-2 hover:bg-gray-50"
                onClick={() => navigate("/app/create")}
              >
                <Plus className="h-4 w-4" /> Duplicate Project
              </Button>
            </div>
          </div> */}

          {/* Template Badge */}
          {/* <div className="bg-gradient-to-br from-[#0057FF]/5 to-[#00D1B2]/5 rounded-2xl border border-[#00D1B2]/20 p-6 text-center">
            <h3 className="text-lg font-semibold mb-2">Template Used</h3>
            <p className="text-sm text-muted-foreground mb-2">Unboxing Experience</p>
            <Badge className="bg-[#00D1B2] text-white px-4 py-1">Trending</Badge>
          </div> */}
        </div>
      </div>
    </div>
  );
}
