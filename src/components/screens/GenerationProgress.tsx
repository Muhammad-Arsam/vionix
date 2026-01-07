import { CheckCircle2, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Progress } from "../ui/progress";
import { useNavigate, useLocation } from "react-router-dom";
import { useAdGeneration } from "../../api/useAdGeneration";

export function GenerationProgress() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const location = useLocation();
  const jobId = location.state?.jobId as string | undefined;

  const { ad, fetchStatus } = useAdGeneration(jobId);

  const steps = [
    { id: 1, label: "Generating Scenes", duration: 3000 },
    { id: 2, label: "Rendering Video", duration: 4000 },
    { id: 3, label: "Finalizing", duration: 5000 },
    { id: 4, label: "Generated Successfully", duration: 2000 },
  ];

  useEffect(() => {
    if (!jobId) {
      navigate("/app/create");
    }
  }, [jobId, navigate]);

  useEffect(() => {
    if (!jobId) return;

    fetchStatus(); // initial fetch

    const interval = setInterval(() => {
      fetchStatus();
    }, 15000); // every 15 seconds

    return () => clearInterval(interval);
  }, [jobId, fetchStatus]);

  useEffect(() => {
    if (!ad) return;

    switch (ad.status) {
      case "queued":
        setProgress(20);
        setCurrentStep(0);
        break;
      case "processing":
        setProgress(60);
        setCurrentStep(2);
        break;
      case "completed":
        setProgress(100);
        setCurrentStep(4);
        setTimeout(() => {
          navigate("/app/preview", { state: { ad } });
        }, 800);
        break;
      case "failed":
        navigate("/app/preview", { state: { error: ad.error } });
        break;
    }
  }, [ad, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] via-white to-[#F5F7FA] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white text-2xl">V</span>
          </div>
          <h2 className="text-2xl mb-2">Creating Your UGC Ad</h2>
          <p className="text-muted-foreground">AI is working its magic...</p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-xl border border-border p-8 mb-8">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Generation Progress</span>
              <span className="text-sm">
                {ad?.status === "completed" ? "100" : progress}%
              </span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {/* Time Estimate */}
          {/* <div className="text-center mb-6 p-4 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Estimated time remaining:{" "}
              <span className="text-foreground">
                {Math.max(0, Math.ceil((100 - progress) * 0.14))}s
              </span>
            </p>
          </div> */}

          {/* Steps */}
          <div className="space-y-4">
            {steps.map((step, index) => {
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;
              const isPending = index > currentStep;

              return (
                <div
                  key={step.id}
                  className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                    isCurrent
                      ? "bg-gradient-to-r from-[#0057FF]/10 to-[#00D1B2]/10 border border-[#00D1B2]/30"
                      : "bg-muted/30"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      isCompleted
                        ? "bg-[#00D1B2] text-white"
                        : isCurrent
                        ? "bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : isCurrent ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <span>{step.id}</span>
                    )}
                  </div>

                  <div className="flex-1">
                    <p
                      className={`${isCurrent ? "" : "text-muted-foreground"}`}
                    >
                      {step.label}
                    </p>
                  </div>

                  {isCurrent && (
                    <div className="flex gap-1">
                      <div
                        className="w-1.5 h-1.5 bg-[#0057FF] rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <div
                        className="w-1.5 h-1.5 bg-[#0057FF] rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <div
                        className="w-1.5 h-1.5 bg-[#0057FF] rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Fun Fact */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-border">
            <span className="text-2xl">✨</span>
            <span className="text-sm text-muted-foreground">
              Did you know? VIONIX generates over 10,000 ads daily
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
