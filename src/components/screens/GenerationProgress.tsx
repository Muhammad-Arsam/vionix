import { CheckCircle2, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Progress } from "../ui/progress";
import { useNavigate } from "react-router-dom";

export function GenerationProgress() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    { id: 1, label: 'Enhancing Prompt', duration: 3000 },
    { id: 2, label: 'Generating Scenes', duration: 4000 },
    { id: 3, label: 'Rendering Video', duration: 5000 },
    { id: 4, label: 'Finalizing', duration: 2000 },
  ];

  useEffect(() => {
    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => navigate('/preview'), 1000);
          return 100;
        }
        return prev + 1;
      });
    }, 140);

    return () => clearInterval(progressInterval);
  }, [navigate]);

  useEffect(() => {
    // Update current step based on progress
    if (progress < 25) setCurrentStep(0);
    else if (progress < 50) setCurrentStep(1);
    else if (progress < 75) setCurrentStep(2);
    else if (progress < 100) setCurrentStep(3);
    else setCurrentStep(4);
  }, [progress]);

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
              <span className="text-sm">{progress}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {/* Time Estimate */}
          <div className="text-center mb-6 p-4 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Estimated time remaining: <span className="text-foreground">{Math.max(0, Math.ceil((100 - progress) * 0.14))}s</span>
            </p>
          </div>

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
                      ? 'bg-gradient-to-r from-[#0057FF]/10 to-[#00D1B2]/10 border border-[#00D1B2]/30' 
                      : 'bg-muted/30'
                  }`}
                >
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    isCompleted 
                      ? 'bg-[#00D1B2] text-white' 
                      : isCurrent 
                      ? 'bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : isCurrent ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <span>{step.id}</span>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <p className={`${isCurrent ? '' : 'text-muted-foreground'}`}>
                      {step.label}
                    </p>
                  </div>

                  {isCurrent && (
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-[#0057FF] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 bg-[#0057FF] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 bg-[#0057FF] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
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
